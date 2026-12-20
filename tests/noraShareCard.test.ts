import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { applyOgToIndexHtml } from '../utils/ogDocument';
import {
  NORA_SHARE_DESCRIPTION,
  NORA_SHARE_IMAGE,
  NORA_SHARE_IMAGE_HEIGHT,
  NORA_SHARE_IMAGE_TYPE,
  NORA_SHARE_IMAGE_WIDTH,
  NORA_SHARE_SITE_NAME,
  NORA_SHARE_TITLE,
  noraSeo,
} from '../utils/routeSeo';
import { seoShellRelativePath } from '../utils/seoShell';

const read = (relative: string) => fs.readFileSync(path.resolve(process.cwd(), relative), 'utf8');

describe('Nora /nora sharing card', () => {
  it('publishes the approved /nora Open Graph and Twitter fields', () => {
    const seo = noraSeo();
    assert.equal(seo.url, 'https://media.novaric.al/nora');
    assert.equal(seo.type, 'website');
    assert.equal(seo.siteName, NORA_SHARE_SITE_NAME);
    assert.equal(seo.siteName, 'NOVARIC® Media House');
    assert.equal(seo.title, NORA_SHARE_TITLE);
    assert.equal(seo.title, 'Fol drejtpërdrejt me Norën — NOVARIC® Media House');
    assert.equal(seo.description, NORA_SHARE_DESCRIPTION);
    assert.equal(
      seo.description,
      'Analistja e IA-së e NOVARIC® Media House — fol drejtpërdrejt me zë dhe video në shqip dhe anglisht. Talk live with Nora, NOVARIC®\'s interactive AI analyst.',
    );
    assert.equal(seo.image, NORA_SHARE_IMAGE);
    assert.equal(seo.image, 'https://media.novaric.al/og/nora-live-hub-v0.14-20261220.jpg');
    assert.equal(seo.imageType, NORA_SHARE_IMAGE_TYPE);
    assert.equal(seo.imageWidth, NORA_SHARE_IMAGE_WIDTH);
    assert.equal(seo.imageHeight, NORA_SHARE_IMAGE_HEIGHT);

    const html = applyOgToIndexHtml(read('index.html'), seo);
    assert.match(html, /<meta property="og:url" content="https:\/\/media\.novaric\.al\/nora" \/>/);
    assert.match(html, /<meta property="og:type" content="website" \/>/);
    assert.match(html, /<meta property="og:site_name" content="NOVARIC® Media House" \/>/);
    assert.match(html, /<meta property="og:title" content="Fol drejtpërdrejt me Norën — NOVARIC® Media House" \/>/);
    assert.match(html, /<meta property="og:description" content="Analistja e IA-së e NOVARIC® Media House — fol drejtpërdrejt me zë dhe video në shqip dhe anglisht\. Talk live with Nora, NOVARIC®'s interactive AI analyst\." \/>/);
    assert.match(html, /<meta property="og:image" content="https:\/\/media\.novaric\.al\/og\/nora-live-hub-v0\.14-20261220\.jpg" \/>/);
    assert.match(html, /<meta property="og:image:secure_url" content="https:\/\/media\.novaric\.al\/og\/nora-live-hub-v0\.14-20261220\.jpg" \/>/);
    assert.match(html, /<meta property="og:image:type" content="image\/jpeg" \/>/);
    assert.match(html, /<meta property="og:image:width" content="1200" \/>/);
    assert.match(html, /<meta property="og:image:height" content="630" \/>/);
    assert.match(html, /<meta property="og:image:alt" content="Fol drejtpërdrejt me Norën — NOVARIC® Media House" \/>/);
    assert.match(html, /<meta name="twitter:card" content="summary_large_image" \/>/);
    assert.match(html, /<meta name="twitter:title" content="Fol drejtpërdrejt me Norën — NOVARIC® Media House" \/>/);
    assert.match(html, /<meta name="twitter:description" content="Analistja e IA-së e NOVARIC® Media House — fol drejtpërdrejt me zë dhe video në shqip dhe anglisht\. Talk live with Nora, NOVARIC®'s interactive AI analyst\." \/>/);
    assert.match(html, /<meta name="twitter:image" content="https:\/\/media\.novaric\.al\/og\/nora-live-hub-v0\.14-20261220\.jpg" \/>/);
    assert.match(html, /<div id="root">/);
    assert.doesNotMatch(html, /og:site_name" content="NOVARIC® Lajme me IA"/);
  });

  it('serves the crawler shell for /nora and /nora/', () => {
    assert.equal(seoShellRelativePath('/nora', ''), 'nora/index.html');
    assert.equal(seoShellRelativePath('/nora/', ''), 'nora/index.html');
    assert.equal(seoShellRelativePath('/', '?page=noraAiProfile'), 'nora/index.html');
    assert.equal(seoShellRelativePath('/', ''), null);
    assert.match(read('scripts/writeOgShells.ts'), /noraSeo\(\)/);
    assert.match(read('nginx.conf'), /try_files \/nora\/index\.html \/index\.html;/);
  });

  it('keeps the framed sharing card at the published OG size', () => {
    const file = path.resolve(process.cwd(), 'public/og/nora-live-hub-v0.14-20261220.jpg');
    const bytes = fs.statSync(file).size;
    assert.ok(bytes < 300_000, `card is ${bytes} bytes`);
    assert.ok(bytes > 20_000);
    const header = fs.readFileSync(file);
    assert.equal(header[0], 0xff);
    assert.equal(header[1], 0xd8);
    const size = jpegSize(header);
    assert.equal(size.width, 1200);
    assert.equal(size.height, 630);
  });
});

function jpegSize(bytes: Buffer): { width: number; height: number } {
  let offset = 2;
  while (offset < bytes.length) {
    if (bytes[offset] !== 0xff) break;
    const marker = bytes[offset + 1];
    const length = bytes.readUInt16BE(offset + 2);
    if (marker >= 0xc0 && marker <= 0xc3) {
      return { height: bytes.readUInt16BE(offset + 5), width: bytes.readUInt16BE(offset + 7) };
    }
    offset += 2 + length;
  }
  throw new Error('JPEG size marker missing');
}
