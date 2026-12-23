import React, { useCallback, useEffect, useState } from 'react';
import { ShowcaseLang } from './showcase/ShowcaseBrand';
import { ShowcaseMasthead, ShowcaseSectionId } from './showcase/ShowcaseMasthead';
import { HeroAndServicesModule } from './showcase/HeroAndServicesModule';
import { ShkoderMarketModule } from './showcase/ShkoderMarketModule';
import { MediaHouseStudioModule } from './showcase/MediaHouseStudioModule';
import { ReadinessAndContactModule } from './showcase/ReadinessAndContactModule';

interface NovaricShowcasePageProps {
  onBackToPortal?: () => void;
}

const CANONICAL_SHOWCASE_URL = 'https://media.novaric.al/novaric-showcase';

export const NovaricShowcasePage: React.FC<NovaricShowcasePageProps> = ({
  onBackToPortal,
}) => {
  const [lang, setLang] = useState<ShowcaseLang>('sq');
  const [activeSection, setActiveSection] = useState<ShowcaseSectionId>('overview');
  const [highlightedPillarId, setHighlightedPillarId] = useState<string | null>(null);
  const [openFirstCardSignal, setOpenFirstCardSignal] = useState(0);

  // Sync document metadata for standalone showcase deployment
  useEffect(() => {
    const prevTitle = document.title;
    const title =
      lang === 'sq'
        ? 'NOVARIC® Showcase — Media me AI, Inteligjenca e Tregut & Modernizimi i Biznesit'
        : 'NOVARIC® Showcase — AI-Powered Media, Market Intelligence & Business Modernization';
    const description =
      lang === 'sq'
        ? 'Të dhëna të verifikuara QKB për Qarkun Shkodër (2026–2027), studio live e kartave mediatike 4:5 dhe vetë-kontroll i gatishmërisë digjitale nga NOVARIC® Media House.'
        : 'Verified QKB Shkodër County 2026–2027 business intelligence, live 4:5 media card studio, and 2027 AI & digital readiness self-check by NOVARIC® Media House.';

    document.title = title;
    const prevHtmlLang = document.documentElement.lang;
    document.documentElement.lang = lang;

    let descEl = document.querySelector("meta[name='description']");
    const prevDesc = descEl?.getAttribute('content') ?? null;
    if (!descEl) {
      descEl = document.createElement('meta');
      descEl.setAttribute('name', 'description');
      document.head.appendChild(descEl);
    }
    descEl.setAttribute('content', description);

    let canonicalEl = document.querySelector("link[rel='canonical']") as HTMLLinkElement | null;
    const prevCanonical = canonicalEl?.getAttribute('href') ?? null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', CANONICAL_SHOWCASE_URL);

    return () => {
      document.title = prevTitle;
      document.documentElement.lang = prevHtmlLang;
      if (descEl && prevDesc !== null) descEl.setAttribute('content', prevDesc);
      if (canonicalEl && prevCanonical !== null) canonicalEl.setAttribute('href', prevCanonical);
    };
  }, [lang]);

  // Track active section while scrolling for masthead underline state
  useEffect(() => {
    const sectionIds: ShowcaseSectionId[] = ['overview', 'market', 'media', 'partner'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id as ShowcaseSectionId;
          if (sectionIds.includes(id)) {
            setActiveSection(id);
          }
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigateSection = useCallback((id: ShowcaseSectionId) => {
    setActiveSection(id);
    if (id === 'media') {
      const el = document.getElementById('media');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenCardStudioFromHero = useCallback((id: ShowcaseSectionId) => {
    handleNavigateSection(id);
    if (id === 'media') {
      window.setTimeout(() => {
        setOpenFirstCardSignal((n) => n + 1);
      }, 350);
    }
  }, [handleNavigateSection]);

  const handleSelectPillarInquiry = useCallback((pillarId: string) => {
    setHighlightedPillarId(pillarId);
    const el = document.getElementById('partner');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div
      lang={lang}
      className="novaric-showcase min-h-screen w-full bg-[#f8fafc] text-[#2F384B] font-sans antialiased"
    >
      <style>{
        [
          ['bg', 'background-color'], ['text', 'color'], ['border', 'border-color'],
        ].map(([prefix, property]) => {
          const tones = [
            'black', 'slate-800', 'slate-900', 'slate-950', 'gray-900', 'gray-950',
            'blue-600', 'blue-700', 'blue-800', 'blue-900', 'blue-950',
            '[#000000]', '[#000]', '[#020617]', '[#0f172a]', '[#111827]',
            '[#1e293b]', '[#30384b]', '[#0e7490]', '[#007ab5]', '[#0369a1]',
          ];
          const selectors = tones.map(tone =>
            '.novaric-showcase [class~="' + prefix + '-' + tone + '" i]'
          );
          return selectors.join(', ') + ' { ' + property + ': #2F384B; }';
        }).join('\n')
      }</style>
      <ShowcaseMasthead
        lang={lang}
        onChangeLang={setLang}
        activeSection={activeSection}
        onNavigateSection={handleNavigateSection}
        onBackToPortal={onBackToPortal}
      />

      <main>
        <HeroAndServicesModule
          lang={lang}
          onNavigateSection={handleOpenCardStudioFromHero}
          onSelectPillarInquiry={handleSelectPillarInquiry}
        />

        <ShkoderMarketModule
          lang={lang}
          onNavigateSection={handleNavigateSection}
        />

        <MediaHouseStudioModule
          lang={lang}
          openFirstCardSignal={openFirstCardSignal}
        />

        <ReadinessAndContactModule
          lang={lang}
          highlightedPillarId={highlightedPillarId}
          onNavigateSection={handleNavigateSection}
          onBackToPortal={onBackToPortal}
        />
      </main>
    </div>
  );
};
