import type { Express, Request, Response } from 'express';
import sharp from 'sharp';
import { lookup } from 'node:dns/promises';
import net from 'node:net';

const cache = new Map<string, { body: Buffer; contentType: string; storedAt: number }>();
const CACHE_LIMIT = 200;
const CACHE_TTL_MS = 6 * 60 * 60 * 1000;

function isPrivateAddress(address: string): boolean {
  if (net.isIP(address) === 6) {
    const lower = address.toLowerCase();
    return lower === '::1' || lower.startsWith('fc') || lower.startsWith('fd') || lower.startsWith('fe80');
  }
  const parts = address.split('.').map(Number);
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n))) return true;
  const [a, b] = parts;
  return (
    a === 10 ||
    a === 127 ||
    a === 0 ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168)
  );
}

async function assertPublicHttpUrl(raw: string): Promise<URL> {
  const url = new URL(raw);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error('unsupported protocol');
  }
  const resolved = await lookup(url.hostname, { all: true });
  if (!resolved.length || resolved.some((r) => isPrivateAddress(r.address))) {
    throw new Error('private address');
  }
  return url;
}

export function mountImageProxy(app: Express) {
  app.get('/api/v1/img', async (req: Request, res: Response) => {
    const raw = typeof req.query.url === 'string' ? req.query.url : '';
    const width = Math.min(1600, Math.max(80, Number(req.query.w) || 800));
    if (!raw) {
      res.status(400).json({ error: 'url required' });
      return;
    }
    const key = `${width}:${raw}`;
    const cached = cache.get(key);
    if (cached && Date.now() - cached.storedAt < CACHE_TTL_MS) {
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.setHeader('Content-Type', cached.contentType);
      res.send(cached.body);
      return;
    }
    try {
      const url = await assertPublicHttpUrl(raw);
      const upstream = await fetch(url, {
        redirect: 'follow',
        signal: AbortSignal.timeout(8000),
        headers: { 'User-Agent': 'NOVARIC-ImageProxy/1.0' },
      });
      if (!upstream.ok) {
        res.status(502).json({ error: 'upstream image failed' });
        return;
      }
      const buf = Buffer.from(await upstream.arrayBuffer());
      if (buf.length > 12 * 1024 * 1024) {
        res.status(413).json({ error: 'image too large' });
        return;
      }
      const body = await sharp(buf, { failOn: 'none' })
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 75 })
        .toBuffer();
      if (cache.size >= CACHE_LIMIT) {
        const first = cache.keys().next().value;
        if (first) cache.delete(first);
      }
      cache.set(key, { body, contentType: 'image/webp', storedAt: Date.now() });
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.setHeader('Content-Type', 'image/webp');
      res.send(body);
    } catch (error) {
      console.warn('[imageProxy] failed:', (error as Error).message);
      res.status(400).json({ error: 'image proxy failed' });
    }
  });
}
