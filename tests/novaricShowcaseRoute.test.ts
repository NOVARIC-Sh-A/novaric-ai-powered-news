import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  NOVARIC_SHOWCASE_PATH,
  NOVARIC_SHOWCASE_URL,
  routeNovaricShowcaseFromLocation,
} from '../utils/novaricShowcaseNavigation';
import {
  NOVARIC_SHOWCASE_DESCRIPTION,
  NOVARIC_SHOWCASE_TITLE,
  novaricShowcaseSeo,
} from '../utils/routeSeo';
import { applyOgToIndexHtml } from '../utils/ogDocument';
import { seoShellRelativePath } from '../utils/seoShell';

const read = (relative: string) => fs.readFileSync(path.resolve(process.cwd(), relative), 'utf8');

describe('NOVARIC Showcase clean URL', () => {
  it('opens from the clean path, trailing slash, and the old query', () => {
    assert.equal(NOVARIC_SHOWCASE_PATH, '/novaric-showcase');
    assert.equal(NOVARIC_SHOWCASE_URL, 'https://media.novaric.al/novaric-showcase');
    assert.deepEqual(routeNovaricShowcaseFromLocation(NOVARIC_SHOWCASE_PATH, ''), { page: 'novaricShowcase' });
    assert.deepEqual(routeNovaricShowcaseFromLocation(`${NOVARIC_SHOWCASE_PATH}/`, ''), { page: 'novaricShowcase' });
    assert.deepEqual(routeNovaricShowcaseFromLocation('/', '?page=novaricShowcase'), { page: 'novaricShowcase' });
    assert.equal(routeNovaricShowcaseFromLocation('/nora', ''), null);
    assert.equal(routeNovaricShowcaseFromLocation('/', '?page=newsList'), null);
    assert.equal(routeNovaricShowcaseFromLocation('/metodologjia', ''), null);
    assert.equal(routeNovaricShowcaseFromLocation('/', '?page=paragonLiterature'), null);
  });

  it('publishes Albanian-first metadata for the clean URL', () => {
    const seo = novaricShowcaseSeo();
    assert.equal(
      NOVARIC_SHOWCASE_TITLE,
      'NOVARIC® Showcase — Media me AI, Inteligjenca e Tregut & Modernizimi i Biznesit',
    );
    assert.match(NOVARIC_SHOWCASE_DESCRIPTION, /QKB/);
    assert.match(NOVARIC_SHOWCASE_DESCRIPTION, /Shkodër/);
    assert.equal(seo.url, NOVARIC_SHOWCASE_URL);
    assert.equal(seo.type, 'website');

    const shell = applyOgToIndexHtml('<html lang="sq"><head><meta charset="UTF-8"></head><body><div id="root"></div></body></html>', seo);
    assert.match(shell, /<title>NOVARIC® Showcase — Media me AI, Inteligjenca e Tregut &amp; Modernizimi i Biznesit<\/title>/);
    assert.match(shell, /<link rel="canonical" href="https:\/\/media\.novaric\.al\/novaric-showcase" \/>/);
    assert.match(shell, /<meta property="og:type" content="website" \/>/);
    assert.match(shell, /<meta property="og:url" content="https:\/\/media\.novaric\.al\/novaric-showcase" \/>/);
    assert.match(shell, /<meta name="twitter:card" content="summary_large_image" \/>/);
    assert.doesNotMatch(shell, /page=novaricShowcase/);
  });

  it('wires the clean path through the SPA, servers, sitemap, and shell writer', () => {
    assert.equal(seoShellRelativePath(NOVARIC_SHOWCASE_PATH, ''), 'novaric-showcase/index.html');
    assert.equal(seoShellRelativePath(`${NOVARIC_SHOWCASE_PATH}/`, ''), 'novaric-showcase/index.html');
    assert.equal(seoShellRelativePath('/', '?page=novaricShowcase'), 'novaric-showcase/index.html');
    assert.equal(seoShellRelativePath('/nora', ''), 'nora/index.html');
    assert.equal(seoShellRelativePath('/metodologjia', ''), 'metodologjia/index.html');
    assert.equal(seoShellRelativePath('/njoftime-shtypi/pushimi-neni-180-novaric-shkoder', ''), 'njoftime-shtypi/pushimi-neni-180-novaric-shkoder/index.html');

    const server = read('server.ts');
    assert.match(server, /page === 'novaricShowcase'/);
    assert.match(server, /res\.redirect\(301, '\/novaric-showcase'\)/);
    assert.match(server, /res\.redirect\(301, '\/metodologjia'\)/);
    assert.match(server, /res\.redirect\(301, '\/njoftime-shtypi\/pushimi-neni-180-novaric-shkoder'\)/);

    const nginx = read('nginx.conf');
    assert.match(nginx, /\$arg_page = novaricShowcase/);
    assert.match(nginx, /return 301 \/novaric-showcase;/);
    assert.match(nginx, /location = \/novaric-showcase \{/);
    assert.match(nginx, /location = \/novaric-showcase\/ \{/);
    assert.match(nginx, /location = \/nora \{/);
    assert.match(nginx, /return 301 \/metodologjia;/);

    const app = read('App.tsx');
    assert.match(app, /routeNovaricShowcaseFromLocation/);
    assert.match(app, /NOVARIC_SHOWCASE_PATH/);
    assert.match(app, /history\.replaceState\(\{ page: 'novaricShowcase' \}, '', NOVARIC_SHOWCASE_PATH\)/);
    assert.match(app, /pushState\(\{ page: 'novaricShowcase' \}, '', NOVARIC_SHOWCASE_PATH\)/);
    assert.match(app, /currentPage === 'novaricShowcase'/);
    assert.match(app, /NovaricShowcasePage/);

    assert.match(read('sitemap.xml'), /https:\/\/media\.novaric\.al\/novaric-showcase/);
    assert.doesNotMatch(read('sitemap.xml'), /page=novaricShowcase/);
    assert.match(read('llms.txt'), /https:\/\/media\.novaric\.al\/novaric-showcase/);
    assert.match(read('scripts/writeOgShells.ts'), /novaric-showcase|novaricShowcaseSeo/);
    assert.match(read('components/NovaricShowcasePage.tsx'), /https:\/\/media\.novaric\.al\/novaric-showcase/);
    assert.match(read('components/LeftSidebar.tsx'), /novaricShowcase/);
    assert.match(read('components/SitemapPage.tsx'), /NOVARIC_SHOWCASE_PATH/);
    assert.match(read('package.json'), /"recharts"/);
    assert.match(read('package.json'), /"qrcode"/);
    assert.match(read('package.json'), /"@types\/qrcode"/);
  });
});
