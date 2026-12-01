import type { Request, Response, NextFunction } from 'express';
import fs from 'fs';
import path from 'path';

const TYPES: Record<string, string> = {
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

export function precompressedStatic(
  root: string,
  options: { immutable?: boolean; maxAgeSeconds?: number } = {},
) {
  const immutable = Boolean(options.immutable);
  const maxAge = options.maxAgeSeconds ?? (immutable ? 31536000 : 0);

  return function precompressedStaticMiddleware(req: Request, res: Response, next: NextFunction) {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }
    const rel = decodeURIComponent((req.path || '/').replace(/^\/+/, ''));
    if (!rel || rel.includes('..')) {
      next();
      return;
    }
    const file = path.join(root, rel);
    let stat: fs.StatSyncReturns | null = null;
    try {
      stat = fs.statSync(file);
    } catch {
      next();
      return;
    }
    if (!stat.isFile()) {
      next();
      return;
    }

    const ext = path.extname(file).toLowerCase();
    const type = TYPES[ext];
    if (type) res.setHeader('Content-Type', type);
    res.setHeader(
      'Cache-Control',
      immutable
        ? `public, max-age=${maxAge}, immutable`
        : `public, max-age=${maxAge}${maxAge === 0 ? ', must-revalidate' : ''}`,
    );

    const accept = String(req.headers['accept-encoding'] || '');
    const br = `${file}.br`;
    const gz = `${file}.gz`;
    if (type && accept.includes('br') && fs.existsSync(br)) {
      res.setHeader('Content-Encoding', 'br');
      res.setHeader('Vary', 'Accept-Encoding');
      res.sendFile(path.resolve(br));
      return;
    }
    if (type && /\bgzip\b/.test(accept) && fs.existsSync(gz)) {
      res.setHeader('Content-Encoding', 'gzip');
      res.setHeader('Vary', 'Accept-Encoding');
      res.sendFile(path.resolve(gz));
      return;
    }
    res.sendFile(path.resolve(file));
  };
}
