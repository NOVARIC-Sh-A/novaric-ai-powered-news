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
} from '../services/editorialNews';
import { isWithinArchiveWindow, isWithinLatestWindow } from '../utils/dateWindowUtils';
import { newsArticleSeo } from '../utils/routeSeo';
import { balanceTitlesPerSource } from '../utils/newsBalancingUtils';
import { BreakingNewsArticle } from '../types';

const ARTICLE_ID = 'bsi-gjermania-keshillon-kalim-te-shpejte-ne-kriptografi-post-kuantike';
const SQ_TITLE = 'BSI e Gjermanisë këshillon kalim të shpejtë në kriptografi post-kuantike';
const EN_TITLE = "Germany's BSI advises a swift move to post-quantum cryptography";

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

describe('pinned BSI editorial article', () => {
  const article = PINNED_EDITORIAL_NEWS[0];

  it('keeps the approved headlines and both language texts', () => {
    assert.equal(PINNED_EDITORIAL_NEWS.length, 1);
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
