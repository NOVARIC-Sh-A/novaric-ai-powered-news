import React, { useEffect, useState } from 'react';
import { ArrowLeft, Printer } from 'lucide-react';
import {
  getParagonLayerBDPage,
  PARAGON_LAYER_BD_PAGES,
  PARAGON_LAYER_BD_STATUS_BANNER,
  ParagonLayerBDPageKey,
} from '../data/paragonLayerBDNav';
import { renderWithSuperscript } from '../utils/textUtils';

export type LayerBDLang = 'sq' | 'en';

interface ParagonLayerBDShellProps {
  pageKey: ParagonLayerBDPageKey;
  onBack: () => void;
  onNavigatePage: (page: string) => void;
  children: (lang: LayerBDLang, pick: (sq: string, en: string) => string) => React.ReactNode;
}

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009AE4]';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let element = document.querySelector(`meta[${attr}='${key}']`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export const ParagonLayerBDShell: React.FC<ParagonLayerBDShellProps> = ({
  pageKey,
  onBack,
  onNavigatePage,
  children,
}) => {
  const page = getParagonLayerBDPage(pageKey);
  const [lang, setLang] = useState<LayerBDLang>('sq');
  const pick = (sq: string, en: string) => (lang === 'sq' ? sq : en);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetPage: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigatePage(targetPage);
  };

  useEffect(() => {
    const previousTitle = document.title;
    const canonical = document.querySelector('link[rel="canonical"]');
    const previousCanonical = canonical?.getAttribute('href') ?? 'https://media.novaric.al/';
    const robots = document.querySelector("meta[name='robots']");
    const previousRobots = robots?.getAttribute('content');
    const ogType = document.querySelector("meta[property='og:type']");
    const previousOgType = ogType?.getAttribute('content') ?? 'website';
    const canonicalHref = `https://media.novaric.al/?page=${pageKey}`;

    const applySeo = () => {
      document.title = page.seoTitle;
      upsertMeta('name', 'description', page.seoDescription);
      upsertMeta('name', 'robots', 'index, follow');
      upsertMeta('property', 'og:type', 'article');
      upsertMeta('property', 'og:url', canonicalHref);
      upsertMeta('property', 'og:title', page.seoTitle);
      upsertMeta('property', 'og:description', page.seoDescription);
      upsertMeta('property', 'og:locale', 'sq_AL');
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', canonicalHref);
    };

    applySeo();
    const timer = window.setTimeout(applySeo, 0);

    return () => {
      window.clearTimeout(timer);
      document.title = previousTitle;
      const restoreLink = document.querySelector('link[rel="canonical"]');
      if (restoreLink) restoreLink.setAttribute('href', previousCanonical);
      if (previousRobots) {
        upsertMeta('name', 'robots', previousRobots);
      } else {
        document.querySelector("meta[name='robots']")?.remove();
      }
      upsertMeta('property', 'og:type', previousOgType);
    };
  }, [page.seoDescription, page.seoTitle, pageKey]);

  return (
    <div className="min-h-screen bg-[#F3F5F8] text-[#2F384B] dark:bg-slate-950 dark:text-slate-100 font-['Arimo',sans-serif] antialiased">
      <style>{`
        @media print {
          .paragon-layer-bd-no-print { display: none !important; }
          .paragon-layer-bd-shell { background: #fff !important; color: #2F384B !important; }
          a { color: inherit !important; text-decoration: none !important; }
        }
      `}</style>

      <div className="paragon-layer-bd-shell">
        <div className="paragon-layer-bd-no-print bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href="/?page=paragonShkoder2027"
                onClick={(e) => handleLinkClick(e, 'paragonShkoder2027')}
                className={`inline-flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-slate-900 border border-[#009AE4] text-[#009AE4] hover:text-[#2F384B] dark:hover:text-white hover:bg-[#009AE4]/[0.05] transition-colors ${FOCUS_RING}`}
              >
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="text-left leading-tight">
                  <span className="block text-xs font-bold">
                    {renderWithSuperscript('Kthehu te PARAGON®')}
                  </span>
                  <span className="block text-[10.5px] text-slate-500 dark:text-slate-400">
                    {renderWithSuperscript('Back to PARAGON®')}
                  </span>
                </span>
              </a>

              <div className="flex flex-wrap items-center gap-2">
                <div
                  role="tablist"
                  aria-label={pick('Zgjidh gjuhën e faqes', 'Select page language')}
                  className="inline-flex items-center border border-slate-300 dark:border-slate-600 bg-[#F8FAFC] dark:bg-slate-800 p-0.5"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={lang === 'sq'}
                    onClick={() => setLang('sq')}
                    className={`px-2.5 py-1 text-xs sm:text-sm font-bold transition-colors ${FOCUS_RING} ${
                      lang === 'sq'
                        ? 'bg-[#2F384B] text-white'
                        : 'text-[#2F384B] dark:text-slate-100 hover:bg-slate-200/70 dark:hover:bg-slate-700'
                    }`}
                  >
                    SHQIP
                  </button>
                  <span className="px-1 text-slate-400" aria-hidden="true">
                    |
                  </span>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={lang === 'en'}
                    onClick={() => setLang('en')}
                    className={`px-2.5 py-1 text-xs sm:text-sm font-bold transition-colors ${FOCUS_RING} ${
                      lang === 'en'
                        ? 'bg-[#2F384B] text-white'
                        : 'text-[#2F384B] dark:text-slate-100 hover:bg-slate-200/70 dark:hover:bg-slate-700'
                    }`}
                  >
                    ENGLISH
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#2F384B] dark:border-slate-400 text-xs font-semibold text-[#2F384B] dark:text-slate-100 hover:bg-[#2F384B] hover:text-white transition-colors ${FOCUS_RING}`}
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  {pick('Printo', 'Print')}
                </button>
              </div>
            </div>

            <nav
              aria-label="Navigimi i Shtresës B dhe Shtresës D / Layer B and Layer D navigation"
              className="pt-2 border-t border-slate-200 dark:border-slate-700"
            >
              <div className="flex flex-wrap items-center gap-x-1 gap-y-1">
                <a
                  href="/?page=paragonShkoder2027"
                  onClick={(e) => handleLinkClick(e, 'paragonShkoder2027')}
                  className={`px-2.5 py-1.5 text-xs text-[#009AE4] hover:text-[#2F384B] dark:hover:text-white border-b-2 border-transparent hover:border-slate-300 ${FOCUS_RING}`}
                >
                  {pick('Qendra', 'Hub')}
                </a>
                {PARAGON_LAYER_BD_PAGES.map((item) => {
                  const isCurrent = item.key === pageKey;
                  return (
                    <a
                      key={item.key}
                      href={item.url}
                      aria-current={isCurrent ? 'page' : undefined}
                      onClick={(e) => handleLinkClick(e, item.key)}
                      className={`px-2.5 py-1.5 text-xs transition-colors ${FOCUS_RING} ${
                        isCurrent
                          ? 'font-bold text-[#2F384B] dark:text-white border-b-2 border-[#2F384B] dark:border-white bg-[#F8FAFC] dark:bg-slate-800'
                          : 'text-[#009AE4] hover:text-[#2F384B] dark:hover:text-white border-b-2 border-transparent hover:border-slate-300'
                      }`}
                    >
                      {lang === 'sq' ? item.shortSq : item.shortEn}
                    </a>
                  );
                })}
              </div>
            </nav>
          </div>
        </div>

        <div role="status" className="w-full bg-[#2F384B] text-white border-b border-[#1E2533]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 text-center leading-snug">
            <p className="text-xs sm:text-sm font-bold tracking-[0.01em]">
              {PARAGON_LAYER_BD_STATUS_BANNER.sq}
            </p>
            <p className="text-[11px] text-white/90 mt-0.5">{PARAGON_LAYER_BD_STATUS_BANNER.en}</p>
          </div>
        </div>

        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
          <header className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="h-[3px] w-full flex" aria-hidden="true">
              <div className="w-[72%] bg-[#2F384B]" />
              <div className="w-[28%] bg-[#009AE4]" />
            </div>
            <div className="p-6 sm:p-8 space-y-3">
              <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {renderWithSuperscript('NOVARIC® PARAGON® Shkodër 2027')}
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#2F384B] dark:text-white leading-tight">
                {page.titleSq}
              </h1>
              <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-snug">
                {page.titleEn}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {pick(
                  'Miratuar për publikim metodologjik nga Dr Alban Gj. THIKA, 21 Dhjetor 2026.',
                  'Authorized for methodological publication by Dr Alban Gj. THIKA, 21 December 2026.'
                )}
              </p>
            </div>
          </header>

          {children(lang, pick)}
        </main>
      </div>
    </div>
  );
};

export const LayerBDSection: React.FC<{
  id: string;
  titleSq: string;
  titleEn: string;
  children: React.ReactNode;
}> = ({ id, titleSq, titleEn, children }) => (
  <section
    aria-labelledby={id}
    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-6 sm:p-8 space-y-4"
  >
    <div className="pb-3 border-b border-slate-200 dark:border-slate-700">
      <h2 id={id} className="text-lg sm:text-xl font-bold text-[#2F384B] dark:text-white">
        {titleSq}
      </h2>
      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">{titleEn}</p>
    </div>
    {children}
  </section>
);

export const LayerBDBadge: React.FC<{ children: React.ReactNode; tone?: 'amber' | 'slate' | 'navy' }> = ({
  children,
  tone = 'amber',
}) => {
  const tones = {
    amber:
      'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-100',
    slate:
      'border-slate-300 bg-slate-50 text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200',
    navy: 'border-[#2F384B] bg-[#2F384B] text-white',
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-[11px] font-semibold border ${tones[tone]}`}>
      {children}
    </span>
  );
};

export const LayerBDTableWrap: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="overflow-x-auto border border-slate-200 dark:border-slate-700">{children}</div>
);
