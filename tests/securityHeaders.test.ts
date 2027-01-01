import { describe, it, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import express from 'express';

const SERVER_PATH = path.resolve(process.cwd(), 'server.ts');
const START_MARKER = '// NDQA-I-03: baseline HTTP security headers for media.novaric.al.';
const JSON_MARKER = "app.use(express.json({ limit: '10mb' }));";

function securityMiddlewareSource(): string {
  const source = fs.readFileSync(SERVER_PATH, 'utf8');
  const start = source.indexOf(START_MARKER);
  const jsonAt = source.indexOf(JSON_MARKER);
  const createAt = source.indexOf('const server = http.createServer(app);');
  assert.ok(start !== -1, 'security header block is present in server.ts');
  assert.ok(jsonAt !== -1, 'express.json middleware is present in server.ts');
  assert.ok(
    createAt !== -1 && createAt < start && start < jsonAt,
    'security headers are installed after createServer and before express.json'
  );
  return source
    .slice(start, jsonAt)
    .replace(/\(_req:\s*Request,\s*res:\s*Response,\s*next\)/, '(_req, res, next)');
}

describe('NDQA-I-03 HTTP security headers', () => {
  const app = express();
  const install = new Function('app', securityMiddlewareSource());
  install(app);
  app.get('/ndqa-i-03-probe', (_req, res) => {
    res.status(204).end();
  });
  const server = http.createServer(app);

  after(() => new Promise<void>((resolve) => server.close(() => resolve())));

  it('sends the baseline headers and omits X-Powered-By', async () => {
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', () => resolve()));
    const address = server.address();
    assert.ok(address && typeof address === 'object');

    const response = await fetch(`http://127.0.0.1:${address.port}/ndqa-i-03-probe`);
    assert.equal(response.status, 204);

    assert.equal(response.headers.get('strict-transport-security'), 'max-age=31536000');
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(response.headers.get('x-frame-options'), 'SAMEORIGIN');
    assert.equal(response.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
    assert.equal(response.headers.get('permissions-policy'), 'camera=(), microphone=(), geolocation=()');
    assert.equal(response.headers.get('x-powered-by'), null);
    assert.equal(response.headers.get('content-security-policy'), null);

    const csp = response.headers.get('content-security-policy-report-only');
    assert.equal(
      csp,
      "default-src 'self'; " +
        "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.tailwindcss.com https://esm.sh https://cdn.jsdelivr.net https://www.googletagmanager.com; " +
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
        "img-src 'self' data: blob: https:; " +
        "font-src 'self' data: https://fonts.gstatic.com; " +
        "connect-src 'self' https: wss:; " +
        "media-src 'self' https: blob:; " +
        "frame-src 'self' https://www.googletagmanager.com https://www.youtube.com https://www.youtube-nocookie.com; " +
        "worker-src 'self' blob:; " +
        "frame-ancestors 'self'; base-uri 'self'; object-src 'none'"
    );
  });

  it('keeps HSTS on the registrable host and CSP in report-only mode', () => {
    const block = securityMiddlewareSource();
    assert.match(block, /setHeader\('Strict-Transport-Security', 'max-age=31536000'\)/);
    assert.equal(/Strict-Transport-Security',\s*'[^']*includeSubDomains/.test(block), false);
    assert.match(block, /setHeader\(\s*'Content-Security-Policy-Report-Only'/);
    assert.equal(/setHeader\(\s*'Content-Security-Policy'/.test(block), false);
    assert.match(block, /app\.disable\('x-powered-by'\)/);
  });
});
