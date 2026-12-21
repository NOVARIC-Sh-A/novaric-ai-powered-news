import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpDown,
  ChevronDown,
  ChevronRight,
  Menu,
  Search,
  X,
} from 'lucide-react';
import { useLanguage, Language } from '../contexts/LanguageContext';
import {
  H01_ADMIN_UNITS,
  H01_AGE_RATIOS,
  H01_COHORT_SURVIVAL_MIGRATION,
  H01_COMPARATOR_AGEING,
  H01_COMPARATOR_MATCH_TABLE,
  H01_DENSITY_CANDIDATES,
  H01_DISCREPANCY_REGISTER,
  H01_FORENSIC_REGISTER,
  H01_GHSL_COMPARATORS,
  H01_HARMONISED_TERRITORIES,
  H01_KEY_FIGURES,
  H01_LONGITUDINAL_SERIES,
  H01_META,
  H01_NON_GHSL_COMPARATORS,
  H01_PYRAMID_BANDS,
  H01_PYRAMID_TOTALS,
  H01_SOURCES_LIST,
} from '../data/paragonH01Data';
import { renderWithSuperscript } from '../utils/textUtils';

interface ParagonH01DetailPageProps {
  onBack: () => void;
}

type SortField = 'id' | 'scope' | 'verdict' | 'referenceDate';
type SortDir = 'asc' | 'desc';
type VerdictFilter = 'all' | 'verified_qualified' | 'insufficient_evidence';

const SECTION_INDEX = [
  { id: 'b1', code: 'B1', sq: 'Përmbledhje', en: 'Overview' },
  { id: 'b2', code: 'B2', sq: 'Territoret e harmonizuara', en: 'Harmonised territories' },
  { id: 'b3', code: 'B3', sq: 'Dendësia (V04 · VQ)', en: 'Density (V04 · VQ)' },
  { id: 'b4', code: 'B4', sq: 'Regjistri forenzik', en: 'Forensic register' },
  { id: 'b5', code: 'B5', sq: 'Piramida e popullsisë', en: 'Population pyramid' },
  { id: 'b6', code: 'B6', sq: 'DEM02 Struktura gjeneracionale', en: 'DEM02 Generational structure' },
  { id: 'b7', code: 'B7', sq: 'DEM01 Përbërja & lëvizshmëria', en: 'DEM01 Composition & mobility' },
  { id: 'b8', code: 'B8', sq: 'Seria longitudinale 1990–2026', en: 'Longitudinal series 1990–2026' },
  { id: 'b9', code: 'B9', sq: 'Qytetet krahasuese', en: 'Comparator cities' },
  { id: 'b10', code: 'B10', sq: 'Burimet & kufizimet', en: 'Sources & limitations' },
];

const HERO_TERRITORIAL_PLATES = [
  {
    id: 'city',
    levelSq: 'Njësia e qytetit',
    levelEn: 'City administrative unit',
    value: '61,633',
    change: '−20.0%',
    span: '77,075 → 61,633',
    source: 'INSTAT Census 2023, Tab. 3.1, p. 108 (E4)',
    rings: 1,
  },
  {
    id: 'municipality',
    levelSq: 'Bashkia Shkodër',
    levelEn: 'Shkodër Municipality',
    value: '102,434',
    change: '−24.5%',
    span: '135,612 → 102,434',
    source: 'INSTAT Census 2023, Tab. 2.1 p. 84 & Tab. 2.2 p. 85 (E4)',
    rings: 2,
  },
  {
    id: 'prefecture',
    levelSq: 'Qarku Shkodër',
    levelEn: 'Shkodër Prefecture',
    value: '154,479',
    change: '−28.3%',
    span: '215,347 → 154,479',
    source: 'INSTAT Census 2023, S1 p. 9 & Tab. 2.2 p. 85 (E4)',
    rings: 3,
  },
];

// Shared focus-visible ring class for consistent keyboard accessibility
const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009AE4]';

// Safe presentation formatter for dual-formatted strings in paragonH01Data.ts
// Preserves all numerical figures verbatim without altering the source data module.
function formatDataString(raw: string, lang: Language): string {
  if (lang === 'sq') {
    return raw
      .replace(' · per year (compound)', '')
      .replace(' · EU27 +0.18% / year', '')
      .replace(' / 43.00 years', '')
      .replace(' (per year)', '')
      .replace(' / ≈ 43 years', '')
      .replace(' / Not joined to census', '')
      .replace(' / city)', ')')
      .replace(' / municipality)', ')')
      .replace(' / other directive cities', '')
      .replace(' / City unit', '')
      .replace(' / Municipality', '')
      .replace(' / Prefecture', '')
      .replace(' / Modelled', '');
  }

  // English presentation mapping for mixed/Albanian unit tokens in static data strings
  const exactMap: Record<string, string> = {
    '−2.31% / vit (kompound) · per year (compound)': '−2.31% / year (compound)',
    'BE27 +0.18% / vit · EU27 +0.18% / year': 'EU27 +0.18% / year',
    '43.00 vjet / 43.00 years (DR-13)': '43.00 years (DR-13)',
    'Nuk bashkohet me censusin / Not joined to census': 'Not joined to census',
    'Shkodër (qyteti / city)': 'Shkodër (city)',
    'Elbasan (bashkia / municipality)': 'Elbasan (municipality)',
    'Struga & qytete të tjera të direktivës / other directive cities':
      'Struga & other directive cities',
    '117.4/km² (tokë, 872.71 km²) · 112.3–112.4/km² (gjithsej me ujë, 911.35 km²)':
      '117.4/km² (land, 872.71 km²) · 112.3–112.4/km² (total incl. water, 911.35 km²)',
    '−2.31% / vit': '−2.31% / year',
    '102,434 (61,633 qytet + 40,801 të tjera)': '102,434 (61,633 city + 40,801 other units)',
    '≈ 43.0 vjet (42.96–43.04)': '≈ 43.0 years (42.96–43.04)',
    '131.6 për 100': '131.6 per 100',
    '145.4 për 100': '145.4 per 100',
    '24.8 (Bashkia) · 23.3 (Qyteti)': '24.8 (Municipality) · 23.3 (City unit)',
    '32.6 (Bashkia) · 33.9 (Qyteti)': '32.6 (Municipality) · 33.9 (City unit)',
    '57.4 (Bashkia) · 57.2 (Qyteti)': '57.4 (Municipality) · 57.2 (City unit)',
    '73.1 për 100': '73.1 per 100',
    '74.2 për 100': '74.2 per 100',
    '15.7% (16,125 banorë)': '15.7% (16,125 residents)',
    '20,791 gra · 241.3 / 1,000': '20,791 women · 241.3 / 1,000',
    '2.33 fëmijë · 39.5% pa fëmijë': '2.33 children · 39.5% childless',
    '−233 (Qarku 2024) · −184 (Bashkia 2024)': '−233 (Prefecture 2024) · −184 (Municipality 2024)',
    '79.2 vjet (M 77.4 / F 81.1) · HALE 68.3': '79.2 years (M 77.4 / F 81.1) · HALE 68.3',
    '102,010 shqiptare · 424 të huaj/pa shtetësi (0.41%)':
      '102,010 Albanian · 424 foreign/stateless (0.41%)',
    '92,334 Qarku Shkodër · 8,789 qark tjetër · 1,311 jashtë vendit':
      '92,334 Shkodër Prefecture · 8,789 other prefecture · 1,311 abroad',
    '4,058 që nga 2011 · 967 në 2023': '4,058 since 2011 · 967 in 2023',
    '112.3–112.4 banorë/km²': '112.3–112.4 residents/km²',
    '117.4 banorë/km²': '117.4 residents/km²',
  };

  return exactMap[raw] ?? raw;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Accessible draft status strip at the start of every analytical section
const DraftFigureLine: React.FC<{ lang: Language }> = ({ lang }) => (
  <div className="mb-6 flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 text-sm">
    <span className="inline-flex items-center gap-2 font-bold text-[#2F384B]">
      <span
        aria-hidden="true"
        className="inline-block w-2 h-2 bg-[#E4191E] shrink-0"
      />
      <span>{lang === 'sq' ? H01_META.draftStampSq : H01_META.draftStampEn}</span>
    </span>
    <span className="font-mono text-xs font-semibold text-slate-600">
      {lang === 'sq' ? 'Shkalla e evidencës: E4' : 'Evidence grade: E4'}
    </span>
  </div>
);

// Editorial Magazine Folio Section Heading
const MagazineSectionHeading: React.FC<{
  id: string;
  code: string;
  title: string;
  folioMeta?: string;
  scrollMarginPx: number;
}> = ({ id, code, title, folioMeta, scrollMarginPx }) => (
  <header
    id={id}
    style={{ scrollMarginTop: `${scrollMarginPx}px` }}
    className="mb-6"
  >
    <div className="border-t-2 border-[#2F384B] pt-1">
      <div className="border-t border-slate-200 pt-3 flex flex-wrap items-baseline justify-between gap-3">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-2xl sm:text-[28px] font-bold tracking-tight text-[#009AE4] leading-none">
            {code}
          </span>
          <span className="text-xs font-bold uppercase tracking-[0.1em] text-slate-600">
            {renderWithSuperscript('PARAGON® SHKODËR 2027 · H01')}
          </span>
        </div>
        {folioMeta && (
          <span className="font-mono text-xs text-slate-600">
            {folioMeta}
          </span>
        )}
      </div>
    </div>

    <h2 className="mt-3 text-2xl sm:text-[28px] font-bold text-[#2F384B] tracking-tight leading-[1.2] text-balance">
      {renderWithSuperscript(title)}
    </h2>
  </header>
);

// Keyboard-focusable responsive table container with clear mobile horizontal-scroll hint
const ResponsiveTable: React.FC<{
  ariaLabel: string;
  lang: Language;
  children: React.ReactNode;
  className?: string;
}> = ({ ariaLabel, lang, children, className = '' }) => (
  <div className={className}>
    <p
      aria-hidden="true"
      className="mb-2 text-xs text-slate-600 md:hidden flex items-center gap-1.5"
    >
      <span className="font-mono font-bold text-[#0073AC]">↔</span>
      <span>
        {lang === 'sq'
          ? 'Rrëshqitni horizontalisht për të parë të gjitha kolonat'
          : 'Scroll horizontally to view all columns'}
      </span>
    </p>
    <div
      role="region"
      tabIndex={0}
      aria-label={ariaLabel}
      className={`overflow-x-auto border border-slate-200 bg-white ${FOCUS_RING}`}
    >
      {children}
    </div>
  </div>
);

// Concentric territorial scope emblem (decorative; paired with explicit labels)
const ScopeRingsMark: React.FC<{ activeLevel: number }> = ({ activeLevel }) => (
  <svg width="38" height="38" viewBox="0 0 38 38" aria-hidden="true" className="shrink-0">
    <circle
      cx="19"
      cy="19"
      r="16.5"
      fill={activeLevel === 3 ? '#2F384B' : 'none'}
      fillOpacity={activeLevel === 3 ? 0.08 : 0}
      stroke={activeLevel === 3 ? '#2F384B' : '#CBD5E1'}
      strokeWidth={activeLevel === 3 ? 1.6 : 1}
    />
    <circle
      cx="19"
      cy="19"
      r="11"
      fill={activeLevel === 2 ? '#009AE4' : 'none'}
      fillOpacity={activeLevel === 2 ? 0.14 : 0}
      stroke={activeLevel === 2 ? '#009AE4' : '#94A3B8'}
      strokeWidth={activeLevel === 2 ? 1.6 : 1}
    />
    <circle
      cx="19"
      cy="19"
      r="5"
      fill={activeLevel === 1 ? '#009AE4' : '#2F384B'}
      fillOpacity={activeLevel === 1 ? 0.9 : 0.35}
    />
  </svg>
);

export const ParagonH01DetailPage: React.FC<ParagonH01DetailPageProps> = ({ onBack }) => {
  const { language, setLanguage } = useLanguage();
  const lang: Language = language === 'en' ? 'en' : 'sq';
  const pick = useCallback((sq: string, en: string) => (lang === 'sq' ? sq : en), [lang]);

  const [activeSection, setActiveSection] = useState<string>('b1');
  const [stickyTopOffset, setStickyTopOffset] = useState<number>(0);
  const [frozenBarHeight, setFrozenBarHeight] = useState<number>(132);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState<boolean>(false);

  const [sortField, setSortField] = useState<SortField>('id');
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  const [verdictFilter, setVerdictFilter] = useState<VerdictFilter>('all');
  const [registerFilter, setRegisterFilter] = useState('');
  const [isDrOpen, setIsDrOpen] = useState(false);
  const [highlightedDr, setHighlightedDr] = useState<string | null>(null);
  const [isPyramidTableOpen, setIsPyramidTableOpen] = useState(false);
  const [isLongitudinalTableOpen, setIsLongitudinalTableOpen] = useState(false);

  const [activeBand, setActiveBand] = useState<(typeof H01_PYRAMID_BANDS)[number] | null>(null);
  const [activeSeriesId, setActiveSeriesId] = useState<string | null>(null);
  const [activePoint, setActivePoint] = useState<{
    seriesSq: string;
    seriesEn: string;
    year: number;
    value: number;
    source: string;
    provenance: string;
  } | null>(null);

  const frozenHeaderRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  // Measure parent global sticky navbar & local sticky header via ResizeObserver ONLY (zero scroll polling)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const globalSticky = document.querySelector<HTMLElement>('#app-wrapper > .sticky.top-0');

    const syncHeights = () => {
      const parentH = globalSticky ? Math.round(globalSticky.getBoundingClientRect().height) : 0;
      const localH = frozenHeaderRef.current
        ? Math.round(frozenHeaderRef.current.getBoundingClientRect().height)
        : 132;
      setStickyTopOffset((prev) => (prev !== parentH ? parentH : prev));
      setFrozenBarHeight((prev) => (prev !== localH ? localH : prev));
    };

    syncHeights();

    let ro: ResizeObserver | null = null;
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(syncHeights);
      if (globalSticky) ro.observe(globalSticky);
      if (frozenHeaderRef.current) ro.observe(frozenHeaderRef.current);
    }

    window.addEventListener('resize', syncHeights, { passive: true });
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', syncHeights);
    };
  }, []);

  const scrollMarginPx = stickyTopOffset + frozenBarHeight + 20;

  // Track active section via IntersectionObserver (ZERO React state updates on intermediate scroll frames)
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    const topMargin = -(stickyTopOffset + frozenBarHeight + 24);
    const visibleMap = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const secId = entry.target.getAttribute('data-section-id');
          if (!secId) continue;
          if (entry.isIntersecting) {
            visibleMap.set(secId, entry.boundingClientRect.top);
          } else {
            visibleMap.delete(secId);
          }
        }

        if (visibleMap.size > 0) {
          // Pick the topmost visible section in document order
          for (const sec of SECTION_INDEX) {
            if (visibleMap.has(sec.id)) {
              setActiveSection((prev) => (prev !== sec.id ? sec.id : prev));
              break;
            }
          }
        }
      },
      {
        rootMargin: `${topMargin}px 0px -60% 0px`,
        threshold: [0, 0.1],
      }
    );

    const targets = document.querySelectorAll<HTMLElement>('[data-section-id]');
    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [stickyTopOffset, frozenBarHeight]);

  // Direct DOM reading-progress bar via requestAnimationFrame (ZERO React re-renders during scroll)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const bar = progressBarRef.current;
      if (!bar) return;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Close mobile section drawer on Escape key
  useEffect(() => {
    if (!isMobileNavOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileNavOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileNavOpen]);

  const scrollToAnchor = (id: string) => {
    setActiveSection(id);
    setIsMobileNavOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const targetY = el.getBoundingClientRect().top + window.scrollY - scrollMarginPx + 4;
      window.scrollTo({
        top: Math.max(0, targetY),
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
    }
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  const jumpToDiscrepancy = (refStr: string) => {
    const firstCode = refStr.split(',')[0].trim();
    setIsDrOpen(true);
    setHighlightedDr(firstCode);
    window.requestAnimationFrame(() => {
      const el = document.getElementById(`dr-${firstCode}`);
      if (el) {
        el.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'center',
        });
      }
    });
  };

  const sortedForensicRows = useMemo(() => {
    const q = registerFilter.trim().toLowerCase();
    const filtered = H01_FORENSIC_REGISTER.filter((row) => {
      const matchVerdict = verdictFilter === 'all' || row.verdictKey === verdictFilter;
      const matchQuery =
        !q ||
        row.id.toLowerCase().includes(q) ||
        row.indicatorSq.toLowerCase().includes(q) ||
        row.indicatorEn.toLowerCase().includes(q) ||
        row.scopeSq.toLowerCase().includes(q) ||
        row.scopeEn.toLowerCase().includes(q) ||
        row.source.toLowerCase().includes(q) ||
        row.discrepancyRef.toLowerCase().includes(q);
      return matchVerdict && matchQuery;
    });

    filtered.sort((a, b) => {
      let cmp = 0;
      if (sortField === 'id') {
        cmp = a.id.localeCompare(b.id, undefined, { numeric: true });
      } else if (sortField === 'scope') {
        cmp = (lang === 'sq' ? a.scopeSq : a.scopeEn).localeCompare(
          lang === 'sq' ? b.scopeSq : b.scopeEn
        );
      } else if (sortField === 'verdict') {
        cmp = a.verdictKey.localeCompare(b.verdictKey);
      } else if (sortField === 'referenceDate') {
        cmp = a.referenceDate.localeCompare(b.referenceDate);
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });

    return filtered;
  }, [registerFilter, verdictFilter, sortField, sortDir, lang]);

  const pyramidOrdered = useMemo(() => [...H01_PYRAMID_BANDS].reverse(), []);
  const pyramidAxisMax = 5000;

  const broadAgeSummary = useMemo(() => {
    const young = H01_PYRAMID_BANDS.slice(0, 3).reduce((s, b) => s + b.total, 0);
    const working = H01_PYRAMID_BANDS.slice(3, 13).reduce((s, b) => s + b.total, 0);
    const older = H01_PYRAMID_BANDS.slice(13).reduce((s, b) => s + b.total, 0);
    const total = young + working + older;
    return {
      young,
      working,
      older,
      total,
      youngPct: ((young / total) * 100).toFixed(1),
      workingPct: ((working / total) * 100).toFixed(1),
      olderPct: ((older / total) * 100).toFixed(1),
    };
  }, []);

  // Flattened longitudinal table rows for full screen-reader / keyboard data equivalence
  const longitudinalFlatRows = useMemo(
    () =>
      H01_LONGITUDINAL_SERIES.flatMap((series) =>
        series.points.map((pt) => ({
          key: `${series.id}-${pt.year}`,
          seriesId: series.id,
          seriesName: lang === 'sq' ? series.nameSq : series.nameEn,
          scope: lang === 'sq' ? series.scopeSq : series.scopeEn,
          year: pt.year,
          value: pt.value,
          source: pt.source,
          provenance: pt.provenance,
        }))
      ),
    [lang]
  );

  // Longitudinal SVG chart geometry (1990..2026, Y: 40,000..230,000)
  const chartW = 920;
  const chartH = 420;
  const padL = 78;
  const padR = 148;
  const padT = 50;
  const padB = 62;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;
  const minYear = 1990;
  const maxYear = 2026;
  const minVal = 40000;
  const maxVal = 230000;

  const xForYear = (year: number) => padL + ((year - minYear) / (maxYear - minYear)) * plotW;
  const yForVal = (val: number) => padT + plotH - ((val - minVal) / (maxVal - minVal)) * plotH;

  const yTicks = [50000, 100000, 150000, 200000];
  const xTicks = [1990, 1995, 2000, 2005, 2010, 2015, 2020, 2023, 2025];

  const seriesEndLabels: Record<string, { sq: string; en: string; dy: number }> = {
    'prefecture-census': { sq: 'Qarku 154,479', en: 'Prefecture 154,479', dy: -10 },
    'prefecture-eurostat-post': { sq: 'Eurostat 149,496', en: 'Eurostat 149,496', dy: 8 },
    'municipality-census': { sq: 'Bashkia 102,434', en: 'Municipality 102,434', dy: 4 },
    'ghsl-urban': { sq: 'GHSL 77,144', en: 'GHSL 77,144', dy: 4 },
    'city-census': { sq: 'Qyteti 61,633', en: 'City unit 61,633', dy: 4 },
  };

  const maxGhsl = Math.max(...H01_GHSL_COMPARATORS.map((r) => r.population2025));

  const activeSectionMeta =
    SECTION_INDEX.find((s) => s.id === activeSection) ?? SECTION_INDEX[0];
  const activeSectionPos =
    SECTION_INDEX.findIndex((s) => s.id === activeSection) + 1;

  const getAriaSort = (field: SortField): 'ascending' | 'descending' | 'none' => {
    if (sortField !== field) return 'none';
    return sortDir === 'asc' ? 'ascending' : 'descending';
  };

  return (
    <div className="min-h-screen bg-[#F3F5F8] text-[#2F384B] font-['Arimo',sans-serif] antialiased">
      {/* ================================================================== */}
      {/* COMPACT STICKY HEADER ASSEMBLY (Zero horizontal sliding bar)       */}
      {/* Draft Ribbon + Utility/Language Bar + Responsive B1–B10 Nav        */}
      {/* ================================================================== */}
      <div
        ref={frozenHeaderRef}
        style={{ top: `${stickyTopOffset}px` }}
        className="sticky z-40 w-full bg-white shadow-[0_2px_10px_rgba(47,56,75,0.08)]"
      >
        {/* Persistent Media Red Frozen Internal Research Status Banner */}
        <div
          role="status"
          className="w-full bg-[#E4191E] text-white border-b border-[#B91C1C]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 text-center leading-snug">
            <p className="text-xs sm:text-sm font-bold tracking-[0.01em]">
              Kërkim i brendshëm — regjistrat H01–H10 të ngrirë v1.0 më 20 dhjetor 2026. Pa pikë të përbërë. Nuk është publikuar.
            </p>
            <p className="text-[11px] text-white/90 mt-0.5">
              Internal research — H01–H10 registers frozen v1.0 on 20 December 2026. No composite score. Not published.
            </p>
          </div>
        </div>

        {/* Utility Bar: Breadcrumb + SQ/EN Switch + Back to PARAGON */}
        <div className="border-b border-slate-200 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <nav
              aria-label={pick('Shtegu i faqes', 'Breadcrumb')}
              className="text-sm text-slate-600 flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                onClick={onBack}
                className={`text-[#0073AC] hover:text-[#2F384B] font-bold transition-colors motion-reduce:transition-none whitespace-nowrap ${FOCUS_RING}`}
              >
                {renderWithSuperscript('PARAGON® Shkodër 2027')}
              </button>
              <span aria-hidden="true" className="text-slate-400">
                ›
              </span>
              <span className="text-slate-700 whitespace-nowrap">
                {pick('Habitati', 'Habitat')}
              </span>
              <span aria-hidden="true" className="text-slate-400">
                ›
              </span>
              <span className="font-mono font-bold text-[#2F384B] whitespace-nowrap">H01</span>
              <span className="hidden lg:inline text-slate-300 mx-1" aria-hidden="true">
                |
              </span>
              <span className="hidden lg:inline text-xs text-slate-600">
                {pick('Dosja Demografike · E4 · 30 tregues', 'Demographic Dossier · E4 · 30 indicators')}
              </span>
            </nav>

            <div className="flex items-center gap-3">
              {/* Page-level SQ / EN Language Switcher (synced with app-wide LanguageContext) */}
              <div
                role="group"
                aria-label={pick('Zgjidh gjuhën e raportit', 'Select report language')}
                className="inline-flex items-center border border-slate-300 bg-[#F8FAFC] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setLanguage('sq')}
                  aria-pressed={lang === 'sq'}
                  className={`px-2.5 py-1 text-xs sm:text-sm font-bold transition-colors motion-reduce:transition-none ${FOCUS_RING} ${
                    lang === 'sq'
                      ? 'bg-[#2F384B] text-white'
                      : 'text-[#2F384B] hover:bg-slate-200/70'
                  }`}
                >
                  SQ
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  aria-pressed={lang === 'en'}
                  className={`px-2.5 py-1 text-xs sm:text-sm font-bold transition-colors motion-reduce:transition-none ${FOCUS_RING} ${
                    lang === 'en'
                      ? 'bg-[#2F384B] text-white'
                      : 'text-[#2F384B] hover:bg-slate-200/70'
                  }`}
                >
                  EN
                </button>
              </div>

              <button
                type="button"
                onClick={onBack}
                className={`inline-flex items-center gap-1.5 text-sm font-bold text-[#0073AC] hover:text-[#2F384B] transition-colors motion-reduce:transition-none whitespace-nowrap ${FOCUS_RING}`}
              >
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'sq' ? (
                    <>Kthehu te {renderWithSuperscript('PARAGON®')}</>
                  ) : (
                    <>Back to {renderWithSuperscript('PARAGON®')}</>
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* RESPONSIVE SECTION NAVIGATION (B1–B10) */}
        <nav
          aria-label={pick('Indeksi i seksioneve H01', 'H01 report sections')}
          className="bg-[#F8FAFC] border-b border-slate-200"
        >
          {/* Mobile (< md): Compact collapsible selector — saves screen space & prevents clipping */}
          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setIsMobileNavOpen((prev) => !prev)}
              aria-expanded={isMobileNavOpen}
              aria-controls="h01-mobile-section-menu"
              className={`w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left text-sm bg-[#F8FAFC] hover:bg-white transition-colors motion-reduce:transition-none ${FOCUS_RING}`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Menu className="w-4 h-4 text-[#0073AC] shrink-0" aria-hidden="true" />
                <span className="font-mono font-bold text-[#0073AC] shrink-0">
                  {activeSectionMeta.code}
                </span>
                <span className="font-bold text-[#2F384B] truncate">
                  {pick(activeSectionMeta.sq, activeSectionMeta.en)}
                </span>
              </span>
              <span className="inline-flex items-center gap-2 shrink-0 text-xs font-mono text-slate-600">
                <span>{activeSectionPos}/10</span>
                {isMobileNavOpen ? (
                  <X className="w-4 h-4 text-[#2F384B]" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#2F384B]" aria-hidden="true" />
                )}
              </span>
            </button>

            {isMobileNavOpen && (
              <div
                id="h01-mobile-section-menu"
                className="border-t border-slate-200 bg-white max-h-[60vh] overflow-y-auto divide-y divide-slate-100"
              >
                {SECTION_INDEX.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToAnchor(item.id)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`w-full px-4 py-3 text-left flex items-baseline gap-3 text-sm transition-colors motion-reduce:transition-none ${FOCUS_RING} ${
                        isActive
                          ? 'bg-[#F8FAFC] text-[#2F384B] font-bold border-l-4 border-[#009AE4]'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className={`font-mono text-xs font-bold shrink-0 ${
                          isActive ? 'text-[#0073AC]' : 'text-slate-600'
                        }`}
                      >
                        {item.code}
                      </span>
                      <span className="leading-snug">{pick(item.sq, item.en)}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Tablet / Desktop (md+): Compact Frozen 2-Row 5 × 2 Matrix (Zero scrollbar) */}
          <div className="hidden md:block max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-5 border-l border-slate-200/80">
              {SECTION_INDEX.map((item, idx) => {
                const isActive = activeSection === item.id;
                const isFirstRow = idx < 5;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToAnchor(item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`group relative text-left px-3 py-2 border-r border-slate-200/80 transition-colors motion-reduce:transition-none ${FOCUS_RING} ${
                      isFirstRow ? 'border-b border-slate-200/80' : ''
                    } ${
                      isActive
                        ? 'bg-white text-[#2F384B]'
                        : 'bg-transparent text-slate-700 hover:bg-white/90 hover:text-[#2F384B]'
                    }`}
                  >
                    <span className="flex items-baseline gap-2">
                      <span
                        className={`font-mono text-xs font-bold shrink-0 ${
                          isActive ? 'text-[#0073AC]' : 'text-slate-600 group-hover:text-[#0073AC]'
                        }`}
                      >
                        {item.code}
                      </span>
                      <span
                        className={`text-[13px] leading-snug ${
                          isActive ? 'font-bold text-[#2F384B]' : 'font-medium'
                        }`}
                      >
                        {pick(item.sq, item.en)}
                      </span>
                    </span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#009AE4]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        {/* 2px Reading-Depth Hairline — GPU scaleX updated directly via ref (Zero scroll re-renders) */}
        <div className="h-[2px] w-full bg-slate-200/80 overflow-hidden" aria-hidden="true">
          <div
            ref={progressBarRef}
            className="h-full w-full bg-[#009AE4] origin-left"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>

      {/* ================================================================== */}
      {/* MAIN EDITORIAL BROADSHEET CANVAS (max-w-6xl)                       */}
      {/* ================================================================== */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
        {/* ================================================================ */}
        {/* B1 — OVERVIEW / PËRMBLEDHJE                                      */}
        {/* ================================================================ */}
        <section
          data-section-id="b1"
          className="bg-white border border-slate-200 overflow-hidden shadow-[0_1px_4px_rgba(47,56,75,0.04)]"
        >
          {/* Corporate Navy Magazine Masthead */}
          <div
            id="b1"
            style={{ scrollMarginTop: `${scrollMarginPx}px` }}
            className="bg-[#2F384B] text-white px-6 sm:px-10 py-8 sm:py-10 relative overflow-hidden"
          >
            <svg
              aria-hidden="true"
              className="absolute right-0 top-0 h-full w-80 opacity-[0.09] pointer-events-none"
              viewBox="0 0 320 260"
              fill="none"
            >
              <circle cx="240" cy="130" r="115" stroke="#FFFFFF" strokeWidth="1" />
              <circle cx="240" cy="130" r="78" stroke="#009AE4" strokeWidth="1.5" />
              <circle cx="240" cy="130" r="40" stroke="#FFFFFF" strokeWidth="1" />
              <line x1="125" y1="130" x2="320" y2="130" stroke="#FFFFFF" strokeWidth="0.75" strokeDasharray="3 3" />
              <line x1="240" y1="15" x2="240" y2="245" stroke="#FFFFFF" strokeWidth="0.75" strokeDasharray="3 3" />
            </svg>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono tracking-wider uppercase">
                  <span className="text-white font-bold border-b-2 border-[#009AE4] pb-0.5">
                    {pick('B1 · DOSJA E HABITATIT', 'B1 · HABITAT DOSSIER')}
                  </span>
                  <span className="text-slate-400" aria-hidden="true">
                    /
                  </span>
                  <span className="text-slate-200">
                    {renderWithSuperscript('PARAGON® SHKODËR 2027 · H01')}
                  </span>
                </div>

                <h1 className="mt-4 text-3xl sm:text-[40px] font-bold tracking-tight leading-[1.15] text-white text-balance">
                  {pick(H01_META.titleSq, H01_META.titleEn)}
                </h1>

                <p className="mt-5 pt-5 border-t border-white/20 max-w-[65ch] text-base text-slate-100 leading-[1.65]">
                  {pick(H01_META.descriptionSq, H01_META.descriptionEn)}
                </p>
              </div>

              {/* Right Column: Prominent Media Red Verdict Stamp + Governance Rule */}
              <div className="lg:col-span-4 space-y-4">
                <div className="bg-white border-2 border-[#E4191E] px-4 py-4 text-[#B91C1C]">
                  <p className="text-xs font-mono uppercase tracking-wider font-bold text-[#E4191E] mb-1">
                    {pick('Njohja cilësore e miratuar (H01)', 'Approved qualitative recognition (H01)')}
                  </p>
                  <p className="text-sm font-bold leading-snug text-[#2F384B]">
                    {pick(H01_META.verdictBadgeSq, H01_META.verdictBadgeEn)}
                  </p>
                </div>

                <div className="border border-white/25 bg-white/[0.06] px-4 py-3.5 text-sm text-slate-100 leading-relaxed">
                  {pick(
                    'Pa pikëzim të përbërë, pa peshim, pa renditje dhe pa referenca partiake ose kandidatësh.',
                    'No composite score, no weighting, no ranking, and no candidate or party references.'
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Brand Cyan Accent Hairline */}
          <div className="h-[3px] w-full flex" aria-hidden="true">
            <div className="w-[34%] bg-[#009AE4]" />
            <div className="w-[66%] bg-slate-200" />
          </div>

          {/* Cover Data Spread */}
          <div className="p-6 sm:p-10">
            <DraftFigureLine lang={lang} />

            {/* 4-Column Territorial Scope Folio Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {HERO_TERRITORIAL_PLATES.map((plate) => (
                <div
                  key={plate.id}
                  className="bg-[#F8FAFC] border border-slate-200 p-5 flex flex-col justify-between"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#2F384B] leading-snug">
                      {pick(plate.levelSq, plate.levelEn)}
                    </h3>
                    <ScopeRingsMark activeLevel={plate.rings} />
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-200">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[28px] font-bold tabular-nums tracking-tight text-[#2F384B] leading-none">
                        {plate.value}
                      </span>
                      <span className="font-mono text-sm font-bold tabular-nums text-[#0073AC]">
                        {plate.change}
                      </span>
                    </div>
                    <p className="mt-2 text-xs tabular-nums text-slate-600">
                      Census 2011 → 2023: {plate.span}
                    </p>
                    <p className="mt-1 text-xs text-slate-600 leading-snug">{plate.source}</p>
                  </div>
                </div>
              ))}

              {/* 4th Editorial Folio: 12-Year Municipal Trajectory Graphic */}
              <figure className="bg-[#2F384B] text-white p-5 flex flex-col justify-between">
                <figcaption className="text-sm font-bold text-white leading-snug">
                  {pick(
                    'Ndryshimi 12-vjeçar · Bashkia Shkodër',
                    '12-year census change · Shkodër Municipality'
                  )}
                </figcaption>

                <svg
                  viewBox="0 0 200 62"
                  className="w-full h-auto my-3"
                  role="img"
                  aria-label={pick(
                    'Trajektorja 12-vjeçare e Bashkisë Shkodër: nga 135,612 banorë në 2011 në 102,434 banorë në 2023 (−24.5%)',
                    '12-year trajectory of Shkodër Municipality: from 135,612 residents in 2011 to 102,434 in 2023 (−24.5%)'
                  )}
                >
                  <title>
                    {pick(
                      'Trajektorja 12-vjeçare e popullsisë së Bashkisë Shkodër (2011–2023)',
                      'Shkodër Municipality 12-year population trajectory (2011–2023)'
                    )}
                  </title>
                  <line x1="14" y1="14" x2="186" y2="42" stroke="#009AE4" strokeWidth="2.5" />
                  <circle cx="14" cy="14" r="4.5" fill="#FFFFFF" stroke="#009AE4" strokeWidth="2" />
                  <circle cx="186" cy="42" r="4.5" fill="#009AE4" stroke="#FFFFFF" strokeWidth="2" />
                  <text x="14" y="32" fontSize="11" fill="#E2E8F0" fontFamily="Arimo, sans-serif">
                    2011: 135,612
                  </text>
                  <text
                    x="186"
                    y="58"
                    textAnchor="end"
                    fontSize="11"
                    fontWeight="700"
                    fill="#FFFFFF"
                    fontFamily="Arimo, sans-serif"
                  >
                    2023: 102,434
                  </text>
                </svg>

                <div className="pt-2.5 border-t border-white/20 flex items-baseline justify-between gap-2">
                  <span className="text-xl font-bold tabular-nums text-white">−24.5%</span>
                  <span className="text-sm tabular-nums text-slate-200 font-bold">
                    {pick('−2.31% / vit', '−2.31% / year')}
                  </span>
                </div>
              </figure>
            </div>

            {/* Complete 7-Row Key Figures Editorial Ledger */}
            <ResponsiveTable
              ariaLabel={pick(
                'Tabela e 7 treguesve kyç demografikë të pikës H01',
                'Table of 7 key demographic figures for habitat point H01'
              )}
              lang={lang}
            >
              <table className="w-full text-left border-collapse">
                <caption className="sr-only">
                  {pick(
                    '7 treguesit kyç demografikë të pikës H01 me fushëveprim territorial, burim dhe shkallë prejardhjeje E4',
                    '7 key demographic figures for habitat point H01 with territorial scope, source, and E4 provenance'
                  )}
                </caption>
                <thead className="bg-[#F8FAFC] border-b-2 border-[#2F384B]/25 text-xs uppercase tracking-wide text-[#2F384B]">
                  <tr>
                    <th scope="col" className="py-3 px-4 font-bold">
                      {pick('Treguesi kyç', 'Key figure')}
                    </th>
                    <th scope="col" className="py-3 px-4 font-bold">
                      {pick('Fushëveprimi territorial & burimi', 'Territorial scope & source')}
                    </th>
                    <th scope="col" className="py-3 px-4 text-right font-bold whitespace-nowrap">
                      {pick('Vlera', 'Value')}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {H01_KEY_FIGURES.map((fig) => (
                    <tr
                      key={fig.id}
                      className={fig.isComparisonNote ? 'bg-[#F8FAFC]' : 'hover:bg-slate-50/70'}
                    >
                      <th scope="row" className="py-3.5 px-4 align-top font-semibold text-[#2F384B] min-w-[220px]">
                        {pick(fig.labelSq, fig.labelEn)}
                        {fig.isComparisonNote && (
                          <span className="mt-1 inline-block border border-slate-300 bg-white px-2 py-0.5 text-xs font-semibold text-[#2F384B]">
                            {pick('Krahasim i ndarë', 'Separate comparison')}
                          </span>
                        )}
                      </th>
                      <td className="py-3.5 px-4 align-top min-w-[240px]">
                        <p className="text-[#2F384B] leading-snug">
                          {pick(fig.scopeSq, fig.scopeEn)}
                        </p>
                        <p className="text-xs text-slate-600 mt-1 leading-snug">
                          {renderWithSuperscript(fig.source)} ({fig.provenance})
                        </p>
                      </td>
                      <td className="py-3.5 px-4 align-top text-right tabular-nums font-bold text-[#2F384B] whitespace-nowrap">
                        {formatDataString(fig.value, lang)}
                        <span className="block font-mono text-xs font-normal text-slate-600 mt-0.5">
                          {fig.provenance}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ResponsiveTable>

            <p className="mt-4 text-xs text-slate-600 leading-relaxed">
              {renderWithSuperscript(H01_META.cardFootnote)}
            </p>
          </div>
        </section>

        {/* ================================================================ */}
        {/* B2 — HARMONISED TERRITORIES & ADMINISTRATIVE UNITS               */}
        {/* ================================================================ */}
        <section
          data-section-id="b2"
          className="bg-white border border-slate-200 p-6 sm:p-10 shadow-[0_1px_4px_rgba(47,56,75,0.04)]"
        >
          <MagazineSectionHeading
            id="b2"
            code="B2"
            title={pick(
              'Territoret e harmonizuara dhe njësitë administrative',
              'Harmonised territories and administrative units'
            )}
            folioMeta={pick('4 fushëveprime · 11 njësi', '4 scopes · 11 units')}
            scrollMarginPx={scrollMarginPx}
          />
          <DraftFigureLine lang={lang} />

          {/* Figure 1: Nested Administrative Scopes vs GHSL 1 km² Grid */}
          <figure className="mb-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center bg-[#F8FAFC] border border-slate-200 p-6">
            <div className="lg:col-span-6 flex justify-center">
              <svg
                viewBox="0 0 420 198"
                className="w-full max-w-[420px] h-auto"
                role="img"
                aria-label={pick(
                  'Diagrami i ndarjes së fushëveprimeve territoriale: Qarku 154,479, Bashkia 102,434, Njësia e Qytetit 61,633 dhe rrjeti i modeluar GHSL 77,144 në 2025',
                  'Territorial scope separation diagram: Prefecture 154,479, Municipality 102,434, City administrative unit 61,633, and GHSL modelled 1 km² grid 77,144 in 2025'
                )}
              >
                <title>
                  {pick(
                    'Figura 1: Katër fushëveprime territoriale të ndara për Shkodrën',
                    'Figure 1: Four separate territorial scopes for Shkodër'
                  )}
                </title>
                <desc>
                  {pick(
                    'Rrathët bashkëqendrorë tregojnë kufijtë administrativë të Censusit 2023 (Qarku 154,479; Bashkia 102,434; Njësia e qytetit 61,633). Rrjeti i ndarë në të djathtë tregon qendrën urbane të modeluar GHSL 2025 (77,144) e cila nuk bashkohet me numërimet administrative.',
                    'Concentric circles show 2023 Census administrative boundaries (Prefecture 154,479; Municipality 102,434; City unit 61,633). The separate grid on the right shows the GHSL 2025 modelled urban centre (77,144), which is never merged with administrative counts.'
                  )}
                </desc>
                <circle cx="115" cy="92" r="78" fill="#2F384B" fillOpacity="0.06" stroke="#2F384B" strokeWidth="1.5" />
                <circle cx="115" cy="92" r="53" fill="#009AE4" fillOpacity="0.11" stroke="#009AE4" strokeWidth="1.6" />
                <circle cx="115" cy="92" r="28" fill="#2F384B" />
                <text x="115" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF" fontFamily="Arimo, sans-serif">
                  61,633
                </text>
                <text x="115" y="102" textAnchor="middle" fontSize="9.5" fill="#E2E8F0" fontFamily="Arimo, sans-serif">
                  {pick('Qyteti', 'City')}
                </text>
                <text x="115" y="53" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0073AC" fontFamily="Arimo, sans-serif">
                  {pick('Bashkia · 102,434', 'Municipality · 102,434')}
                </text>
                <text x="115" y="29" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#2F384B" fontFamily="Arimo, sans-serif">
                  {pick('Qarku · 154,479', 'Prefecture · 154,479')}
                </text>
                <text x="115" y="188" textAnchor="middle" fontSize="10.5" fill="#475569" fontFamily="Arimo, sans-serif">
                  {pick('Kufij administrativë (Census 2023)', 'Administrative boundaries (Census 2023)')}
                </text>

                <line x1="224" y1="16" x2="224" y2="170" stroke="#94A3B8" strokeDasharray="3 3" />

                <g transform="translate(248, 36)">
                  <rect x="0" y="0" width="144" height="112" fill="#FFFFFF" stroke="#2F384B" strokeWidth="1.3" strokeDasharray="5 3" />
                  {[36, 72, 108].map((gx) => (
                    <line key={`gx-${gx}`} x1={gx} y1="0" x2={gx} y2="112" stroke="#E2E8F0" strokeWidth="1" />
                  ))}
                  {[28, 56, 84].map((gy) => (
                    <line key={`gy-${gy}`} x1="0" y1={gy} x2="144" y2={gy} stroke="#E2E8F0" strokeWidth="1" />
                  ))}
                  <rect x="36" y="28" width="72" height="56" fill="#009AE4" fillOpacity="0.15" stroke="#2F384B" strokeWidth="1.3" />
                  <text x="72" y="52" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#2F384B" fontFamily="Arimo, sans-serif">
                    GHSL 2025
                  </text>
                  <text x="72" y="70" textAnchor="middle" fontSize="13" fontWeight="700" fill="#2F384B" fontFamily="Arimo, sans-serif">
                    77,144
                  </text>
                  <text x="72" y="138" textAnchor="middle" fontSize="10.5" fill="#475569" fontFamily="Arimo, sans-serif">
                    {pick('Rrjet i modeluar 1 km² (JRC)', 'Modelled 1 km² grid (JRC)')}
                  </text>
                </g>
              </svg>
            </div>

            <figcaption className="lg:col-span-6 space-y-3">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0073AC]">
                {pick('Figura 1 · Ndarja e fushëveprimeve', 'Figure 1 · Scope separation')}
              </p>
              <p className="text-lg font-bold text-[#2F384B] leading-snug">
                {pick(
                  'Katër kufij territorialë të dalluar — asnjë përzierje shifrash ndërmjet niveleve',
                  'Four distinct territorial boundaries — no figures mixed across scopes'
                )}
              </p>
              <p className="text-base text-slate-700 leading-[1.65] max-w-[65ch]">
                {pick(
                  'Njësia administrative e qytetit (61,633) përbën 60.17% të Bashkisë Shkodër (102,434), ndërsa Bashkia përbën 66.31% të Qarkut Shkodër (154,479). Qendra urbane e modeluar GHSL (77,144 në 2025) ndërtohet mbi rrjet hapësinor 1 km² dhe nuk bashkohet asnjëherë me numërimet administrative.',
                  'The city administrative unit (61,633) represents 60.17% of Shkodër Municipality (102,434), which in turn accounts for 66.31% of Shkodër Prefecture (154,479). The GHSL modelled urban centre (77,144 in 2025) uses a 1 km² spatial grid and is never merged with administrative census counts.'
                )}
              </p>
            </figcaption>
          </figure>

          {/* 4-Row Harmonised Territories Table */}
          <ResponsiveTable
            ariaLabel={pick(
              'Tabela e territoreve të harmonizuara (2011–2023 dhe GHSL)',
              'Harmonised territories table (2011–2023 and GHSL)'
            )}
            lang={lang}
          >
            <table className="w-full text-left border-collapse text-sm">
              <caption className="sr-only">
                {pick(
                  'Krahasimi i popullsisë në 4 fushëveprime territoriale: Njësia e qytetit, Bashkia, Qarku dhe qendra urbane GHSL',
                  'Population comparison across 4 territorial scopes: City unit, Municipality, Prefecture, and GHSL urban centre'
                )}
              </caption>
              <thead className="bg-[#F8FAFC] border-b-2 border-[#2F384B]/25 text-xs uppercase tracking-wide text-[#2F384B]">
                <tr>
                  <th scope="col" className="py-3 px-4 font-bold">
                    {pick('Territori', 'Territory')}
                  </th>
                  <th scope="col" className="py-3 px-4 font-bold">
                    {pick('Niveli', 'Scope')}
                  </th>
                  <th scope="col" className="py-3 px-4 text-right font-bold whitespace-nowrap">
                    Census 2011
                  </th>
                  <th scope="col" className="py-3 px-4 text-right font-bold whitespace-nowrap">
                    Census 2023
                  </th>
                  <th scope="col" className="py-3 px-4 text-right font-bold whitespace-nowrap">
                    {pick('Ndryshimi 12-vjeçar', '12-yr change')}
                  </th>
                  <th scope="col" className="py-3 px-4 font-bold">
                    {pick('Burimi', 'Source')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {H01_HARMONISED_TERRITORIES.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70">
                    <th scope="row" className="py-3.5 px-4 align-top font-semibold text-[#2F384B] min-w-[200px]">
                      {pick(row.territorySq, row.territoryEn)}
                    </th>
                    <td className="py-3.5 px-4 align-top text-slate-700 whitespace-nowrap">
                      {formatDataString(pick(row.scopeTagSq, row.scopeTagEn), lang)}
                    </td>
                    <td className="py-3.5 px-4 align-top text-right tabular-nums text-[#2F384B] whitespace-nowrap">
                      {row.census2011}
                    </td>
                    <td className="py-3.5 px-4 align-top text-right tabular-nums font-bold text-[#2F384B] whitespace-nowrap">
                      {row.census2023}
                    </td>
                    <td className="py-3.5 px-4 align-top text-right tabular-nums font-semibold text-[#2F384B]">
                      {formatDataString(row.change12y, lang)}
                    </td>
                    <td className="py-3.5 px-4 align-top text-xs text-slate-600 min-w-[190px]">
                      {row.source} <span className="font-mono font-semibold">({row.provenance})</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ResponsiveTable>

          {/* 11 Administrative Units Editorial Breakdown (Semantic Table + Visual Proportional Bars) */}
          <div className="mt-9 pt-7 border-t border-slate-200">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
              <div className="lg:col-span-4 space-y-4">
                <h3 className="text-lg font-bold text-[#2F384B] leading-snug">
                  {pick(
                    '11 njësitë administrative — përqendrimi qytet–fshat',
                    '11 administrative units — urban–rural concentration'
                  )}
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#F8FAFC] border border-slate-200 p-4">
                    <p className="text-xs font-semibold text-slate-600">
                      {pick('Njësia e qytetit', 'City unit')}
                    </p>
                    <p className="mt-1 text-2xl font-bold tabular-nums text-[#2F384B]">60.17%</p>
                    <p className="text-xs tabular-nums text-slate-600 mt-0.5">
                      61,633 {pick('banorë', 'residents')}
                    </p>
                  </div>
                  <div className="bg-[#F8FAFC] border border-slate-200 p-4">
                    <p className="text-xs font-semibold text-slate-600">Shalë + Pult + Shosh*</p>
                    <p className="mt-1 text-2xl font-bold tabular-nums text-[#2F384B]">0.90%</p>
                    <p className="text-xs tabular-nums text-slate-600 mt-0.5">
                      919 {pick('banorë', 'residents')}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {pick(
                    '* Pult (245), Shalë (584) dhe Shosh (90): kontroll kufiri në pritje (DR-05). Shuma e 11 njësive rakordon saktësisht në 102,434 banorë (INSTAT Tab. 3.1, p. 108, E4).',
                    '* Pult (245), Shalë (584), and Shosh (90): boundary check pending (DR-05). All 11 units reconcile exactly to 102,434 residents (INSTAT Tab. 3.1, p. 108, E4).'
                  )}
                </p>
              </div>

              <ResponsiveTable
                ariaLabel={pick(
                  'Tabela e 11 njësive administrative të Bashkisë Shkodër, Census 2023',
                  'Table of 11 administrative units of Shkodër Municipality, Census 2023'
                )}
                lang={lang}
                className="lg:col-span-8"
              >
                <table className="w-full text-left border-collapse text-sm">
                  <caption className="sr-only">
                    {pick(
                      'Shpërndarja e popullsisë në 11 njësitë administrative të Bashkisë Shkodër sipas Censusit 2023 (gjithsej 102,434 banorë)',
                      'Population distribution across all 11 administrative units of Shkodër Municipality in Census 2023 (total 102,434 residents)'
                    )}
                  </caption>
                  <thead className="bg-[#F8FAFC] border-b border-slate-200 text-xs uppercase tracking-wide text-[#2F384B]">
                    <tr>
                      <th scope="col" className="py-2.5 px-3.5 font-bold">
                        {pick('Njësia administrative', 'Administrative unit')}
                      </th>
                      <th scope="col" className="py-2.5 px-3.5 font-bold hidden sm:table-cell w-[40%]">
                        {pick('Pesha relative', 'Relative share')}
                      </th>
                      <th scope="col" className="py-2.5 px-3.5 text-right font-bold whitespace-nowrap">
                        {pick('Popullsia 2023', 'Population 2023')}
                      </th>
                      <th scope="col" className="py-2.5 px-3.5 text-right font-bold whitespace-nowrap">
                        {pick('Pesha %', 'Share %')}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/80">
                    {H01_ADMIN_UNITS.map((u, idx) => {
                      const pctNum = (u.population2023 / 102434) * 100;
                      return (
                        <tr key={u.unit} className="hover:bg-slate-50/70">
                          <th scope="row" className="py-2.5 px-3.5 font-semibold text-[#2F384B]">
                            <span>
                              {formatDataString(u.unit, lang)}
                              {u.boundaryCheckPending ? '*' : ''}
                            </span>
                            {u.boundaryCheckPending && (
                              <span className="block text-xs font-normal text-slate-600 mt-0.5">
                                {pick('Kontroll kufiri në pritje (DR-05)', 'Boundary check pending (DR-05)')}
                              </span>
                            )}
                          </th>
                          <td className="py-2.5 px-3.5 hidden sm:table-cell">
                            <div
                              className="w-full h-3 bg-slate-100 overflow-hidden"
                              aria-hidden="true"
                            >
                              <div
                                className="h-full"
                                style={{
                                  width: `${Math.max(pctNum, 1).toFixed(2)}%`,
                                  backgroundColor:
                                    idx === 0
                                      ? '#2F384B'
                                      : u.boundaryCheckPending
                                        ? '#64748B'
                                        : '#009AE4',
                                }}
                              />
                            </div>
                          </td>
                          <td className="py-2.5 px-3.5 text-right tabular-nums font-bold text-[#2F384B] whitespace-nowrap">
                            {u.population2023.toLocaleString('en-US')}
                          </td>
                          <td className="py-2.5 px-3.5 text-right tabular-nums text-slate-700 whitespace-nowrap">
                            {u.sharePct}
                          </td>
                        </tr>
                      );
                    })}
                    <tr className="border-t-2 border-[#2F384B]/30 bg-[#F8FAFC] font-bold">
                      <th scope="row" className="py-2.5 px-3.5 text-[#2F384B]">
                        {pick('Gjithsej Bashkia Shkodër (11 njësi)', 'Total Shkodër Municipality (11 units)')}
                      </th>
                      <td className="py-2.5 px-3.5 hidden sm:table-cell text-xs text-slate-600 font-normal">
                        INSTAT Census 2023, Tab. 3.1, p. 108 (E4)
                      </td>
                      <td className="py-2.5 px-3.5 text-right tabular-nums text-[#2F384B]">
                        102,434
                      </td>
                      <td className="py-2.5 px-3.5 text-right tabular-nums text-[#2F384B]">
                        100.00%
                      </td>
                    </tr>
                  </tbody>
                </table>
              </ResponsiveTable>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* B3 — POPULATION DENSITY — VERIFIED WITH QUALIFICATION (V04)      */}
        {/* ================================================================ */}
        <section
          data-section-id="b3"
          className="bg-white border border-slate-200 p-6 sm:p-10 shadow-[0_1px_4px_rgba(47,56,75,0.04)]"
        >
          <MagazineSectionHeading
            id="b3"
            code="B3"
            title={pick(
              'Dendësia e popullsisë — E verifikuar me kusht (V04 · H01-D5)',
              'Population density — Verified with qualification (V04 · H01-D5)'
            )}
            folioMeta={pick('DR-02 · DR-28 · H01-D5 · Grade B · E4', 'DR-02 · DR-28 · H01-D5 · Grade B · E4')}
            scrollMarginPx={scrollMarginPx}
          />
          <DraftFigureLine lang={lang} />

          {/* Explicit Verified-with-Qualification status notice (H01-D5 geometric split) */}
          <div
            role="note"
            className="mb-7 border-2 border-[#2F384B] bg-[#F8FAFC] p-5 flex flex-col sm:flex-row sm:items-start gap-3"
          >
            <AlertCircle className="w-5 h-5 text-[#009AE4] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1.5">
              <p className="text-sm font-bold uppercase tracking-wide text-[#2F384B]">
                {pick(
                  'Statusi V04: E verifikuar me kusht (H01-D5 · Grade B · E4)',
                  'Status V04: Verified with qualification (H01-D5 · Grade B · E4)'
                )}
              </p>
              <p className="text-base text-slate-700 leading-[1.65] max-w-[68ch]">
                {pick(
                  'Dendësia e Bashkisë Shkodër (102,434 banorë, Census 2023) raportohet me dy bazë-sipërfaqe zyrtare nga vetë poligonet e INSTAT-it (H01-D5): 117.4 banorë/km² mbi tokë (872.71 km²) dhe 112.3–112.4 banorë/km² mbi sipërfaqen gjithsej përfshirë ujin (911.35 km²). Kualifikim: asnjë burim nuk shpreh me fjalë «tokë kundrejt sipërfaqes gjithsej»; ndarja provohet gjeometrikisht nga vetë poligonet e INSTAT-it.',
                  'Population density for Shkodër Municipality (102,434 residents, Census 2023) is verified with qualification under H01-D5 across two areas from INSTAT\'s own polygons: 117.4/km² on land (872.71 km²) and 112.3–112.4/km² on total area including water (911.35 km²). Qualification: no source states "land vs total" in words; the split is proven geometrically from INSTAT\'s own polygons.'
                )}
              </p>
            </div>
          </div>

          {/* Figure 2: Geometric Land vs Total Area Density Span */}
          <figure className="mb-7 bg-[#F8FAFC] border border-slate-200 p-5">
            <figcaption className="flex flex-wrap items-baseline justify-between gap-2 text-sm mb-3">
              <span className="font-bold text-[#2F384B]">
                {pick(
                  'Figura 2 · Ndarja gjeometrike tokë kundrejt sipërfaqes gjithsej me ujë (V04 · H01-D5)',
                  'Figure 2 · Geometric split: land vs total area incl. water (V04 · H01-D5)'
                )}
              </span>
              <span className="font-mono font-bold text-[#0073AC]">
                112.3–112.4 / km² (911.35 km²) · 117.4 / km² (872.71 km²)
              </span>
            </figcaption>

            <svg
              viewBox="0 0 520 112"
              className="w-full max-w-3xl h-auto"
              role="img"
              aria-label={pick(
                'Dendësia e verifikuar me kusht: 112.3–112.4/km² mbi sipërfaqen gjithsej me ujë (911.35 km²) dhe 117.4/km² mbi tokë (872.71 km²)',
                'Verified-with-qualification density: 112.3–112.4/km² on total area including water (911.35 km²) and 117.4/km² on land (872.71 km²)'
              )}
            >
              <title>
                {pick(
                  'Dendësia mbi sipërfaqen gjithsej me ujë (911.35 km²) dhe mbi tokë (872.71 km²) — Bashkia Shkodër',
                  'Density on total area incl. water (911.35 km²) and on land (872.71 km²) — Shkodër Municipality'
                )}
              </title>
              <desc>
                {pick(
                  'Boshti tregon shkallën nga 110 deri në 120 banorë për km². Pikat e verifikuara me kusht (H01-D5) janë 112.3–112.4/km² (911.35 km² gjithsej me ujë) dhe 117.4/km² (872.71 km² tokë).',
                  'Axis spans 110 to 120 residents per km². Verified-with-qualification points (H01-D5) are 112.3–112.4/km² (911.35 km² total incl. water) and 117.4/km² (872.71 km² land).'
                )}
              </desc>
              <line x1="36" y1="68" x2="484" y2="68" stroke="#94A3B8" strokeWidth="1.5" />
              {[110, 112, 114, 116, 118, 120].map((tick) => {
                const x = 36 + ((tick - 110) / 10) * 448;
                return (
                  <g key={tick}>
                    <line x1={x} y1="62" x2={x} y2="74" stroke="#64748B" strokeWidth="1.2" />
                    <text
                      x={x}
                      y="92"
                      textAnchor="middle"
                      fontSize="12"
                      fill="#475569"
                      fontFamily="Arimo, sans-serif"
                    >
                      {tick}
                    </text>
                  </g>
                );
              })}
              <rect
                x={36 + ((112.3 - 110) / 10) * 448}
                y="62"
                width={((117.4 - 112.3) / 10) * 448}
                height="12"
                fill="#009AE4"
                fillOpacity="0.2"
                stroke="#009AE4"
                strokeWidth="1.5"
              />
              {[
                {
                  val: 112.35,
                  label: pick('Gjithsej me ujë (911.35 km²) · 112.3–112.4', 'Total incl. water (911.35 km²) · 112.3–112.4'),
                  yText: 38,
                  anchor: 'start' as const,
                },
                {
                  val: 117.4,
                  label: pick('Mbi tokë (872.71 km²) · 117.4', 'On land (872.71 km²) · 117.4'),
                  yText: 20,
                  anchor: 'end' as const,
                },
              ].map((pt) => {
                const x = 36 + ((pt.val - 110) / 10) * 448;
                return (
                  <g key={pt.label}>
                    <line
                      x1={x}
                      y1={pt.yText + 5}
                      x2={x}
                      y2="68"
                      stroke="#2F384B"
                      strokeWidth="1.2"
                      strokeDasharray="2 2"
                    />
                    <circle cx={x} cy="68" r="5" fill="#2F384B" stroke="#FFFFFF" strokeWidth="1.5" />
                    <text
                      x={pt.anchor === 'start' ? x - 6 : x + 6}
                      y={pt.yText}
                      textAnchor={pt.anchor}
                      fontSize="11.5"
                      fontWeight="700"
                      fill="#2F384B"
                      fontFamily="Arimo, sans-serif"
                    >
                      {pt.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </figure>

          <ResponsiveTable
            ariaLabel={pick(
              'Tabela e dy bazave të sipërfaqes dhe dendësisë së verifikuar me kusht (V04 · H01-D5)',
              'Table of two area bases and verified-with-qualification population density (V04 · H01-D5)'
            )}
            lang={lang}
          >
            <table className="w-full text-left border-collapse text-sm">
              <caption className="sr-only">
                {pick(
                  'Dy bazat e sipërfaqes për Bashkinë Shkodër nga poligonet e INSTAT-it (H01-D5) dhe dendësitë përkatëse mbi 102,434 banorë',
                  'Two area bases for Shkodër Municipality from INSTAT polygons (H01-D5) and resulting densities based on 102,434 residents'
                )}
              </caption>
              <thead className="bg-[#F8FAFC] border-b-2 border-[#2F384B]/25 text-xs uppercase tracking-wide text-[#2F384B]">
                <tr>
                  <th scope="col" className="py-3 px-4 font-bold">
                    {pick('Baza gjeometrike (poligonet e INSTAT)', 'Geometric basis (INSTAT polygons)')}
                  </th>
                  <th scope="col" className="py-3 px-4 text-right font-bold whitespace-nowrap">
                    {pick('Sipërfaqja', 'Area')}
                  </th>
                  <th scope="col" className="py-3 px-4 text-right font-bold whitespace-nowrap">
                    {pick('Dendësia e verifikuar me kusht', 'Verified-with-qualification density')}
                  </th>
                  <th scope="col" className="py-3 px-4 font-bold">
                    {pick('Kualifikim & Prejardhje', 'Qualification & Provenance')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {H01_DENSITY_CANDIDATES.map((cand) => (
                  <tr key={cand.id} className="hover:bg-slate-50/70">
                    <th scope="row" className="py-3.5 px-4 align-top font-semibold text-[#2F384B] min-w-[200px]">
                      {pick(cand.sourceLabelSq, cand.sourceLabelEn)}
                    </th>
                    <td className="py-3.5 px-4 align-top text-right tabular-nums text-[#2F384B] whitespace-nowrap">
                      {cand.areaKm2}
                    </td>
                    <td className="py-3.5 px-4 align-top text-right tabular-nums font-bold text-[#2F384B] whitespace-nowrap">
                      {formatDataString(cand.impliedDensity, lang)}
                    </td>
                    <td className="py-3.5 px-4 align-top text-sm text-slate-700 min-w-[220px]">
                      {pick(cand.noteSq, cand.noteEn)}{' '}
                      <span className="font-mono text-xs text-slate-600">({cand.provenance})</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ResponsiveTable>

          <p className="mt-4 text-xs text-slate-600 leading-relaxed">
            {pick(
              'Shënim: Shih Regjistrin e Mospërputhjeve DR-02 dhe DR-28 · Referenca V04 (Verifikuar me kusht · H01-D5 · Grade B · E4). Regjistri i ngrirë v1.0 (20 dhjetor 2026).',
              'Footnote: See Discrepancy Register DR-02 and DR-28 · Reference V04 (Verified with qualification · H01-D5 · Grade B · E4). Register frozen v1.0 (20 December 2026).'
            )}
          </p>
        </section>

        {/* ================================================================ */}
        {/* B4 — FORENSIC REGISTER (V01–V30) + DISCREPANCY REGISTER          */}
        {/* ================================================================ */}
        <section
          data-section-id="b4"
          className="bg-white border border-slate-200 p-6 sm:p-10 shadow-[0_1px_4px_rgba(47,56,75,0.04)]"
        >
          <MagazineSectionHeading
            id="b4"
            code="B4"
            title={pick(
              'Regjistri forenzik i treguesve (V01–V30)',
              'Forensic indicator register (V01–V30)'
            )}
            folioMeta={pick(
              '30 të verifikuara me kusht (VQ 30 · IE 0 · V04 lëvizur sipas H01-D5)',
              '30 verified with qualification (VQ 30 · IE 0 · V04 moved under H01-D5)'
            )}
            scrollMarginPx={scrollMarginPx}
          />
          <DraftFigureLine lang={lang} />

          {/* Interactive Filter Toolbar */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 mb-4">
            <div
              role="group"
              aria-label={pick('Filtro sipas verdiktit', 'Filter by verdict')}
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F3F5F8] border border-slate-200"
            >
              {[
                {
                  key: 'all' as const,
                  label: pick('Të gjitha (30)', 'All indicators (30)'),
                },
                {
                  key: 'verified_qualified' as const,
                  label: pick('Të verifikuara me kusht (30)', 'Verified with qualification (30)'),
                },
                {
                  key: 'insufficient_evidence' as const,
                  label: pick('Evidencë e pamjaftueshme (0)', 'Insufficient evidence (0)'),
                },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  aria-pressed={verdictFilter === tab.key}
                  onClick={() => setVerdictFilter(tab.key)}
                  className={`px-3 py-2 text-xs sm:text-sm transition-colors motion-reduce:transition-none whitespace-nowrap ${FOCUS_RING} ${
                    verdictFilter === tab.key
                      ? 'bg-[#2F384B] text-white font-bold'
                      : 'text-[#2F384B] hover:bg-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search
                className="w-4 h-4 text-slate-600 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="h01-register-filter" className="sr-only">
                {pick('Kërko në regjistrin forenzik', 'Search forensic register')}
              </label>
              <input
                id="h01-register-filter"
                type="search"
                value={registerFilter}
                onChange={(e) => setRegisterFilter(e.target.value)}
                placeholder={pick('Kërko ID, tregues, DR-...', 'Search ID, indicator, DR-...')}
                className={`w-full border border-slate-300 bg-white pl-9 pr-3 py-2 text-sm text-[#2F384B] placeholder:text-slate-500 focus:border-[#009AE4] ${FOCUS_RING}`}
              />
            </div>
          </div>

          <p aria-live="polite" className="mb-3 text-xs text-slate-600">
            {pick(
              `Duke shfaqur ${sortedForensicRows.length} nga ${H01_FORENSIC_REGISTER.length} tregues të regjistrit forenzik.`,
              `Showing ${sortedForensicRows.length} of ${H01_FORENSIC_REGISTER.length} forensic register indicators.`
            )}
          </p>

          <ResponsiveTable
            ariaLabel={pick(
              'Regjistri forenzik i 30 treguesve demografikë (V01–V30)',
              'Forensic register of 30 demographic indicators (V01–V30)'
            )}
            lang={lang}
          >
            <table className="w-full text-left border-collapse text-sm">
              <caption className="sr-only">
                {pick(
                  'Regjistri i plotë i 30 treguesve forenzikë V01–V30 me vlera, fushëveprim, burim, datë reference, prejardhje E4, verdikt dhe referencë DR',
                  'Complete register of 30 forensic indicators V01–V30 with values, scope, source, reference date, E4 provenance, verdict, and discrepancy references'
                )}
              </caption>
              <thead className="bg-[#F8FAFC] border-b-2 border-[#2F384B]/25 text-xs uppercase tracking-wide text-[#2F384B]">
                <tr>
                  <th scope="col" aria-sort={getAriaSort('id')} className="py-3 px-3 font-bold whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleSort('id')}
                      className={`inline-flex items-center gap-1 hover:text-[#0073AC] ${FOCUS_RING}`}
                    >
                      <span>ID</span>
                      <ArrowUpDown className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </th>
                  <th scope="col" className="py-3 px-3 font-bold min-w-[230px]">
                    {pick('Treguesi', 'Indicator')}
                  </th>
                  <th scope="col" className="py-3 px-3 font-bold min-w-[160px]">
                    {pick('Vlera', 'Value')}
                  </th>
                  <th scope="col" aria-sort={getAriaSort('scope')} className="py-3 px-3 font-bold whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleSort('scope')}
                      className={`inline-flex items-center gap-1 hover:text-[#0073AC] ${FOCUS_RING}`}
                    >
                      <span>{pick('Fushëveprimi', 'Scope')}</span>
                      <ArrowUpDown className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </th>
                  <th scope="col" className="py-3 px-3 font-bold min-w-[200px]">
                    {pick('Burimi & faqja', 'Source & page')}
                  </th>
                  <th scope="col" aria-sort={getAriaSort('referenceDate')} className="py-3 px-3 font-bold whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleSort('referenceDate')}
                      className={`inline-flex items-center gap-1 hover:text-[#0073AC] ${FOCUS_RING}`}
                    >
                      <span>{pick('Data', 'Date')}</span>
                      <ArrowUpDown className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </th>
                  <th scope="col" className="py-3 px-3 font-bold whitespace-nowrap">
                    {pick('Prej.', 'Prov.')}
                  </th>
                  <th scope="col" aria-sort={getAriaSort('verdict')} className="py-3 px-3 font-bold whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleSort('verdict')}
                      className={`inline-flex items-center gap-1 hover:text-[#0073AC] ${FOCUS_RING}`}
                    >
                      <span>{pick('Verdikti', 'Verdict')}</span>
                      <ArrowUpDown className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </th>
                  <th scope="col" className="py-3 px-3 font-bold whitespace-nowrap">
                    {pick('Ref. DR', 'DR ref')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {sortedForensicRows.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="py-8 px-4 text-center text-sm text-slate-600">
                      {pick(
                        'Nuk u gjet asnjë tregues për filtrin aktual.',
                        'No indicators match the current filter.'
                      )}
                    </td>
                  </tr>
                ) : (
                  sortedForensicRows.map((row) => {
                    const isOpen = row.verdictKey === 'insufficient_evidence';
                    return (
                      <tr
                        key={row.id}
                        className={isOpen ? 'bg-[#FEF2F2]/60' : 'hover:bg-[#F8FAFC]'}
                      >
                        <th scope="row" className="py-3 px-3 align-top font-mono font-bold text-[#2F384B] whitespace-nowrap">
                          {row.id}
                        </th>
                        <td className="py-3 px-3 align-top font-semibold text-[#2F384B] leading-snug">
                          {pick(row.indicatorSq, row.indicatorEn)}
                        </td>
                        <td className="py-3 px-3 align-top tabular-nums font-bold text-[#2F384B]">
                          {formatDataString(row.value, lang)}
                        </td>
                        <td className="py-3 px-3 align-top text-slate-700 whitespace-nowrap">
                          {pick(row.scopeSq, row.scopeEn)}
                        </td>
                        <td className="py-3 px-3 align-top text-xs text-slate-700 leading-relaxed">
                          {renderWithSuperscript(row.source)}
                        </td>
                        <td className="py-3 px-3 align-top tabular-nums text-slate-700 whitespace-nowrap">
                          {row.referenceDate}
                        </td>
                        <td className="py-3 px-3 align-top font-mono font-semibold text-[#2F384B] whitespace-nowrap">
                          {row.provenance}
                        </td>
                        <td className="py-3 px-3 align-top whitespace-nowrap">
                          {isOpen ? (
                            <span className="inline-flex items-center gap-1.5 border border-[#E4191E] bg-white px-2 py-0.5 text-xs font-bold text-[#B91C1C]">
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{pick('E HAPUR · Evidencë e pamjaftueshme', 'OPEN · Insufficient evidence')}</span>
                            </span>
                          ) : (
                            <span className="inline-block border border-slate-300 bg-[#F8FAFC] px-2 py-0.5 text-xs font-semibold text-[#2F384B]">
                              {pick(row.verdictSq, row.verdictEn)}
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-3 align-top font-mono text-xs whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => jumpToDiscrepancy(row.discrepancyRef)}
                            className={`text-[#0073AC] hover:text-[#2F384B] underline font-bold ${FOCUS_RING}`}
                          >
                            {row.discrepancyRef}
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </ResponsiveTable>

          {/* Collapsible Discrepancy Register */}
          <div className="mt-6 border border-slate-200">
            <button
              type="button"
              onClick={() => setIsDrOpen((prev) => !prev)}
              aria-expanded={isDrOpen}
              aria-controls="h01-discrepancy-register-panel"
              className={`w-full px-5 py-4 bg-[#F8FAFC] hover:bg-slate-100/80 flex items-center justify-between gap-3 text-left transition-colors motion-reduce:transition-none ${FOCUS_RING}`}
            >
              <div>
                <p className="text-sm font-bold text-[#2F384B]">
                  {pick(
                    `Regjistri i Mospërputhjeve (DR-01 – DR-28) · ${H01_DISCREPANCY_REGISTER.length} shënime metodologjike`,
                    `Discrepancy Register (DR-01 – DR-28) · ${H01_DISCREPANCY_REGISTER.length} methodological notes`
                  )}
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  {pick(
                    'Hapni për të lexuar shpjegimin e plotë të çdo kualifikimi dhe hendeku të referuar në tabelën V01–V30.',
                    'Expand to read the full explanation for every qualification and gap referenced in V01–V30.'
                  )}
                </p>
              </div>
              {isDrOpen ? (
                <ChevronDown className="w-5 h-5 text-[#2F384B] shrink-0" aria-hidden="true" />
              ) : (
                <ChevronRight className="w-5 h-5 text-[#2F384B] shrink-0" aria-hidden="true" />
              )}
            </button>

            {isDrOpen && (
              <div
                id="h01-discrepancy-register-panel"
                className="divide-y divide-slate-200 border-t border-slate-200"
              >
                {H01_DISCREPANCY_REGISTER.map((dr) => (
                  <div
                    key={dr.code}
                    id={`dr-${dr.code}`}
                    style={{ scrollMarginTop: `${scrollMarginPx}px` }}
                    className={`p-5 grid grid-cols-1 md:grid-cols-12 gap-4 transition-colors motion-reduce:transition-none ${
                      highlightedDr === dr.code ? 'bg-[#009AE4]/[0.08]' : 'bg-white'
                    }`}
                  >
                    <div className="md:col-span-3">
                      <span className="font-mono text-sm font-bold text-[#0073AC]">{dr.code}</span>
                      <p className="text-xs font-semibold text-[#2F384B] mt-1">
                        {pick(dr.statusSq, dr.statusEn)}
                      </p>
                    </div>
                    <div className="md:col-span-9 space-y-1.5">
                      <h3 className="text-sm font-bold text-[#2F384B]">
                        {pick(dr.titleSq, dr.titleEn)}
                      </h3>
                      <p className="text-base text-slate-700 leading-[1.65] max-w-[65ch]">
                        {renderWithSuperscript(pick(dr.detailSq, dr.detailEn))}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ================================================================ */}
        {/* B5 — POPULATION PYRAMID (SHKODËR MUNICIPALITY, CENSUS 2023)      */}
        {/* ================================================================ */}
        <section
          data-section-id="b5"
          className="bg-white border border-slate-200 p-6 sm:p-10 shadow-[0_1px_4px_rgba(47,56,75,0.04)]"
        >
          <MagazineSectionHeading
            id="b5"
            code="B5"
            title={pick(
              'Piramida e popullsisë — Bashkia Shkodër (Census 2023)',
              'Population pyramid — Shkodër Municipality (Census 2023)'
            )}
            folioMeta={pick('18 grup-mosha · Tab. 2.1 p. 84', '18 age bands · Tab. 2.1 p. 84')}
            scrollMarginPx={scrollMarginPx}
          />
          <DraftFigureLine lang={lang} />

          {/* Headline Figures Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-[#2F384B] text-white p-4">
              <p className="text-xs text-slate-200">{pick('Gjithsej Bashkia', 'Municipality total')}</p>
              <p className="mt-1 text-2xl font-bold tabular-nums">102,434</p>
            </div>
            <div className="bg-[#F8FAFC] border border-slate-200 p-4">
              <p className="text-xs font-semibold text-slate-700 flex items-center gap-2">
                <span className="w-3 h-3 bg-[#2F384B] inline-block shrink-0" aria-hidden="true" />
                <span>{pick('Meshkuj', 'Men')}</span>
              </p>
              <p className="mt-1 text-2xl font-bold tabular-nums text-[#2F384B]">50,225</p>
            </div>
            <div className="bg-[#F8FAFC] border border-slate-200 p-4">
              <p className="text-xs font-semibold text-slate-700 flex items-center gap-2">
                <span className="w-3 h-3 bg-[#009AE4] inline-block shrink-0" aria-hidden="true" />
                <span>{pick('Femra', 'Women')}</span>
              </p>
              <p className="mt-1 text-2xl font-bold tabular-nums text-[#2F384B]">52,209</p>
            </div>
            <div className="bg-[#F8FAFC] border border-[#2F384B]/50 p-4">
              <p className="text-xs font-bold text-[#2F384B] leading-snug">
                {pick(
                  H01_PYRAMID_TOTALS.reconciliationBadgeSq,
                  H01_PYRAMID_TOTALS.reconciliationBadgeEn
                )}
              </p>
              <p className="text-xs text-slate-600 mt-1 tabular-nums">
                {H01_PYRAMID_TOTALS.sexRatio} {pick('M / 100 F', 'M / 100 F')}
              </p>
            </div>
          </div>

          {/* Interactive Cohort Readout Bar (Keyboard + Mouse + Live Region) */}
          <div
            aria-live="polite"
            className="mb-4 px-4 py-3 bg-[#F8FAFC] border border-slate-200 text-sm flex flex-wrap items-center justify-between gap-2 min-h-[46px]"
          >
            {activeBand ? (
              <>
                <span className="font-bold text-[#2F384B]">
                  {pick('Grupmosha', 'Age band')} {activeBand.ageGroup}:{' '}
                  <span className="tabular-nums">{activeBand.total.toLocaleString('en-US')}</span>{' '}
                  ({((activeBand.total / H01_PYRAMID_TOTALS.total) * 100).toFixed(2)}%)
                </span>
                <span className="tabular-nums text-slate-700">
                  {pick('Meshkuj', 'Men')}:{' '}
                  <strong className="text-[#2F384B]">{activeBand.men.toLocaleString('en-US')}</strong> ·{' '}
                  {pick('Femra', 'Women')}:{' '}
                  <strong className="text-[#2F384B]">{activeBand.women.toLocaleString('en-US')}</strong> ·{' '}
                  {pick('Raporti', 'Sex ratio')}:{' '}
                  <strong className="text-[#2F384B]">
                    {((activeBand.men / activeBand.women) * 100).toFixed(1)} M / 100 F
                  </strong>
                </span>
              </>
            ) : (
              <span className="text-slate-600">
                {pick(
                  'Figura 3 · Zgjidhni ose fokusoni me tastierë çdo grup-moshë për zbërthimin e saktë gjinor (INSTAT Tab. 2.1 p. 84, E4).',
                  'Figure 3 · Hover or focus any age band with keyboard for exact sex breakdown (INSTAT Tab. 2.1 p. 84, E4).'
                )}
              </span>
            )}
          </div>

          {/* Calibrated Back-to-Back Pyramid */}
          <figure className="border border-slate-200 p-4 sm:p-6 bg-white">
            <figcaption className="sr-only">
              {pick(
                'Piramida e popullsisë së Bashkisë Shkodër në 18 grup-mosha pesëvjeçare (Census 2023): 50,225 meshkuj dhe 52,209 femra; grupmosha më e madhe është 60–64 me 8,772 banorë.',
                'Population pyramid of Shkodër Municipality across 18 five-year age bands (Census 2023): 50,225 men and 52,209 women; peak cohort is 60–64 with 8,772 residents.'
              )}
            </figcaption>

            <div className="grid grid-cols-[1fr_76px_1fr] items-end text-xs sm:text-sm font-bold pb-3 mb-2 border-b border-slate-200">
              <div className="flex justify-between text-slate-600 pr-2">
                <span className="hidden sm:inline font-mono text-xs font-normal">5,000</span>
                <span className="hidden md:inline font-mono text-xs font-normal">2,500</span>
                <span className="text-[#2F384B]">{pick('Meshkuj', 'Men')}</span>
              </div>
              <div className="text-center text-[#2F384B]">{pick('Mosha', 'Age')}</div>
              <div className="flex justify-between text-slate-600 pl-2">
                <span className="text-[#0073AC]">{pick('Femra', 'Women')}</span>
                <span className="hidden md:inline font-mono text-xs font-normal">2,500</span>
                <span className="hidden sm:inline font-mono text-xs font-normal">5,000</span>
              </div>
            </div>

            <div className="space-y-1">
              {pyramidOrdered.map((band) => {
                const menPct = (band.men / pyramidAxisMax) * 100;
                const womenPct = (band.women / pyramidAxisMax) * 100;
                const isZoneBorder = band.ageGroup === '65–69' || band.ageGroup === '15–19';
                const isPeakCohort = band.ageGroup === '60–64';
                const isSelected = activeBand?.ageGroup === band.ageGroup;
                const bandShare = ((band.total / H01_PYRAMID_TOTALS.total) * 100).toFixed(2);
                const bandRatio = ((band.men / band.women) * 100).toFixed(1);

                return (
                  <React.Fragment key={band.ageGroup}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveBand(band)}
                      onMouseLeave={() => setActiveBand(null)}
                      onFocus={() => setActiveBand(band)}
                      onBlur={() => setActiveBand(null)}
                      aria-label={pick(
                        `Grupmosha ${band.ageGroup}: gjithsej ${band.total.toLocaleString('en-US')} banorë (${bandShare}%), meshkuj ${band.men.toLocaleString('en-US')}, femra ${band.women.toLocaleString('en-US')}, raporti ${bandRatio} meshkuj për 100 femra`,
                        `Age band ${band.ageGroup}: total ${band.total.toLocaleString('en-US')} residents (${bandShare}%), men ${band.men.toLocaleString('en-US')}, women ${band.women.toLocaleString('en-US')}, sex ratio ${bandRatio} men per 100 women`
                      )}
                      className={`w-full grid grid-cols-[1fr_76px_1fr] items-center gap-1.5 py-1 px-1 transition-colors motion-reduce:transition-none text-left ${FOCUS_RING} ${
                        isSelected
                          ? 'bg-[#009AE4]/10'
                          : isPeakCohort
                            ? 'bg-[#F8FAFC]'
                            : 'hover:bg-[#F4F6F9]'
                      }`}
                    >
                      <div className="flex items-center justify-end gap-2">
                        <span className="tabular-nums text-xs text-slate-600 hidden sm:inline">
                          {band.men.toLocaleString('en-US')}
                        </span>
                        <div className="relative w-full h-4 bg-slate-100 flex justify-end overflow-hidden" aria-hidden="true">
                          <span className="absolute inset-y-0 left-1/2 border-l border-white/80 pointer-events-none" />
                          <div className="h-4 bg-[#2F384B]" style={{ width: `${menPct.toFixed(1)}%` }} />
                        </div>
                      </div>

                      <div className="text-center font-mono text-xs font-bold text-[#2F384B]">
                        {band.ageGroup}
                      </div>

                      <div className="flex items-center justify-start gap-2">
                        <div className="relative w-full h-4 bg-slate-100 flex justify-start overflow-hidden" aria-hidden="true">
                          <span className="absolute inset-y-0 left-1/2 border-l border-white/80 pointer-events-none" />
                          <div className="h-4 bg-[#009AE4]" style={{ width: `${womenPct.toFixed(1)}%` }} />
                        </div>
                        <span className="tabular-nums text-xs text-slate-600 hidden sm:inline">
                          {band.women.toLocaleString('en-US')}
                        </span>
                      </div>
                    </button>

                    {isZoneBorder && (
                      <div
                        className="grid grid-cols-[1fr_76px_1fr] items-center py-1"
                        aria-hidden="true"
                      >
                        <div className="border-t border-dashed border-slate-400" />
                        <div className="text-center font-mono text-xs font-bold text-slate-600">
                          {band.ageGroup === '65–69' ? '65+ ↑' : '0–14 ↓'}
                        </div>
                        <div className="border-t border-dashed border-slate-400" />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </figure>

          <p className="mt-4 text-xs text-slate-600 leading-relaxed">
            {pick(
              `Burimi: ${H01_PYRAMID_TOTALS.source}. Prejardhja ${H01_PYRAMID_TOTALS.provenance}. Grupmosha më e madhe: 60–64 (8,772 banorë). Fushëveprimi: Bashkia Shkodër. Regjistër i ngrirë v1.0.`,
              `Source: ${H01_PYRAMID_TOTALS.source}. Provenance ${H01_PYRAMID_TOTALS.provenance}. Largest cohort: 60–64 (8,772 residents). Scope: Shkodër Municipality. Frozen register v1.0.`
            )}
          </p>

          {/* Collapsible Full 18-Band Table */}
          <div className="mt-5 border border-slate-200">
            <button
              type="button"
              onClick={() => setIsPyramidTableOpen((prev) => !prev)}
              aria-expanded={isPyramidTableOpen}
              aria-controls="h01-pyramid-table-panel"
              className={`w-full px-5 py-3.5 bg-[#F8FAFC] hover:bg-slate-100/80 flex items-center justify-between gap-3 text-left text-sm transition-colors motion-reduce:transition-none ${FOCUS_RING}`}
            >
              <span className="font-bold text-[#2F384B]">
                {pick(
                  'Tabela e plotë e 18 grup-moshave pesëvjeçare (Gjithsej / Meshkuj / Femra)',
                  'Full 18 five-year age-band data table (Total / Men / Women)'
                )}
              </span>
              {isPyramidTableOpen ? (
                <ChevronDown className="w-5 h-5 text-[#2F384B] shrink-0" aria-hidden="true" />
              ) : (
                <ChevronRight className="w-5 h-5 text-[#2F384B] shrink-0" aria-hidden="true" />
              )}
            </button>

            {isPyramidTableOpen && (
              <div id="h01-pyramid-table-panel" className="border-t border-slate-200 p-4">
                <ResponsiveTable
                  ariaLabel={pick(
                    'Tabela e 18 grup-moshave pesëvjeçare të Bashkisë Shkodër, Census 2023',
                    'Table of 18 five-year age bands for Shkodër Municipality, Census 2023'
                  )}
                  lang={lang}
                >
                  <table className="w-full text-left border-collapse text-sm">
                    <caption className="sr-only">
                      {pick(
                        'Popullsia e Bashkisë Shkodër sipas 18 grup-moshave pesëvjeçare dhe gjinisë (INSTAT Census 2023, Tab. 2.1 p. 84)',
                        'Shkodër Municipality population by 18 five-year age bands and sex (INSTAT Census 2023, Tab. 2.1 p. 84)'
                      )}
                    </caption>
                    <thead className="bg-[#F8FAFC] border-b border-slate-200 text-xs uppercase tracking-wide text-[#2F384B]">
                      <tr>
                        <th scope="col" className="py-2.5 px-4 font-bold">
                          {pick('Grupmosha', 'Age band')}
                        </th>
                        <th scope="col" className="py-2.5 px-4 text-right font-bold">
                          {pick('Gjithsej', 'Total')}
                        </th>
                        <th scope="col" className="py-2.5 px-4 text-right font-bold">
                          {pick('Meshkuj', 'Men')}
                        </th>
                        <th scope="col" className="py-2.5 px-4 text-right font-bold">
                          {pick('Femra', 'Women')}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/80 tabular-nums">
                      {H01_PYRAMID_BANDS.map((band) => (
                        <tr key={band.ageGroup} className="hover:bg-slate-50/70">
                          <th scope="row" className="py-2 px-4 font-mono font-semibold text-[#2F384B]">
                            {band.ageGroup}
                          </th>
                          <td className="py-2 px-4 text-right font-semibold text-[#2F384B]">
                            {band.total.toLocaleString('en-US')}
                          </td>
                          <td className="py-2 px-4 text-right text-slate-700">
                            {band.men.toLocaleString('en-US')}
                          </td>
                          <td className="py-2 px-4 text-right text-slate-700">
                            {band.women.toLocaleString('en-US')}
                          </td>
                        </tr>
                      ))}
                      <tr className="border-t-2 border-[#2F384B]/30 bg-[#F8FAFC] font-bold">
                        <th scope="row" className="py-2.5 px-4 text-[#2F384B]">
                          {pick('Gjithsej', 'Total')}
                        </th>
                        <td className="py-2.5 px-4 text-right text-[#2F384B]">102,434</td>
                        <td className="py-2.5 px-4 text-right text-[#2F384B]">50,225</td>
                        <td className="py-2.5 px-4 text-right text-[#2F384B]">52,209</td>
                      </tr>
                    </tbody>
                  </table>
                </ResponsiveTable>
              </div>
            )}
          </div>
        </section>

        {/* ================================================================ */}
        {/* B6 — DEM02 GENERATIONAL STRUCTURE & MEAN AGE                     */}
        {/* ================================================================ */}
        <section
          data-section-id="b6"
          className="bg-white border border-slate-200 p-6 sm:p-10 shadow-[0_1px_4px_rgba(47,56,75,0.04)]"
        >
          <MagazineSectionHeading
            id="b6"
            code="B6"
            title={pick(
              'DEM02 — Struktura gjeneracionale dhe mosha mesatare',
              'DEM02 — Generational structure and mean age'
            )}
            folioMeta={pick('Mosha mesatare ≈ 43.0 · DR-13', 'Mean age ≈ 43.0 · DR-13')}
            scrollMarginPx={scrollMarginPx}
          />
          <DraftFigureLine lang={lang} />

          {/* Figure 4: Three Broad Age Brackets */}
          <figure className="mb-7 bg-[#F8FAFC] border border-slate-200 p-5">
            <figcaption className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
              <span className="text-sm font-bold text-[#2F384B]">
                {pick(
                  'Figura 4 · Struktura në 3 grup-mosha të mëdha — Bashkia Shkodër (Census 2023)',
                  'Figure 4 · Three broad age brackets — Shkodër Municipality (Census 2023)'
                )}
              </span>
              <span className="font-mono text-xs tabular-nums text-slate-600">
                102,434 {pick('banorë', 'residents')} · INSTAT Tab. 2.1 p. 84 (E4)
              </span>
            </figcaption>

            <div
              className="w-full h-5 flex overflow-hidden border border-slate-300"
              role="img"
              aria-label={pick(
                `Shpërndarja sipas moshës: 0–14 vjeç ${broadAgeSummary.youngPct}% (${broadAgeSummary.young.toLocaleString('en-US')}), 15–64 vjeç ${broadAgeSummary.workingPct}% (${broadAgeSummary.working.toLocaleString('en-US')}), 65+ vjeç ${broadAgeSummary.olderPct}% (${broadAgeSummary.older.toLocaleString('en-US')})`,
                `Broad age shares: 0–14 years ${broadAgeSummary.youngPct}% (${broadAgeSummary.young.toLocaleString('en-US')}), 15–64 years ${broadAgeSummary.workingPct}% (${broadAgeSummary.working.toLocaleString('en-US')}), 65+ years ${broadAgeSummary.olderPct}% (${broadAgeSummary.older.toLocaleString('en-US')})`
              )}
            >
              <div className="bg-[#009AE4] h-full" style={{ width: `${broadAgeSummary.youngPct}%` }} />
              <div className="bg-[#2F384B] h-full" style={{ width: `${broadAgeSummary.workingPct}%` }} />
              <div className="bg-slate-500 h-full" style={{ width: `${broadAgeSummary.olderPct}%` }} />
            </div>

            <dl className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center justify-between sm:block">
                <dt className="inline-flex items-center gap-2 text-slate-700">
                  <span className="w-3 h-3 bg-[#009AE4] inline-block shrink-0" aria-hidden="true" />
                  <span>{pick('0–14 vjeç (Fëmijë)', '0–14 years (Children)')}</span>
                </dt>
                <dd className="tabular-nums font-bold text-[#2F384B] sm:mt-1">
                  {broadAgeSummary.young.toLocaleString('en-US')} ({broadAgeSummary.youngPct}%)
                </dd>
              </div>
              <div className="flex items-center justify-between sm:block">
                <dt className="inline-flex items-center gap-2 text-slate-700">
                  <span className="w-3 h-3 bg-[#2F384B] inline-block shrink-0" aria-hidden="true" />
                  <span>{pick('15–64 vjeç (Moshë pune)', '15–64 years (Working-age)')}</span>
                </dt>
                <dd className="tabular-nums font-bold text-[#2F384B] sm:mt-1">
                  {broadAgeSummary.working.toLocaleString('en-US')} ({broadAgeSummary.workingPct}%)
                </dd>
              </div>
              <div className="flex items-center justify-between sm:block">
                <dt className="inline-flex items-center gap-2 text-slate-700">
                  <span className="w-3 h-3 bg-slate-500 inline-block shrink-0" aria-hidden="true" />
                  <span>{pick('65+ vjeç (Të moshuar)', '65+ years (Older population)')}</span>
                </dt>
                <dd className="tabular-nums font-bold text-[#2F384B] sm:mt-1">
                  {broadAgeSummary.older.toLocaleString('en-US')} ({broadAgeSummary.olderPct}%)
                </dd>
              </div>
            </dl>
          </figure>

          {/* Feature Duo: Mean Age (Not Median) + Replacement Parity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-[#2F384B] text-white p-6 flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-slate-200 font-bold border-b border-[#009AE4] inline-block pb-0.5">
                  {pick('Mosha mesatare (jo mediane)', 'Mean age (not median)')}
                </p>
                <p className="mt-3 text-4xl font-bold tabular-nums tracking-tight text-white">
                  {pick('≈ 43,0 vjet', '≈ 43.0 years')}
                </p>
                <p className="text-sm text-slate-200 mt-1">
                  {pick('Bashkia Shkodër · Census 2023', 'Shkodër Municipality · Census 2023')}
                </p>
                <p className="mt-4 text-sm text-slate-100 leading-relaxed">
                  {renderWithSuperscript(
                    pick(
                      'Llogaritur nga PARAGON® mbi 18 grup-moshat e INSTAT Tab. 2.1 p. 84 (intervali i ndjeshmërisë: 42.96–43.04 vjet). Prejardhja E4.',
                      'PARAGON®-calculated from the 18 age bands of INSTAT Tab. 2.1 p. 84 (sensitivity interval: 42.96–43.04 years). Provenance E4.'
                    )
                  )}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-white/20">
                <p className="text-sm font-bold text-white">
                  {pick(
                    'Mosha mediane: e tërhequr — nuk shfaqet (shih DR-13).',
                    'Median age: withdrawn — not shown (see DR-13).'
                  )}
                </p>
              </div>
            </div>

            <figure className="border border-slate-200 p-6 bg-[#F8FAFC] flex flex-col justify-between">
              <div>
                <figcaption>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#0073AC] font-bold">
                    {pick('Zëvendësimi gjeneracional · Pariteti = 100', 'Generational replacement · Parity = 100')}
                  </p>
                  <p className="text-base font-bold text-[#2F384B] mt-1">
                    {pick(
                      'Të rinjtë që hyjnë kundrejt brezit që del nga mosha e punës',
                      'Incoming youth cohorts relative to retiring cohorts (per 100)'
                    )}
                  </p>
                </figcaption>

                <div className="mt-5 space-y-5">
                  {[
                    {
                      sq: '15–24 vjeç për 100 të moshës 55–64',
                      en: 'Aged 15–24 per 100 aged 55–64',
                      val: 73.1,
                    },
                    {
                      sq: '20–29 vjeç për 100 të moshës 60–69',
                      en: 'Aged 20–29 per 100 aged 60–69',
                      val: 74.2,
                    },
                  ].map((rep) => (
                    <div key={rep.sq}>
                      <div className="flex items-baseline justify-between gap-2 text-sm mb-2">
                        <span className="font-semibold text-[#2F384B]">
                          {pick(rep.sq, rep.en)}
                        </span>
                        <span className="tabular-nums text-base font-bold text-[#2F384B]">
                          {rep.val} / 100
                        </span>
                      </div>
                      <div
                        className="relative w-full h-3.5 bg-slate-200"
                        role="img"
                        aria-label={`${pick(rep.sq, rep.en)}: ${rep.val} / 100`}
                      >
                        <div
                          className="h-3.5 bg-[#009AE4]"
                          style={{ width: `${Math.min(rep.val, 100)}%` }}
                        />
                        <div
                          className="absolute right-0 -top-1 -bottom-1 border-r-2 border-[#2F384B]"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-5 pt-4 border-t border-slate-200 text-sm text-slate-700">
                {pick('Pesha e fëmijëve 0–14 vjeç:', 'Share of children aged 0–14:')}{' '}
                <strong className="tabular-nums text-[#2F384B]">15.7%</strong> (16,125{' '}
                {pick('banorë', 'residents')} · INSTAT Tab. 2.1 p. 84, E4).
              </p>
            </figure>
          </div>

          {/* Age Ratios Table */}
          <h3 className="text-lg font-bold text-[#2F384B] mb-1">
            {pick(
              'Raportet e moshës (për 100) — Bashkia kundrejt Njësisë së Qytetit',
              'Age ratios (per 100) — Municipality vs. City administrative unit'
            )}
          </h3>
          <p className="text-xs text-slate-600 mb-3">
            INSTAT Census 2023 (E4)
          </p>

          <ResponsiveTable
            ariaLabel={pick(
              'Tabela e raporteve të moshës: Bashkia kundrejt Njësisë së Qytetit',
              'Age ratios table: Municipality vs. City administrative unit'
            )}
            lang={lang}
            className="mb-8"
          >
            <table className="w-full text-left border-collapse text-sm">
              <caption className="sr-only">
                {pick(
                  'Indeksi i plakjes dhe raportet e varësisë demografike për 100 persona në Bashkinë Shkodër dhe Njësinë e Qytetit',
                  'Ageing index and demographic dependency ratios per 100 people in Shkodër Municipality and the City administrative unit'
                )}
              </caption>
              <thead className="bg-[#F8FAFC] border-b-2 border-[#2F384B]/25 text-xs uppercase tracking-wide text-[#2F384B]">
                <tr>
                  <th scope="col" className="py-3 px-4 font-bold">
                    {pick('Treguesi (për 100)', 'Ratio (per 100)')}
                  </th>
                  <th scope="col" className="py-3 px-4 text-right font-bold whitespace-nowrap">
                    {pick('Bashkia', 'Municipality')}
                  </th>
                  <th scope="col" className="py-3 px-4 text-right font-bold whitespace-nowrap">
                    {pick('Njësia e qytetit', 'City unit')}
                  </th>
                  <th scope="col" className="py-3 px-4 font-bold">
                    {pick('Burimi', 'Source')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {H01_AGE_RATIOS.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70">
                    <th scope="row" className="py-3 px-4 font-semibold text-[#2F384B] min-w-[230px]">
                      {pick(row.indicatorSq, row.indicatorEn)}
                    </th>
                    <td className="py-3 px-4 text-right tabular-nums font-bold text-[#2F384B] whitespace-nowrap">
                      {row.municipality}
                    </td>
                    <td className="py-3 px-4 text-right tabular-nums font-bold text-[#2F384B] whitespace-nowrap">
                      {row.cityUnit}
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600 min-w-[180px]">
                      {row.source} ({row.provenance})
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ResponsiveTable>

          {/* 3-Column Vital Dynamics Spread */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
            <div className="border border-slate-200 p-5 flex flex-col justify-between space-y-4">
              <div>
                <div className="border-b border-slate-200 pb-2.5 mb-3">
                  <h4 className="text-base font-bold text-[#2F384B]">
                    {pick('Lindshmëria', 'Fertility')}
                  </h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {pick('Bashkia dhe Qarku ndaras', 'Municipality and Prefecture separately')}
                  </p>
                </div>
                <dl className="space-y-2.5 text-sm">
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-700">{pick('TFR (Bashkia)', 'TFR (Municipality)')}</dt>
                    <dd className="font-bold text-[#2F384B] tabular-nums">N/A</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-700">{pick('Gratë 15–49 vjeç', 'Women aged 15–49')}</dt>
                    <dd className="font-bold text-[#2F384B] tabular-nums">20,791</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-700">{pick('Fëmijë 0–4 / 1,000 gra', 'Children 0–4 / 1,000 women')}</dt>
                    <dd className="font-bold text-[#2F384B] tabular-nums">241.3</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-700">{pick('Fëmijë mesatarisht (45–54)', 'Mean children (45–54)')}</dt>
                    <dd className="font-bold text-[#2F384B] tabular-nums">2.33</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-700">{pick('Gra 25–34 pa fëmijë', 'Childless women 25–34')}</dt>
                    <dd className="font-bold text-[#2F384B] tabular-nums">39.5%</dd>
                  </div>
                  <div className="flex justify-between gap-2 pt-2.5 border-t border-slate-200">
                    <dt className="text-slate-700">{pick('GFR — Qarku (2023 → 2024)', 'GFR — Prefecture (2023 → 2024)')}</dt>
                    <dd className="font-bold text-[#2F384B] tabular-nums">46.7 → 50.1</dd>
                  </div>
                </dl>
              </div>
              <p className="text-xs text-slate-600 pt-3 border-t border-slate-200 leading-relaxed">
                {pick(
                  'INSTAT Census 2023 & Statistikat Rajonale (E4). TFR bashkiake: N/A — e pavlerësueshme.',
                  'INSTAT Census 2023 & Regional Statistics (E4). Municipal TFR: N/A — not assessable.'
                )}
              </p>
            </div>

            <div className="border border-slate-200 p-5 flex flex-col justify-between space-y-4">
              <div>
                <div className="border-b border-slate-200 pb-2.5 mb-3">
                  <h4 className="text-base font-bold text-[#2F384B]">
                    {pick('Lindjet, vdekjet dhe shtesa natyrore', 'Births, deaths & natural change')}
                  </h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {pick('Qarku (2013 vs 2024) & Bashkia (2024)', 'Prefecture (2013 vs 2024) & Municipality (2024)')}
                  </p>
                </div>

                {/* Paired Bar Comparison */}
                <figure className="space-y-3 mb-4 bg-[#F8FAFC] p-3.5 border border-slate-200 text-xs">
                  <figcaption className="sr-only">
                    {pick(
                      'Krahasimi i lindjeve dhe vdekjeve në Qarkun Shkodër: 2,412 lindje dhe 1,741 vdekje në 2013; 1,509 lindje dhe 1,742 vdekje në 2024.',
                      'Comparison of births and deaths in Shkodër Prefecture: 2,412 births and 1,741 deaths in 2013; 1,509 births and 1,742 deaths in 2024.'
                    )}
                  </figcaption>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="font-bold text-[#2F384B]">{pick('Qarku 2013', 'Prefecture 2013')}</span>
                      <span className="tabular-nums text-slate-700 font-semibold">2,412 / 1,741</span>
                    </div>
                    <div className="space-y-1" aria-hidden="true">
                      <div className="h-2.5 bg-[#009AE4]" style={{ width: '100%' }} />
                      <div className="h-2.5 bg-[#2F384B]" style={{ width: `${(1741 / 2412) * 100}%` }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="font-bold text-[#2F384B]">{pick('Qarku 2024', 'Prefecture 2024')}</span>
                      <span className="tabular-nums text-slate-700 font-semibold">1,509 / 1,742</span>
                    </div>
                    <div className="space-y-1" aria-hidden="true">
                      <div className="h-2.5 bg-[#009AE4]" style={{ width: `${(1509 / 2412) * 100}%` }} />
                      <div className="h-2.5 bg-[#2F384B]" style={{ width: `${(1742 / 2412) * 100}%` }} />
                    </div>
                  </div>
                  <div className="flex gap-4 pt-1 text-xs text-slate-700">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 bg-[#009AE4] inline-block" aria-hidden="true" />
                      {pick('Lindje', 'Births')}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 bg-[#2F384B] inline-block" aria-hidden="true" />
                      {pick('Vdekje', 'Deaths')}
                    </span>
                  </div>
                </figure>

                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-700">{pick('Shtesa natyrore — Qarku 2014', 'Natural change — Prefecture 2014')}</dt>
                    <dd className="font-bold text-[#2F384B] tabular-nums">+497</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-700">{pick('Shtesa natyrore — Qarku 2024', 'Natural change — Prefecture 2024')}</dt>
                    <dd className="font-bold text-[#2F384B] tabular-nums">−233</dd>
                  </div>
                  <div className="flex justify-between gap-2 pt-2 border-t border-slate-200">
                    <dt className="text-slate-700">{pick('Shtesa natyrore — Bashkia 2024', 'Natural change — Municipality 2024')}</dt>
                    <dd className="font-bold text-[#2F384B] tabular-nums">−184</dd>
                  </div>
                </dl>
              </div>
              <p className="text-xs text-slate-600 pt-3 border-t border-slate-200 leading-relaxed">
                {pick(
                  'Qarku negativ çdo vit që nga 2020. Bashkia raportohet vetëm për 2024 (−184, INSTAT GeoData, E4).',
                  'Prefecture natural change has been negative every year since 2020. Municipality is reported for 2024 only (−184, INSTAT GeoData, E4).'
                )}
              </p>
            </div>

            <div className="border border-slate-200 p-5 flex flex-col justify-between space-y-4">
              <div>
                <div className="border-b border-slate-200 pb-2.5 mb-3">
                  <h4 className="text-base font-bold text-[#2F384B]">
                    {pick('Jetëgjatësia në lindje', 'Life expectancy at birth')}
                  </h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {pick('Fushëveprim rajonal dhe kombëtar', 'Regional and national scope')}
                  </p>
                </div>
                <dl className="space-y-2.5 text-sm">
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-700">{pick('Rajoni Verior (2024)', 'Northern region (2024)')}</dt>
                    <dd className="font-bold text-[#2F384B] tabular-nums">
                      79.2 {pick('vjet', 'yrs')}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-700">{pick('Meshkuj (Veri 2024)', 'Men (Northern 2024)')}</dt>
                    <dd className="font-bold text-[#2F384B] tabular-nums">
                      77.4 {pick('vjet', 'yrs')}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-700">{pick('Femra (Veri 2024)', 'Women (Northern 2024)')}</dt>
                    <dd className="font-bold text-[#2F384B] tabular-nums">
                      81.1 {pick('vjet', 'yrs')}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 pt-2.5 border-t border-slate-200">
                    <dt className="text-slate-700">
                      HALE (WHO 2023)
                      <span className="block text-xs text-slate-600">
                        {pick('Shqipëri, kombëtare', 'Albania, national')}
                      </span>
                    </dt>
                    <dd className="font-bold text-[#2F384B] tabular-nums">
                      68.3 {pick('vjet', 'yrs')}
                    </dd>
                  </div>
                </dl>
              </div>
              <p className="text-xs text-slate-600 pt-3 border-t border-slate-200 leading-relaxed">
                {pick(
                  'INSTAT 2024 (Rajoni Verior); WHO 2023 (Shqipëri, kombëtare). Jo matje bashkiake (DR-15, E4).',
                  'INSTAT 2024 (Northern region); WHO 2023 (Albania, national). Not a municipal measurement (DR-15, E4).'
                )}
              </p>
            </div>
          </div>

          {/* Methodological Qualifications */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
            <div className="border border-slate-200 bg-[#F8FAFC] p-5 space-y-2">
              <h4 className="text-base font-bold text-[#2F384B]">
                {pick('Plakja demografike ≠ varësia ekonomike', 'Demographic ageing ≠ economic dependency')}
              </h4>
              <p className="text-base text-slate-700 leading-[1.65]">
                {pick(
                  'Raportet e varësisë demografike (57.4 në Bashki) matin vetëm strukturën e moshës, jo raportin e të punësuarve kontribuues. Varësia ekonomike reale në nivel bashkie është: ',
                  'Demographic dependency ratios (57.4 in the Municipality) measure age structure only, not active contributors. Municipal economic dependency is: '
                )}
                <strong className="text-[#2F384B]">
                  {pick('N/A — e pavlerësueshme', 'N/A — not assessable')}
                </strong>
                .
              </p>
            </div>

            <div className="border border-slate-200 bg-white p-5 space-y-2">
              <h4 className="text-base font-bold text-[#2F384B]">
                {pick('Skenarët demografikë 2032 / 2037 / 2047', 'Demographic projection scenarios 2032 / 2037 / 2047')}
              </h4>
              <p className="text-sm font-bold text-[#2F384B]">
                {pick('N/A — e pavlerësueshme', 'N/A — not assessable')}
              </p>
              <p className="text-base text-slate-700 leading-[1.65]">
                {pick(
                  'Në mungesë të projeksioneve zyrtare bashkiake INSTAT pas Censusit 2023 dhe të serive të migracionit neto bashkiak, nuk prodhohen projeksione sintetike.',
                  'Without official post-Census-2023 municipal INSTAT projections and municipal net-migration series, no synthetic projections are produced.'
                )}
              </p>
            </div>
          </div>

          {/* Comparator Ageing Table */}
          <h3 className="text-lg font-bold text-[#2F384B] mb-1">
            {pick(
              'Tabela krahasuese e strukturës së moshës (pa renditje)',
              'Comparator age-structure table (no ranking)'
            )}
          </h3>
          <p className="text-xs text-slate-600 mb-3">
            {pick(
              'Pa renditje dhe pa kodim ngjyrash vlerësues «më mirë / më keq».',
              'No ranking and no better/worse colour coding.'
            )}
          </p>

          <ResponsiveTable
            ariaLabel={pick(
              'Tabela krahasuese e indeksit të plakjes dhe varësisë demografike',
              'Comparator table of ageing index and demographic dependency ratios'
            )}
            lang={lang}
          >
            <table className="w-full text-left border-collapse text-sm">
              <caption className="sr-only">
                {pick(
                  'Krahasimi i indeksit të plakjes, varësisë 65+ dhe varësisë 0–14 me qytete të tjera pa renditje',
                  'Comparison of ageing index, 65+ dependency, and 0–14 dependency across comparator cities without ranking'
                )}
              </caption>
              <thead className="bg-[#F8FAFC] border-b-2 border-[#2F384B]/25 text-xs uppercase tracking-wide text-[#2F384B]">
                <tr>
                  <th scope="col" className="py-3 px-4 font-bold">
                    {pick('Qyteti', 'City')}
                  </th>
                  <th scope="col" className="py-3 px-4 font-bold">
                    {pick('Vendi & Niveli', 'Country & Scope')}
                  </th>
                  <th scope="col" className="py-3 px-4 text-right font-bold whitespace-nowrap">
                    {pick('Plakja', 'Ageing')}
                  </th>
                  <th scope="col" className="py-3 px-4 text-right font-bold whitespace-nowrap">
                    {pick('Varësia 65+', '65+ dep.')}
                  </th>
                  <th scope="col" className="py-3 px-4 text-right font-bold whitespace-nowrap">
                    {pick('Varësia 0–14', '0–14 dep.')}
                  </th>
                  <th scope="col" className="py-3 px-4 font-bold">
                    {pick('Kualifikimi & Burimi', 'Qualification & Source')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {H01_COMPARATOR_AGEING.map((row) => (
                  <tr key={row.city} className="hover:bg-slate-50/70">
                    <th scope="row" className="py-3 px-4 align-top font-bold text-[#2F384B]">
                      {formatDataString(row.city, lang)}
                    </th>
                    <td className="py-3 px-4 align-top text-slate-700 whitespace-nowrap">
                      {pick(row.countrySq, row.countryEn)}
                    </td>
                    <td className="py-3 px-4 align-top text-right tabular-nums font-bold text-[#2F384B] whitespace-nowrap">
                      {row.ageingIndex}
                    </td>
                    <td className="py-3 px-4 align-top text-right tabular-nums text-[#2F384B] whitespace-nowrap">
                      {row.oldAgeDep}
                    </td>
                    <td className="py-3 px-4 align-top text-right tabular-nums text-[#2F384B] whitespace-nowrap">
                      {row.youthDep}
                    </td>
                    <td className="py-3 px-4 align-top text-xs text-slate-700 min-w-[220px]">
                      <p className="font-semibold text-[#2F384B]">
                        {pick(row.qualificationSq, row.qualificationEn)}
                      </p>
                      <p className="text-slate-600 mt-0.5">
                        {row.source} ({row.provenance})
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ResponsiveTable>
        </section>

        {/* ================================================================ */}
        {/* B7 — DEM01 POPULATION COMPOSITION & MOBILITY                     */}
        {/* ================================================================ */}
        <section
          data-section-id="b7"
          className="bg-white border border-slate-200 p-6 sm:p-10 shadow-[0_1px_4px_rgba(47,56,75,0.04)]"
        >
          <MagazineSectionHeading
            id="b7"
            code="B7"
            title={pick(
              'DEM01 — Përbërja e popullsisë dhe lëvizshmëria',
              'DEM01 — Population composition and mobility'
            )}
            folioMeta={pick(
              'Shtetësia · Vendlindja · Lëvizshmëria',
              'Citizenship · Place of birth · Mobility'
            )}
            scrollMarginPx={scrollMarginPx}
          />
          <DraftFigureLine lang={lang} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
            {/* 1. Citizenship */}
            <div className="border border-slate-200 p-5 flex flex-col justify-between space-y-4">
              <div>
                <h3 className="text-base font-bold text-[#2F384B]">
                  {pick('1. Shtetësia', '1. Citizenship')}
                </h3>
                <p className="text-xs text-slate-600 mb-3">
                  {pick('Bashkia Shkodër (Census 2023)', 'Shkodër Municipality (Census 2023)')}
                </p>
                <div
                  className="h-3.5 w-full flex overflow-hidden bg-slate-100 mb-4"
                  role="img"
                  aria-label={pick(
                    'Shtetësia: 99.59% shtetësi shqiptare (102,010) dhe 0.41% të huaj ose pa shtetësi (424)',
                    'Citizenship: 99.59% Albanian citizenship (102,010) and 0.41% foreign or stateless (424)'
                  )}
                >
                  <div className="bg-[#2F384B] h-full" style={{ width: '99.59%' }} />
                  <div className="bg-[#009AE4] h-full" style={{ width: '0.41%' }} />
                </div>
                <dl className="space-y-2.5 text-sm">
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-700">{pick('Shtetësi shqiptare', 'Albanian citizenship')}</dt>
                    <dd className="tabular-nums font-bold text-[#2F384B]">102,010</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-700">{pick('Të huaj ose pa shtetësi', 'Foreign or stateless')}</dt>
                    <dd className="tabular-nums font-bold text-[#2F384B]">424 (0.41%)</dd>
                  </div>
                  <div className="flex justify-between gap-2 pt-2.5 border-t border-slate-200">
                    <dt className="font-semibold text-[#2F384B]">{pick('Gjithsej Bashkia', 'Municipality total')}</dt>
                    <dd className="tabular-nums font-bold text-[#2F384B]">102,434</dd>
                  </div>
                </dl>
              </div>
              <p className="text-xs text-slate-600 pt-3 border-t border-slate-200">
                INSTAT Census 2023, Qarqe/Bashki: SHKODRA (E4).
              </p>
            </div>

            {/* 2. Place of birth */}
            <div className="border border-slate-200 p-5 flex flex-col justify-between space-y-4">
              <div>
                <h3 className="text-base font-bold text-[#2F384B]">
                  {pick('2. Vendlindja', '2. Place of birth')}
                </h3>
                <p className="text-xs text-slate-600 mb-3">
                  {pick('Bashkia Shkodër (Census 2023)', 'Shkodër Municipality (Census 2023)')}
                </p>
                <div
                  className="h-3.5 w-full flex overflow-hidden bg-slate-100 mb-4"
                  role="img"
                  aria-label={pick(
                    'Vendlindja: 90.14% në Qarkun Shkodër (92,334), 8.58% në qark tjetër (8,789) dhe 1.28% jashtë vendit (1,311)',
                    'Place of birth: 90.14% in Shkodër Prefecture (92,334), 8.58% in another prefecture (8,789), and 1.28% abroad (1,311)'
                  )}
                >
                  <div className="bg-[#2F384B] h-full" style={{ width: '90.14%' }} />
                  <div className="bg-[#009AE4] h-full" style={{ width: '8.58%' }} />
                  <div className="bg-slate-500 h-full" style={{ width: '1.28%' }} />
                </div>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-700">{pick('Lindur në Qarkun Shkodër', 'Born in Shkodër Prefecture')}</dt>
                    <dd className="tabular-nums font-bold text-[#2F384B]">92,334</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-700">{pick('Lindur në qark tjetër', 'Born in another prefecture')}</dt>
                    <dd className="tabular-nums font-bold text-[#2F384B]">8,789</dd>
                  </div>
                  <div className="pl-3 text-xs text-slate-600 space-y-1 border-l-2 border-slate-200">
                    <div className="flex justify-between">
                      <span>Lezhë</span>
                      <span className="tabular-nums font-semibold">1,644</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Fier</span>
                      <span className="tabular-nums font-semibold">1,588</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Kukës</span>
                      <span className="tabular-nums font-semibold">1,406</span>
                    </div>
                  </div>
                  <div className="flex justify-between gap-2 pt-1">
                    <dt className="text-slate-700">{pick('Lindur jashtë vendit', 'Born abroad')}</dt>
                    <dd className="tabular-nums font-bold text-[#2F384B]">1,311</dd>
                  </div>
                </dl>
              </div>
              <p className="text-xs text-slate-600 pt-3 border-t border-slate-200">
                INSTAT Census 2023, Qarqe/Bashki: SHKODRA (E4).
              </p>
            </div>

            {/* 3. Mobility and migration */}
            <div className="border border-slate-200 p-5 flex flex-col justify-between space-y-4">
              <div>
                <h3 className="text-base font-bold text-[#2F384B]">
                  {pick('3. Lëvizshmëria dhe migracioni', '3. Mobility and migration')}
                </h3>
                <p className="text-xs text-slate-600 mb-3">
                  {pick('Bashkia dhe Qarku ndaras', 'Municipality and Prefecture separately')}
                </p>
                <dl className="space-y-2.5 text-sm">
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-700">{pick('Të kthyer që nga 2011 (Bashkia)', 'Returnees since 2011 (Municipality)')}</dt>
                    <dd className="tabular-nums font-bold text-[#2F384B]">4,058</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-700">{pick('Të kthyer në 2023 (Bashkia)', 'Returnees in 2023 (Municipality)')}</dt>
                    <dd className="tabular-nums font-bold text-[#2F384B]">967</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-700">{pick('Shtesa natyrore 2024 (Bashkia)', 'Natural change 2024 (Municipality)')}</dt>
                    <dd className="tabular-nums font-bold text-[#2F384B]">−184</dd>
                  </div>
                  <div className="flex justify-between gap-2 pt-2.5 border-t border-slate-200">
                    <dt className="text-slate-700">{pick('Migracioni neto — Qarku 2021–22', 'Net migration — Prefecture 2021–22')}</dt>
                    <dd className="tabular-nums font-bold text-[#2F384B]">≈ −18.3‰</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-700">{pick('Migracioni neto — Qarku 2024', 'Net migration — Prefecture 2024')}</dt>
                    <dd className="tabular-nums font-bold text-[#2F384B]">−23.3‰</dd>
                  </div>
                </dl>
              </div>
              <p className="text-xs text-slate-600 pt-3 border-t border-slate-200 leading-relaxed">
                {pick(
                  'Vlera 2023 e Eurostat-it për migracionin neto të Qarkut është artefakt ri-bazimi dhe nuk përdoret si fluks real (DR-17).',
                  'The 2023 Eurostat net-migration value for the Prefecture is a re-basing artefact and is not used as an actual annual flow (DR-17).'
                )}
              </p>
            </div>
          </div>

          {/* Verified frozen v1.0 Cohort-Survival Net Migration Residual (Eurostat NUTS3 AL015, Qarku Shkodër, 2015–2025) */}
          <div className="mb-6 border border-[#2F384B]/30 bg-white p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-slate-200">
              <div>
                <h3 className="text-sm sm:text-base font-bold text-[#2F384B]">
                  Bilanci neto i migracionit — modeli kohortë-mbijetesë (Qarku Shkodër, 2015–2025)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Net migration residual — cohort-survival model (Shkodër County, Eurostat NUTS3 AL015, 2015–2025)
                </p>
              </div>
              <span className="font-mono text-xs font-bold text-[#0073AC]">
                Eurostat AL015 · {H01_COHORT_SURVIVAL_MIGRATION.provenance}
              </span>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {H01_COHORT_SURVIVAL_MIGRATION.metrics.map((metric) => (
                <div key={metric.id} className="bg-[#F8FAFC] border border-slate-200 px-3.5 py-3">
                  <dt className="text-xs font-bold text-[#2F384B] leading-snug">
                    {metric.labelSq}
                  </dt>
                  <p className="text-[11px] text-slate-500 leading-snug">{metric.labelEn}</p>
                  <dd className="mt-2 text-base sm:text-lg font-bold tabular-nums text-[#2F384B]">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="space-y-1.5 pt-1">
              <p className="text-sm text-[#2F384B] leading-[1.65]">
                {H01_COHORT_SURVIVAL_MIGRATION.summarySq}
              </p>
              <p className="text-xs text-slate-500 leading-[1.6]">
                {H01_COHORT_SURVIVAL_MIGRATION.summaryEn}
              </p>
            </div>
          </div>

          <div className="border border-slate-200 bg-[#F8FAFC] p-5 space-y-2">
            <h3 className="text-sm font-bold text-[#2F384B]">
              {pick('Shënim mbi hendekun e të dhënave', 'Data-gap note')}
            </h3>
            <p className="text-base text-slate-700 leading-[1.65] max-w-[68ch]">
              {pick(
                'Shqipëria nuk publikon flukse vjetore të migracionit neto të zbërthyera në nivel bashkie (të ndara në emigracion të jashtëm dhe migrim të brendshëm). Regjistri Kombëtar i Gjendjes Civile pasqyron vendbanimin ligjor dhe jo banimin e zakonshëm; si rrjedhojë, nuk përdoret për të zëvendësuar numërimin e censusit.',
                'Albania does not publish annual net-migration flows disaggregated at municipal level (separating external emigration from internal migration). The Civil Registry records legal registration rather than usual residence and is therefore not used as a substitute for census counts.'
              )}
            </p>
          </div>
        </section>

        {/* ================================================================ */}
        {/* B8 — LONGITUDINAL SERIES 1990–2026 (SEPARATE SCOPES)             */}
        {/* ================================================================ */}
        <section
          data-section-id="b8"
          className="bg-white border border-slate-200 p-6 sm:p-10 shadow-[0_1px_4px_rgba(47,56,75,0.04)]"
        >
          <MagazineSectionHeading
            id="b8"
            code="B8"
            title={pick(
              'Seria longitudinale 1990–2026 (fushëveprime të ndara)',
              'Longitudinal series 1990–2026 (separate territorial scopes)'
            )}
            folioMeta={pick('Asnjë bashkim mes fushëveprimeve', 'No series joined across scopes')}
            scrollMarginPx={scrollMarginPx}
          />
          <DraftFigureLine lang={lang} />

          {/* Interactive Series Filter Strip */}
          <div
            role="group"
            aria-label={pick('Izolo një seri longitudinale', 'Isolate a longitudinal series')}
            className="flex flex-wrap gap-2 mb-4"
          >
            <button
              type="button"
              aria-pressed={activeSeriesId === null}
              onClick={() => setActiveSeriesId(null)}
              className={`px-3 py-2 text-xs sm:text-sm border transition-colors motion-reduce:transition-none ${FOCUS_RING} ${
                activeSeriesId === null
                  ? 'border-[#2F384B] bg-[#2F384B] text-white font-bold'
                  : 'border-slate-300 bg-[#F8FAFC] text-[#2F384B] hover:border-[#2F384B]'
              }`}
            >
              {pick('Të gjitha seritë', 'All series')}
            </button>
            {H01_LONGITUDINAL_SERIES.map((s) => {
              const isSelected = activeSeriesId === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveSeriesId((prev) => (prev === s.id ? null : s.id))}
                  className={`inline-flex items-center gap-2 px-3 py-2 text-xs sm:text-sm border transition-colors motion-reduce:transition-none ${FOCUS_RING} ${
                    isSelected
                      ? 'border-[#009AE4] bg-[#009AE4]/10 text-[#2F384B] font-bold'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-[#2F384B]'
                  }`}
                >
                  <svg width="20" height="8" aria-hidden="true" className="shrink-0">
                    <line
                      x1="0"
                      y1="4"
                      x2="20"
                      y2="4"
                      stroke={s.color}
                      strokeWidth={s.id === 'municipality-census' ? 2.8 : 2}
                      strokeDasharray={s.dashed ? '4 2.5' : undefined}
                    />
                  </svg>
                  <span>{pick(s.nameSq, s.nameEn)}</span>
                </button>
              );
            })}
          </div>

          <figure className="border border-slate-200 bg-white p-4 sm:p-5">
            <p
              aria-hidden="true"
              className="mb-2 text-xs text-slate-600 md:hidden flex items-center gap-1.5"
            >
              <span className="font-mono font-bold text-[#0073AC]">↔</span>
              <span>
                {pick(
                  'Rrëshqitni horizontalisht ose hapni tabelën e të dhënave më poshtë',
                  'Scroll horizontally or open the data table below'
                )}
              </span>
            </p>

            <div
              role="region"
              tabIndex={0}
              aria-label={pick(
                'Grafiku longitudinal i popullsisë 1990–2026 sipas fushëveprimeve të ndara',
                'Longitudinal population chart 1990–2026 by separate territorial scopes'
              )}
              className={`overflow-x-auto ${FOCUS_RING}`}
            >
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="w-full min-w-[700px] h-auto"
                role="img"
                aria-label={pick(
                  'Seria longitudinale e popullsisë së Shkodrës 1990–2026 në 6 seri të ndara: Qarku Census (215,347 në 2011; 154,479 në 2023), Eurostat para dhe pas ri-bazimit 2023, Bashkia Census (135,612 në 2011; 102,434 në 2023), Njësia e qytetit Census (77,075 në 2011; 61,633 në 2023), dhe GHSL e modeluar (79,602 në 1990 deri 77,144 në 2025).',
                  'Longitudinal population series for Shkodër 1990–2026 across 6 separate series: Prefecture Census (215,347 in 2011; 154,479 in 2023), Eurostat pre- and post-2023 re-basing, Municipality Census (135,612 in 2011; 102,434 in 2023), City unit Census (77,075 in 2011; 61,633 in 2023), and GHSL modelled urban centre (79,602 in 1990 to 77,144 in 2025).'
                )}
              >
                <title>
                  {pick(
                    'Figura 5: Seria longitudinale 1990–2026 e popullsisë sipas fushëveprimeve të ndara',
                    'Figure 5: Longitudinal population series 1990–2026 by separate territorial scopes'
                  )}
                </title>
                <desc>
                  {pick(
                    'Gjashtë vija të ndara tregojnë popullsinë e Qarkut, Bashkisë, Njësisë së Qytetit dhe qendrës urbane GHSL nga 1990 deri në 2025, me shënime vertikale për reformën territoriale 2015, ndërprerjen 2020 dhe ri-bazimin 2023.',
                    'Six separate lines plot Prefecture, Municipality, City unit, and GHSL modelled populations from 1990 to 2025, with vertical annotations for the 2015 territorial reform, 2020 break, and 2023 re-basing.'
                  )}
                </desc>

                {/* 2023 Re-basing band */}
                <rect x={xForYear(2023) - 6} y={padT} width="12" height={plotH} fill="#F1F5F9" />

                {yTicks.map((val) => {
                  const y = yForVal(val);
                  return (
                    <g key={val}>
                      <line x1={padL} y1={y} x2={chartW - padR} y2={y} stroke="#E2E8F0" strokeWidth="1" />
                      <text
                        x={padL - 10}
                        y={y + 4}
                        textAnchor="end"
                        fontSize="12"
                        fill="#475569"
                        fontFamily="Arimo, sans-serif"
                      >
                        {val.toLocaleString('en-US')}
                      </text>
                    </g>
                  );
                })}

                {xTicks.map((yr) => {
                  const x = xForYear(yr);
                  return (
                    <g key={yr}>
                      <line x1={x} y1={chartH - padB} x2={x} y2={chartH - padB + 6} stroke="#64748B" strokeWidth="1" />
                      <text
                        x={x}
                        y={chartH - padB + 21}
                        textAnchor="middle"
                        fontSize="12"
                        fill="#475569"
                        fontFamily="Arimo, sans-serif"
                      >
                        {yr}
                      </text>
                    </g>
                  );
                })}

                <line x1={padL} y1={padT} x2={padL} y2={chartH - padB} stroke="#64748B" strokeWidth="1.2" />
                <line x1={padL} y1={chartH - padB} x2={chartW - padR} y2={chartH - padB} stroke="#64748B" strokeWidth="1.2" />

                {[
                  {
                    year: 2015,
                    label: pick('2015 · Ligji 115/2014', '2015 · Law 115/2014'),
                    yPos: padT - 12,
                  },
                  {
                    year: 2020,
                    label: pick('2020 · Ndërprerje dendësie', '2020 · Density break'),
                    yPos: padT - 30,
                  },
                  {
                    year: 2023,
                    label: pick('2023 · Ri-bazim', '2023 · Re-basing'),
                    yPos: padT - 12,
                  },
                ].map((ann) => {
                  const x = xForYear(ann.year);
                  return (
                    <g key={ann.year}>
                      <line
                        x1={x}
                        y1={padT}
                        x2={x}
                        y2={chartH - padB}
                        stroke="#94A3B8"
                        strokeWidth="1"
                        strokeDasharray="3 3"
                      />
                      <text
                        x={x}
                        y={ann.yPos}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="600"
                        fill="#2F384B"
                        fontFamily="Arimo, sans-serif"
                      >
                        {ann.label}
                      </text>
                    </g>
                  );
                })}

                {H01_LONGITUDINAL_SERIES.map((series) => {
                  const dimmed = activeSeriesId !== null && activeSeriesId !== series.id;
                  const pathD = series.points
                    .map(
                      (pt, i) =>
                        `${i === 0 ? 'M' : 'L'} ${xForYear(pt.year).toFixed(1)} ${yForVal(pt.value).toFixed(1)}`
                    )
                    .join(' ');
                  const lastPt = series.points[series.points.length - 1];
                  const endMeta = seriesEndLabels[series.id];

                  return (
                    <g key={series.id} opacity={dimmed ? 0.16 : 1}>
                      <path
                        d={pathD}
                        fill="none"
                        stroke={series.color}
                        strokeWidth={series.id === 'municipality-census' ? 3 : 2}
                        strokeDasharray={series.dashed ? '6 4' : undefined}
                      />
                      {series.points.map((pt) => {
                        const cx = xForYear(pt.year);
                        const cy = yForVal(pt.value);
                        const isFocused =
                          activePoint?.year === pt.year && activePoint?.value === pt.value;
                        const pointData = {
                          seriesSq: series.nameSq,
                          seriesEn: series.nameEn,
                          year: pt.year,
                          value: pt.value,
                          source: pt.source,
                          provenance: pt.provenance,
                        };
                        return (
                          <g
                            key={`${series.id}-${pt.year}`}
                            tabIndex={0}
                            role="button"
                            aria-label={`${pick(series.nameSq, series.nameEn)}, ${pt.year}: ${pt.value.toLocaleString('en-US')} (${pt.source}, ${pt.provenance})`}
                            className="cursor-pointer focus:outline-none"
                            onMouseEnter={() => setActivePoint(pointData)}
                            onMouseLeave={() => setActivePoint(null)}
                            onFocus={() => setActivePoint(pointData)}
                            onBlur={() => setActivePoint(null)}
                          >
                            {/* Generous invisible hit target for touch/mouse */}
                            <circle cx={cx} cy={cy} r="11" fill="transparent" />
                            {isFocused && (
                              <circle
                                cx={cx}
                                cy={cy}
                                r="8"
                                fill="none"
                                stroke="#009AE4"
                                strokeWidth="2"
                              />
                            )}
                            <circle
                              cx={cx}
                              cy={cy}
                              r={series.id === 'municipality-census' ? 5 : 4}
                              fill="#FFFFFF"
                              stroke={series.color}
                              strokeWidth="2.4"
                            >
                              <title>{`${pick(series.nameSq, series.nameEn)} (${pt.year}): ${pt.value.toLocaleString('en-US')} · ${pt.source} (${pt.provenance})`}</title>
                            </circle>
                          </g>
                        );
                      })}
                      {endMeta && (
                        <text
                          x={xForYear(lastPt.year) + 10}
                          y={yForVal(lastPt.value) + endMeta.dy}
                          fontSize="11.5"
                          fontWeight={series.id === 'municipality-census' ? '700' : '600'}
                          fill={series.id === 'municipality-census' ? '#0073AC' : series.color}
                          fontFamily="Arimo, sans-serif"
                        >
                          {pick(endMeta.sq, endMeta.en)}
                        </text>
                      )}
                    </g>
                  );
                })}

                <text x={padL} y={chartH - 12} fontSize="11.5" fill="#475569" fontFamily="Arimo, sans-serif">
                  {pick(
                    'Figura 5 · 2011→2023: metoda e censusit (vendbanimi i zakonshëm) · Seritë Eurostat ndahen te ri-bazimi 2023.',
                    'Figure 5 · 2011→2023: census usual-residence method · Eurostat series split at 2023 re-basing.'
                  )}
                </text>
              </svg>
            </div>

            <figcaption
              aria-live="polite"
              className="mt-3 pt-3 border-t border-slate-200 text-sm min-h-[28px] text-slate-700"
            >
              {activePoint ? (
                <span className="tabular-nums">
                  <strong className="text-[#2F384B]">
                    {pick(activePoint.seriesSq, activePoint.seriesEn)}
                  </strong>{' '}
                  — <strong>{activePoint.year}:</strong>{' '}
                  <strong className="text-[#0073AC]">
                    {activePoint.value.toLocaleString('en-US')}
                  </strong>{' '}
                  ({activePoint.source}, {activePoint.provenance})
                </span>
              ) : (
                <span className="text-slate-600">
                  {pick(
                    'Kaloni kursorin ose fokusoni me tastierë çdo pikë të grafikut për vlerën dhe burimin e saktë, ose zgjidhni një seri më sipër për ta izoluar.',
                    'Hover or keyboard-focus any plotted point for exact value and source, or select a series above to isolate it.'
                  )}
                </span>
              )}
            </figcaption>
          </figure>

          {/* Accessible Data Table Equivalent for B8 Longitudinal Chart */}
          <div className="mt-4 border border-slate-200">
            <button
              type="button"
              onClick={() => setIsLongitudinalTableOpen((prev) => !prev)}
              aria-expanded={isLongitudinalTableOpen}
              aria-controls="h01-longitudinal-table-panel"
              className={`w-full px-5 py-3.5 bg-[#F8FAFC] hover:bg-slate-100/80 flex items-center justify-between gap-3 text-left text-sm transition-colors motion-reduce:transition-none ${FOCUS_RING}`}
            >
              <span className="font-bold text-[#2F384B]">
                {pick(
                  `Tabela e plotë e pikave longitudinale (1990–2025) · ${longitudinalFlatRows.length} vëzhgime`,
                  `Full longitudinal series data table (1990–2025) · ${longitudinalFlatRows.length} observations`
                )}
              </span>
              {isLongitudinalTableOpen ? (
                <ChevronDown className="w-5 h-5 text-[#2F384B] shrink-0" aria-hidden="true" />
              ) : (
                <ChevronRight className="w-5 h-5 text-[#2F384B] shrink-0" aria-hidden="true" />
              )}
            </button>

            {isLongitudinalTableOpen && (
              <div id="h01-longitudinal-table-panel" className="border-t border-slate-200 p-4">
                <ResponsiveTable
                  ariaLabel={pick(
                    'Tabela e të dhënave të serisë longitudinale 1990–2025',
                    'Longitudinal series data table 1990–2025'
                  )}
                  lang={lang}
                >
                  <table className="w-full text-left border-collapse text-sm">
                    <caption className="sr-only">
                      {pick(
                        'Të gjitha pikat e vizatuara në grafikun longitudinal B8 sipas serisë, fushëveprimit, vitit, popullsisë dhe burimit',
                        'All data points plotted in longitudinal chart B8 by series, territorial scope, year, population, and source'
                      )}
                    </caption>
                    <thead className="bg-[#F8FAFC] border-b border-slate-200 text-xs uppercase tracking-wide text-[#2F384B]">
                      <tr>
                        <th scope="col" className="py-2.5 px-4 font-bold">
                          {pick('Seria', 'Series')}
                        </th>
                        <th scope="col" className="py-2.5 px-4 text-right font-bold whitespace-nowrap">
                          {pick('Viti', 'Year')}
                        </th>
                        <th scope="col" className="py-2.5 px-4 text-right font-bold whitespace-nowrap">
                          {pick('Popullsia', 'Population')}
                        </th>
                        <th scope="col" className="py-2.5 px-4 font-bold">
                          {pick('Burimi', 'Source')}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/80">
                      {longitudinalFlatRows.map((r) => (
                        <tr key={r.key} className="hover:bg-slate-50/70">
                          <th scope="row" className="py-2.5 px-4 font-semibold text-[#2F384B]">
                            {r.seriesName}
                          </th>
                          <td className="py-2.5 px-4 text-right tabular-nums text-slate-700 whitespace-nowrap">
                            {r.year}
                          </td>
                          <td className="py-2.5 px-4 text-right tabular-nums font-bold text-[#2F384B] whitespace-nowrap">
                            {r.value.toLocaleString('en-US')}
                          </td>
                          <td className="py-2.5 px-4 text-xs text-slate-600">
                            {r.source} <span className="font-mono font-semibold">({r.provenance})</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </ResponsiveTable>
              </div>
            )}
          </div>

          <div className="mt-6 space-y-4">
            <p className="text-base font-bold text-[#2F384B]">
              {pick(
                'Shifrat para dhe pas ri-bazimit 2023 nuk krahasohen drejtpërdrejt.',
                'Figures before and after the 2023 re-basing are not directly comparable.'
              )}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="border border-slate-200 p-4 bg-[#F8FAFC]">
                <p className="font-bold text-[#2F384B]">
                  {pick(
                    '1989 / 1991 dhe 2001 sipas njësive administrative: N/A — e pavlerësueshme',
                    '1989 / 1991 and 2001 by administrative unit: N/A — not assessable'
                  )}
                </p>
              </div>
              <div className="border border-slate-200 p-4 bg-[#F8FAFC]">
                <p className="font-bold text-[#2F384B]">
                  {pick(
                    'Viti 2026: asnjë numërim ose vlerësim zyrtar i ekstraktuar',
                    'Year 2026: no official count or estimate extracted'
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Two-Row Separate Comparison Box */}
          <div className="mt-6 border border-slate-200">
            <div className="bg-[#2F384B] text-white px-5 py-3">
              <p className="text-sm font-bold">
                {pick(
                  'Krahasim i ndarë në dy rreshta (burime, periudha dhe baza të ndryshme)',
                  'Two-row separate comparison box (different sources, periods, and bases)'
                )}
              </p>
            </div>
            <div className="divide-y divide-slate-200 text-sm">
              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                <div>
                  <p className="font-bold text-[#2F384B]">
                    {pick(
                      'Rreshti 1 — Bashkia Shkodër (Census 2011 → Census 2023)',
                      'Row 1 — Shkodër Municipality (Census 2011 → Census 2023)'
                    )}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    INSTAT Census 2011 → 2023 · 135,612 → 102,434 (E4)
                  </p>
                </div>
                <p className="tabular-nums font-bold text-[#2F384B] shrink-0">
                  {pick(
                    '−24.5% (12-vjeçar) · ≈ −2.3% / vit (kompound)',
                    '−24.5% (12-year) · ≈ −2.3% / year (compound)'
                  )}
                </p>
              </div>
              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 bg-[#F8FAFC]">
                <div>
                  <p className="font-bold text-[#2F384B]">
                    {pick(
                      'Rreshti 2 — Krahasim i veçantë evropian: EU27 (Eurostat 1 Jan 2012 → 1 Jan 2024)',
                      'Row 2 — Separate European comparison: EU27 (Eurostat 1 Jan 2012 → 1 Jan 2024)'
                    )}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {pick(
                      'Burim, periudhë dhe bazë tjetër; nuk është pjesë e ndryshimit të censusit të Shkodrës (E4)',
                      'Different source, period, and base; not part of the Shkodër census change (E4)'
                    )}
                  </p>
                </div>
                <p className="tabular-nums font-bold text-[#2F384B] shrink-0">
                  {pick('≈ +0.2% / vit', '≈ +0.2% / year')}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* B9 — COMPARATOR CITIES (NO RANKING, NO PEER SET)                 */}
        {/* ================================================================ */}
        <section
          data-section-id="b9"
          className="bg-white border border-slate-200 p-6 sm:p-10 shadow-[0_1px_4px_rgba(47,56,75,0.04)]"
        >
          <MagazineSectionHeading
            id="b9"
            code="B9"
            title={pick(
              'Qytetet krahasuese (pa renditje dhe pa përzgjedhje grupi referues)',
              'Comparator cities (no ranking and no peer set selected)'
            )}
            folioMeta={pick(
              'Përputhshmëri metodologjike & GHSL',
              'Methodological compatibility & GHSL'
            )}
            scrollMarginPx={scrollMarginPx}
          />
          <DraftFigureLine lang={lang} />

          <p className="mb-7 text-base text-slate-700 leading-[1.65] max-w-[68ch]">
            {pick(
              'Ky seksion paraqet shkallën metodologjike të përputhshmërisë së të dhënave. Nuk përmban renditje, nuk përzgjedh një grup referues përfundimtar dhe nuk përdor ngjyra vlerësuese «më mirë / më keq».',
              'This section documents methodological data compatibility only. It contains no ranking, selects no final peer set, and uses no better/worse colour coding.'
            )}
          </p>

          <h3 className="text-lg font-bold text-[#2F384B] mb-1">
            {pick(
              'Tabela 1 — Klasifikimi i përputhshmërisë metodologjike (pa pikëzim)',
              'Table 1 — Methodological compatibility classification (text basis only, no score)'
            )}
          </h3>
          <p className="text-xs text-slate-600 mb-3">
            {pick(
              'Përputhje e plotë ose e pjesshme mbi bazën e kuadrit ligjor dhe vitit të censusit.',
              'Full or partial match based on legal framework and census year.'
            )}
          </p>

          <ResponsiveTable
            ariaLabel={pick(
              'Tabela 1: Klasifikimi i përputhshmërisë metodologjike të qyteteve krahasuese',
              'Table 1: Methodological compatibility classification of comparator cities'
            )}
            lang={lang}
            className="mb-9"
          >
            <table className="w-full text-left border-collapse text-sm">
              <caption className="sr-only">
                {pick(
                  'Klasifikimi i përputhshmërisë metodologjike për Lezhën, Elbasanin, Strugën dhe Nikšić',
                  'Methodological compatibility classification for Lezhë, Elbasan, Struga, and Nikšić'
                )}
              </caption>
              <thead className="bg-[#F8FAFC] border-b-2 border-[#2F384B]/25 text-xs uppercase tracking-wide text-[#2F384B]">
                <tr>
                  <th scope="col" className="py-3 px-4 font-bold">
                    {pick('Qyteti', 'City')}
                  </th>
                  <th scope="col" className="py-3 px-4 font-bold">
                    {pick('Vendi', 'Country')}
                  </th>
                  <th scope="col" className="py-3 px-4 font-bold whitespace-nowrap">
                    {pick('Përputhja', 'Match')}
                  </th>
                  <th scope="col" className="py-3 px-4 font-bold">
                    {pick('Baza metodologjike', 'Methodological basis')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {H01_COMPARATOR_MATCH_TABLE.map((row) => (
                  <tr key={row.city} className="hover:bg-slate-50/70">
                    <th scope="row" className="py-3.5 px-4 align-top font-bold text-[#2F384B]">
                      {row.city}
                    </th>
                    <td className="py-3.5 px-4 align-top text-slate-700 whitespace-nowrap">
                      {pick(row.countrySq, row.countryEn)}
                    </td>
                    <td className="py-3.5 px-4 align-top font-semibold text-[#2F384B] whitespace-nowrap">
                      {pick(row.matchTypeSq, row.matchTypeEn)}
                    </td>
                    <td className="py-3.5 px-4 align-top text-sm text-slate-700 leading-relaxed min-w-[260px]">
                      {pick(row.basisSq, row.basisEn)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ResponsiveTable>

          <h3 className="text-lg font-bold text-[#2F384B] mb-1">
            {pick(
              'Tabela 2 — Qendrat urbane të modeluara GHSL 2025 (rrjet hapësinor 1 km²)',
              'Table 2 — GHSL 2025 modelled urban centres (1 km² spatial grid)'
            )}
          </h3>
          <p className="text-xs text-slate-600 mb-3">
            {pick(
              'JRC GHSL (E4) · Shkallë neutrale, pa renditje dhe pa kode ngjyrash vlerësuese.',
              'JRC GHSL (E4) · Neutral scale, no ranking and no better/worse colour coding.'
            )}
          </p>

          <ResponsiveTable
            ariaLabel={pick(
              'Tabela 2: Qendrat urbane të modeluara GHSL 2025',
              'Table 2: GHSL 2025 modelled urban centres'
            )}
            lang={lang}
            className="mb-9"
          >
            <table className="w-full text-left border-collapse text-sm">
              <caption className="sr-only">
                {pick(
                  'Popullsia e modeluar GHSL 2025 për Shkodrën dhe gjashtë qytete evropiane e rajonale pa renditje',
                  'GHSL 2025 modelled urban centre populations for Shkodër and six regional and European cities without ranking'
                )}
              </caption>
              <thead className="bg-[#F8FAFC] border-b-2 border-[#2F384B]/25 text-xs uppercase tracking-wide text-[#2F384B]">
                <tr>
                  <th scope="col" className="py-3 px-4 font-bold">
                    {pick('Qyteti & Vendi', 'City & Country')}
                  </th>
                  <th scope="col" className="py-3 px-4 font-bold hidden sm:table-cell w-[40%]">
                    {pick('Madhësia neutrale (GHSL 2025)', 'Neutral scale (GHSL 2025)')}
                  </th>
                  <th scope="col" className="py-3 px-4 text-right font-bold whitespace-nowrap">
                    GHSL 2025
                  </th>
                  <th scope="col" className="py-3 px-4 font-bold">
                    {pick('Shënim', 'Note')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {H01_GHSL_COMPARATORS.map((row) => {
                  const widthPct = (row.population2025 / maxGhsl) * 100;
                  const isShkoder = row.city === 'Shkodër';
                  return (
                    <tr key={row.city} className={isShkoder ? 'bg-[#F8FAFC]' : 'hover:bg-slate-50/70'}>
                      <th scope="row" className="py-3 px-4 text-left">
                        <span className="font-bold text-[#2F384B]">{row.city}</span>
                        <span className="block text-xs font-normal text-slate-600">
                          {pick(row.countrySq, row.countryEn)}
                        </span>
                      </th>
                      <td className="py-3 px-4 hidden sm:table-cell">
                        <div className="w-full h-3 bg-slate-100 overflow-hidden" aria-hidden="true">
                          <div
                            className="h-full"
                            style={{
                              width: `${widthPct.toFixed(1)}%`,
                              backgroundColor: isShkoder ? '#2F384B' : '#64748B',
                            }}
                          />
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right tabular-nums font-bold text-[#2F384B] whitespace-nowrap">
                        {row.population2025.toLocaleString('en-US')}
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-600">
                        {pick(row.noteSq, row.noteEn)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </ResponsiveTable>

          {/* Non-GHSL Administrative Counts */}
          <div className="border border-slate-200 bg-[#F8FAFC] p-5">
            <h3 className="text-base font-bold text-[#2F384B] mb-1">
              {pick(
                'Numërime administrative kombëtare jashtë serisë GHSL — kufij të papërputhshëm',
                'National administrative census counts outside the GHSL series — incompatible boundaries'
              )}
            </h3>
            <p className="text-xs text-slate-600 mb-4">
              {pick(
                'Këto shifra pasqyrojnë kufij administrativë kombëtarë që nuk janë të krahasueshëm drejtpërdrejt me rrjetin GHSL.',
                'These figures reflect national administrative boundaries that are not directly comparable to the GHSL grid.'
              )}
            </p>

            <ResponsiveTable
              ariaLabel={pick(
                'Numërimet administrative kombëtare jashtë serisë GHSL',
                'National administrative census counts outside GHSL'
              )}
              lang={lang}
            >
              <table className="w-full text-left border-collapse text-sm">
                <caption className="sr-only">
                  {pick(
                    'Popullsia e bashkive dhe komunave krahasuese sipas censuseve kombëtare jashtë serisë GHSL',
                    'Population of comparator municipalities from national censuses outside the GHSL series'
                  )}
                </caption>
                <thead className="bg-[#F8FAFC] border-b border-slate-300 text-xs uppercase tracking-wide text-[#2F384B]">
                  <tr>
                    <th scope="col" className="py-2.5 px-4 font-bold">
                      {pick('Bashkia / Komuna', 'Municipality')}
                    </th>
                    <th scope="col" className="py-2.5 px-4 font-bold">
                      {pick('Vendi', 'Country')}
                    </th>
                    <th scope="col" className="py-2.5 px-4 text-right font-bold whitespace-nowrap">
                      {pick('Viti', 'Year')}
                    </th>
                    <th scope="col" className="py-2.5 px-4 text-right font-bold whitespace-nowrap">
                      {pick('Popullsia', 'Population')}
                    </th>
                    <th scope="col" className="py-2.5 px-4 font-bold">
                      {pick('Fushëveprimi', 'Scope')}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {H01_NON_GHSL_COMPARATORS.map((row) => (
                    <tr key={row.city} className="hover:bg-slate-50/70">
                      <th scope="row" className="py-2.5 px-4 font-semibold text-[#2F384B]">
                        {formatDataString(row.city, lang)}
                      </th>
                      <td className="py-2.5 px-4 text-slate-700 whitespace-nowrap">
                        {pick(row.countrySq, row.countryEn)}
                      </td>
                      <td className="py-2.5 px-4 text-right tabular-nums text-slate-700 whitespace-nowrap">
                        {row.censusYear}
                      </td>
                      <td className="py-2.5 px-4 text-right tabular-nums font-bold text-[#2F384B] whitespace-nowrap">
                        {row.population}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-700">
                        {pick(
                          `${row.scopeSq} · kufij të papërputhshëm`,
                          `${row.scopeEn} · incompatible boundaries`
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ResponsiveTable>
          </div>
        </section>

        {/* ================================================================ */}
        {/* B10 — SOURCES AND METHODOLOGICAL LIMITATIONS                     */}
        {/* ================================================================ */}
        <section
          data-section-id="b10"
          className="bg-white border border-slate-200 p-6 sm:p-10 shadow-[0_1px_4px_rgba(47,56,75,0.04)]"
        >
          <MagazineSectionHeading
            id="b10"
            code="B10"
            title={pick(
              'Burimet dhe kufizimet metodologjike',
              'Sources and methodological limitations'
            )}
            folioMeta={pick('SRC-01 – SRC-06 · Shkalla E4', 'SRC-01 – SRC-06 · Grade E4')}
            scrollMarginPx={scrollMarginPx}
          />
          <DraftFigureLine lang={lang} />

          <ResponsiveTable
            ariaLabel={pick(
              'Lista e 6 burimeve zyrtare statistikore (SRC-01 – SRC-06)',
              'List of 6 official statistical sources (SRC-01 – SRC-06)'
            )}
            lang={lang}
            className="mb-8"
          >
            <table className="w-full text-left border-collapse text-sm">
              <caption className="sr-only">
                {pick(
                  'Burimet zyrtare SRC-01 deri SRC-06 të përdorura për dosjen demografike H01, të gjitha të shkallës E4',
                  'Official sources SRC-01 through SRC-06 used for the H01 demographic dossier, all provenance grade E4'
                )}
              </caption>
              <thead className="bg-[#F8FAFC] border-b-2 border-[#2F384B]/25 text-xs uppercase tracking-wide text-[#2F384B]">
                <tr>
                  <th scope="col" className="py-3 px-4 font-bold whitespace-nowrap">
                    {pick('Kodi', 'Code')}
                  </th>
                  <th scope="col" className="py-3 px-4 font-bold">
                    {pick('Burimi zyrtar', 'Official source')}
                  </th>
                  <th scope="col" className="py-3 px-4 text-right font-bold whitespace-nowrap">
                    {pick('Prejardhja', 'Grade')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {H01_SOURCES_LIST.map((src) => (
                  <tr key={src.code} className="hover:bg-slate-50/70">
                    <th scope="row" className="py-3.5 px-4 align-top font-mono font-bold text-[#0073AC] whitespace-nowrap">
                      {src.code}
                    </th>
                    <td className="py-3.5 px-4 align-top text-[#2F384B] leading-relaxed min-w-[260px]">
                      {pick(src.titleSq, src.titleEn)}
                    </td>
                    <td className="py-3.5 px-4 align-top text-right font-mono font-bold text-[#2F384B] whitespace-nowrap">
                      {src.grade}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ResponsiveTable>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="border border-slate-200 bg-[#F8FAFC] p-5 space-y-2">
              <h3 className="text-base font-bold text-[#2F384B]">
                {pick('Hendeku i shkallëve E1–E3', 'E1–E3 evidence gap')}
              </h3>
              <p className="text-base text-slate-700 leading-[1.65]">
                {pick(
                  'Të gjitha shifrat e kësaj faqeje janë të shkallës E4 (statistika zyrtare të publikuara). Nuk disponohen mikro-të-dhëna me moshë njëvjeçare (E1–E3), regjistra të verifikuar migracioni bashkiak ose anketa të reja në terren.',
                  'All figures on this page are grade E4 (published official statistics). Single-year-of-age microdata (E1–E3), verified municipal migration registries, and new field surveys are not available.'
                )}
              </p>
            </div>

            <div className="border border-slate-200 bg-[#F8FAFC] p-5 space-y-2">
              <h3 className="text-base font-bold text-[#2F384B]">
                {pick('Burime teknike dhe kufij kadastralë', 'Technical services and cadastral boundaries')}
              </h3>
              <p className="text-base text-slate-700 leading-[1.65]">
                {pick(
                  'Ndërfaqja INSTAT PxWeb dhe shërbimi publik i kufijve kadastralë ASIG nuk kanë qenë të arritshëm gjatë fazës së verifikimit. Për dendësinë (V04), ndarja gjeometrike tokë/gjithsej u verifikua me kusht nga vetë poligonet e INSTAT-it (H01-D5: 117.4/km² mbi 872.71 km²; 112.3–112.4/km² mbi 911.35 km²), ndërsa kufijtë e Pultit, Shalës dhe Shoshit mbeten me kontroll në pritje.',
                  'INSTAT PxWeb and the public ASIG cadastral boundary service were unreachable during verification. For density (V04), the land/total split was verified with qualification geometrically from INSTAT\'s own polygons (H01-D5: 117.4/km² on 872.71 km²; 112.3–112.4/km² on 911.35 km²), while boundary checks for Pult, Shalë, and Shosh remain pending.'
                )}
              </p>
            </div>

            <div className="border border-slate-200 bg-[#F8FAFC] p-5 space-y-2">
              <h3 className="text-base font-bold text-[#2F384B]">
                {pick('Mjetet IA nuk janë burime evidencash', 'AI tools are not sources')}
              </h3>
              <p className="text-base text-slate-700 leading-[1.65]">
                {pick(
                  'Mjetet e inteligjencës artificiale (Gemini, ChatGPT ose modele të ngjashme) nuk përbëjnë burime statistikore dhe nuk citohen kurrë si evidencë. Çdo shifër verifikohet drejtpërdrejt në burimet SRC-01 – SRC-06.',
                  'AI tools (Gemini, ChatGPT, or similar models) are not statistical sources and are never cited as evidence. Every figure is verified directly against SRC-01 – SRC-06.'
                )}
              </p>
            </div>
          </div>

          {/* Institutional Colophon Footer */}
          <footer className="mt-9 pt-5 border-t-2 border-[#2F384B] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm">
            <p className="font-bold text-[#2F384B] leading-relaxed">
              {renderWithSuperscript(
                pick(
                  'NOVARIC® · PARAGON® Shkodër 2027 · H01 · Kërkim i brendshëm — regjistrat H01–H10 të ngrirë v1.0 më 20 dhjetor 2026. Pa pikë të përbërë. Nuk është publikuar.',
                  'NOVARIC® · PARAGON® Shkodër 2027 · H01 · Internal research — H01–H10 registers frozen v1.0 on 20 December 2026. No composite score. Not published.'
                )
              )}
            </p>

            <button
              type="button"
              onClick={onBack}
              className={`inline-flex items-center gap-1.5 text-sm font-bold text-[#0073AC] hover:text-[#2F384B] transition-colors motion-reduce:transition-none shrink-0 self-start sm:self-center whitespace-nowrap ${FOCUS_RING}`}
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{renderWithSuperscript('PARAGON® Shkodër 2027')}</span>
            </button>
          </footer>
        </section>
      </main>
    </div>
  );
};
