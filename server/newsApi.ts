import type { Express, Request, Response } from 'express';
import { processNewsFeedQuery, type NewsFeedQuery } from '../services/newsFeedBackend';

function proxiedImage(url: string | null | undefined, width: number): string | null {
  if (!url || typeof url !== 'string') return null;
  if (url.startsWith('/api/v1/img')) return url;
  if (!/^https?:\/\//i.test(url)) return url;
  return `/api/v1/img?url=${encodeURIComponent(url)}&w=${width}`;
}

function slimItem(item: any) {
  const image = item.imageThumb || item.image || item.imageUrl || null;
  const thumb = proxiedImage(image, 800);
  const excerpt =
    typeof item.content_sq === 'string'
      ? item.content_sq.slice(0, 240)
      : typeof item.content === 'string'
        ? item.content.slice(0, 240)
        : '';
  return {
    id: item.id,
    title: item.title,
    title_sq: item.title_sq,
    title_en: item.title_en,
    content: excerpt,
    imageUrl: thumb,
    image: thumb,
    imageThumb: thumb,
    imageProvenance: item.imageProvenance,
    publishedDate: item.publishedDate,
    publishedAt: item.publishedAt,
    sourceName: item.sourceName,
    sourceType: item.sourceType,
    originalArticleUrl: item.originalArticleUrl,
    feedUrl: item.feedUrl,
    severity: item.severity,
    isHighlyRelevantCurrentDevelopment: item.isHighlyRelevantCurrentDevelopment,
    newsAuthenticity: item.newsAuthenticity,
    sourceReliability: item.sourceReliability,
    shkoderNewsCategory: item.shkoderNewsCategory,
    ecosystemRating: item.ecosystemRating,
    nerVersion: item.nerVersion,
    nerBreakdown: item.nerBreakdown,
  };
}

export function mountNewsApi(app: Express) {
  app.get('/api/v1/news', async (req: Request, res: Response) => {
    try {
      const query: NewsFeedQuery = {
        scope: (req.query.scope as NewsFeedQuery['scope']) || 'all',
        category: typeof req.query.category === 'string' ? req.query.category : undefined,
        search:
          typeof req.query.search === 'string'
            ? req.query.search
            : typeof req.query.q === 'string'
              ? req.query.q
              : undefined,
        sourceName: typeof req.query.sourceName === 'string' ? req.query.sourceName : undefined,
        sort: (req.query.sort as NewsFeedQuery['sort']) || 'newest',
        cursor: typeof req.query.cursor === 'string' ? req.query.cursor : undefined,
        limit: req.query.limit ? Number(req.query.limit) : undefined,
        refresh: req.query.refresh === 'true' || req.query.refresh === '1',
        balancePerSource:
          req.query.balancePerSource === undefined
            ? undefined
            : req.query.balancePerSource === 'true' || req.query.balancePerSource === '1',
        maxPerSource: req.query.maxPerSource ? Number(req.query.maxPerSource) : undefined,
      };
      const result = await processNewsFeedQuery(query);
      const items = Array.isArray(result.items) ? result.items.map(slimItem) : [];
      res.setHeader('Cache-Control', 'public, max-age=30, must-revalidate');
      res.json({
        ...result,
        items,
        count: items.length,
      });
    } catch (error) {
      console.error('[newsApi] /api/v1/news failed:', error);
      res.status(500).json({ error: 'News feed unavailable' });
    }
  });

  app.get('/api/v1/news/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'news' });
  });
}
