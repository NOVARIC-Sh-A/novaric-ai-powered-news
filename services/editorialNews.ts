import pinnedNews from '../data/editorial/pinnedNews.json';
import { ArticleImageCredit, BreakingNewsArticle } from '../types';

/**
 * House articles that must survive RSS ingest, live-feed sync, source balancing,
 * and the 60-minute / 16-hour news windows. The file is the source of truth;
 * writers put these records back after they rebuild data/latestNews.json.
 */
export const PINNED_EDITORIAL_NEWS = pinnedNews as BreakingNewsArticle[];

/** rssIngestor stores feed excerpts at this length. Longer English text is the full article. */
export const RSS_EXCERPT_MAX = 480;

export function retainEditorialArticles<T extends { id?: string; title?: string }>(articles: T[]): T[] {
  const pinned = PINNED_EDITORIAL_NEWS;
  const list = Array.isArray(articles) ? articles : [];
  if (!Array.isArray(pinned) || pinned.length === 0) return list;

  const ids = new Set(pinned.map((item) => String(item.id)));
  const titles = new Set(
    pinned.map((item) => (item.title || '').trim()).filter((title) => title.length > 0)
  );
  const rest = list.filter((item) => {
    if (!item) return false;
    if (ids.has(String(item.id || ''))) return false;
    const title = (item.title || '').trim();
    return !title || !titles.has(title);
  });
  return [...rest, ...pinned] as T[];
}

export function findEditorialArticle(id: string): BreakingNewsArticle | null {
  const wanted = String(id || '');
  if (!wanted) return null;
  return PINNED_EDITORIAL_NEWS.find((item) => String(item.id) === wanted) || null;
}

export function normalizeImageCredit(value: unknown): ArticleImageCredit | undefined {
  if (!value) return undefined;
  if (typeof value === 'string') {
    const text = value.trim();
    return text ? { text } : undefined;
  }
  if (typeof value === 'object' && value !== null && 'text' in value) {
    const record = value as { text?: unknown; sourceLabel?: unknown; sourceUrl?: unknown };
    if (typeof record.text !== 'string' || !record.text.trim()) return undefined;
    return {
      text: record.text,
      sourceLabel: typeof record.sourceLabel === 'string' && record.sourceLabel ? record.sourceLabel : undefined,
      sourceUrl: typeof record.sourceUrl === 'string' && record.sourceUrl ? record.sourceUrl : undefined,
    };
  }
  return undefined;
}

export function creditSegments(credit?: ArticleImageCredit | null): Array<{ text: string; href?: string }> {
  const text = credit?.text || '';
  if (!text) return [];
  const label = credit?.sourceLabel || '';
  const url = credit?.sourceUrl || '';
  if (!label || !url || !text.includes(label)) return [{ text }];
  const index = text.indexOf(label);
  const segments: Array<{ text: string; href?: string }> = [];
  if (index > 0) segments.push({ text: text.slice(0, index) });
  segments.push({ text: label, href: url });
  const after = text.slice(index + label.length);
  if (after) segments.push({ text: after });
  return segments;
}

const URL_IN_TEXT = /https?:\/\/[^\s]+/g;

/** Split house-article lines so verified source URLs can render as links. */
export function urlSegments(text: string): Array<{ text: string; href?: string }> {
  if (!text) return [];
  const segments: Array<{ text: string; href?: string }> = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  const pattern = new RegExp(URL_IN_TEXT.source, 'g');
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ text: text.slice(lastIndex, match.index) });
    }
    let href = match[0];
    let trailing = '';
    while (/[.,;:!?)]$/.test(href)) {
      trailing = href.slice(-1) + trailing;
      href = href.slice(0, -1);
    }
    if (href) segments.push({ text: href, href });
    if (trailing) segments.push({ text: trailing });
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) segments.push({ text: text.slice(lastIndex) });
  return segments.length > 0 ? segments : [{ text }];
}

/** Full English text for a house article. Short RSS excerpts stay hidden, as they are today. */
export function supplementalEnglishBody(item: { content?: string; content_en?: string }): string {
  const english = item.content_en || '';
  const primary = item.content || '';
  if (!english.trim() || english.trim() === primary.trim()) return '';
  if (english.length <= RSS_EXCERPT_MAX) return '';
  return english;
}

export function supplementalEnglishTitle(item: {
  title?: string;
  title_en?: string;
  content?: string;
  content_en?: string;
}): string {
  if (!supplementalEnglishBody(item)) return '';
  const english = (item.title_en || '').trim();
  const primary = (item.title || '').trim();
  if (!english || english === primary) return '';
  return english;
}
