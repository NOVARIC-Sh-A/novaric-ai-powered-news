import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  PARAGON_SHKODER_2027_PATH,
  PARAGON_SHKODER_2027_URL,
  isParagonShkoder2027CanonicalLocation,
  routeParagonShkoder2027FromLocation,
} from '../utils/paragonShkoder2027Navigation';
import {
  PARAGON_SHKODER_2027_DESCRIPTION,
  PARAGON_SHKODER_2027_TITLE,
  paragonShkoder2027Seo,
} from '../utils/routeSeo';
import { applyOgToIndexHtml } from '../utils/ogDocument';
import { seoShellRelativePath } from '../utils/seoShell';

const read = (relative: string) => fs.readFileSync(path.resolve(process.cwd(), relative), 'utf8');

describe('PARAGON® Shkodër 2027 clean URL', () => {
  it('opens from the clean path, trailing slash, old query, and typed legacy paths', () => {
    assert.equal(PARAGON_SHKODER_2027_PATH, '/paragon-shkoder-2027');
    assert.equal(PARAGON_SHKODER_2027_URL, 'https://media.novaric.al/paragon-shkoder-2027');
    assert.deepEqual(routeParagonShkoder2027FromLocation(PARAGON_SHKODER_2027_PATH, ''), { page: 'paragonShkoder2027' });
    assert.deepEqual(routeParagonShkoder2027FromLocation(`${PARAGON_SHKODER_2027_PATH}/`, ''), { page: 'paragonShkoder2027' });
    assert.deepEqual(routeParagonShkoder2027FromLocation('/', '?page=paragonShkoder2027'), { page: 'paragonShkoder2027' });
    assert.deepEqual(routeParagonShkoder2027FromLocation('/paragonShkoder2027', ''), { page: 'paragonShkoder2027' });
    assert.deepEqual(routeParagonShkoder2027FromLocation('/paragonShkoder2027/', ''), { page: 'paragonShkoder2027' });
    assert.deepEqual(routeParagonShkoder2027FromLocation('/zgjedhjet-vendore-2027/shkoder', ''), { page: 'paragonShkoder2027' });
    assert.equal(isParagonShkoder2027CanonicalLocation(PARAGON_SHKODER_2027_PATH, ''), true);
    assert.equal(isParagonShkoder2027CanonicalLocation('/', '?page=paragonShkoder2027'), false);
    assert.equal(routeParagonShkoder2027FromLocation('/nora', ''), null);
    assert.equal(routeParagonShkoder2027FromLocation('/', '?page=newsList'), null);
    assert.equal(routeParagonShkoder2027FromLocation('/', '?page=paragonLiterature'), null);
    assert.equal(routeParagonShkoder2027FromLocation('/novaric-showcase', ''), null);
    assert.equal(routeParagonShkoder2027FromLocation(PARAGON_SHKODER_2027_PATH, '?page=paragonH01'), null);
  });

  it('publishes metadata for the clean URL without query characters', () => {
    const seo = paragonShkoder2027Seo();
    assert.equal(PARAGON_SHKODER_2027_TITLE, 'NOVARIC® PARAGON® — Shkodër 2027: Beyond the Status Quo');
    assert.match(PARAGON_SHKODER_2027_DESCRIPTION, /Bashkisë Shkodër/);
    assert.equal(seo.url, PARAGON_SHKODER_2027_URL);
    assert.equal(seo.type, 'website');
    assert.doesNotMatch(seo.url, /[?=]/);

    const shell = applyOgToIndexHtml('<html lang="sq"><head><meta charset="UTF-8"></head><body><div id="root"></div></body></html>', seo);
    assert.match(shell, /<title>NOVARIC® PARAGON® — Shkodër 2027: Beyond the Status Quo<\/title>/);
    assert.match(shell, /<link rel="canonical" href="https:\/\/media\.novaric\.al\/paragon-shkoder-2027" \/>/);
    assert.match(shell, /<meta property="og:type" content="website" \/>/);
    assert.match(shell, /<meta property="og:url" content="https:\/\/media\.novaric\.al\/paragon-shkoder-2027" \/>/);
    assert.match(shell, /<meta name="twitter:card" content="summary_large_image" \/>/);
    assert.doesNotMatch(shell, /page=paragonShkoder2027/);
  });

  it('wires the clean path through the SPA, servers, sitemap, and shell writer', () => {
    assert.equal(seoShellRelativePath(PARAGON_SHKODER_2027_PATH, ''), 'paragon-shkoder-2027/index.html');
    assert.equal(seoShellRelativePath(`${PARAGON_SHKODER_2027_PATH}/`, ''), 'paragon-shkoder-2027/index.html');
    assert.equal(seoShellRelativePath('/', '?page=paragonShkoder2027'), 'paragon-shkoder-2027/index.html');
    assert.equal(seoShellRelativePath('/nora', ''), 'nora/index.html');
    assert.equal(seoShellRelativePath('/novaric-showcase', ''), 'novaric-showcase/index.html');
    assert.equal(seoShellRelativePath('/zgjedhjet-vendore-2027/shkoder', ''), null);

    const server = read('server.ts');
    assert.match(server, /page === 'paragonShkoder2027'/);
    assert.match(server, /res\.redirect\(301, '\/paragon-shkoder-2027'\)/);
    assert.match(server, /pathOnly === '\/paragonShkoder2027'/);
    assert.match(server, /res\.redirect\(301, '\/novaric-showcase'\)/);

    const nginx = read('nginx.conf');
    assert.match(nginx, /\$arg_page = paragonShkoder2027/);
    assert.match(nginx, /return 301 \/paragon-shkoder-2027;/);
    assert.match(nginx, /location = \/paragon-shkoder-2027 \{/);
    assert.match(nginx, /location = \/paragon-shkoder-2027\/ \{/);
    assert.match(nginx, /location = \/paragonShkoder2027 \{/);
    assert.match(nginx, /return 301 \/novaric-showcase;/);

    const app = read('App.tsx');
    assert.match(app, /routeParagonShkoder2027FromLocation/);
    assert.match(app, /PARAGON_SHKODER_2027_PATH/);
    assert.match(app, /history\.replaceState\(\{ page: 'paragonShkoder2027' \}, '', PARAGON_SHKODER_2027_PATH\)/);
    assert.match(app, /pushState\(\{ page: 'paragonShkoder2027' \}, '', PARAGON_SHKODER_2027_PATH\)/);
    assert.match(app, /newPath = `\/\?\$\{params\.toString\(\)\}`/);
    assert.match(app, /currentPage === 'paragonShkoder2027'|case 'paragonShkoder2027'/);
    assert.match(app, /ParagonShkoder2027Page/);

    assert.match(read('sitemap.xml'), /https:\/\/media\.novaric\.al\/paragon-shkoder-2027/);
    assert.doesNotMatch(read('sitemap.xml'), /page=paragonShkoder2027/);
    assert.match(read('llms.txt'), /https:\/\/media\.novaric\.al\/paragon-shkoder-2027/);
    assert.match(read('scripts/writeOgShells.ts'), /paragon-shkoder-2027|paragonShkoder2027Seo/);
    assert.match(read('data/paragonMethodologyV1Data.ts'), /route: '\/paragon-shkoder-2027'/);
    assert.doesNotMatch(read('data/paragonMethodologyV1Data.ts'), /page=paragonShkoder2027/);
    assert.match(read('components/ParagonHabitatDetailPage.tsx'), /href="\/paragon-shkoder-2027"/);
    assert.doesNotMatch(read('components/ParagonHabitatDetailPage.tsx'), /page=paragonShkoder2027/);
    assert.match(read('components/ParagonLayerBDShell.tsx'), /href="\/paragon-shkoder-2027"/);
    assert.doesNotMatch(read('components/ParagonLayerBDShell.tsx'), /page=paragonShkoder2027/);
    assert.match(read('components/SitemapPage.tsx'), /PARAGON_SHKODER_2027_PATH/);
    assert.match(read('components/LeftSidebar.tsx'), /paragonShkoder2027/);
  });
});
