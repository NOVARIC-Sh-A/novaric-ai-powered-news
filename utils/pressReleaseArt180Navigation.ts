export const PRESS_RELEASE_ART180_PATH = '/njoftime-shtypi/pushimi-neni-180-novaric-shkoder';
export const PRESS_RELEASE_ART180_QUERY_PAGE = 'pressReleaseNovaricArt180';
export const PRESS_RELEASE_ART180_URL = `https://media.novaric.al${PRESS_RELEASE_ART180_PATH}`;

export interface PressReleaseArt180Route {
  page: 'pressReleaseNovaricArt180';
}

/** `/njoftime-shtypi/pushimi-neni-180-novaric-shkoder` and the old `?page=pressReleaseNovaricArt180` open the same press release. */
export function routePressReleaseArt180FromLocation(pathname: string, search = ''): PressReleaseArt180Route | null {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (path === PRESS_RELEASE_ART180_PATH) return { page: 'pressReleaseNovaricArt180' };
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  if ((path === '/' || path === '') && params.get('page') === PRESS_RELEASE_ART180_QUERY_PAGE) {
    return { page: 'pressReleaseNovaricArt180' };
  }
  return null;
}
