import { PRESS_RELEASE_ART180_PATH } from './pressReleaseArt180Navigation';
import { PRESS_RELEASE_CLARIFICATION_PATH } from './pressReleaseClarificationNavigation';
import { NOVARIC_SHOWCASE_PATH } from './novaricShowcaseNavigation';
import { PARAGON_SHKODER_2027_PATH } from './paragonShkoder2027Navigation';
import { MARAGON_AM10_PATH, NORA_PATH, newsArticleShellName } from './routeSeo';

/** Dist-relative HTML shell for a request, when one was written at build time. */
export function seoShellRelativePath(pathname: string, search = ''): string | null {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/forecast-2027') return 'forecast-2027/index.html';
  if (path === MARAGON_AM10_PATH) return 'maragon-am10/index.html';
  if (path === '/metodologjia') return 'metodologjia/index.html';
  if (path === '/njoftim-maragon') return 'njoftim-maragon/index.html';
  if (path === NORA_PATH) return 'nora/index.html';
  if (path === PRESS_RELEASE_ART180_PATH) return 'njoftime-shtypi/pushimi-neni-180-novaric-shkoder/index.html';
  if (path === PRESS_RELEASE_CLARIFICATION_PATH) return 'njoftime-shtypi/sqarim-publik-vizat-tarifat-rimbursimet/index.html';
  if (path === NOVARIC_SHOWCASE_PATH) return 'novaric-showcase/index.html';
  if (path === PARAGON_SHKODER_2027_PATH) return 'paragon-shkoder-2027/index.html';
  if (path === '/personalitete-mediatike') return 'personalitete-mediatike/index.html';
  const mediaProfile = path.match(/^\/personalitete-mediatike\/([a-z0-9-]+)$/);
  if (mediaProfile) return `personalitete-mediatike/${mediaProfile[1]}/index.html`;
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  const page = params.get('page');
  if (page === 'forecast2027') return 'forecast-2027/index.html';
  if ((path === '/' || path === '') && page === 'noraAiProfile') return 'nora/index.html';
  if ((path === '/' || path === '') && page === 'pressReleaseNovaricArt180') {
    return 'njoftime-shtypi/pushimi-neni-180-novaric-shkoder/index.html';
  }
  if ((path === '/' || path === '') && page === 'pressReleaseNovaricClarification') {
    return 'njoftime-shtypi/sqarim-publik-vizat-tarifat-rimbursimet/index.html';
  }
  if ((path === '/' || path === '') && page === 'novaricShowcase') {
    return 'novaric-showcase/index.html';
  }
  if ((path === '/' || path === '') && page === 'paragonShkoder2027') {
    return 'paragon-shkoder-2027/index.html';
  }
  if (page === 'maragonAm10') return 'maragon-am10/index.html';
  if (page === 'newsList') return 'seo/news-list.html';
  if (page === 'maragonCardMockup') return 'seo/maragon-card-mockup.html';
  if (page === 'tvPersonalitiesAnalysis') return 'seo/maragon-analysis.html';
  if (page === 'newsArticle') {
    const id = params.get('id') || '';
    if (!id || id.includes('/') || id.includes('..')) return null;
    return `seo/news/${newsArticleShellName(id)}.html`;
  }
  return null;
}
