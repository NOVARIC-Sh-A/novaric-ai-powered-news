import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  PINNED_EDITORIAL_NEWS,
  creditSegments,
  findEditorialArticle,
  retainEditorialArticles,
  supplementalEnglishBody,
  supplementalEnglishTitle,
  urlSegments,
} from '../services/editorialNews';
import { isWithinArchiveWindow, isWithinLatestWindow } from '../utils/dateWindowUtils';
import { newsArticleSeo } from '../utils/routeSeo';
import { balanceTitlesPerSource } from '../utils/newsBalancingUtils';
import { BreakingNewsArticle } from '../types';

const ARTICLE_ID = 'bsi-gjermania-keshillon-kalim-te-shpejte-ne-kriptografi-post-kuantike';
const SQ_TITLE = 'BSI e Gjermanisë këshillon kalim të shpejtë në kriptografi post-kuantike';
const EN_TITLE = "Germany's BSI advises a swift move to post-quantum cryptography";

const ME_ARTICLE_ID = 'mali-i-zi-euro-modeli-paga-minimale-kontributet';
const ME_SQ_TITLE = 'Euro Modeli në Mal të Zi: paga minimale neto 1.000–1.400 €, ligji për kontributet kthehet në Kuvend';
const ME_EN_TITLE = "Montenegro's Euro Model: €1,000–€1,400 net minimum wage, contributions law returned to Parliament";
const ME_SOURCE_ME = 'https://www.sluzbenilist.me/registri?type=0&year=2026';
const ME_SOURCE_EN = 'https://translate.google.com/translate?sl=auto&tl=en&u=https%3A%2F%2Fwww.sluzbenilist.me%2Fregistri%3Ftype%3D0%26year%3D2026';

function wire(partial: Partial<BreakingNewsArticle> & Pick<BreakingNewsArticle, 'id' | 'title'>): BreakingNewsArticle {
  return {
    content: partial.content || 'wire',
    publishedDate: '2026-12-05T08:00:00.000Z',
    sourceName: 'BBC News',
    sourceType: 'international',
    severity: 'medium',
    isHighlyRelevantCurrentDevelopment: false,
    newsAuthenticity: 'MOSTLY_ACCURATE',
    sourceReliability: 'HIGH_REPUTATION',
    ...partial,
  };
}

function pinnedById(id: string): BreakingNewsArticle {
  const article = PINNED_EDITORIAL_NEWS.find((item) => item.id === id);
  assert.ok(article, `missing pinned article ${id}`);
  return article;
}

describe('pinned BSI editorial article', () => {
  const article = pinnedById(ARTICLE_ID);

  it('keeps the approved headlines and both language texts', () => {
    assert.equal(PINNED_EDITORIAL_NEWS.length, 3);
    assert.equal(article.id, ARTICLE_ID);
    assert.equal(article.title, SQ_TITLE);
    assert.equal(article.title_sq, SQ_TITLE);
    assert.equal(article.title_en, EN_TITLE);
    assert.equal(article.content, article.content_sq);
    assert.match(article.content_sq || '', /^Lead\. Zyra Federale Gjermane për Sigurinë në Teknologjinë e Informacionit \(BSI\)/);
    assert.match(article.content_en || '', /^Lead\. Germany.s Federal Office for Information Security \(BSI\)/);
    assert.match(article.content_sq || '', /Çfarë tha BSI/);
    assert.match(article.content_en || '', /What the BSI said/);
    assert.match(article.content_sq || '', /https:\/\/www\.bsi\.bund\.de\/DE\/Service-Navi\/Presse\/Pressemitteilungen\/Presse2026\/261203_Umstieg_quantensichere_Kryptografie\.html/);
    assert.match(article.content_en || '', /The English sources list is the same as in the Albanian section above\.$/);
    assert.equal((article.content_sq || '').includes('NOVARIC®'), true);
    assert.equal((article.content_en || '').includes('NOVARIC®'), true);
    assert.equal((article.content_sq || '').includes('**'), false);
    assert.equal((article.content_en || '').includes('## '), false);
    assert.equal((article.content_sq || '').includes('Foto arkivi'), false);
    assert.equal((article.content_en || '').includes('Foto arkivi'), false);
    assert.equal(article.sourceName, 'NOVARIC® AI-Powered News');
    assert.equal(article.shkoderNewsCategory, 'Teknologji');
    assert.equal(article.publishedAt, '2026-12-05T08:26:00.000Z');
  });

  it('shows the archive photo credit and links the Commons source', () => {
    const credit = article.imageCredit;
    assert.equal(
      credit?.text,
      'Foto arkivi: ndërtesa Bonnanova, Bonn, 2013 (atëherë Telekom; BSI nga 2021) — Leit / Wikimedia Commons, CC BY-SA 4.0.'
    );
    const segments = creditSegments(credit);
    const link = segments.find((segment) => segment.href);
    assert.equal(link?.text, 'Wikimedia Commons');
    assert.equal(link?.href, 'https://commons.wikimedia.org/wiki/File:Bad_Godesberg_Godesberger_Allee_83%E2%80%9391.jpg');
    assert.equal(segments.map((segment) => segment.text).join(''), credit?.text);
    assert.equal(creditSegments(undefined).length, 0);
    assert.equal(fs.existsSync(path.resolve(process.cwd(), 'public/news/bonnanova-bonn-2013.jpg')), true);
    assert.equal(
      newsArticleSeo(article)?.image,
      'https://media.novaric.al/news/bonnanova-bonn-2013.jpg'
    );
  });

  it('puts the article back when a feed sync drops it or collides on the headline', () => {
    const restored = retainEditorialArticles([
      wire({ id: 'rss-other', title: 'Another story', publishedAt: '2026-12-05T10:00:00.000Z' }),
    ]);
    assert.equal(restored.some((item) => item.id === ARTICLE_ID), true);

    const collided = retainEditorialArticles([
      wire({ id: 'rss-collision', title: SQ_TITLE, content: 'A shorter wire copy.', publishedAt: '2026-12-05T12:00:00.000Z' }),
    ]);
    assert.equal(collided.filter((item) => item.title === SQ_TITLE).length, 1);
    assert.equal(collided.find((item) => item.title === SQ_TITLE)?.id, ARTICLE_ID);
    assert.match(String(collided.find((item) => item.id === ARTICLE_ID)?.content_sq), /Zyra Federale Gjermane/);
  });

  it('stays in the article list outside the latest-news window and after per-source balancing', () => {
    const later = '2026-12-20T12:00:00.000Z';
    assert.equal(isWithinLatestWindow(article.publishedAt || '', later), false);
    assert.equal(isWithinArchiveWindow(article.publishedAt || '', later), true);
    const balanced = balanceTitlesPerSource([
      wire({ id: 'a', title: 'One', sourceName: 'NOVARIC® AI-Powered News' }),
      wire({ id: 'b', title: 'Two', sourceName: 'NOVARIC® AI-Powered News' }),
      wire({ id: 'c', title: 'Three', sourceName: 'NOVARIC® AI-Powered News' }),
      wire({ id: 'd', title: 'Four', sourceName: 'NOVARIC® AI-Powered News' }),
    ], 3);
    assert.equal(balanced.some((item) => item.id === ARTICLE_ID), false);
    const kept = retainEditorialArticles(balanced);
    assert.equal(findEditorialArticle(ARTICLE_ID)?.title_en, EN_TITLE);
    assert.equal(kept.some((item) => item.id === ARTICLE_ID), true);
  });

  it('does not add an English block to a short feed excerpt', () => {
    const excerpt = {
      title: 'English headline',
      title_en: 'English headline translated',
      content: 'Shqip.',
      content_en: 'A short English excerpt from a feed.',
    };
    assert.equal(supplementalEnglishBody(excerpt), '');
    assert.equal(supplementalEnglishTitle(excerpt), '');
    assert.equal(supplementalEnglishTitle(article), EN_TITLE);
    assert.match(supplementalEnglishBody(article), /^Lead\. Germany/);
  });
});

describe('pinned Montenegro Euro Model editorial article', () => {
  const article = pinnedById(ME_ARTICLE_ID);

  it('keeps the approved headlines, figures, and both language texts', () => {
    assert.equal(article.id, ME_ARTICLE_ID);
    assert.equal(article.title, ME_SQ_TITLE);
    assert.equal(article.title_sq, ME_SQ_TITLE);
    assert.equal(article.title_en, ME_EN_TITLE);
    assert.equal(article.content, article.content_sq);
    assert.match(article.content_sq || '', /^PODGORICË, 26 dhjetor 2026 — Kuvendi i Malit të Zi \(Skupština Crne Gore\)/);
    assert.match(article.content_en || '', /^Montenegro's Parliament passed the six-law "Euro Model" package on 22 December 2026\./);
    assert.match(article.content_sq || '', /Jakov MILATOVIĆ/);
    assert.match(article.content_en || '', /Jakov MILATOVIĆ/);
    assert.match(article.content_sq || '', /1\.000 €/);
    assert.match(article.content_sq || '', /1\.250 €/);
    assert.match(article.content_sq || '', /1\.400 €/);
    assert.match(article.content_sq || '', /190\/2026, 23 dhjetor/);
    assert.match(article.content_en || '', /€1,000 \(Grades I–II\)/);
    assert.match(article.content_en || '', /€1,250 \(Grades III–IV\)/);
    assert.match(article.content_en || '', /€1,400 \(Grades V–VIII\)/);
    assert.match(article.content_sq || '', /Burimi origjinal \(ME\)/);
    assert.match(article.content_sq || '', /Lexo në anglisht/);
    assert.equal((article.content_sq || '').includes(ME_SOURCE_ME), true);
    assert.equal((article.content_sq || '').includes(ME_SOURCE_EN), true);
    assert.equal((article.content_en || '').includes(ME_SOURCE_ME), true);
    assert.equal((article.content_en || '').includes(ME_SOURCE_EN), true);
    assert.equal((article.content_sq || '').includes('https://novaric.eu/en/montenegro/'), true);
    assert.equal((article.content_sq || '').includes('https://www.mina.news/article/milatovic-promulgates-euro-model-laws-except-one-abolishing-pension-contributions'), true);
    assert.equal((article.content_sq || '').includes('https://forbes.vijesti.me/aktuelno/potpisan-novi-opsti-kolektivni-ugovor-veci-koeficijent-za-zarade/'), true);
    assert.equal((article.content_sq || '').includes('NOVARIC®'), true);
    assert.equal((article.content_en || '').includes('NOVARIC®'), true);
    assert.equal((article.content_sq || '').includes('**'), false);
    assert.equal((article.content_en || '').includes('## '), false);
    assert.equal((article.content_sq || '').includes('Foto arkivi'), false);
    assert.equal((article.content_en || '').includes('Foto arkivi'), false);
    assert.equal(article.sourceName, 'NOVARIC® AI-Powered News');
    assert.equal(article.sourceType, 'regional');
    assert.equal(article.shkoderNewsCategory, 'MALI I ZI / EKONOMI & PUNË');
    assert.equal(article.publishedAt, '2026-12-26T22:15:00.000Z');
  });

  it('shows the archive photo credit and links the Commons source', () => {
    const credit = article.imageCredit;
    assert.equal(
      credit?.text,
      'Foto arkivi: Ndërtesa e Kuvendit të Malit të Zi, Podgoricë — Rasho992 / Wikimedia Commons, CC BY-SA 3.0'
    );
    const segments = creditSegments(credit);
    const link = segments.find((segment) => segment.href);
    assert.equal(link?.text, 'Wikimedia Commons');
    assert.equal(link?.href, 'https://commons.wikimedia.org/wiki/File:Skup%C5%A1tina.JPG');
    assert.equal(segments.map((segment) => segment.text).join(''), credit?.text);
    assert.equal(fs.existsSync(path.resolve(process.cwd(), 'public/news/skupstina-podgorica.jpg')), true);
    assert.equal(
      newsArticleSeo(article)?.image,
      'https://media.novaric.al/news/skupstina-podgorica.jpg'
    );
    assert.equal(newsArticleSeo(article)?.url, `https://media.novaric.al/?page=newsArticle&id=${ME_ARTICLE_ID}`);
  });

  it('puts the article back when a feed sync drops it or collides on the headline', () => {
    const restored = retainEditorialArticles([
      wire({ id: 'rss-other', title: 'Another story', publishedAt: '2026-12-26T23:00:00.000Z' }),
    ]);
    assert.equal(restored.some((item) => item.id === ME_ARTICLE_ID), true);
    assert.equal(restored.some((item) => item.id === ARTICLE_ID), true);

    const collided = retainEditorialArticles([
      wire({ id: 'rss-collision', title: ME_SQ_TITLE, content: 'A shorter wire copy.', publishedAt: '2026-12-26T23:30:00.000Z' }),
    ]);
    assert.equal(collided.filter((item) => item.title === ME_SQ_TITLE).length, 1);
    assert.equal(collided.find((item) => item.title === ME_SQ_TITLE)?.id, ME_ARTICLE_ID);
    assert.match(String(collided.find((item) => item.id === ME_ARTICLE_ID)?.content_sq), /Kuvendi i Malit të Zi/);
  });

  it('exposes the English block and clickable source URLs', () => {
    assert.equal(supplementalEnglishTitle(article), ME_EN_TITLE);
    assert.match(supplementalEnglishBody(article), /^Montenegro's Parliament passed/);
    const original = urlSegments(`- Burimi origjinal (ME), Službeni list Crne Gore: ${ME_SOURCE_ME}`);
    assert.equal(original.find((segment) => segment.href)?.href, ME_SOURCE_ME);
    const english = urlSegments(`- Lexo në anglisht: ${ME_SOURCE_EN}`);
    assert.equal(english.find((segment) => segment.href)?.href, ME_SOURCE_EN);
    assert.equal(urlSegments('Pa lidhje.').every((segment) => !segment.href), true);
  });
});

const ME_FOLLOWUP_ID = 'mali-i-zi-ligji-kontributeve-shpallur-botimi-pritet';
const ME_FOLLOWUP_SQ_TITLE = 'Mali i Zi: Parlamenti e miratoi sërish ligjin për kontributet dhe Presidenti e shpalli; të gjashtë ligjet e Euro Modelit janë shpallur, por botimi në Fletoren Zyrtare ende pritet';
const ME_FOLLOWUP_EN_TITLE = 'Montenegro: Parliament passes the contributions law again and the President promulgates it; all six Euro Model laws are promulgated, but Official Gazette publication is still awaited';
const ME_FOLLOWUP_SOURCES = [
  'https://zakoni.skupstina.me/download/4aa83862-82f7-4261-a4ca-c8ad046ad927',
  'https://zakoni.skupstina.me/download/eed3c4c2-bc1f-4c80-a657-6eaa0773d316',
  'https://zakoni.skupstina.me/download/b41a2865-d279-440e-8eea-6b5613d2c710',
  'https://www.sluzbenilist.me/registri?type=0&year=2026',
  'https://www.vijesti.me/vijesti/ekonomija/843915/skupstina-ponovo-izglasala-izmjene-zakona-kojim-se-ukidaju-doprinosi-za-pio',
];

describe('pinned Montenegro contributions-law follow-up editorial article', () => {
  const article = pinnedById(ME_FOLLOWUP_ID);

  it('keeps the approved headlines, figures, disclaimer, and both language texts', () => {
    assert.equal(article.id, ME_FOLLOWUP_ID);
    assert.equal(article.title, ME_FOLLOWUP_SQ_TITLE);
    assert.equal(article.title_sq, ME_FOLLOWUP_SQ_TITLE);
    assert.equal(article.title_en, ME_FOLLOWUP_EN_TITLE);
    assert.equal(article.content, article.content_sq);
    assert.match(article.content_sq || '', /^Më 30 dhjetor 2026, Kuvendi i Malit të Zi e miratoi sërish/);
    assert.match(article.content_en || '', /^On 30 December 2026, the Parliament of Montenegro passed again/);
    assert.match(article.content_sq || '', /Jakov MILATOVIĆ/);
    assert.match(article.content_en || '', /Jakov MILATOVIĆ/);
    assert.match(article.content_sq || '', /01-009\/26-2184\/2/);
    assert.match(article.content_en || '', /01-009\/26-2184\/2/);
    assert.match(article.content_sq || '', /49 vota pro/);
    assert.match(article.content_en || '', /49 votes for/);
    assert.match(article.content_sq || '', /1\.000 euro/);
    assert.match(article.content_sq || '', /1\.250 euro/);
    assert.match(article.content_sq || '', /1\.400 euro/);
    assert.match(article.content_en || '', /€1,000/);
    assert.match(article.content_en || '', /€1,250/);
    assert.match(article.content_en || '', /€1,400/);
    assert.match(article.content_sq || '', /198\/2026/);
    assert.match(article.content_en || '', /198\/2026/);
    assert.match(article.content_sq || '', /nuk përbën këshillë ligjore, tatimore ose financiare/);
    assert.match(article.content_en || '', /does not constitute legal, tax or financial advice/);
    for (const source of ME_FOLLOWUP_SOURCES) {
      assert.equal((article.content_sq || '').includes(source), true);
      assert.equal((article.content_en || '').includes(source), true);
    }
    assert.equal((article.content_sq || '').includes('**'), false);
    assert.equal((article.content_en || '').includes('## '), false);
    assert.equal((article.content_sq || '').includes('Foto arkivi'), false);
    assert.equal((article.content_en || '').includes('Foto arkivi'), false);
    assert.equal(article.sourceName, 'NOVARIC® AI-Powered News');
    assert.equal(article.sourceType, 'regional');
    assert.equal(article.shkoderNewsCategory, 'MALI I ZI / EKONOMI & PUNË');
    assert.equal(article.publishedAt, '2027-01-01T09:45:00.000Z');
    assert.equal(PINNED_EDITORIAL_NEWS[PINNED_EDITORIAL_NEWS.length - 1]?.id, ME_FOLLOWUP_ID);
  });

  it('reuses the Montenegro Parliament archive photo and credit', () => {
    const credit = article.imageCredit;
    assert.equal(article.imageUrl, '/news/skupstina-podgorica.jpg');
    assert.equal(
      credit?.text,
      'Foto arkivi: Ndërtesa e Kuvendit të Malit të Zi, Podgoricë — Rasho992 / Wikimedia Commons, CC BY-SA 3.0'
    );
    const segments = creditSegments(credit);
    const link = segments.find((segment) => segment.href);
    assert.equal(link?.text, 'Wikimedia Commons');
    assert.equal(link?.href, 'https://commons.wikimedia.org/wiki/File:Skup%C5%A1tina.JPG');
    assert.equal(fs.existsSync(path.resolve(process.cwd(), 'public/news/skupstina-podgorica.jpg')), true);
    assert.equal(
      newsArticleSeo(article)?.image,
      'https://media.novaric.al/news/skupstina-podgorica.jpg'
    );
    assert.equal(newsArticleSeo(article)?.url, `https://media.novaric.al/?page=newsArticle&id=${ME_FOLLOWUP_ID}`);
  });

  it('puts the article back when a feed sync drops it or collides on the headline', () => {
    const restored = retainEditorialArticles([
      wire({ id: 'rss-other', title: 'Another story', publishedAt: '2027-01-01T10:00:00.000Z' }),
    ]);
    assert.equal(restored.some((item) => item.id === ME_FOLLOWUP_ID), true);
    assert.equal(restored.some((item) => item.id === ME_ARTICLE_ID), true);
    assert.equal(restored.some((item) => item.id === ARTICLE_ID), true);

    const collided = retainEditorialArticles([
      wire({ id: 'rss-collision', title: ME_FOLLOWUP_SQ_TITLE, content: 'A shorter wire copy.', publishedAt: '2027-01-01T10:15:00.000Z' }),
    ]);
    assert.equal(collided.filter((item) => item.title === ME_FOLLOWUP_SQ_TITLE).length, 1);
    assert.equal(collided.find((item) => item.title === ME_FOLLOWUP_SQ_TITLE)?.id, ME_FOLLOWUP_ID);
    assert.match(String(collided.find((item) => item.id === ME_FOLLOWUP_ID)?.content_sq), /Kuvendi i Malit të Zi/);
  });

  it('exposes the English block and clickable source URLs', () => {
    assert.equal(supplementalEnglishTitle(article), ME_FOLLOWUP_EN_TITLE);
    assert.match(supplementalEnglishBody(article), /^On 30 December 2026/);
    for (const source of ME_FOLLOWUP_SOURCES) {
      const segments = urlSegments(`- Source: ${source}`);
      assert.equal(segments.find((segment) => segment.href)?.href, source);
    }
  });
});
