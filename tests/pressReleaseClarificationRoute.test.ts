import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  PRESS_RELEASE_CLARIFICATION_PATH,
  PRESS_RELEASE_CLARIFICATION_URL,
  routePressReleaseClarificationFromLocation,
} from '../utils/pressReleaseClarificationNavigation';
import {
  PRESS_RELEASE_CLARIFICATION_DESCRIPTION,
  PRESS_RELEASE_CLARIFICATION_HEADLINE,
  PRESS_RELEASE_CLARIFICATION_TITLE,
  pressReleaseClarificationSeo,
} from '../utils/routeSeo';
import { applyOgToIndexHtml } from '../utils/ogDocument';
import { seoShellRelativePath } from '../utils/seoShell';

const read = (relative: string) => fs.readFileSync(path.resolve(process.cwd(), relative), 'utf8');

describe('27 December 2026 public clarification press release clean URL', () => {
  it('opens from the clean path, trailing slash, and the query alias', () => {
    assert.equal(PRESS_RELEASE_CLARIFICATION_PATH, '/njoftime-shtypi/sqarim-publik-vizat-tarifat-rimbursimet');
    assert.equal(PRESS_RELEASE_CLARIFICATION_URL, 'https://media.novaric.al/njoftime-shtypi/sqarim-publik-vizat-tarifat-rimbursimet');
    assert.deepEqual(routePressReleaseClarificationFromLocation(PRESS_RELEASE_CLARIFICATION_PATH, ''), { page: 'pressReleaseNovaricClarification' });
    assert.deepEqual(routePressReleaseClarificationFromLocation(`${PRESS_RELEASE_CLARIFICATION_PATH}/`, ''), { page: 'pressReleaseNovaricClarification' });
    assert.deepEqual(routePressReleaseClarificationFromLocation('/', '?page=pressReleaseNovaricClarification'), { page: 'pressReleaseNovaricClarification' });
    assert.equal(routePressReleaseClarificationFromLocation('/nora', ''), null);
    assert.equal(routePressReleaseClarificationFromLocation('/', '?page=newsList'), null);
    assert.equal(routePressReleaseClarificationFromLocation('/njoftime-shtypi/pushimi-neni-180-novaric-shkoder', ''), null);
  });

  it('publishes bilingual article metadata for the clean URL', () => {
    const seo = pressReleaseClarificationSeo();
    assert.equal(
      PRESS_RELEASE_CLARIFICATION_TITLE,
      'Public Clarification on Visa Outcomes, Service Fees and Refund Requests – NOVARIC® Lajme me IA',
    );
    assert.equal(PRESS_RELEASE_CLARIFICATION_HEADLINE, 'Public Clarification on Visa Outcomes, Service Fees and Refund Requests');
    assert.match(PRESS_RELEASE_CLARIFICATION_DESCRIPTION, /does not guarantee visa outcomes/);
    assert.match(PRESS_RELEASE_CLARIFICATION_DESCRIPTION, /NOVARIC® Academy tuition/);
    assert.match(PRESS_RELEASE_CLARIFICATION_DESCRIPTION, /refund requests are reviewed on their merits/);
    assert.equal(seo.url, PRESS_RELEASE_CLARIFICATION_URL);
    assert.equal(seo.type, 'article');
    const ld = seo.jsonLd as {
      '@type': string;
      url: string;
      mainEntityOfPage: string;
      alternativeHeadline: string;
      inLanguage: string[];
      datePublished: string;
    };
    assert.equal(ld['@type'], 'NewsArticle');
    assert.equal(ld.url, PRESS_RELEASE_CLARIFICATION_URL);
    assert.equal(ld.mainEntityOfPage, PRESS_RELEASE_CLARIFICATION_URL);
    assert.equal(ld.alternativeHeadline, 'Sqarim publik për rezultatet e vizave, tarifat e shërbimit dhe kërkesat për rimbursim');
    assert.deepEqual(ld.inLanguage, ['en', 'sq']);
    assert.equal(ld.datePublished, '2026-12-27');

    const shell = applyOgToIndexHtml('<html lang="sq"><head><meta charset="UTF-8"></head><body><div id="root"></div></body></html>', seo);
    assert.match(shell, /<title>Public Clarification on Visa Outcomes, Service Fees and Refund Requests – NOVARIC® Lajme me IA<\/title>/);
    assert.match(shell, /<link rel="canonical" href="https:\/\/media\.novaric\.al\/njoftime-shtypi\/sqarim-publik-vizat-tarifat-rimbursimet" \/>/);
    assert.match(shell, /<meta property="og:type" content="article" \/>/);
    assert.match(shell, /<meta property="og:url" content="https:\/\/media\.novaric\.al\/njoftime-shtypi\/sqarim-publik-vizat-tarifat-rimbursimet" \/>/);
    assert.match(shell, /<meta name="twitter:card" content="summary_large_image" \/>/);
    assert.match(shell, /"@type":"NewsArticle"/);
    assert.doesNotMatch(shell, /page=pressReleaseNovaricClarification/);
  });

  it('wires the clean path through the SPA, servers, sitemap, and shell writer', () => {
    assert.equal(seoShellRelativePath(PRESS_RELEASE_CLARIFICATION_PATH, ''), 'njoftime-shtypi/sqarim-publik-vizat-tarifat-rimbursimet/index.html');
    assert.equal(seoShellRelativePath(`${PRESS_RELEASE_CLARIFICATION_PATH}/`, ''), 'njoftime-shtypi/sqarim-publik-vizat-tarifat-rimbursimet/index.html');
    assert.equal(seoShellRelativePath('/', '?page=pressReleaseNovaricClarification'), 'njoftime-shtypi/sqarim-publik-vizat-tarifat-rimbursimet/index.html');
    assert.equal(seoShellRelativePath('/nora', ''), 'nora/index.html');
    assert.equal(seoShellRelativePath('/njoftime-shtypi/pushimi-neni-180-novaric-shkoder', ''), 'njoftime-shtypi/pushimi-neni-180-novaric-shkoder/index.html');

    const server = read('server.ts');
    assert.match(server, /page === 'pressReleaseNovaricClarification'/);
    assert.match(server, /res\.redirect\(301, '\/njoftime-shtypi\/sqarim-publik-vizat-tarifat-rimbursimet'\)/);
    assert.match(server, /res\.redirect\(301, '\/njoftime-shtypi\/pushimi-neni-180-novaric-shkoder'\)/);

    const nginx = read('nginx.conf');
    assert.match(nginx, /\$arg_page = pressReleaseNovaricClarification/);
    assert.match(nginx, /return 301 \/njoftime-shtypi\/sqarim-publik-vizat-tarifat-rimbursimet;/);
    assert.match(nginx, /location = \/njoftime-shtypi\/sqarim-publik-vizat-tarifat-rimbursimet \{/);
    assert.match(nginx, /location = \/njoftime-shtypi\/sqarim-publik-vizat-tarifat-rimbursimet\/ \{/);

    const app = read('App.tsx');
    assert.match(app, /routePressReleaseClarificationFromLocation/);
    assert.match(app, /PRESS_RELEASE_CLARIFICATION_PATH/);
    assert.match(app, /history\.replaceState\(\{ page: 'pressReleaseNovaricClarification' \}, '', PRESS_RELEASE_CLARIFICATION_PATH\)/);
    assert.match(app, /pushState\(\{ page: 'pressReleaseNovaricClarification' \}, '', PRESS_RELEASE_CLARIFICATION_PATH\)/);

    assert.match(read('sitemap.xml'), /https:\/\/media\.novaric\.al\/njoftime-shtypi\/sqarim-publik-vizat-tarifat-rimbursimet/);
    assert.doesNotMatch(read('sitemap.xml'), /page=pressReleaseNovaricClarification/);
    assert.match(read('llms.txt'), /https:\/\/media\.novaric\.al\/njoftime-shtypi\/sqarim-publik-vizat-tarifat-rimbursimet/);
    assert.match(read('scripts/writeOgShells.ts'), /njoftime-shtypi\/sqarim-publik-vizat-tarifat-rimbursimet|pressReleaseClarificationSeo/);
    assert.match(read('components/PressReleaseNovaricClarificationPage.tsx'), /PRESS_RELEASE_CLARIFICATION_URL/);
    assert.doesNotMatch(read('components/PressReleaseNovaricClarificationPage.tsx'), /page=pressReleaseNovaricClarification/);
    assert.match(read('components/PressConferencesPage.tsx'), /PRESS_RELEASE_CLARIFICATION_PATH/);
    assert.match(read('components/SitemapPage.tsx'), /PRESS_RELEASE_CLARIFICATION_PATH/);
    assert.match(read('components/LeftSidebar.tsx'), /pressReleaseNovaricClarification/);
  });

  it('preserves the approved English and Albanian wording, governance links, and media contact', () => {
    const page = read('components/PressReleaseNovaricClarificationPage.tsx');
    assert.match(page, /Public Clarification on Visa Outcomes, Service Fees and Refund Requests/);
    assert.match(page, /Sqarim publik për rezultatet e vizave, tarifat e shërbimit dhe kërkesat për rimbursim/);
    assert.match(page, /NOVARIC<sup>®<\/sup>/);
    assert.match(page, /does not guarantee visa results or outcomes/);
    assert.match(page, /nuk garanton rezultatet e vizave/);
    assert.match(page, /reviewed on its merits/);
    assert.match(page, /shqyrtohet sipas themelit të saj/);
    assert.match(page, /Editorial transparency note:/);
    assert.match(page, /Shënim i transparencës editoriale:/);
    assert.match(page, /official boilerplate/);
    assert.match(page, /teksti zyrtar përshkrues/);
    assert.match(page, /mailto:press@novaric\.eu/);
    assert.match(page, /https:\/\/novaric\.eu\/en\/press\//);
    assert.match(page, /https:\/\/novaric\.eu\/en\/governance\//);
    assert.match(page, /https:\/\/novaric\.eu\/en\/governance\/service-terms\//);
    assert.match(page, /https:\/\/novaric\.eu\/en\/governance\/client-candidate-protection\//);
    assert.match(page, /https:\/\/novaric\.eu\/en\/governance\/complaints\//);
    assert.match(page, /https:\/\/novaric\.eu\/en\/governance\/partner-code-of-conduct\//);
    assert.match(page, /ENGLISH/);
    assert.match(page, /SHQIP/);
    assert.match(page, /useState<PressReleaseLang>\('en'\)/);
  });
});
