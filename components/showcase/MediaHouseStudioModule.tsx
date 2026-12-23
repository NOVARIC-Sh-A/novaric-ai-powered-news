import React, { useCallback, useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import {
  Search,
  RefreshCw,
  X,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import {
  formatTiranaDate,
  NovaricBrand,
  renderBrandText,
  ShowcaseLang,
} from './ShowcaseBrand';
import {
  EXAMPLE_PREVIEW_STORIES,
  NewsCategoryKey,
  SHOWCASE_COPY,
  SHOWCASE_IMAGES,
  ShowcaseNewsItem,
} from '../../data/novaricShowcaseData';

const galleryAlt: Record<string, [string,string]> = {
  "/shkodra-42.webp": [
    "Rruga këmbësore me dyqane në Shkodër",
    "Pedestrian street with shops in Shkodër"
  ],
  "/shkodra-49.webp": [
    "Kartolinë nga Thethi",
    "Postcard from Theth"
  ],
  "/shkodra-7.webp": [
    "Shëtitore me pemë në Shkodër",
    "Tree-lined promenade in Shkodër"
  ],
  "/shkodra-37.webp": [
    "Fasadë me orë dhe flamuj në Shkodër",
    "Facade with clock and flags in Shkodër"
  ],
  "/shkodra-36.webp": [
    "Fasada e Marubit në Shkodër",
    "Marubi facade in Shkodër"
  ],
  "/shkodra-55.webp": [
    "Tarraca e Galeri Shkodra",
    "Galeri Shkodra terrace"
  ]
};

const galleryPhotos = Object.keys(galleryAlt);
const galleryStories = EXAMPLE_PREVIEW_STORIES.map((story, index) => ({
  ...story,
  imageUrl: galleryPhotos[index] ?? story.imageUrl,
}));

type SocialPlatform = 'instagram' | 'facebook' | 'x' | 'whatsapp' | 'telegram';

interface MediaHouseStudioModuleProps {
  lang: ShowcaseLang;
  openFirstCardSignal?: number;
}

function stripHtml(raw: string): string {
  return raw
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#8217;/g, "'")
    .replace(/&#8211;/g, '–')
    .replace(/&#8212;/g, '—')
    .replace(/\s+/g, ' ')
    .trim();
}

function classifyWpCategory(post: any): {
  key: Exclude<NewsCategoryKey, 'all'>;
  labelSq: string;
  labelEn: string;
} {
  const terms: any[] = post?._embedded?.['wp:term']?.[0] || [];
  const joined = terms
    .map((t) => `${t?.name || ''} ${t?.slug || ''}`.toLowerCase())
    .join(' ');
  const titleText = String(post?.title?.rendered || '').toLowerCase();
  const hay = `${joined} ${titleText}`;

  if (/press|komunikat|njoftim|shtyp/.test(hay)) {
    return { key: 'press', labelSq: 'Komunikata', labelEn: 'Press Releases' };
  }
  if (/eu|be |viz|labour|labor|mobil|punë|pune/.test(hay)) {
    return { key: 'euLabour', labelSq: 'BE & Lëvizshmëria', labelEn: 'EU & Labour Mobility' };
  }
  if (/kultur|culture|art|histori/.test(hay)) {
    return { key: 'culture', labelSq: 'Kulturë', labelEn: 'Culture' };
  }
  if (/ekonom|econom|biznes|qkb|treg|gdp|invest/.test(hay)) {
    return { key: 'economy', labelSq: 'Ekonomi', labelEn: 'Economy' };
  }
  return { key: 'politics', labelSq: 'Politikë', labelEn: 'Politics' };
}

function buildCaption(
  story: ShowcaseNewsItem,
  platform: SocialPlatform,
  lang: ShowcaseLang
): string {
  const headline = lang === 'sq' ? story.titleSq : story.titleEn;
  const summary = lang === 'sq' ? story.summarySq : story.summaryEn;
  const prefix = story.isExamplePreview
    ? lang === 'sq'
      ? '[Pamje Shembull] '
      : '[Example Preview] '
    : '';
  const url = story.url || 'https://media.novaric.al';

  switch (platform) {
    case 'instagram':
      return `${prefix}${headline}\n\n${summary}\n\nNOVARIC® AI-Powered News — Shaping Narrative for a Smarter Society.\n${url}\n\n#NOVARIC #Shkoder #MarketIntelligence #MediaHouse`;
    case 'facebook':
      return `${prefix}${headline}\n\n${summary}\n\nLexoni më shumë / Read more: ${url}\nKontakt: contact@media.novaric.al`;
    case 'x': {
      const shortHeadline = headline.length > 155 ? `${headline.slice(0, 152)}…` : headline;
      return `${prefix}${shortHeadline}\n\nVia @novaric_media · ${url}`;
    }
    case 'whatsapp':
      return `*${prefix}${headline}*\n\n${summary}\n\nNOVARIC® Media House – Lajme Shqip\n${url}`;
    case 'telegram':
      return `${prefix}${headline}\n\n${summary}\n\nNOVARIC® Media House · t.me/novaric_media\n${url}`;
  }
}

export const MediaHouseStudioModule: React.FC<MediaHouseStudioModuleProps> = ({
  lang,
  openFirstCardSignal = 0,
}) => {
  const copy = SHOWCASE_COPY[lang];
  const [stories, setStories] = useState<ShowcaseNewsItem[]>(galleryStories);
  const [isLiveFeed, setIsLiveFeed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<NewsCategoryKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStory, setSelectedStory] = useState<ShowcaseNewsItem | null>(null);
  const [captionPlatform, setCaptionPlatform] = useState<SocialPlatform>('instagram');
  const [copied, setCopied] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  const fetchLivePosts = useCallback(async () => {
    setIsLoading(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 5000);

    try {
      const res = await fetch(
        'https://media.novaric.al/wp-json/wp/v2/posts?_embed&per_page=9',
        { signal: controller.signal, mode: 'cors' }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!Array.isArray(data) || data.length === 0) throw new Error('Empty feed');

      const mapped: ShowcaseNewsItem[] = data.map((post: any) => {
        const cat = classifyWpCategory(post);
        const media =
          post?._embedded?.['wp:featuredmedia']?.[0]?.source_url ||
          SHOWCASE_IMAGES.hero;
        const cleanTitle = stripHtml(String(post?.title?.rendered || ''));
        const cleanSummary = stripHtml(String(post?.excerpt?.rendered || '')).slice(0, 240);

        return {
          id: `wp-${post.id}`,
          category: cat.key,
          categoryLabelSq: cat.labelSq,
          categoryLabelEn: cat.labelEn,
          titleSq: cleanTitle,
          titleEn: cleanTitle,
          summarySq: cleanSummary,
          summaryEn: cleanSummary,
          dateIso: post?.date_gmt ? `${post.date_gmt}Z` : post?.date || new Date().toISOString(),
          sourceLabel: 'NOVARIC® AI-Powered News',
          url: post?.link || 'https://media.novaric.al',
          imageUrl: media,
          isExamplePreview: false,
        };
      });

      setStories(mapped);
      setIsLiveFeed(true);
    } catch {
      setStories(galleryStories);
      setIsLiveFeed(false);
    } finally {
      window.clearTimeout(timeoutId);
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLivePosts();
  }, [fetchLivePosts]);

  // Generate real scannable QR code pointing to https://media.novaric.al
  useEffect(() => {
    QRCode.toDataURL('https://media.novaric.al', {
      width: 140,
      margin: 1,
      color: {
        dark: '#0f172a',
        light: '#ffffff',
      },
    })
      .then((url) => setQrDataUrl(url))
      .catch(() => setQrDataUrl(''));
  }, []);

  // Allow hero secondary CTA to open the 4:5 Card Studio directly
  useEffect(() => {
    if (openFirstCardSignal > 0 && stories.length > 0) {
      setSelectedStory(stories[0]);
    }
  }, [openFirstCardSignal, stories]);

  const filteredStories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return stories.filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      if (!q) return true;
      const hay = `${item.titleSq} ${item.titleEn} ${item.summarySq} ${item.summaryEn}`.toLowerCase();
      return hay.includes(q);
    });
  }, [stories, categoryFilter, searchQuery]);

  const activeCaption = useMemo(() => {
    if (!selectedStory) return '';
    return buildCaption(selectedStory, captionPlatform, lang);
  }, [selectedStory, captionPlatform, lang]);

  const handleCopyCaption = async () => {
    if (!activeCaption) return;
    try {
      await navigator.clipboard.writeText(activeCaption);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const categoryKeys: NewsCategoryKey[] = [
    'all',
    'politics',
    'economy',
    'culture',
    'press',
    'euLabour',
  ];

  const platforms: Array<{ key: SocialPlatform; label: string }> = [
    { key: 'instagram', label: 'Instagram' },
    { key: 'facebook', label: 'Facebook' },
    { key: 'x', label: 'X' },
    { key: 'whatsapp', label: 'WhatsApp' },
    { key: 'telegram', label: 'Telegram' },
  ];

  return (
    <section
      id="media"
      className="scroll-mt-16 bg-white border-b border-slate-200 py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#e4191e] tracking-wide mb-2">
              {renderBrandText(copy.media.kicker)}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0f172a]">
              {renderBrandText(copy.media.heading)}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {renderBrandText(copy.media.intro)}
            </p>
          </div>

          <button
            type="button"
            onClick={fetchLivePosts}
            disabled={isLoading}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0f172a] bg-[#f8fafc] border border-slate-300 hover:bg-slate-100 rounded-sm transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>{copy.media.refreshBtn}</span>
          </button>
        </div>

        {/* Feed Status Banner */}
        <div
          className={`mb-6 px-4 py-2.5 rounded-sm border text-xs sm:text-sm flex flex-wrap items-center justify-between gap-2 ${
            isLiveFeed
              ? 'bg-cyan-50/70 border-cyan-200 text-slate-800'
              : 'bg-slate-50 border-slate-200 text-slate-700'
          }`}
        >
          <span>
            {isLoading
              ? copy.media.loadingLabel
              : isLiveFeed
              ? copy.media.liveBanner
              : copy.media.fallbackBanner}
          </span>
          {!isLiveFeed && !isLoading && (
            <span className="font-semibold text-[#e4191e]">{copy.media.exampleBadge}</span>
          )}
        </div>

        {/* Filter Bar & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div
            role="tablist"
            aria-label="News categories"
            className="flex flex-wrap items-center gap-1.5"
          >
            {categoryKeys.map((key) => {
              const active = categoryFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategoryFilter(key)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4] ${
                    active
                      ? 'bg-[#e4191e] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {copy.media.categories[key]}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={copy.media.searchPlaceholder}
              aria-label={copy.media.searchPlaceholder}
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-sm text-[#0f172a] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#06b6d4] focus:border-[#06b6d4]"
            />
          </div>
        </div>

        {/* Story Grid with Uncropped Letterboxed Photos & Thin #e4191e Side Edges */}
        {filteredStories.length === 0 ? (
          <div className="py-12 text-center bg-[#f8fafc] border border-slate-200 rounded-sm text-sm text-slate-600">
            {copy.media.emptyState}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStories.map((story) => {
              const title = lang === 'sq' ? story.titleSq : story.titleEn;
              const summary = lang === 'sq' ? story.summarySq : story.summaryEn;
              const catLabel = lang === 'sq' ? story.categoryLabelSq : story.categoryLabelEn;

              return (
                <article
                  key={story.id}
                  className="bg-white border border-slate-200 rounded-sm overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Letterboxed uncropped photo frame on dark slate with thin #e4191e side edges */}
                    <div className={`bg-[#0f172a] border-x-[3px] border-[#e4191e] ${story.isExamplePreview ? 'aspect-[4/5]' : 'aspect-[16/10]'} w-full flex items-center justify-center overflow-hidden`}>
                      <img
                        src={story.imageUrl}
                        alt={galleryAlt[story.imageUrl]?.[lang === 'sq' ? 0 : 1] ?? title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div className="p-5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mb-2">
                        <span className="font-semibold text-[#0e7490]">{catLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {formatTiranaDate(story.dateIso, lang)}
                        </span>
                        {story.isExamplePreview && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#e4191e] font-semibold">
                              {copy.media.exampleBadge}
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="text-base font-bold text-[#0f172a] leading-snug">
                        {renderBrandText(title)}
                      </h3>

                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {renderBrandText(summary)}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-slate-200 bg-[#f8fafc] flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-500 truncate">
                      {renderBrandText(story.sourceLabel)}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedStory(story);
                        setCopied(false);
                      }}
                      className="text-xs font-semibold text-white bg-[#e4191e] hover:bg-[#c81519] px-3 py-1.5 rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4]"
                    >
                      {copy.media.previewBtn}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Interactive 4:5 Media House Card Previewer Modal */}
      {selectedStory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={copy.media.cardStudio.title}
          className="fixed inset-0 z-[120] bg-[#0f172a]/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedStory(null)}
        >
          <div
            className="bg-white rounded-sm max-w-4xl w-full shadow-2xl overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Bar */}
            <div className="bg-[#0f172a] text-white px-5 py-3.5 flex items-center justify-between gap-4 border-b border-slate-800">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <NovaricBrand />
                <span className="text-slate-400">·</span>
                <span>{copy.media.cardStudio.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStory(null)}
                aria-label={copy.media.cardStudio.close}
                className="inline-flex items-center justify-center w-8 h-8 rounded-sm hover:bg-[#1e293b] text-slate-300 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 sm:p-6 bg-[#f8fafc] max-h-[85vh] overflow-y-auto">
              {/* Left: Authentic 4:5 Card Preview (1080x1350 ratio) */}
              <div className="lg:col-span-6 flex justify-center">
                <div className="w-full max-w-[380px] aspect-[4/5] bg-[#0f172a] flex flex-col justify-between overflow-hidden shadow-lg border border-slate-800">
                  {/* Solid #e4191e Header */}
                  <div className="bg-[#e4191e] px-4 py-3 text-white shrink-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs sm:text-sm font-bold tracking-tight">
                        <NovaricBrand /> AI-Powered News
                      </span>
                      {selectedStory.isExamplePreview && (
                        <span className="text-[10px] font-semibold uppercase tracking-wide opacity-90">
                          {lang === 'sq' ? 'Shembull' : 'Preview'}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] italic text-white/90 mt-0.5">
                      {copy.slogan}
                    </p>
                  </div>

                  {/* Uncropped Letterboxed Photo Frame */}
                  <div className="bg-[#020617] border-x-[4px] border-[#e4191e] flex-1 min-h-0 flex items-center justify-center overflow-hidden px-1 py-1">
                    <img
                      src={selectedStory.imageUrl}
                      alt={galleryAlt[selectedStory.imageUrl]?.[lang === 'sq' ? 0 : 1] ?? (lang === 'sq' ? selectedStory.titleSq : selectedStory.titleEn)}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Editorial Body on Dark Slate */}
                  <div className="bg-[#0f172a] px-4 py-3 text-white shrink-0">
                    <div className="text-[10px] text-[#06b6d4] font-medium mb-1 tabular-nums">
                      {formatTiranaDate(selectedStory.dateIso, lang)} CET
                      <span className="text-slate-500 mx-1.5" aria-hidden="true">·</span>
                      <span className="text-slate-300">
                        {renderBrandText(selectedStory.sourceLabel)}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold leading-snug text-white line-clamp-3">
                      {renderBrandText(
                        lang === 'sq' ? selectedStory.titleSq : selectedStory.titleEn
                      )}
                    </h4>
                    <p className="text-[11px] text-slate-300 leading-relaxed mt-1.5 line-clamp-3">
                      {renderBrandText(
                        lang === 'sq' ? selectedStory.summarySq : selectedStory.summaryEn
                      )}
                    </p>
                    {selectedStory.authorName && (
                      <p className="text-[10px] text-slate-400 mt-1.5">
                        {lang === 'sq' ? 'Redaksia:' : 'Desk:'} {selectedStory.authorName}
                      </p>
                    )}
                  </div>

                  {/* Solid #e4191e Footer with Real QR Code */}
                  <div className="bg-[#e4191e] px-4 py-2.5 text-white flex items-center gap-3 shrink-0">
                    <div className="w-12 h-12 bg-white p-0.5 rounded-sm shrink-0 flex items-center justify-center">
                      {qrDataUrl ? (
                        <img
                          src={qrDataUrl}
                          alt="QR code linking to https://media.novaric.al"
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <span className="text-[9px] text-[#0f172a] font-bold">QR</span>
                      )}
                    </div>
                    <div className="min-w-0 text-[9.5px] leading-tight">
                      <p className="font-bold truncate">
                        media.novaric.al · contact@media.novaric.al
                      </p>
                      <p className="text-white/90 mt-0.5 line-clamp-2">
                        {renderBrandText(copy.media.cardStudio.disclaimer)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Multi-Channel Caption Switcher */}
              <div className="lg:col-span-6 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-[#0f172a] mb-3">
                    {copy.media.cardStudio.captionHeading}
                  </h3>

                  <div
                    role="tablist"
                    aria-label="Social media channels"
                    className="flex flex-wrap gap-1.5 mb-4"
                  >
                    {platforms.map((p) => {
                      const active = captionPlatform === p.key;
                      return (
                        <button
                          key={p.key}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => {
                            setCaptionPlatform(p.key);
                            setCopied(false);
                          }}
                          className={`px-3 py-1.5 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap ${
                            active
                              ? 'bg-[#e4191e] text-white'
                              : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          {p.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="bg-white border border-slate-300 rounded-sm p-4">
                    <pre className="whitespace-pre-wrap font-sans text-sm text-[#0f172a] leading-relaxed">
                      {activeCaption}
                    </pre>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyCaption}
                      className="inline-flex items-center gap-2 bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-sm transition-colors whitespace-nowrap"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#06b6d4]" />
                          <span>{copy.media.cardStudio.copiedBtn}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>{copy.media.cardStudio.copyBtn}</span>
                        </>
                      )}
                    </button>

                    <a
                      href={selectedStory.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0e7490] hover:underline whitespace-nowrap"
                    >
                      <span>media.novaric.al</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 text-xs text-slate-500">
                  {copy.media.cardStudio.scanQr} · 1080×1350 (4:5)
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <section aria-labelledby="shkoder-map-title" className="mt-12 border-t-4 border-[#E4191E] bg-white p-4">
        <h2 id="shkoder-map-title" className="text-2xl font-bold text-[#2F384B]">
          {lang === 'sq' ? 'Harta e bizneseve të Shkodrës' : 'Shkodër business map'}
        </h2>
        <p className="my-3 text-sm text-slate-700">
          {lang === 'sq' ? 'Harta ka mbulim të pjesshëm. Ndryshimet e pikave ruhen vetëm në këtë shfletues.' : 'Coverage is partial. Pin edits are saved only in this browser.'}
        </p>
        <a href="/shkoder-v1.html" target="_blank" rel="noopener noreferrer" className="font-semibold underline">
          {lang === 'sq' ? 'Hape hartën në skedë të re' : 'Open the map in a new tab'}
        </a>
        <iframe loading="lazy" title={lang === 'sq' ? 'Bizneset në Shkodër' : 'Businesses in Shkodër'} src="/shkoder-v1.html" className="mt-4 w-full border-0" style={{ height: 'clamp(640px, 80dvh, 940px)' }} />
      </section>
    </section>
  );
};
