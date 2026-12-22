import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  PRESS_RELEASE_ART180_PATH,
  PRESS_RELEASE_ART180_URL,
  routePressReleaseArt180FromLocation,
} from '../utils/pressReleaseArt180Navigation';
import {
  PRESS_RELEASE_ART180_DESCRIPTION,
  PRESS_RELEASE_ART180_TITLE,
  pressReleaseArt180Seo,
} from '../utils/routeSeo';
import { applyOgToIndexHtml } from '../utils/ogDocument';
import { seoShellRelativePath } from '../utils/seoShell';

const read = (relative: string) => fs.readFileSync(path.resolve(process.cwd(), relative), 'utf8');

describe('Article 180(1) press release clean URL', () => {
  it('opens from the clean path, trailing slash, and the old query', () => {
    assert.equal(PRESS_RELEASE_ART180_PATH, '/njoftime-shtypi/pushimi-neni-180-novaric-shkoder');
    assert.equal(PRESS_RELEASE_ART180_URL, 'https://media.novaric.al/njoftime-shtypi/pushimi-neni-180-novaric-shkoder');
    assert.deepEqual(routePressReleaseArt180FromLocation(PRESS_RELEASE_ART180_PATH, ''), { page: 'pressReleaseNovaricArt180' });
    assert.deepEqual(routePressReleaseArt180FromLocation(`${PRESS_RELEASE_ART180_PATH}/`, ''), { page: 'pressReleaseNovaricArt180' });
    assert.deepEqual(routePressReleaseArt180FromLocation('/', '?page=pressReleaseNovaricArt180'), { page: 'pressReleaseNovaricArt180' });
    assert.equal(routePressReleaseArt180FromLocation('/nora', ''), null);
    assert.equal(routePressReleaseArt180FromLocation('/', '?page=newsList'), null);
    assert.equal(routePressReleaseArt180FromLocation('/zgjedhjet-vendore-2027/shkoder', ''), null);
  });

  it('publishes article metadata for the clean URL', () => {
    const seo = pressReleaseArt180Seo();
    assert.equal(
      PRESS_RELEASE_ART180_TITLE,
      'Gjykata e Shkodrës pushon akuzën për «Fshehje të të ardhurave» (neni 180/1) ndaj Dr Alban Gj. THIKA dhe NOVARIC® Sh.A. – NOVARIC® Lajme me IA',
    );
    assert.match(PRESS_RELEASE_ART180_DESCRIPTION, /806 \(2687\) \/ 51-2026-2687/);
    assert.match(PRESS_RELEASE_ART180_DESCRIPTION, /22\.06\.2026/);
    assert.match(PRESS_RELEASE_ART180_DESCRIPTION, /formë të prerë/);
    assert.equal(seo.url, PRESS_RELEASE_ART180_URL);
    assert.equal(seo.type, 'article');
    const ld = seo.jsonLd as { '@type': string; url: string; mainEntityOfPage: string };
    assert.equal(ld['@type'], 'NewsArticle');
    assert.equal(ld.url, PRESS_RELEASE_ART180_URL);
    assert.equal(ld.mainEntityOfPage, PRESS_RELEASE_ART180_URL);

    const shell = applyOgToIndexHtml('<html lang="sq"><head><meta charset="UTF-8"></head><body><div id="root"></div></body></html>', seo);
    assert.match(shell, /<title>Gjykata e Shkodrës pushon akuzën për «Fshehje të të ardhurave» \(neni 180\/1\) ndaj Dr Alban Gj\. THIKA dhe NOVARIC® Sh\.A\. – NOVARIC® Lajme me IA<\/title>/);
    assert.match(shell, /<link rel="canonical" href="https:\/\/media\.novaric\.al\/njoftime-shtypi\/pushimi-neni-180-novaric-shkoder" \/>/);
    assert.match(shell, /<meta property="og:type" content="article" \/>/);
    assert.match(shell, /<meta property="og:url" content="https:\/\/media\.novaric\.al\/njoftime-shtypi\/pushimi-neni-180-novaric-shkoder" \/>/);
    assert.match(shell, /<meta name="twitter:card" content="summary_large_image" \/>/);
    assert.match(shell, /"@type":"NewsArticle"/);
    assert.doesNotMatch(shell, /page=pressReleaseNovaricArt180/);
  });

  it('wires the clean path through the SPA, servers, sitemap, and shell writer', () => {
    assert.equal(seoShellRelativePath(PRESS_RELEASE_ART180_PATH, ''), 'njoftime-shtypi/pushimi-neni-180-novaric-shkoder/index.html');
    assert.equal(seoShellRelativePath(`${PRESS_RELEASE_ART180_PATH}/`, ''), 'njoftime-shtypi/pushimi-neni-180-novaric-shkoder/index.html');
    assert.equal(seoShellRelativePath('/', '?page=pressReleaseNovaricArt180'), 'njoftime-shtypi/pushimi-neni-180-novaric-shkoder/index.html');
    assert.equal(seoShellRelativePath('/nora', ''), 'nora/index.html');
    assert.equal(seoShellRelativePath('/zgjedhjet-vendore-2027/shkoder', ''), null);

    const server = read('server.ts');
    assert.match(server, /page === 'pressReleaseNovaricArt180'/);
    assert.match(server, /res\.redirect\(301, '\/njoftime-shtypi\/pushimi-neni-180-novaric-shkoder'\)/);
    assert.match(server, /res\.redirect\(301, '\/metodologjia'\)/);

    const nginx = read('nginx.conf');
    assert.match(nginx, /\$arg_page = pressReleaseNovaricArt180/);
    assert.match(nginx, /return 301 \/njoftime-shtypi\/pushimi-neni-180-novaric-shkoder;/);
    assert.match(nginx, /location = \/njoftime-shtypi\/pushimi-neni-180-novaric-shkoder \{/);
    assert.match(nginx, /location = \/nora \{/);
    assert.match(nginx, /return 301 \/metodologjia;/);

    const app = read('App.tsx');
    assert.match(app, /routePressReleaseArt180FromLocation/);
    assert.match(app, /PRESS_RELEASE_ART180_PATH/);
    assert.match(app, /history\.replaceState\(\{ page: 'pressReleaseNovaricArt180' \}, '', PRESS_RELEASE_ART180_PATH\)/);
    assert.match(app, /pushState\(\{ page: 'pressReleaseNovaricArt180' \}, '', PRESS_RELEASE_ART180_PATH\)/);

    assert.match(read('sitemap.xml'), /https:\/\/media\.novaric\.al\/njoftime-shtypi\/pushimi-neni-180-novaric-shkoder/);
    assert.doesNotMatch(read('sitemap.xml'), /page=pressReleaseNovaricArt180/);
    assert.match(read('llms.txt'), /https:\/\/media\.novaric\.al\/njoftime-shtypi\/pushimi-neni-180-novaric-shkoder/);
    assert.match(read('scripts/writeOgShells.ts'), /njoftime-shtypi\/pushimi-neni-180-novaric-shkoder|pressReleaseArt180Seo/);
    assert.match(read('components/PressReleaseNovaricArt180Page.tsx'), /PRESS_RELEASE_ART180_URL/);
    assert.doesNotMatch(read('components/PressReleaseNovaricArt180Page.tsx'), /page=pressReleaseNovaricArt180/);
    assert.match(read('components/CorporatePositionStatement.tsx'), /PRESS_RELEASE_ART180_PATH/);
    assert.match(read('components/PressConferencesPage.tsx'), /PRESS_RELEASE_ART180_PATH/);
    assert.match(read('components/SitemapPage.tsx'), /PRESS_RELEASE_ART180_PATH/);
  });
});
