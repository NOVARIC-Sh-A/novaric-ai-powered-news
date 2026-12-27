import { isMaragonNoticeLive, type MaragonReleaseInput } from '../data/maragon/maragonNoticeRelease';
import { OG_SITE, OgFields } from './ogDocument';
import { publicationTimeMs } from './newsListOrder';
import {
  MARAGON_NOTICE_DESCRIPTION,
  MARAGON_NOTICE_META,
  MARAGON_NOTICE_PATH,
  MARAGON_NOTICE_TITLE,
} from '../data/maragon/maragonNoticeContent';
import { PRESS_RELEASE_ART180_PATH } from './pressReleaseArt180Navigation';
import { PRESS_RELEASE_CLARIFICATION_PATH } from './pressReleaseClarificationNavigation';
import { NOVARIC_SHOWCASE_PATH } from './novaricShowcaseNavigation';
import { PARAGON_SHKODER_2027_PATH } from './paragonShkoder2027Navigation';

export const HOME_TITLE = 'NOVARIC® Lajme me IA | Shqipëri';
export const HOME_DESCRIPTION = 'Lajme me inteligjencë artificiale për Shqipërinë. Verifikim faktesh, analizë dhe publikime nga NOVARIC®.';
export const NEWS_LIST_TITLE = 'Arkiva e Lajmeve';
export const NEWS_LIST_DESCRIPTION = 'Lajmet e fundit dhe lajmet e shënuara si të ndërprera, të renditura sipas kohës së publikimit. NOVARIC® Lajme me IA.';
export const FORECAST_TITLE = 'NOVARIC® Forecast 2027';
export const FORECAST_DESCRIPTION = 'Botimi i parë i NOVARIC® Forecast 2027, 18 nëntor 2026, i nënshkruar nga Dr Alban Gj. THIKA. Nuk është këshillë investimi.';
export const MARAGON_AM10_PATH = '/maragon-am10';
export const MARAGON_AM10_PAGE = 'maragonAm10';
export const MARAGON_AM10_TITLE = 'MARAGON® AM-10 — brezat referues / reference bands';
export const MARAGON_AM10_DESCRIPTION = 'Ky është teksti publik i amendamentit AM-10 të metodologjisë MARAGON® v1.0. Tregon vetëm emrat e brezave.';
export const DEFAULT_OG_IMAGE = 'https://novaric.co/wp-content/uploads/2025/07/NOVARIC-Logos_Master-WB-R_12062025_500x500.webp';

export const METHODOLOGY_PATH = '/metodologjia';
export const METHODOLOGY_TITLE = 'Metodologjia NOVARIC®: Balancimi i IA-së me Integritetin Gazetarskor';
export const METHODOLOGY_DOCUMENT_TITLE = `${METHODOLOGY_TITLE} | NOVARIC® Lajme me IA`;
/** Page subtitle, extended only with the article's own subject so the description is useful in search. */
export const METHODOLOGY_DESCRIPTION = 'Një qasje transparente ndaj të vërtetës, teknologjisë dhe mirëbesimit publik. Metodologjia e NOVARIC® balancon shkallën e IA-së me integritetin gazetarskor.';
export const METHODOLOGY_HEADLINE = 'Metodologjia e NOVARIC® dhe Korniza e Përgjegjësisë: Balancimi i Shkallës së IA-së me Integritetin Gazetarskor';
export const METHODOLOGY_AUTHOR = 'Dr. Alban Gj. THIKA';

export function newsMediaOrganization() {
  return {
    '@type': 'NewsMediaOrganization',
    '@id': `${OG_SITE}/#organization`,
    name: 'NOVARIC®',
    legalName: 'NOVARIC® Sh.A.',
    url: `${OG_SITE}/`,
    logo: {
      '@type': 'ImageObject',
      url: DEFAULT_OG_IMAGE,
    },
    publishingPrinciples: `${OG_SITE}/?page=novaricCodeOfStandards`,
  };
}

function graph(nodes: object[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': [newsMediaOrganization(), ...nodes],
  };
}

export function homeSeo(): OgFields {
  return {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: `${OG_SITE}/`,
    image: DEFAULT_OG_IMAGE,
    imageAlt: HOME_TITLE,
    type: 'website',
    jsonLd: graph([{
      '@type': 'WebSite',
      '@id': `${OG_SITE}/#website`,
      url: `${OG_SITE}/`,
      name: HOME_TITLE,
      inLanguage: 'sq',
      publisher: { '@id': `${OG_SITE}/#organization` },
    }]),
  };
}

export function newsListSeo(): OgFields {
  const url = `${OG_SITE}/?page=newsList`;
  return {
    title: NEWS_LIST_TITLE,
    description: NEWS_LIST_DESCRIPTION,
    url,
    image: DEFAULT_OG_IMAGE,
    imageAlt: NEWS_LIST_TITLE,
    type: 'website',
    jsonLd: graph([{
      '@type': 'CollectionPage',
      '@id': `${url}#webpage`,
      url,
      name: NEWS_LIST_TITLE,
      description: NEWS_LIST_DESCRIPTION,
      inLanguage: 'sq',
      isPartOf: { '@id': `${OG_SITE}/#website` },
      publisher: { '@id': `${OG_SITE}/#organization` },
    }]),
  };
}

export function maragonMockupSeo(): OgFields {
  const url = `${OG_SITE}/?page=maragonCardMockup`;
  return {
    title: 'Karta MARAGON® (shembull)',
    description: 'Specifikim shembull i kartës MARAGON®. Nuk është një vlerësim i publikuar.',
    url,
    image: DEFAULT_OG_IMAGE,
    imageAlt: 'Karta MARAGON® (shembull)',
    type: 'website',
    robots: 'noindex, nofollow',
    jsonLd: graph([{
      '@type': 'WebPage',
      url,
      name: 'Karta MARAGON® (shembull)',
      description: 'Specifikim shembull. Nuk është një vlerësim i publikuar.',
      inLanguage: 'sq',
      isAccessibleForFree: true,
    }]),
  };
}

export function methodologySeo(): OgFields {
  const url = `${OG_SITE}${METHODOLOGY_PATH}`;
  return {
    title: METHODOLOGY_TITLE,
    description: METHODOLOGY_DESCRIPTION,
    url,
    image: DEFAULT_OG_IMAGE,
    imageAlt: 'NOVARIC® Lajme me IA',
    type: 'article',
    author: METHODOLOGY_AUTHOR,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: METHODOLOGY_HEADLINE,
      description: METHODOLOGY_DESCRIPTION,
      inLanguage: 'sq',
      url,
      author: { '@type': 'Person', name: METHODOLOGY_AUTHOR },
      publisher: { '@type': 'Organization', name: 'NOVARIC®' },
    },
  };
}

/**
 * /njoftim-maragon. While the notice is a draft for legal and editorial review it is
 * noindex/nofollow and stays out of the sitemap. Dates come only from recorded approval.
 */
export function maragonNoticeSeo(
  meta: typeof MARAGON_NOTICE_META = MARAGON_NOTICE_META,
  release: Omit<MaragonReleaseInput, 'meta'> = {},
): OgFields {
  const url = `${OG_SITE}${MARAGON_NOTICE_PATH}`;
  const approved = isMaragonNoticeLive({ ...release, meta });
  const page: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: MARAGON_NOTICE_TITLE.sq,
    description: MARAGON_NOTICE_DESCRIPTION.sq,
    inLanguage: ['sq', 'en'],
    version: meta.version,
    isPartOf: { '@id': `${OG_SITE}/#website` },
    publisher: { '@id': `${OG_SITE}/#organization` },
  };
  if (approved && meta.publishedOn) page.datePublished = meta.publishedOn;
  if (approved && meta.approval) page.dateModified = meta.approval.approvedOn;
  return {
    title: MARAGON_NOTICE_TITLE.sq,
    description: MARAGON_NOTICE_DESCRIPTION.sq,
    url,
    image: DEFAULT_OG_IMAGE,
    imageAlt: MARAGON_NOTICE_TITLE.sq,
    type: 'website',
    ...(approved ? {} : { robots: 'noindex, nofollow' }),
    jsonLd: graph([page]),
  };
}

export function maragonAm10Seo(): OgFields {
  const url = `${OG_SITE}${MARAGON_AM10_PATH}`;
  return {
    title: MARAGON_AM10_TITLE,
    description: MARAGON_AM10_DESCRIPTION,
    url,
    image: DEFAULT_OG_IMAGE,
    imageAlt: MARAGON_AM10_TITLE,
    type: 'article',
    author: 'Dr Alban Gj. THIKA',
    jsonLd: graph([{
      '@type': 'Article',
      '@id': `${url}#article`,
      url,
      headline: MARAGON_AM10_TITLE,
      description: MARAGON_AM10_DESCRIPTION,
      inLanguage: ['sq', 'en'],
      datePublished: '2026-11-23',
      author: { '@type': 'Person', name: 'Dr Alban Gj. THIKA' },
      publisher: { '@id': `${OG_SITE}/#organization` },
    }]),
  };
}

export const NORA_PATH = '/nora';
export const NORA_SHARE_TITLE = 'Fol drejtpërdrejt me Norën — NOVARIC® Media House';
export const NORA_SHARE_DESCRIPTION = 'Analistja e IA-së e NOVARIC® Media House — fol drejtpërdrejt me zë dhe video në shqip dhe anglisht. Talk live with Nora, NOVARIC®\'s interactive AI analyst.';
export const NORA_SHARE_SITE_NAME = 'NOVARIC® Media House';
export const NORA_SHARE_IMAGE = `${OG_SITE}/og/nora-live-hub-v0.14-20261220.jpg`;
export const NORA_SHARE_IMAGE_ALT = 'Fol drejtpërdrejt me Norën — NOVARIC® Media House';
export const NORA_SHARE_IMAGE_WIDTH = 1200;
export const NORA_SHARE_IMAGE_HEIGHT = 630;
export const NORA_SHARE_IMAGE_TYPE = 'image/jpeg';

export function noraSeo(): OgFields {
  return {
    title: NORA_SHARE_TITLE,
    documentTitle: NORA_SHARE_TITLE,
    description: NORA_SHARE_DESCRIPTION,
    url: `${OG_SITE}${NORA_PATH}`,
    image: NORA_SHARE_IMAGE,
    imageAlt: NORA_SHARE_IMAGE_ALT,
    type: 'website',
    siteName: NORA_SHARE_SITE_NAME,
    imageWidth: NORA_SHARE_IMAGE_WIDTH,
    imageHeight: NORA_SHARE_IMAGE_HEIGHT,
    imageType: NORA_SHARE_IMAGE_TYPE,
  };
}

export const PRESS_RELEASE_ART180_TITLE =
  'Gjykata e Shkodrës pushon akuzën për «Fshehje të të ardhurave» (neni 180/1) ndaj Dr Alban Gj. THIKA dhe NOVARIC® Sh.A. – NOVARIC® Lajme me IA';
export const PRESS_RELEASE_ART180_DESCRIPTION =
  'Komunikatë e NOVARIC® Sh.A.: me vendimin nr. 806 (2687) / 51-2026-2687, datë 22.06.2026, Gjykata e Shkodrës pushoi akuzën sipas nenit 180/1 të Kodit Penal; pushimi ka marrë formë të prerë.';
export const PRESS_RELEASE_ART180_HEADLINE =
  'Gjykata e Shkodrës pushon me vendim të formës së prerë akuzën për «Fshehje të të ardhurave» (neni 180/1 i Kodit Penal) ndaj Dr Alban Gj. THIKA dhe NOVARIC® Sh.A.';

export function pressReleaseArt180JsonLd() {
  const url = `${OG_SITE}${PRESS_RELEASE_ART180_PATH}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: PRESS_RELEASE_ART180_HEADLINE,
    description: PRESS_RELEASE_ART180_DESCRIPTION,
    inLanguage: ['sq', 'en'],
    datePublished: '2026-12-21',
    genre: 'Press release / Corporate communication',
    keywords:
      'NOVARIC® Sh.A., Komunikatë për shtyp, Pozicioni Zyrtar Korporativ, Gjykata e Shkodrës, Neni 180/1, Fshehja e të ardhurave, Dr Alban Gj. THIKA',
    url,
    mainEntityOfPage: url,
    author: { '@type': 'Organization', name: 'NOVARIC® Sh.A.', taxID: 'M02111033E', url: 'https://novaric.eu' },
    publisher: {
      '@id': 'https://media.novaric.al/#organization',
      '@type': 'NewsMediaOrganization',
      name: 'NOVARIC® Lajme me IA | Shqipëri',
    },
    about:
      'Preliminary-hearing decision No. 806 (2687) / 51-2026-2687 of 22.06.2026, Court Case No. 520005-01558-51-2026, criminal proceeding no. 1751/2024',
  };
}

export const NOVARIC_SHOWCASE_TITLE =
  'NOVARIC® Showcase — Media me AI, Inteligjenca e Tregut & Modernizimi i Biznesit';
export const NOVARIC_SHOWCASE_DESCRIPTION =
  'Të dhëna të verifikuara QKB për Qarkun Shkodër (2026–2027), studio live e kartave mediatike 4:5 dhe vetë-kontroll i gatishmërisë digjitale nga NOVARIC® Media House.';

export const PARAGON_SHKODER_2027_TITLE =
  'NOVARIC® PARAGON® — Shkodër 2027: Beyond the Status Quo';
export const PARAGON_SHKODER_2027_DESCRIPTION =
  'Një kornizë kërkimore e bazuar në evidencë mbi gjendjen e habitatit, kapacitetet drejtuese, potencialin zhvillimor dhe konvergjencën europiane të Bashkisë Shkodër.';

export function paragonShkoder2027Seo(): OgFields {
  const url = `${OG_SITE}${PARAGON_SHKODER_2027_PATH}`;
  return {
    title: PARAGON_SHKODER_2027_TITLE,
    documentTitle: PARAGON_SHKODER_2027_TITLE,
    description: PARAGON_SHKODER_2027_DESCRIPTION,
    url,
    image: DEFAULT_OG_IMAGE,
    imageAlt: PARAGON_SHKODER_2027_TITLE,
    type: 'website',
    jsonLd: graph([{
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: PARAGON_SHKODER_2027_TITLE,
      description: PARAGON_SHKODER_2027_DESCRIPTION,
      inLanguage: ['sq', 'en'],
      isPartOf: { '@id': `${OG_SITE}/#website` },
      publisher: { '@id': `${OG_SITE}/#organization` },
    }]),
  };
}

export function novaricShowcaseSeo(): OgFields {
  const url = `${OG_SITE}${NOVARIC_SHOWCASE_PATH}`;
  return {
    title: NOVARIC_SHOWCASE_TITLE,
    documentTitle: NOVARIC_SHOWCASE_TITLE,
    description: NOVARIC_SHOWCASE_DESCRIPTION,
    url,
    image: DEFAULT_OG_IMAGE,
    imageAlt: NOVARIC_SHOWCASE_TITLE,
    type: 'website',
    jsonLd: graph([{
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: NOVARIC_SHOWCASE_TITLE,
      description: NOVARIC_SHOWCASE_DESCRIPTION,
      inLanguage: ['sq', 'en'],
      isPartOf: { '@id': `${OG_SITE}/#website` },
      publisher: { '@id': `${OG_SITE}/#organization` },
    }]),
  };
}

export function pressReleaseArt180Seo(): OgFields {
  const url = `${OG_SITE}${PRESS_RELEASE_ART180_PATH}`;
  return {
    title: PRESS_RELEASE_ART180_TITLE,
    documentTitle: PRESS_RELEASE_ART180_TITLE,
    description: PRESS_RELEASE_ART180_DESCRIPTION,
    url,
    image: DEFAULT_OG_IMAGE,
    imageAlt: PRESS_RELEASE_ART180_TITLE,
    type: 'article',
    author: 'NOVARIC® Sh.A.',
    jsonLd: pressReleaseArt180JsonLd(),
  };
}

export const PRESS_RELEASE_CLARIFICATION_TITLE =
  'Public Clarification on Visa Outcomes, Service Fees and Refund Requests – NOVARIC® Lajme me IA';
export const PRESS_RELEASE_CLARIFICATION_DESCRIPTION =
  'NOVARIC® Sh.A. public clarification: NOVARIC® does not guarantee visa outcomes, which rest solely with the competent authorities; administrative relocation services are distinct from NOVARIC® Academy tuition; refund requests are reviewed on their merits.';
export const PRESS_RELEASE_CLARIFICATION_HEADLINE =
  'Public Clarification on Visa Outcomes, Service Fees and Refund Requests';

export function pressReleaseClarificationJsonLd() {
  const url = `${OG_SITE}${PRESS_RELEASE_CLARIFICATION_PATH}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: PRESS_RELEASE_CLARIFICATION_HEADLINE,
    alternativeHeadline:
      'Sqarim publik për rezultatet e vizave, tarifat e shërbimit dhe kërkesat për rimbursim',
    description: PRESS_RELEASE_CLARIFICATION_DESCRIPTION,
    inLanguage: ['en', 'sq'],
    datePublished: '2026-12-27',
    genre: 'Press release / Corporate communication',
    keywords:
      'NOVARIC® Sh.A., Press release, Komunikatë për shtyp, Public clarification, Sqarim publik, Visa outcomes, Refund requests',
    url,
    mainEntityOfPage: url,
    author: { '@type': 'Organization', name: 'NOVARIC® Sh.A.', taxID: 'M02111033E', url: 'https://novaric.eu' },
    publisher: {
      '@id': 'https://media.novaric.al/#organization',
      '@type': 'NewsMediaOrganization',
      name: 'NOVARIC® Lajme me IA | Shqipëri',
    },
  };
}

export function pressReleaseClarificationSeo(): OgFields {
  const url = `${OG_SITE}${PRESS_RELEASE_CLARIFICATION_PATH}`;
  return {
    title: PRESS_RELEASE_CLARIFICATION_TITLE,
    documentTitle: PRESS_RELEASE_CLARIFICATION_TITLE,
    description: PRESS_RELEASE_CLARIFICATION_DESCRIPTION,
    url,
    image: DEFAULT_OG_IMAGE,
    imageAlt: PRESS_RELEASE_CLARIFICATION_TITLE,
    type: 'article',
    author: 'NOVARIC® Sh.A.',
    jsonLd: pressReleaseClarificationJsonLd(),
  };
}

export function forecastSeo(): OgFields {
  const url = `${OG_SITE}/forecast-2027`;
  return {
    title: FORECAST_TITLE,
    description: FORECAST_DESCRIPTION,
    url,
    image: DEFAULT_OG_IMAGE,
    imageAlt: FORECAST_TITLE,
    type: 'article',
    jsonLd: graph([{
      '@type': 'Report',
      '@id': `${url}#report`,
      url,
      headline: FORECAST_TITLE,
      description: FORECAST_DESCRIPTION,
      inLanguage: ['sq', 'en'],
      datePublished: '2026-11-18',
      dateModified: '2026-11-18',
      author: { '@type': 'Person', name: 'Dr Alban Gj. THIKA' },
      publisher: { '@id': `${OG_SITE}/#organization` },
    }]),
  };
}

export interface NewsSeoInput {
  id: string;
  title?: string;
  title_sq?: string;
  content?: string;
  content_sq?: string;
  publishedAt?: string;
  imageUrl?: string;
  image?: string | null;
  sourceName?: string;
}

function plain(value: string | undefined, max: number): string {
  const text = (value || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trim()}…`;
}

export function newsArticleSeo(item: NewsSeoInput): OgFields | null {
  const id = (item.id || '').trim();
  if (!id || id.includes('/') || id.includes('..')) return null;
  const title = plain(item.title_sq || item.title, 110) || 'Lajm';
  const description = plain(item.content_sq || item.content, 160) || NEWS_LIST_DESCRIPTION;
  const url = `${OG_SITE}/?page=newsArticle&id=${encodeURIComponent(id)}`;
  const rawImage = (item.imageUrl || item.image || DEFAULT_OG_IMAGE).trim() || DEFAULT_OG_IMAGE;
  const image = rawImage.startsWith('/') ? `${OG_SITE}${rawImage}` : rawImage;
  const publishedMs = publicationTimeMs(item.publishedAt);
  const article: Record<string, unknown> = {
    '@type': 'NewsArticle',
    '@id': `${url}#article`,
    url,
    headline: title,
    description,
    inLanguage: 'sq',
    image,
    publisher: { '@id': `${OG_SITE}/#organization` },
    mainEntityOfPage: url,
  };
  if (publishedMs != null) {
    article.datePublished = new Date(publishedMs).toISOString();
  }
  if (item.sourceName) {
    article.author = { '@type': 'Organization', name: item.sourceName };
  }
  return {
    title,
    description,
    url,
    image,
    imageAlt: title,
    type: 'article',
    jsonLd: graph([article]),
  };
}

export function newsArticleShellName(id: string): string {
  return id.replace(/[^a-zA-Z0-9._-]/g, '_');
}
