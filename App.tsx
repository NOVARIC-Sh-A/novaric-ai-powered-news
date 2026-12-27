import React, { useState, useCallback, useEffect, Suspense, lazy, ComponentType } from 'react';
import {
  Header,
  Footer,
  ResultsDisplay,
  NewsTicker,
  MobileNav,
  LoadingSpinner,
  FloatingShareButton,
  MainInputDock,
} from './components/index';
import { ParagonHeader } from './components/ParagonHeader';
import {
  isFactCheckEngineMisconfigured,
} from './services/factCheckEngine';
import {
  BreakingNewsArticle,
  Page,
  VipProfile,
  ArticleData,
  AcademicJournalData,
  FakeNewsCaseStudy,
  ParliamentDistrict,
  FactCheckResult,
  FullProfileAnalysis,
  TvShowData,
  MaragonFullReport,
} from './types';
import { fetchMaragonReport } from './services/dataService';
import { canonicalPoliticianKey, findPolitician, politicianPathId, routeFromLocation, POLITICIANS_LIST_PATH } from './utils/politicianNavigation';
import { findMediaProfile, mediaProfilePath, mediaSlugFor, routeMediaFromLocation, MEDIA_LIST_PATH } from './utils/mediaNavigation';
import { METHODOLOGY_PATH, routeMethodologyFromLocation } from './utils/methodologyNavigation';
import { NORA_PATH, routeNoraFromLocation } from './utils/noraNavigation';
import { MARAGON_NOTICE_PATH, maragonNoticeVisible, routeMaragonNoticeFromLocation } from './utils/maragonNoticeNavigation';
import { PRESS_RELEASE_ART180_PATH, routePressReleaseArt180FromLocation } from './utils/pressReleaseArt180Navigation';
import { PRESS_RELEASE_CLARIFICATION_PATH, routePressReleaseClarificationFromLocation } from './utils/pressReleaseClarificationNavigation';
import { NOVARIC_SHOWCASE_PATH, routeNovaricShowcaseFromLocation } from './utils/novaricShowcaseNavigation';
import {
  PARAGON_SHKODER_2027_PATH,
  isParagonShkoder2027CanonicalLocation,
  routeParagonShkoder2027FromLocation,
} from './utils/paragonShkoder2027Navigation';
import { MARAGON_NOTICE_DESCRIPTION, MARAGON_NOTICE_TITLE } from './data/maragon/maragonNoticeContent';
import { MARAGON_AM10_DESCRIPTION, MARAGON_AM10_PATH, MARAGON_AM10_TITLE } from './utils/routeSeo';
import { nameSurnameFromFull } from './components/maragon/maragonPresenterUi';
import { isMediaIdentity } from './utils/maragonPublication';
import { LiveUpdateToast } from './components/LiveUpdateToast';
import { FloatingHomeButton } from './components/FloatingHomeButton';
import { useSeo } from './hooks/useSeo';
import { stripHighlights } from './utils/textUtils';
import { CANONICAL_URL } from './config/constants';
import { getParagonLayerBDPage, isParagonLayerBDPage } from './data/paragonLayerBDNav';
import { profileOpenGraph } from './utils/profileShare';
import { JsonLd } from './components/JsonLd';
import { UrlShortenerModal } from './components/UrlShortenerModal';
import { IntegrityReportDisplay } from './components/IntegrityReportDisplay';

// MOCK DATA
import { mockTvShows } from './data/mockTvShows';
import { mockArticles } from './data/mockArticles';
import { mockAcademicJournals } from './data/mockAcademicJournals';
import { fakeNewsCaseStudies } from './data/mockFakeNews';
import { parliament2025Data } from './data/mockParliamentData';
import {
  mediaProfilesData,
} from './data/mediaProfiles';
import {
  businessProfilesData,
} from './data/businessProfiles';
import { mockJudiciaryProfilesData } from './data/mockJudiciaryProfiles';

import { fetchBreakingNews, getFallbackArticles } from './services/newsService';
import { findEditorialArticle } from './services/editorialNews';
import { fetchAllProfiles, fetchPoliticianCards, findBundledPolitician } from './services/apiService';
import { LanguageProvider } from './contexts/LanguageContext';

// LAZY LOADED COMPONENTS - Added explicit casting to resolve IntrinsicAttributes prop errors
const ChatBot = lazy(() => import('./components/ChatBot').then(m => ({ default: m.ChatBot as ComponentType<any> })));
const HomePage = lazy(() => import('./pages/HomePage').then(m => ({ default: m.HomePage as ComponentType<any> })));
const SimplePage = lazy(() => import('./pages/SimplePage') as Promise<{ default: ComponentType<any> }>);
const AnalyticProfilePage = lazy(() => import('./pages/AnalyticProfilePage').then(m => ({ default: m.AnalyticProfilePage as ComponentType<any> })));
const VipProfilePageWrapper = lazy(() => import('./pages/VipProfilePageWrapper').then(m => ({ default: m.VipProfilePageWrapper as ComponentType<any> })));
const ParagonLeaderboardPage = lazy(() => import('./pages/ParagonLeaderboardPage').then(m => ({ default: m.ParagonLeaderboardPage as ComponentType<any> })));
const ParagonDashboard = lazy(() => import('./pages/ParagonDashboard').then(m => ({ default: m.ParagonDashboard as ComponentType<any> })));
const NewsListPage = lazy(() => import('./components/NewsListPage').then(m => ({ default: m.NewsListPage as ComponentType<any> })));
const MaragonReportPage = lazy(() => import('./components/MaragonReportPage').then(m => ({ default: m.MaragonReportPage as ComponentType<any> })));
const WhitepaperVisualizationPage = lazy(() => import('./components/WhitepaperVisualizationPage').then(m => ({ default: m.WhitepaperVisualizationPage as ComponentType<any> })));
const AiReadinessMatrixPage = lazy(() => import('./components/AiReadinessMatrixPage').then(m => ({ default: m.AiReadinessMatrixPage as ComponentType<any> })));
const PoliticiansPage = lazy(() => import('./components/PoliticiansPage').then(m => ({ default: m.PoliticiansPage as ComponentType<any> })));
const AuthorProfilePage = lazy(() => import('./components/DrAlbanProfilePage').then(m => ({ default: m.AuthorProfilePage as ComponentType<any> })));
const ParagonShkoder2027Page = lazy(() => import('./components/ParagonShkoder2027Page').then(m => ({ default: m.ParagonShkoder2027Page as ComponentType<any> })));
const ParagonH01DetailPage = lazy(() => import('./components/ParagonH01DetailPage').then(m => ({ default: m.ParagonH01DetailPage as ComponentType<any> })));
const ParagonHabitatDetailPage = lazy(() => import('./components/ParagonHabitatDetailPage').then(m => ({ default: m.ParagonHabitatDetailPage as ComponentType<any> })));
const ParagonLayerBPage = lazy(() => import('./components/ParagonLayerBPage').then(m => ({ default: m.ParagonLayerBPage as ComponentType<any> })));
const ParagonLiteraturePage = lazy(() => import('./components/ParagonLiteraturePage').then(m => ({ default: m.ParagonLiteraturePage as ComponentType<any> })));
const ParagonStatutoryPage = lazy(() => import('./components/ParagonStatutoryPage').then(m => ({ default: m.ParagonStatutoryPage as ComponentType<any> })));
const ParagonLayerDPage = lazy(() => import('./components/ParagonLayerDPage').then(m => ({ default: m.ParagonLayerDPage as ComponentType<any> })));
const ParagonEvidenceDependenciesPage = lazy(() => import('./components/ParagonEvidenceDependenciesPage').then(m => ({ default: m.ParagonEvidenceDependenciesPage as ComponentType<any> })));
const ParagonVitruvianPage = lazy(() => import('./components/ParagonVitruvianPage').then(m => ({ default: m.ParagonVitruvianPage as ComponentType<any> })));
const NovaricShowcasePage = lazy(() => import('./components/NovaricShowcasePage').then(m => ({ default: m.NovaricShowcasePage as ComponentType<any> })));

interface AppData {
  profiles: VipProfile[];
  news: BreakingNewsArticle[];
  tvShows: TvShowData[];
  articles: ArticleData[];
  academicJournals: AcademicJournalData[];
  parliament2025: ParliamentDistrict[];
  fakeNewsCaseStudies: FakeNewsCaseStudy[];
}

export const App: React.FC = () => {
  const [isDataLoading, setIsDataLoading] = useState<boolean>(true);
  const [factCheckResult, setFactCheckResult] = useState<FactCheckResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<Page>('main');
  const [selectedNewsItem, setSelectedNewsItem] = useState<BreakingNewsArticle | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<ArticleData | null>(null);
  const [selectedJournal, setSelectedJournal] = useState<AcademicJournalData | null>(null);
  const [selectedTvShow, setSelectedTvShow] = useState<TvShowData | null>(null);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<FakeNewsCaseStudy | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedVipProfileForPage, setSelectedVipProfileForPage] =
    useState<VipProfile | null>(null);
  const [selectedVipRouteId, setSelectedVipRouteId] = useState<string | number | null>(null);
  const [paragonAnalysisResult, setParagonAnalysisResult] =
    useState<FullProfileAnalysis | null>(null);

  // MARAGON State
  const [maragonAnalysisResult, setMaragonAnalysisResult] =
    useState<MaragonFullReport | null>(null);
  const [maragonReportEntity, setMaragonReportEntity] =
    useState<{ id: string | number; type: 'individual' | 'tvShow' } | null>(null);
  const [isMaragonReportLoading, setIsMaragonReportLoading] = useState<boolean>(false);

  const [appData, setAppData] = useState<AppData | null>(null);
  const [politicianCards, setPoliticianCards] = useState<VipProfile[]>([]);
  const [newsCategoryFilter, setNewsCategoryFilter] = useState<string | null>(null);
  const [currentUrl, setCurrentUrl] = useState(CANONICAL_URL);
  const [isUrlShortenerOpen, setIsUrlShortenerOpen] = useState(false);
  const isMisconfigured = isFactCheckEngineMisconfigured();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 10;
      setIsScrolled(scrolled);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (currentPage === 'mediaPersonalitiesPage' || currentPage === 'politiciansPage') {
      document.body.classList.add('media-personalities-bg');
    } else {
      document.body.classList.remove('media-personalities-bg');
    }
    return () => {
      document.body.classList.remove('media-personalities-bg');
    };
  }, [currentPage]);

  const [seoTitle, setSeoTitle] = useState('NOVARIC® Lajme me IA | Shqipëri');
  const [seoDescription, setSeoDescription] = useState(
    'Në një realitet ku etika dhe morali janë zbehur, ndërsa korrupsioni, paaftësia dhe manipulimi tolerohen, NOVARIC® AI-Powered News Fact Check lind si një nevojë urgjente për ndërgjegjësim qytetar dhe institucional.'
  );
  const [seoImageUrl, setSeoImageUrl] = useState<string | undefined>(undefined);
  const [seoImageAlt, setSeoImageAlt] = useState<string | undefined>(undefined);

  useSeo(seoTitle, seoDescription, seoImageUrl, currentUrl, undefined, seoImageAlt);

  const updateUrl = (page: Page, id?: string | number | object, replace = false) => {
    if (window.location.protocol === 'blob:') {
      console.warn(
        'Running in a sandboxed environment. URL history manipulation is disabled.'
      );
      setCurrentUrl(CANONICAL_URL);
      return;
    }

    const params = new URLSearchParams();
    let newPath = '/';

    if (page !== 'main' || id) {
      params.set('page', page);
      if (id && (typeof id === 'string' || typeof id === 'number')) {
        params.set('id', id.toString());
      }
      // Absolute `/` so a path page such as /paragon-shkoder-2027 does not keep its path.
      newPath = `/?${params.toString()}`;
    }

    const state = {
      page,
      id: typeof id === 'string' || typeof id === 'number' ? id : undefined,
    };

    if (replace) {
      window.history.replaceState(state, '', newPath);
    } else {
      window.history.pushState(state, '', newPath);
    }
    setCurrentUrl(newPath === '/' ? CANONICAL_URL : `${CANONICAL_URL.replace(/\/$/, '')}${newPath}`);
  };

  useEffect(() => {
    let pageTitle = 'NOVARIC® Lajme me IA | Shqipëri';
    let pageDescription =
      'Në një realitet ku etika dhe morali janë zbehur, ndërsa korrupsioni, paaftësia dhe manipulimi tolerohen, NOVARIC® AI-Powered News Fact Check lind si një nevojë urgjente për ndërgjegjësim qytetar dhe institucional.';
    let pageImageUrl: string | undefined = undefined;
    let pageImageAlt: string | undefined = undefined;

    switch (currentPage) {
      case 'newsArticle':
        if (selectedNewsItem) {
          pageTitle = `${selectedNewsItem.title} | NOVARIC®`;
          pageDescription =
            stripHighlights(selectedNewsItem.content).substring(0, 155) + '...';
          pageImageUrl = selectedNewsItem.imageUrl;
        }
        break;
      case 'articlePage':
      case 'openLetterShkreliBeci':
      case 'newsFeatureShkreliBeci':
        if (selectedArticle) {
          pageTitle = `${selectedArticle.title} | NOVARIC®`;
          pageDescription = selectedArticle.content.substring(0, 155) + '...';
          pageImageUrl = selectedArticle.imageUrl;
        }
        break;
      case 'corporatePositionStatement':
        pageTitle = 'Official Corporate Position Statement | NOVARIC® Group';
        pageDescription = 'Official corporate statement of NOVARIC® Group regarding operational timeline, compliance, and governance.';
        break;
      case 'pressReleaseNovaricArt180':
        pageTitle = 'Gjykata e Shkodrës pushon akuzën për «Fshehje të të ardhurave» (neni 180/1) ndaj Dr Alban Gj. THIKA dhe NOVARIC® Sh.A. – NOVARIC® Lajme me IA';
        pageDescription = 'Komunikatë e NOVARIC® Sh.A.: me vendimin nr. 806 (2687) / 51-2026-2687, datë 22.06.2026, Gjykata e Shkodrës pushoi akuzën sipas nenit 180/1 të Kodit Penal; pushimi ka marrë formë të prerë.';
        break;
      case 'pressReleaseNovaricClarification':
        pageTitle = 'Public Clarification on Visa Outcomes, Service Fees and Refund Requests – NOVARIC® Lajme me IA';
        pageDescription = 'NOVARIC® Sh.A. public clarification: NOVARIC® does not guarantee visa outcomes, which rest solely with the competent authorities; administrative relocation services are distinct from NOVARIC® Academy tuition; refund requests are reviewed on their merits.';
        break;
      case 'nexusHumanistAiGovernance':
        pageTitle = 'NOVARIC® Nexus Humanist AI Code of Conduct & Operations Governance | N-DOC-10010-092026';
        pageDescription = 'Authoritative operational governance standard for artificial intelligence systems, LLMs, and autonomous agents (OpenClaw) under EU AI Act Regulation (EU) 2024/1689 and GDPR.';
        break;
      case 'newsList':
        pageTitle = 'Arkiva e Lajmeve | NOVARIC® Lajme me IA | Shqipëri';
        pageDescription = 'Lajmet e fundit dhe lajmet e shënuara si të ndërprera, të renditura sipas kohës së publikimit. NOVARIC® Lajme me IA.';
        break;
      case 'forecast2027':
        pageTitle = 'NOVARIC® Forecast 2027 | Parashikimi 2027 | Botimi i parë';
        pageDescription = 'Botimi i parë i NOVARIC® Forecast 2027, 18 nëntor 2026, i nënshkruar nga Dr Alban Gj. THIKA. Nuk është këshillë investimi.';
        break;
      case 'noraAiProfile':
        pageTitle = 'Fol drejtpërdrejt me Norën — NOVARIC® Media House';
        pageDescription = 'Analistja e IA-së e NOVARIC® Media House — fol drejtpërdrejt me zë dhe video në shqip dhe anglisht. Talk live with Nora, NOVARIC®\'s interactive AI analyst.';
        pageImageUrl = 'https://media.novaric.al/og/nora-live-hub-v0.14-20261220.jpg';
        pageImageAlt = 'Fol drejtpërdrejt me Norën — NOVARIC® Media House';
        break;
      case 'maragonAm10':
        pageTitle = MARAGON_AM10_TITLE;
        pageDescription = MARAGON_AM10_DESCRIPTION;
        break;
      case 'maragonProfile':
        pageTitle = 'Grida DUMA | MARAGON® | Pa vlerësim';
        pageDescription = 'Profil kërkimor i Grida DUMËS dhe i emisionit Top Story. Pa vlerësim të miratuar.';
        break;
      case 'maragonNotice':
        pageTitle = `${MARAGON_NOTICE_TITLE.sq} | NOVARIC® Lajme me IA`;
        pageDescription = MARAGON_NOTICE_DESCRIPTION.sq;
        break;
      case 'maragonCardMockup':
        pageTitle = 'Karta MARAGON® (shembull) | NOVARIC® Lajme me IA';
        pageDescription = 'Specifikim shembull i kartës MARAGON®. Nuk është një vlerësim i publikuar.';
        break;
      case 'tvPersonalitiesAnalysis':
        pageTitle = 'Analiza MARAGON® | Pa vlerësim | NOVARIC® Lajme me IA';
        pageDescription = 'Analiza e figurave mediatike sipas MARAGON®. Vlerësimi publikohet vetëm pas miratimit.';
        break;
      case 'trademarkCertificate':
        pageTitle = 'Regjistrimet Ligjore & Certifikata Zyrtare | NOVARIC®';
        pageDescription = 'Dokumentacioni zyrtar i regjistrimit të medias në Bashkimin Evropian (Office of the Press Registrar, OPM PRESS 03/2025) dhe certifikata e markës tregtare EUIPO.';
        break;
      case 'standards':
      case 'novaricCodeOfStandards':
        pageTitle = 'Kodi i Standardeve NOVARIC® | Qendra e Transparencës & Integritetit';
        pageDescription = 'Qendra e Transparencës dhe Integritetit: 31 klauzola operacionale, vula e gjallë e përputhshmërisë 98.40%, gjurmueshmëria e integritetit dhe regjistri i korrigjimeve.';
        break;
      case 'mediaPersonalitiesPage':
        pageTitle = 'Personalitete Mediatike | MARAGON® | NOVARIC® Lajme me IA';
        pageDescription = 'Profilet e personaliteteve mediatike. Pa vlerësim të publikuar.';
        break;
      case 'vipProfilePage': {
        const mediaId = selectedVipProfileForPage?.id ?? selectedVipRouteId;
        if (isMediaIdentity(mediaId)) {
          const mediaName = nameSurnameFromFull(selectedVipProfileForPage?.name || '');
          pageTitle = mediaName ? `${mediaName} | MARAGON® | Pa vlerësim` : 'Profil mediatik | MARAGON® | Pa vlerësim';
          pageDescription = mediaName
            ? `${mediaName}. Pa vlerësim të miratuar.`
            : 'Profil mediatik. Pa vlerësim të miratuar.';
          const slug = mediaSlugFor(mediaId);
          pageImageUrl = slug ? `https://media.novaric.al/og/personalitete-mediatike/${slug}.png` : undefined;
          pageImageAlt = mediaName || 'Personalitet mediatik';
          break;
        }
        if (selectedVipProfileForPage?.name) {
          const graph = profileOpenGraph(selectedVipProfileForPage);
          pageTitle = graph.title;
          pageDescription = graph.description;
          pageImageUrl = graph.imageUrl;
          pageImageAlt = graph.title;
        }
        break;
      }
      case 'authorProfile':
      case 'profiliIAutorit':
        pageTitle = 'Profili i Autorit | Dr Alban Gj. THIKA — Individual Representation & Social Media Disclaimer';
        pageDescription = 'INDIVIDUAL AUTHOR REPRESENTATION, FREEDOM OF EXPRESSION & SOCIAL MEDIA DISCLAIMER. Document ID: NVR-MEDIA-LEG-001. Author: Dr Alban Gj. THIKA (Maltese Citizen).';
        pageImageUrl = '/authors/alban-thika.jpg';
        break;
      case 'paragonShkoder2027':
        pageTitle = 'NOVARIC® PARAGON® — Shkodër 2027: Beyond the Status Quo';
        pageDescription = 'Një kornizë kërkimore e bazuar në evidencë mbi gjendjen e habitatit, kapacitetet drejtuese, potencialin zhvillimor dhe konvergjencën europiane të Bashkisë Shkodër.';
        break;
      case 'paragonH01':
        pageTitle = 'NOVARIC® PARAGON® Shkodër 2027 · H01: Shëndeti Demografik dhe Dinamika e Popullsisë (DRAFT)';
        pageDescription = 'Evidencë zyrtare demografike (INSTAT Census 2023, Eurostat, GHSL) për pikën e habitatit H01 të PARAGON® Shkodër 2027. DRAFT — në pritje të miratimit nga Dr Alban Gj. THIKA.';
        break;
      case 'paragonH02':
      case 'paragonH03':
      case 'paragonH04':
      case 'paragonH05':
      case 'paragonH06':
      case 'paragonH07':
      case 'paragonH08':
      case 'paragonH09':
      case 'paragonH10': {
        const domainCode = currentPage.replace('paragon', '');
        pageTitle = `NOVARIC® PARAGON® Shkodër 2027 · ${domainCode} (Regjistër i ngrirë v1.0)`;
        pageDescription = `Regjistër i ngrirë v1.0 (20 dhjetor 2026) për fushën e habitatit ${domainCode} të NOVARIC® PARAGON® Shkodër 2027. Kërkim i brendshëm; pa pikë të përbërë; nuk është publikuar.`;
        break;
      }
      case 'paragonLayerB':
      case 'paragonLiterature':
      case 'paragonStatutory':
      case 'paragonLayerD':
      case 'paragonEvidenceDependencies':
      case 'paragonVitruvian': {
        const layerPage = getParagonLayerBDPage(currentPage);
        pageTitle = layerPage.seoTitle;
        pageDescription = layerPage.seoDescription;
        break;
      }
      case 'novaricShowcase':
        pageTitle = 'NOVARIC® Showcase — Media me AI, Inteligjenca e Tregut & Modernizimi i Biznesit';
        pageDescription = 'Të dhëna të verifikuara QKB për Qarkun Shkodër (2026–2027), studio live e kartave mediatike 4:5 dhe vetë-kontroll i gatishmërisë digjitale nga NOVARIC® Media House.';
        break;
      default:
        break;
    }
    setSeoTitle(pageTitle);
    setSeoDescription(pageDescription);
    setSeoImageUrl(pageImageUrl);
    setSeoImageAlt(pageImageAlt);
  }, [
    currentPage,
    selectedNewsItem,
    selectedArticle,
    selectedTvShow,
    factCheckResult,
    selectedJournal,
    selectedVipProfileForPage,
    selectedVipRouteId,
    newsCategoryFilter,
    selectedCaseStudy,
  ]);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const navigateToMaragonReport = useCallback(
    async (entityId: string | number, entityType: 'individual' | 'tvShow', replace = false) => {
      setIsMaragonReportLoading(true);
      setMaragonAnalysisResult(null);
      setError(null);

      try {
        const report = await fetchMaragonReport(entityId, entityType);
        setMaragonAnalysisResult(report);
        setMaragonReportEntity({ id: entityId, type: entityType });
        setCurrentPage('maragonReportPage');
        updateUrl('maragonReportPage', `${entityType}:${entityId}`, replace);
      } catch (err) {
        console.error('Failed to load MARAGON Report:', err);
        setError('Nuk u mundësua ngarkimi i raportit të detajuar MARAGON.');
      } finally {
        setIsMaragonReportLoading(false);
        window.scrollTo(0, 0);
        closeMobileMenu();
      }
    },
    []
  );

  const loadInitialPageFromUrl = useCallback(
    (data: AppData) => {
      const pathname = typeof window !== 'undefined' ? window.location.pathname : '';
      const params = new URLSearchParams(window.location.search);
      let page = params.get('page') as Page;
      const id = params.get('id');

      const located = routeFromLocation(pathname, window.location.search);
      if (located?.page === 'vipProfilePage') {
        const requestedId = decodeURIComponent((pathname.replace(/\/+$/, '').split('/').pop()) || '');
        const polId = canonicalPoliticianKey(requestedId) || located.id;
        const cleanPath = `/figurat-politike/${politicianPathId(polId)}`;
        if (
          typeof window !== 'undefined' &&
          window.location.protocol !== 'blob:' &&
          (cleanPath !== pathname.replace(/\/+$/, '') || window.location.search)
        ) {
          window.history.replaceState({ page: 'vipProfilePage', id: polId }, '', cleanPath);
        }
        setSelectedVipRouteId(polId);
        setSelectedVipProfileForPage(
          findPolitician(data.profiles, polId) || findBundledPolitician(polId) || null
        );
        setCurrentPage('vipProfilePage');
        setCurrentUrl(`${CANONICAL_URL}${cleanPath}`);
        return;
      }

      const mediaLocated = routeMediaFromLocation(pathname, window.location.search);
      if (mediaLocated?.page === 'vipProfilePage') {
        const mediaId = mediaLocated.id;
        const cleanPath = mediaProfilePath(mediaId);
        if (
          typeof window !== 'undefined' &&
          window.location.protocol !== 'blob:' &&
          cleanPath &&
          (cleanPath !== pathname.replace(/\/+$/, '') || window.location.search)
        ) {
          window.history.replaceState({ page: 'vipProfilePage', id: mediaId }, '', cleanPath);
        }
        setSelectedVipRouteId(mediaId);
        setSelectedVipProfileForPage(
          findMediaProfile(mediaProfilesData, mediaId) || findMediaProfile(data.profiles, mediaId) || null
        );
        setCurrentPage('vipProfilePage');
        setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}${cleanPath}`);
        return;
      }
      if (mediaLocated?.page === 'mediaPersonalitiesPage') {
        if (
          typeof window !== 'undefined' &&
          window.location.protocol !== 'blob:' &&
          (pathname.replace(/\/+$/, '') !== MEDIA_LIST_PATH || window.location.search)
        ) {
          window.history.replaceState({ page: 'mediaPersonalitiesPage' }, '', MEDIA_LIST_PATH);
        }
        setCurrentPage('mediaPersonalitiesPage');
        setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}${MEDIA_LIST_PATH}`);
        return;
      }

      if (routeMethodologyFromLocation(pathname, window.location.search)) {
        const hash = typeof window !== 'undefined' ? window.location.hash : '';
        if (
          typeof window !== 'undefined' &&
          window.location.protocol !== 'blob:' &&
          (pathname.replace(/\/+$/, '') !== METHODOLOGY_PATH || window.location.search)
        ) {
          window.history.replaceState({ page: 'analysisMethodology' }, '', `${METHODOLOGY_PATH}${hash}`);
        }
        setCurrentPage('analysisMethodology');
        setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}${METHODOLOGY_PATH}`);
        return;
      }

      if (routeNoraFromLocation(pathname, window.location.search)) {
        if (
          typeof window !== 'undefined' &&
          window.location.protocol !== 'blob:' &&
          (pathname.replace(/\/+$/, '') !== NORA_PATH || window.location.search)
        ) {
          window.history.replaceState({ page: 'noraAiProfile' }, '', NORA_PATH);
        }
        setCurrentPage('noraAiProfile');
        setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}${NORA_PATH}`);
        return;
      }

      if (routeMaragonNoticeFromLocation(pathname, window.location.search)) {
        if (
          typeof window !== 'undefined' &&
          window.location.protocol !== 'blob:' &&
          (pathname.replace(/\/+$/, '') !== MARAGON_NOTICE_PATH || window.location.search)
        ) {
          window.history.replaceState({ page: 'maragonNotice' }, '', `${MARAGON_NOTICE_PATH}${window.location.hash}`);
        }
        setCurrentPage('maragonNotice');
        setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}${MARAGON_NOTICE_PATH}`);
        return;
      }

      if (routePressReleaseArt180FromLocation(pathname, window.location.search)) {
        if (
          typeof window !== 'undefined' &&
          window.location.protocol !== 'blob:' &&
          (pathname.replace(/\/+$/, '') !== PRESS_RELEASE_ART180_PATH || window.location.search)
        ) {
          window.history.replaceState({ page: 'pressReleaseNovaricArt180' }, '', PRESS_RELEASE_ART180_PATH);
        }
        setCurrentPage('pressReleaseNovaricArt180');
        setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}${PRESS_RELEASE_ART180_PATH}`);
        return;
      }

      if (routePressReleaseClarificationFromLocation(pathname, window.location.search)) {
        if (
          typeof window !== 'undefined' &&
          window.location.protocol !== 'blob:' &&
          (pathname.replace(/\/+$/, '') !== PRESS_RELEASE_CLARIFICATION_PATH || window.location.search)
        ) {
          window.history.replaceState({ page: 'pressReleaseNovaricClarification' }, '', PRESS_RELEASE_CLARIFICATION_PATH);
        }
        setCurrentPage('pressReleaseNovaricClarification');
        setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}${PRESS_RELEASE_CLARIFICATION_PATH}`);
        return;
      }

      if (routeNovaricShowcaseFromLocation(pathname, window.location.search)) {
        if (
          typeof window !== 'undefined' &&
          window.location.protocol !== 'blob:' &&
          (pathname.replace(/\/+$/, '') !== NOVARIC_SHOWCASE_PATH || window.location.search)
        ) {
          window.history.replaceState({ page: 'novaricShowcase' }, '', NOVARIC_SHOWCASE_PATH);
        }
        setCurrentPage('novaricShowcase');
        setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}${NOVARIC_SHOWCASE_PATH}`);
        return;
      }

      if (routeParagonShkoder2027FromLocation(pathname, window.location.search)) {
        if (
          typeof window !== 'undefined' &&
          window.location.protocol !== 'blob:' &&
          !isParagonShkoder2027CanonicalLocation(pathname, window.location.search)
        ) {
          window.history.replaceState({ page: 'paragonShkoder2027' }, '', PARAGON_SHKODER_2027_PATH);
        }
        setCurrentPage('paragonShkoder2027');
        setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}${PARAGON_SHKODER_2027_PATH}`);
        return;
      }

      if (!page) {
        if (pathname === '/figurat-politike' || pathname === '/figurat-politike/') {
          setCurrentPage('politiciansPage');
          return;
        } else if (pathname === '/profili-i-autorit' || pathname === '/profili-i-autorit/' || pathname === '/author-profile' || pathname === '/author-profile/') {
          setCurrentPage('authorProfile');
          return;
        } else if (pathname === '/forecast-2027' || pathname === '/forecast-2027/') {
          setCurrentPage('forecast2027');
          setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}/forecast-2027`);
          return;
        } else if (pathname === MARAGON_AM10_PATH || pathname === `${MARAGON_AM10_PATH}/`) {
          setCurrentPage('maragonAm10');
          setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}${MARAGON_AM10_PATH}`);
          return;
        } else if (pathname === '/paragon/h01' || pathname === '/paragon/h01/') {
          setCurrentPage('paragonH01');
          return;
        }
      }

      if (page) {
        let found = false;
        switch (page) {
          case 'newsArticle': {
            const newsItem = data.news.find((n) => n.id.toString() === id)
              || (id ? findEditorialArticle(String(id)) : null)
              || (id ? getFallbackArticles().find((n) => n.id.toString() === id) : undefined);
            if (newsItem) {
                setSelectedNewsItem(newsItem);
                found = true;
            }
            break;
          }
          case 'articlePage':
          case 'openLetterShkreliBeci':
          case 'newsFeatureShkreliBeci': {
            const article = data.articles.find((a) => a.id.toString() === id);
            if (article) {
                if (article.featurePageId) {
                    page = article.featurePageId as Page;
                    found = true;
                    break;
                }
                setSelectedArticle(article);
                found = true;
            }
            break;
          }
          case 'academicJournalPage': {
            const journal = data.academicJournals.find((j) => j.id.toString() === id);
            if (journal) {
                setSelectedJournal(journal);
                found = true;
            }
            break;
          }
          case 'vipProfilePage': {
            // Profiles are lazy loaded, so we might not have them yet.
            // But we can check if it's a known static one first or just assume it will load.
            const vip = id ? data.profiles.find((p) =>
              p.id.toString() === id || p.numericId?.toString() === id || p.id.toString() === `vip${id}`) : undefined;
            if (id) setSelectedVipRouteId(id);
            if (vip) {
                setSelectedVipProfileForPage(vip);
            } else if (id) {
                setSelectedVipProfileForPage(null);
            }
            found = true;
            break;
          }
          case 'tvShowPage': {
            const show = data.tvShows.find((s) => s.id.toString() === id);
            if (show) {
                setSelectedTvShow(show);
                found = true;
            }
            break;
          }
          case 'fakeNewsAnalysis': {
            const caseStudy = data.fakeNewsCaseStudies.find((c) => c.id === id);
            if (caseStudy) {
                setSelectedCaseStudy(caseStudy);
                found = true;
            }
            break;
          }
          case 'maragonReportPage': {
            if (id) {
              const [entityType, entityId] = id.split(':');
              if (
                (entityType === 'tvShow' || entityType === 'individual') &&
                entityId
              ) {
                navigateToMaragonReport(
                  entityId,
                  entityType as 'individual' | 'tvShow',
                  true
                );
                found = true;
              }
            }
            break;
          }
          default:
            found = true; // Non-detail pages are always "found"
            break;
        }

        if (found) {
            setCurrentPage(page);
            setCurrentUrl(`${CANONICAL_URL}${window.location.search}`);
        } else {
            // Fallback if data requested in URL isn't available
            console.warn(`Requested page ${page} with id ${id} not found in database. Reverting to home.`);
            setCurrentPage('main');
            updateUrl('main', undefined, true);
        }
      }
    },
    [navigateToMaragonReport]
  );

  const loadAppData = useCallback(async () => {
    setIsDataLoading(true);
    setError(null);

    let fetchedNews: BreakingNewsArticle[] = [];

    try {
      fetchedNews = await fetchBreakingNews();
    } catch (newsError) {
      console.warn('Failed to load news from backend.', newsError);
      fetchedNews = [];
    }

    if (!fetchedNews) {
      fetchedNews = [];
    }

    const data: AppData = {
      news: fetchedNews,
      profiles: [], 
      tvShows: mockTvShows,
      articles: mockArticles,
      academicJournals: mockAcademicJournals,
      parliament2025: parliament2025Data,
      fakeNewsCaseStudies: fakeNewsCaseStudies,
    };

    setAppData(data);
    setPoliticianCards([]);
    loadInitialPageFromUrl(data);
    setIsDataLoading(false);
  }, [loadInitialPageFromUrl]);

  useEffect(() => {
    loadAppData();
  }, [loadAppData]);

  const handleRefreshNews = useCallback(async () => {
    try {
      const refreshed = await fetchBreakingNews('all', true);
      if (refreshed && refreshed.length > 0) {
        setAppData(prev => prev ? { ...prev, news: refreshed } : prev);
      }
    } catch (err) {
      console.error('Failed to refresh news in App:', err);
    }
  }, []);

  const ensureProfilesLoaded = useCallback(async () => {
    if (!appData) return null;
    if (appData.profiles.length > 0) return appData.profiles;

    try {
      const liveProfiles = await fetchAllProfiles();
      const updatedProfiles = liveProfiles.length > 0 ? liveProfiles : [
        ...mediaProfilesData,
        ...businessProfilesData,
        ...mockJudiciaryProfilesData,
      ];
      
      setAppData(prev => prev ? { ...prev, profiles: updatedProfiles } : null);
      
      return updatedProfiles;
    } catch (e) {
      console.warn("Lazy load of profiles failed, using fallback.", e);
      const fallback = [
        ...mediaProfilesData,
        ...businessProfilesData,
        ...mockJudiciaryProfilesData,
      ];
      setAppData(prev => prev ? { ...prev, profiles: fallback } : null);
      return fallback;
    }
  }, [appData]);

  useEffect(() => {
    if (!appData || appData.profiles.length > 0) return;
    const mediaDossier = currentPage === 'vipProfilePage' && isMediaIdentity(selectedVipRouteId);
    if (currentPage === 'mediaPersonalitiesPage' || currentPage === 'tvPersonalitiesAnalysis' || mediaDossier) {
      ensureProfilesLoaded();
    }
  }, [appData, currentPage, selectedVipRouteId, ensureProfilesLoaded]);

  const ensurePoliticianCardsLoaded = useCallback(async () => {
    if (politicianCards.length > 0) return;

    try {
      const cards = await fetchPoliticianCards();
      if (cards && cards.length > 0) {
        setPoliticianCards(cards);
        return;
      }
    } catch (e) {
      console.warn("Dedicated politician cards fetch failed.", e);
    }

    if (appData && appData.profiles && appData.profiles.length > 0) {
      const fallback = appData.profiles.filter(p => 
        (p.category || "").toLowerCase().includes("politik")
      );
      setPoliticianCards(fallback);
    }
  }, [politicianCards, appData]);

  const handleCloseResults = () => {
    setFactCheckResult(null);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const navigateToMain = (replace = false) => {
    setCurrentPage('main');
    setSelectedNewsItem(null);
    setSelectedTvShow(null);
    setSelectedArticle(null);
    setSelectedJournal(null);
    setSelectedVipProfileForPage(null);
    setSelectedCaseStudy(null);
    setNewsCategoryFilter(null);
    setParagonAnalysisResult(null);
    setMaragonAnalysisResult(null);
    setMaragonReportEntity(null);
    updateUrl('main', undefined, replace);
    closeMobileMenu();
  };

  const navigateTo = async (page: Page, data?: string | number | object) => {
    const profilePages: Page[] = [
      'politiciansPage',
      'mediaPersonalitiesPage',
      'judiciaryPage',
      'businessPage',
      'vipProfilePage',
      'tvPersonalitiesAnalysis',
    ];

    let currentProfiles = appData?.profiles || [];
    if (profilePages.includes(page)) {
      const loaded = await ensureProfilesLoaded();
      if (loaded) currentProfiles = loaded;
    }

    if (page === 'politiciansPage') {
      await ensurePoliticianCardsLoaded();
    }

    if (page === 'vipProfilePage') {
      let profile: VipProfile | null = null;
      let profileId: string | number | undefined;

      if (typeof data === 'object' && data !== null && 'id' in data) {
        profile = data as VipProfile;
        profileId = (profile.id as string | number) || (profile as VipProfile).numericId;
      } else if (typeof data === 'string' || typeof data === 'number') {
        profileId = data;
        profile = findPolitician(currentProfiles, data)
          || findPolitician(politicianCards, data)
          || null;
      }

      const routeId = profileId ?? (profile ? profile.id : undefined);
      setSelectedVipRouteId(routeId ?? null);
      setSelectedVipProfileForPage(profile);
      setCurrentPage(page);
      const mediaPath = mediaProfilePath(routeId);
      if (mediaPath && window.location.protocol !== 'blob:') {
        const mediaId = String(routeId);
        window.history.pushState({ page, id: mediaId }, '', mediaPath);
        setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}${mediaPath}`);
        window.scrollTo(0, 0);
        closeMobileMenu();
        return;
      }
      const pathId = politicianPathId(routeId);
      if (pathId && window.location.protocol !== 'blob:') {
        window.history.pushState({ page, id: pathId }, '', `/figurat-politike/${pathId}`);
        setCurrentUrl(`${CANONICAL_URL}/figurat-politike/${pathId}`);
      } else {
        updateUrl(page, profileId);
      }
      window.scrollTo(0, 0);
      closeMobileMenu();
      return;
    }

    if (page === 'maragonReportPage' && typeof data === 'string') {
      const [entityType, entityId] = data.split(':');
      if (
        (entityType === 'tvShow' || entityType === 'individual') &&
        entityId
      ) {
        navigateToMaragonReport(
          entityId,
          entityType as 'individual' | 'tvShow'
        );
        return;
      }
    }

    setNewsCategoryFilter(null);
    
    const isSpecialPass = ['fakeNewsAnalysis', 'newsArticle', 'articlePage', 'academicJournalPage'].includes(page);
    if (!isSpecialPass) {
        setSelectedCaseStudy(null);
        setSelectedNewsItem(null);
        setSelectedTvShow(null);
        setSelectedArticle(null);
        setSelectedJournal(null);
        setParagonAnalysisResult(null);
    }

    if (page === 'fakeNewsAnalysis' && typeof data === 'object') {
        setSelectedCaseStudy(data as FakeNewsCaseStudy);
    } else if (page === 'newsArticle' && typeof data === 'object') {
        setSelectedNewsItem(data as BreakingNewsArticle);
    } else if (page === 'articlePage' && typeof data === 'object') {
        const art = data as ArticleData;
        if (art && art.featurePageId) {
            navigateTo(art.featurePageId as Page);
            return;
        }
        setSelectedArticle(art);
    } else if (page === 'academicJournalPage' && typeof data === 'object') {
        setSelectedJournal(data as AcademicJournalData);
    }

    setMaragonAnalysisResult(null);
    setMaragonReportEntity(null);
    setCurrentPage(page);
    if (page === 'politiciansPage' && window.location.protocol !== 'blob:') {
      window.history.pushState({ page: 'politiciansPage' }, '', POLITICIANS_LIST_PATH);
      setCurrentUrl(`${CANONICAL_URL}${POLITICIANS_LIST_PATH}`);
    } else if (page === 'mediaPersonalitiesPage' && window.location.protocol !== 'blob:') {
      window.history.pushState({ page: 'mediaPersonalitiesPage' }, '', MEDIA_LIST_PATH);
      setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}${MEDIA_LIST_PATH}`);
    } else if (page === 'forecast2027' && window.location.protocol !== 'blob:') {
      window.history.pushState({ page: 'forecast2027' }, '', '/forecast-2027');
      setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}/forecast-2027`);
    } else if (page === 'maragonAm10' && window.location.protocol !== 'blob:') {
      window.history.pushState({ page: 'maragonAm10' }, '', MARAGON_AM10_PATH);
      setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}${MARAGON_AM10_PATH}`);
    } else if (page === 'analysisMethodology' && window.location.protocol !== 'blob:') {
      window.history.pushState({ page: 'analysisMethodology' }, '', METHODOLOGY_PATH);
      setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}${METHODOLOGY_PATH}`);
    } else if (page === 'noraAiProfile' && window.location.protocol !== 'blob:') {
      window.history.pushState({ page: 'noraAiProfile' }, '', NORA_PATH);
      setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}${NORA_PATH}`);
    } else if (page === 'maragonNotice' && window.location.protocol !== 'blob:') {
      window.history.pushState({ page: 'maragonNotice' }, '', MARAGON_NOTICE_PATH);
      setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}${MARAGON_NOTICE_PATH}`);
    } else if (page === 'pressReleaseNovaricArt180' && window.location.protocol !== 'blob:') {
      window.history.pushState({ page: 'pressReleaseNovaricArt180' }, '', PRESS_RELEASE_ART180_PATH);
      setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}${PRESS_RELEASE_ART180_PATH}`);
    } else if (page === 'pressReleaseNovaricClarification' && window.location.protocol !== 'blob:') {
      window.history.pushState({ page: 'pressReleaseNovaricClarification' }, '', PRESS_RELEASE_CLARIFICATION_PATH);
      setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}${PRESS_RELEASE_CLARIFICATION_PATH}`);
    } else if (page === 'novaricShowcase' && window.location.protocol !== 'blob:') {
      window.history.pushState({ page: 'novaricShowcase' }, '', NOVARIC_SHOWCASE_PATH);
      setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}${NOVARIC_SHOWCASE_PATH}`);
    } else if (page === 'paragonShkoder2027' && window.location.protocol !== 'blob:') {
      window.history.pushState({ page: 'paragonShkoder2027' }, '', PARAGON_SHKODER_2027_PATH);
      setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}${PARAGON_SHKODER_2027_PATH}`);
    } else {
      updateUrl(page, (typeof data === 'string' || typeof data === 'number') ? data : undefined);
    }
    window.scrollTo(0, 0);
    closeMobileMenu();
  };

  useEffect(() => {
    const handleCustomNavigate = (e: Event) => {
      const customEvent = e as CustomEvent<Page | { page: Page; data?: any }>;
      if (customEvent.detail) {
        if (typeof customEvent.detail === 'string') {
          navigateTo(customEvent.detail as Page);
        } else if (typeof customEvent.detail === 'object' && customEvent.detail.page) {
          navigateTo(customEvent.detail.page, customEvent.detail.data);
        }
      }
    };
    window.addEventListener('app:navigate', handleCustomNavigate);
    const handlePopState = () => {
      const path = window.location.pathname;
      const params = new URLSearchParams(window.location.search);
      const page = params.get('page');
      const located = routeFromLocation(path, window.location.search);
      if (located?.page === 'vipProfilePage') {
        const requestedId = decodeURIComponent((path.replace(/\/+$/, '').split('/').pop()) || located.id);
        const polId = canonicalPoliticianKey(requestedId) || located.id;
        setSelectedVipProfileForPage(findBundledPolitician(polId));
        setSelectedVipRouteId(polId);
        setCurrentPage('vipProfilePage');
        return;
      }
      const mediaPop = routeMediaFromLocation(path, window.location.search);
      if (mediaPop?.page === 'vipProfilePage') {
        setSelectedVipProfileForPage(findMediaProfile(mediaProfilesData, mediaPop.id) || null);
        setSelectedVipRouteId(mediaPop.id);
        setCurrentPage('vipProfilePage');
        return;
      }
      if (mediaPop?.page === 'mediaPersonalitiesPage') {
        setSelectedVipProfileForPage(null);
        setSelectedVipRouteId(null);
        setCurrentPage('mediaPersonalitiesPage');
        return;
      }
      if (located?.page === 'politiciansPage' || page === 'politiciansPage') {
        setSelectedVipProfileForPage(null);
        setSelectedVipRouteId(null);
        setCurrentPage('politiciansPage');
        return;
      }
      if (path === '/forecast-2027' || path === '/forecast-2027/' || page === 'forecast2027') {
        setCurrentPage('forecast2027');
        return;
      }
      if (path === MARAGON_AM10_PATH || path === `${MARAGON_AM10_PATH}/` || page === 'maragonAm10') {
        setCurrentPage('maragonAm10');
        return;
      }
      if (routeMethodologyFromLocation(path, window.location.search)) {
        setCurrentPage('analysisMethodology');
        return;
      }
      if (routeNoraFromLocation(path, window.location.search)) {
        setCurrentPage('noraAiProfile');
        return;
      }
      if (routeMaragonNoticeFromLocation(path, window.location.search)) {
        setCurrentPage('maragonNotice');
        return;
      }
      if (routePressReleaseArt180FromLocation(path, window.location.search)) {
        if (
          window.location.protocol !== 'blob:' &&
          (path.replace(/\/+$/, '') !== PRESS_RELEASE_ART180_PATH || window.location.search)
        ) {
          window.history.replaceState({ page: 'pressReleaseNovaricArt180' }, '', PRESS_RELEASE_ART180_PATH);
        }
        setCurrentPage('pressReleaseNovaricArt180');
        setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}${PRESS_RELEASE_ART180_PATH}`);
        return;
      }

      if (routePressReleaseClarificationFromLocation(path, window.location.search)) {
        if (
          window.location.protocol !== 'blob:' &&
          (path.replace(/\/+$/, '') !== PRESS_RELEASE_CLARIFICATION_PATH || window.location.search)
        ) {
          window.history.replaceState({ page: 'pressReleaseNovaricClarification' }, '', PRESS_RELEASE_CLARIFICATION_PATH);
        }
        setCurrentPage('pressReleaseNovaricClarification');
        setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}${PRESS_RELEASE_CLARIFICATION_PATH}`);
        return;
      }
      if (routeNovaricShowcaseFromLocation(path, window.location.search)) {
        if (
          window.location.protocol !== 'blob:' &&
          (path.replace(/\/+$/, '') !== NOVARIC_SHOWCASE_PATH || window.location.search)
        ) {
          window.history.replaceState({ page: 'novaricShowcase' }, '', NOVARIC_SHOWCASE_PATH);
        }
        setCurrentPage('novaricShowcase');
        setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}${NOVARIC_SHOWCASE_PATH}`);
        return;
      }
      if (routeParagonShkoder2027FromLocation(path, window.location.search)) {
        if (
          window.location.protocol !== 'blob:' &&
          !isParagonShkoder2027CanonicalLocation(path, window.location.search)
        ) {
          window.history.replaceState({ page: 'paragonShkoder2027' }, '', PARAGON_SHKODER_2027_PATH);
        }
        setCurrentPage('paragonShkoder2027');
        setCurrentUrl(`${CANONICAL_URL.replace(/\/$/, '')}${PARAGON_SHKODER_2027_PATH}`);
        return;
      }
      if (path === '/paragon/h01' || path === '/paragon/h01/' || page === 'paragonH01') {
        setCurrentPage('paragonH01');
        return;
      }
      if (
        page === 'paragonH02' ||
        page === 'paragonH03' ||
        page === 'paragonH04' ||
        page === 'paragonH05' ||
        page === 'paragonH06' ||
        page === 'paragonH07' ||
        page === 'paragonH08' ||
        page === 'paragonH09' ||
        page === 'paragonH10'
      ) {
        setCurrentPage(page);
        return;
      }
      if (page && isParagonLayerBDPage(page)) {
        setCurrentPage(page);
        return;
      }
      if (page) {
        setCurrentPage(page as Page);
        setCurrentUrl(`${CANONICAL_URL}${window.location.search}`);
        return;
      }
      if (!path || path === '/') {
        setCurrentPage('main');
        setCurrentUrl(CANONICAL_URL);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('app:navigate', handleCustomNavigate);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const handleNavigateBack = () => {
    if (currentPage === 'vipProfilePage') {
      if (isMediaIdentity(selectedVipRouteId) || isMediaIdentity(selectedVipProfileForPage?.id)) {
        navigateTo('mediaPersonalitiesPage');
        return;
      }
      navigateTo('politiciansPage');
      return;
    }
    if (window.history.length > 1) {
      window.history.back();
    } else {
      navigateToMain(true);
    }
  };

  const handleSearchAgain = () => {
    setFactCheckResult(null);
    setError(null);
  };

  const handleShare = () => {
    const shareData = {
      title: 'NOVARIC® Lajme me IA',
      text: 'Verifiko faktet dhe analizo lajmet me fuqinë e Inteligjencës Artificiale.',
      url: window.location.href,
    };
    if (navigator.share) {
      navigator.share(shareData).catch(console.error);
    } else {
      navigator.clipboard
        .writeText(shareData.url)
        .then(() => {
          alert('Linku u kopjua në clipboard!');
        })
        .catch(console.error);
    }
  };

  const renderPageContent = () => {
    if (isDataLoading) return null;
    if (!appData) return <div className="text-center p-20 text-red-500">Dështoi ngarkimi i të dhënave.</div>;

    const simplePageNavigations = {
      onNavigate: navigateTo,
      profiles: appData.profiles,
      onNavigateToJasminaLumanajProfile: () => navigateTo('jasminaLumanajProfile'),
      onNavigateToPressReleaseNovaricVisa: () => navigateTo('pressReleaseNovaricVisa'),
      onNavigateToPressReleaseNovaricArt180: () => navigateTo('pressReleaseNovaricArt180'),
      onNavigateToPressReleaseNovaricClarification: () => navigateTo('pressReleaseNovaricClarification'),
      onNavigateToShkoderCulture: () => navigateTo('shkoderCulturePage'),
      onNavigateToShkoderShockTherapy: () => navigateTo('shkoderShockTherapy'),
      onNavigateToShkoderPolitics: () => navigateTo('shkoderPoliticsPage'),
      onNavigateToShkoderEconomy: () => navigateTo('shkoderEconomyPage'),
      onNavigateToShkoderSocial: () => navigateTo('shkoderSocialPage'),
    };

    switch (currentPage) {
      case 'main':
        return <HomePage 
            currentPage={currentPage}
            tvShows={appData.tvShows} 
            onNavigateToAnalysisMethodology={() => navigateTo('analysisMethodology')}
            onNavigateToTvShow={(show: any) => { setSelectedTvShow(show); navigateTo('tvShowPage', show.id); }}
            onNavigateToNewsCategory={(cat: any) => { setNewsCategoryFilter(cat); navigateTo('newsList'); }}
            onNavigateToMediaEducationFramework={() => navigateTo('mediaEducationFramework')}
            onNavigateToMediaEducationBibliography={() => navigateTo('mediaEducationBibliography')}
            onNavigateToOpenLetterShkreliBeci={() => navigateTo('openLetterShkreliBeci')}
            onNavigateToNewsFeatureShkreliBeci={() => navigateTo('newsFeatureShkreliBeci')}
            onNavigateToHermeneuticFramework={() => navigateTo('hermeneuticFramework')}
            onNavigateToNovaricCodeOfStandards={() => navigateTo('novaricCodeOfStandards')}
            onNavigateToMaragonFramework={() => navigateTo('maragonFramework')}
            onNavigateToPoliticians={() => navigateTo('politiciansPage')}
            onNavigateToMediaPersonalities={() => navigateTo('mediaPersonalitiesPage')}
            onNavigateToJudiciary={() => navigateTo('judiciaryPage')}
            onNavigateToBusiness={() => navigateTo('businessPage')}
            onNavigateToParliamentMembersPage={() => navigateTo('parliamentMembersPage')}
            onNavigateToNovaricJournalManifesto={() => navigateTo('novaricJournalManifesto')}
            onNavigateToBuletinDhomaTregtise={() => navigateTo('buletinDhomaTregtise')}
            onNavigateToBuletinCorruptionAnalysis={() => navigateTo('buletinCorruptionAnalysis')}
            onNavigateToBuletinBeShqiperi={() => navigateTo('buletinBeShqiperi')}
            onNavigateToParagonMethodologyPage={() => navigateTo('paragonMethodologyPage')}
            onNavigateToParagonVisualizationPage={() => navigateTo('paragonVisualizationPage')}
            onNavigateToParagonNetworkMap={() => navigateTo('paragonNetworkMap')}
            onNavigateToFakeNewsArchive={() => navigateTo('fakeNewsArchive')}
            onNavigateToDeconstructNews={() => navigateTo('deconstructNews')}
            onNavigateToAcppaMethodology={() => navigateTo('acppaMethodology')}
            onNavigateToPoliticalProfileFramework={() => navigateTo('politicalProfileFramework')}
            onNavigateToPvafInstitutionalPerformance={() => navigateTo('pvafInstitutionalPerformance')}
            onNavigateToParagonMethodologyUnified={() => navigateTo('paragonMethodologyUnified')}
            onNavigateToPoliticalEthicsComparison={() => navigateTo('politicalEthicsComparison')}
            onNavigateToBibliografiaEZgjeruar={() => navigateTo('bibliografiaEZgjeruar')}
            onNavigateToPowerNetworkAnalysis={() => navigateTo('powerNetworkAnalysis')}
            onNavigateToPoliticalIntegrityProfile={() => navigateTo('politicalIntegrityProfile')}
            onNavigateToEuropeanEthicsStructures={() => navigateTo('europeanEthicsStructures')}
            onNavigateToPoliticalProfile={() => navigateTo('politicalProfile')}
            onNavigateToArchetypesExplained={() => navigateTo('archetypesExplained')}
            onNavigateToAgib={() => navigateTo('agib')}
            onNavigateToParagonConceptKapsh={() => navigateTo('paragonConceptKapsh')}
            onNavigateToParagonConceptBehavioral={() => navigateTo('paragonConceptBehavioral')}
            onNavigateToParagonConceptCompetency={() => navigateTo('paragonConceptCompetency')}
            onNavigateToParagonConceptFeedback={() => navigateTo('paragonConceptFeedback')}
            onNavigateToParagonConceptEngine={() => navigateTo('paragonConceptEngine')}
            onNavigateToJurisprudence={() => navigateTo('jurisprudencePage')}
            onNavigateToJudicialPerformance={() => navigateTo('judicialPerformancePage')}
            onNavigateToJudicialPhilosophy={() => navigateTo('judicialPhilosophyPage')}
            onNavigateToJudicialEthics={() => navigateTo('judicialEthicsPage')}
            onNavigateToJudicialProfileMethodology={() => navigateTo('judicialProfileMethodologyPage')}
            onNavigateToJudicialEcosystemAnalysisMethodology={() => navigateTo('judicialEcosystemAnalysisMethodologyPage')}
            onNavigateToBibliografiaJurisprudences={() => navigateTo('bibliografiaJurisprudences')}
            onNavigateToZodiacInfoPage={() => navigateTo('zodiacInfoPage')}
            onNavigateToMaragonReport={navigateToMaragonReport}
            onNavigateToPressConferences={() => navigateTo('pressConferences')}
            onNavigateToPressReleaseNovaricVisa={() => navigateTo('pressReleaseNovaricVisa')}
            onNavigateToWhitepaperVisualization={() => navigateTo('whitepaperVisualizationPage')}
            onNavigateToAiReadinessMatrix={() => navigateTo('aiReadinessMatrix')}
            onNavigateToCorporatePositionStatement={() => navigateTo('corporatePositionStatement')}
            onNavigateToCidaMethodology={() => navigateTo('cidaMethodology')}
            onNavigateToReputationWarRoom={() => navigateTo('reputationWarRoom')}
            onNavigateToNexusAiGovernance={() => navigateTo('nexusHumanistAiGovernance')}
            onNavigateToForecast2027={() => navigateTo('forecast2027')}
            onNavigateToMaragonAm10={() => navigateTo('maragonAm10')}
            onNavigateToNoraAiProfile={() => navigateTo('noraAiProfile')}
            onNavigateToAuthorProfile={() => navigateTo('authorProfile')}
            onNavigateToEuropeanCommission={() => navigateTo('europeanCommission')}
            onNavigateToEuCodeOfConduct={() => navigateTo('euCodeOfConduct')}
            onNavigateToEuReferencesArchive={() => navigateTo('euReferencesArchive')}
            onNavigateToShkoderCulture={() => navigateTo('shkoderCulturePage')}
            onNavigateToShkoderShockTherapy={() => navigateTo('shkoderShockTherapy')}
            onNavigateToShkoderPolitics={() => navigateTo('shkoderPoliticsPage')}
            onNavigateToShkoderEconomy={() => navigateTo('shkoderEconomyPage')}
            onNavigateToShkoderSocial={() => navigateTo('shkoderSocialPage')}
        />;

      case 'newsList':
        return <NewsListPage 
            news={appData?.news || []} 
            onNavigateToNewsArticle={(item: any) => { setSelectedNewsItem(item); navigateTo('newsArticle', item?.id); }}
            onBack={handleNavigateBack}
            categoryFilter={newsCategoryFilter || ''}
            onClearFilter={() => setNewsCategoryFilter(null)}
            onRefreshNews={handleRefreshNews}
            onNavigateToAnalysisMethodology={() => navigateTo('analysisMethodology')}
        />;

      case 'newsArticle':
      case 'articlePage':
      case 'academicJournalPage':
      case 'tvShowPage':
      case 'fakeNewsAnalysis':
      case 'paragonResultPage': {
        const itemMap = {
          newsArticle: selectedNewsItem,
          articlePage: selectedArticle,
          academicJournalPage: selectedJournal,
          tvShowPage: selectedTvShow,
          fakeNewsAnalysis: selectedCaseStudy,
          paragonResultPage: paragonAnalysisResult,
        };
        const analyticPageTypeMap = {
          newsArticle: 'newsArticle',
          articlePage: 'article',
          academicJournalPage: 'academicJournal',
          tvShowPage: 'tvShow',
          fakeNewsAnalysis: 'fakeNewsAnalysis',
          paragonResultPage: 'paragonResult',
        } as const;

        return <AnalyticProfilePage
            item={itemMap[currentPage as keyof typeof itemMap]}
            pageType={analyticPageTypeMap[currentPage as keyof typeof analyticPageTypeMap] as any}
            onBack={handleNavigateBack}
            profiles={appData.profiles}
            onNavigate={navigateTo as any}
            onNavigateToMaragonReport={navigateToMaragonReport}
        />;
      }

      case 'maragonReportPage':
        if (isMaragonReportLoading || !maragonAnalysisResult) {
          return <LoadingSpinner />;
        }
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <MaragonReportPage report={maragonAnalysisResult} onBack={handleNavigateBack} />
          </Suspense>
        );

      case 'vipProfilePage':
        return <VipProfilePageWrapper
            profile={selectedVipProfileForPage || ''}
            id={selectedVipRouteId ?? undefined}
            onBack={handleNavigateBack}
            onNavigate={navigateTo as any}
            tvShows={appData.tvShows}
            onNavigateToZodiacInfoPage={() => navigateTo('zodiacInfoPage') as any}
            onNavigateToMaragonReport={navigateToMaragonReport as any}
        />;

      case 'politiciansPage':
          return <PoliticiansPage
              profiles={appData.profiles}
              politicianCards={politicianCards}
              onBack={handleNavigateBack}
              onNavigate={navigateTo as any}
          />;

      case 'whitepaperVisualizationPage':
        return <WhitepaperVisualizationPage onBack={handleNavigateBack} />;

      case 'aiReadinessMatrix':
        return <AiReadinessMatrixPage onBack={handleNavigateBack} />;

      case 'authorProfile':
      case 'profiliIAutorit':
        return <Suspense fallback={<LoadingSpinner />}><AuthorProfilePage onBack={handleNavigateBack} onNavigate={navigateTo} /></Suspense>;

      case 'paragonShkoder2027':
        return <Suspense fallback={<LoadingSpinner />}><ParagonShkoder2027Page onBack={handleNavigateBack} onOpenH01Detail={() => navigateTo('paragonH01')} onNavigatePage={(targetPage: string) => navigateTo(targetPage as Page)} /></Suspense>;

      case 'paragonH01':
        return <Suspense fallback={<LoadingSpinner />}><ParagonH01DetailPage onBack={() => navigateTo('paragonShkoder2027')} /></Suspense>;

      case 'paragonH02':
      case 'paragonH03':
      case 'paragonH04':
      case 'paragonH05':
      case 'paragonH06':
      case 'paragonH07':
      case 'paragonH08':
      case 'paragonH09':
      case 'paragonH10':
        return (
          <Suspense fallback={<LoadingSpinner />}>
            <ParagonHabitatDetailPage
              domainCode={currentPage.replace('paragon', '')}
              onBack={() => navigateTo('paragonShkoder2027')}
              onNavigatePage={(targetPage: string) => navigateTo(targetPage as Page)}
            />
          </Suspense>
        );

      case 'paragonLayerB':
        return <Suspense fallback={<LoadingSpinner />}><ParagonLayerBPage onBack={() => navigateTo('paragonShkoder2027')} onNavigatePage={(targetPage: string) => navigateTo(targetPage as Page)} /></Suspense>;
      case 'paragonLiterature':
        return <Suspense fallback={<LoadingSpinner />}><ParagonLiteraturePage onBack={() => navigateTo('paragonShkoder2027')} onNavigatePage={(targetPage: string) => navigateTo(targetPage as Page)} /></Suspense>;
      case 'paragonStatutory':
        return <Suspense fallback={<LoadingSpinner />}><ParagonStatutoryPage onBack={() => navigateTo('paragonShkoder2027')} onNavigatePage={(targetPage: string) => navigateTo(targetPage as Page)} /></Suspense>;
      case 'paragonLayerD':
        return <Suspense fallback={<LoadingSpinner />}><ParagonLayerDPage onBack={() => navigateTo('paragonShkoder2027')} onNavigatePage={(targetPage: string) => navigateTo(targetPage as Page)} /></Suspense>;
      case 'paragonEvidenceDependencies':
        return <Suspense fallback={<LoadingSpinner />}><ParagonEvidenceDependenciesPage onBack={() => navigateTo('paragonShkoder2027')} onNavigatePage={(targetPage: string) => navigateTo(targetPage as Page)} /></Suspense>;
      case 'paragonVitruvian':
        return <Suspense fallback={<LoadingSpinner />}><ParagonVitruvianPage onBack={() => navigateTo('paragonShkoder2027')} onNavigatePage={(targetPage: string) => navigateTo(targetPage as Page)} /></Suspense>;

      default:
        return <SimplePage
            page={currentPage}
            onBack={handleNavigateBack}
            {...simplePageNavigations}
            parliamentData={appData.parliament2025}
            profiles={appData.profiles}
        />;
    }
  };

  const allNavProps = {
    onNavigateToPoliticians: () => navigateTo('politiciansPage'),
    onNavigateToMediaPersonalities: () => navigateTo('mediaPersonalitiesPage'),
    onNavigateToJudiciary: () => navigateTo('judiciaryPage'),
    onNavigateToBusiness: () => navigateTo('businessPage'),
    onNavigateToNewsList: () => navigateTo('newsList'),
    onNavigateToArticlesList: () => navigateTo('articlesList'),
    onNavigateToAcademicJournalsList: () => navigateTo('academicJournalsList'),
    onNavigateToNovaricAcademy: () => navigateTo('novaricAcademy'),
    onNavigateToNovaricJournalManifesto: () => navigateTo('novaricJournalManifesto'),
    onNavigateToNovaricMediaHouse: () => navigateTo('novaricMediaHouse'),
    onNavigateToTvPersonalitiesAnalysis: () => navigateTo('tvPersonalitiesAnalysis'),
    onOpenUrlShortener: () => setIsUrlShortenerOpen(true),
    onNavigateToFactCheckForm: () => navigateTo('factCheckForm'),
    onNavigateToMaragonFramework: () => navigateTo('maragonFramework'),
    onNavigateToPoliticalProfileFramework: () => navigateTo('politicalProfileFramework'),
    onNavigateToPoliticalProfile: () => navigateTo('politicalProfile'),
    onNavigateToJurisprudence: () => navigateTo('jurisprudencePage'),
    onNavigateToJudicialPerformance: () => navigateTo('judicialPerformancePage'),
    onNavigateToJudicialPhilosophy: () => navigateTo('judicialPhilosophyPage'),
    onNavigateToJudicialEthics: () => navigateTo('judicialEthicsPage'),
    onNavigateToJudicialProfileMethodology: () => navigateTo('judicialProfileMethodologyPage'),
    onNavigateToJudicialEcosystemAnalysisMethodology: () => navigateTo('judicialEcosystemAnalysisMethodologyPage'),
    onNavigateToBibliografiaJurisprudences: () => navigateTo('bibliografiaJurisprudences'),
    onNavigateToMediaEducationBibliography: () => navigateTo('mediaEducationBibliography'),
    onNavigateToLeaderboard: () => navigateTo('paragonLeaderboard'),
    onNavigateToWhitepaperVisualization: () => navigateTo('whitepaperVisualizationPage'),
    onNavigateToAiReadinessMatrix: () => navigateTo('aiReadinessMatrix'),
    onNavigateToCorporatePositionStatement: () => navigateTo('corporatePositionStatement'),
    onNavigateToAcppaMethodology: () => navigateTo('acppaMethodology'),
    onNavigateToAnalysisMethodology: () => navigateTo('analysisMethodology'),
    onNavigateToMaragonReport: navigateToMaragonReport,
    onNavigateToZodiacInfoPage: () => navigateTo('zodiacInfoPage'),
    onNavigateToFakeNewsArchive: () => navigateTo('fakeNewsArchive'),
    onNavigateToMediaEducationFramework: () => navigateTo('mediaEducationFramework'),
    onNavigateToNewsFeatureShkreliBeci: () => navigateTo('newsFeatureShkreliBeci'),
    onNavigateToOpenLetterShkreliBeci: () => navigateTo('openLetterShkreliBeci'),
    onNavigateToHermeneuticFramework: () => navigateTo('hermeneuticFramework'),
    onNavigateToDeconstructNews: () => navigateTo('deconstructNews'),
    onNavigateToNovaricCodeOfStandards: () => navigateTo('novaricCodeOfStandards'),
    onNavigateToParliamentMembersPage: () => navigateTo('parliamentMembersPage'),
    onNavigateToBuletinDhomaTregtise: () => navigateTo('buletinDhomaTregtise'),
    onNavigateToBuletinCorruptionAnalysis: () => navigateTo('buletinCorruptionAnalysis'),
    onNavigateToBuletinBeShqiperi: () => navigateTo('buletinBeShqiperi'),
    onNavigateToAlbanianMediaBenchmark: () => navigateTo('albanianMediaBenchmark'),
    onNavigateToParagonMethodologyPage: () => navigateTo('paragonMethodologyPage'),
    onNavigateToParagonVisualizationPage: () => navigateTo('paragonVisualizationPage'),
    onNavigateToParagonNetworkMap: () => navigateTo('paragonNetworkMap'),
    onNavigateToPvafInstitutionalPerformance: () => navigateTo('pvafInstitutionalPerformance'),
    onNavigateToParagonMethodologyUnified: () => navigateTo('paragonMethodologyUnified'),
    onNavigateToPoliticalEthicsComparison: () => navigateTo('politicalEthicsComparison'),
    onNavigateToBibliografiaEZgjeruar: () => navigateTo('bibliografiaEZgjeruar'),
    onNavigateToPowerNetworkAnalysis: () => navigateTo('powerNetworkAnalysis'),
    onNavigateToPoliticalIntegrityProfile: () => navigateTo('politicalIntegrityProfile'),
    onNavigateToEuropeanEthicsStructures: () => navigateTo('europeanEthicsStructures'),
    onNavigateToAgib: () => navigateTo('agib'),
    onNavigateToArchetypesExplained: () => navigateTo('archetypesExplained'),
    onNavigateToParagonConceptKapsh: () => navigateTo('paragonConceptKapsh'),
    onNavigateToParagonConceptBehavioral: () => navigateTo('paragonConceptBehavioral'),
    onNavigateToParagonConceptCompetency: () => navigateTo('paragonConceptCompetency'),
    onNavigateToParagonConceptFeedback: () => navigateTo('paragonConceptFeedback'),
    onNavigateToParagonConceptEngine: () => navigateTo('paragonConceptEngine'),
    onNavigateToEuropeanCommission: () => navigateTo('europeanCommission'),
    onNavigateToEuCodeOfConduct: () => navigateTo('euCodeOfConduct'),
    onNavigateToEuReferencesArchive: () => navigateTo('euReferencesArchive'),
    onNavigateToCidaMethodology: () => navigateTo('cidaMethodology'),
    onNavigateToReputationWarRoom: () => navigateTo('reputationWarRoom'),
    onNavigateToNexusAiGovernance: () => navigateTo('nexusHumanistAiGovernance'),
    onNavigateToForecast2027: () => navigateTo('forecast2027'),
    onNavigateToMaragonAm10: () => navigateTo('maragonAm10'),
    onNavigateToNoraAiProfile: () => navigateTo('noraAiProfile'),
    onNavigateToAuthorProfile: () => navigateTo('authorProfile'),
    onNavigateToShkoderCulture: () => navigateTo('shkoderCulturePage'),
    onNavigateToShkoderPolitics: () => navigateTo('shkoderPoliticsPage'),
    onNavigateToShkoderEconomy: () => navigateTo('shkoderEconomyPage'),
    onNavigateToShkoderSocial: () => navigateTo('shkoderSocialPage'),
    onNavigateToShkoderShockTherapy: () => navigateTo('shkoderShockTherapy'),
  };

  if (currentPage === 'novaricShowcase') {
    return (
      <LanguageProvider>
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-[#0f172a]"><LoadingSpinner /></div>}>
          <NovaricShowcasePage onBackToPortal={() => navigateToMain()} />
        </Suspense>
      </LanguageProvider>
    );
  }

  return (
    <LanguageProvider>
      <div id="app-wrapper" className="flex flex-col min-h-screen">
        <div className="sticky top-0 z-[100] shadow-lg">
          <Header
            currentPage={currentPage}
            showSlogan={currentPage === 'main'}
            onToggleMobileMenu={toggleMobileMenu}
            isScrolled={isScrolled}
            {...allNavProps}
          />
          <ParagonHeader 
            onNavigateToNewsList={allNavProps.onNavigateToNewsList}
            onNavigateToPoliticians={allNavProps.onNavigateToPoliticians}
            onNavigateToMediaPersonalities={allNavProps.onNavigateToMediaPersonalities}
            onNavigateToLeaderboard={allNavProps.onNavigateToLeaderboard}
          />
        </div>
        <UrlShortenerModal isOpen={isUrlShortenerOpen} onClose={() => setIsUrlShortenerOpen(false)} />
        {appData && <LiveUpdateToast currentNews={appData.news} onRefresh={loadAppData} />}

        {isMobileMenuOpen && appData && (
          <MobileNav
            currentPage={currentPage}
            onClose={closeMobileMenu}
            onNavigateToTvShowPage={(show) => { setSelectedTvShow(show); navigateTo('tvShowPage', show.id); }}
            onNavigateToNewsCategory={(cat) => { setNewsCategoryFilter(cat); navigateTo('newsList'); }}
            tvShows={appData.tvShows}
            {...allNavProps}
          />
        )}

        {/* Replaced undefined showAuxiliaryWidgets with explicit state check. */}
        {currentPage === 'main' && appData && (
          <NewsTicker
            initialNews={appData.news}
            onNavigateToNewsArticle={(item) => { setSelectedNewsItem(item); navigateTo('newsArticle', item.id); }}
            onNavigateToNewsList={() => navigateTo('newsList')}
          />
        )}

        <div className="flex-grow main-content-area">
          <Suspense fallback={<div className="p-20"><LoadingSpinner /></div>}>
            {renderPageContent()}
          </Suspense>
        </div>

        {factCheckResult && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-[70] flex items-center justify-center p-4 overflow-y-auto" onClick={handleCloseResults}>
            <div className="w-full max-w-4xl max-h-full" onClick={e => e.stopPropagation()}>
              <ResultsDisplay result={factCheckResult} onClose={handleCloseResults} />
            </div>
          </div>
        )}

        <div className="sticky bottom-0 z-[52]">
          <MainInputDock
            isMisconfigured={isMisconfigured}
            isVisible={currentPage === 'main' && !factCheckResult}
            isScrolled={isScrolled}
            error={error}
            setError={setError}
            onResult={setFactCheckResult}
            onSearchAgain={handleSearchAgain}
            onShare={handleShare}
            onNavigateToAnalysisMethodology={allNavProps.onNavigateToAnalysisMethodology}
          />
          <Footer
            onNavigateToPrivacy={() => navigateTo('privacy')}
            onNavigateToSocialMediaPolicy={() => navigateTo('socialMediaPolicy')}
            onNavigateToCopyrightPolicy={() => navigateTo('copyrightPolicy')}
            onNavigateToJournalisticEthicsManual={() => navigateTo('journalisticEthicsManual')}
            onNavigateToAboutUs={() => navigateTo('aboutUs')}
            onNavigateToDataSourceCoverage={() => navigateTo('dataSourceCoverage')}
            onNavigateToBrandGuidelines={() => navigateTo('brandGuidelines')}
            onNavigateToNewsletterWelcome={() => navigateTo('newsletterWelcome')}
            onNavigateToNewsletter={() => navigateTo('newsletter')}
            onNavigateToNewsletterSubscription={() => navigateTo('newsletterSubscription')}
            onNavigateToVipProfile={(id) => id === 'vip33' ? navigateTo('authorProfile') : navigateTo('vipProfilePage', id)}
            onNavigateToTrademark={() => navigateTo('trademarkCertificate')}
            onNavigateToSitemap={() => navigateTo('sitemap')}
            onOpenUrlShortener={() => setIsUrlShortenerOpen(true)}
            onNavigateToNovaricCodeOfStandards={() => navigateTo('novaricCodeOfStandards')}
            onNavigateToNoraAiProfile={() => navigateTo('noraAiProfile')}
            onNavigateToNovaricMediaHouse={() => navigateTo('novaricMediaHouse')}
            onNavigateToMaragonFramework={() => navigateTo('maragonFramework')}
            onNavigateToMaragonNotice={maragonNoticeVisible() ? () => navigateTo('maragonNotice') : undefined}
            onNavigateToNovaricJournalManifesto={() => navigateTo('novaricJournalManifesto')}
            onNavigateToAuthorProfile={() => navigateTo('authorProfile')}
          />
        </div>

        <FloatingShareButton isVisible={currentPage !== 'main'} title={seoTitle} text={seoDescription} />
        {currentPage !== 'main' && <FloatingHomeButton onNavigateHome={navigateToMain} />}
        <Suspense fallback={null}><ChatBot /></Suspense>
      </div>
    </LanguageProvider>
  );
};