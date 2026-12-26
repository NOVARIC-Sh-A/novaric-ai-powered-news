export const PARAGON_SHKODER_2027_PATH = '/paragon-shkoder-2027';
export const PARAGON_SHKODER_2027_QUERY_PAGE = 'paragonShkoder2027';
export const PARAGON_SHKODER_2027_URL = `https://media.novaric.al${PARAGON_SHKODER_2027_PATH}`;
export const PARAGON_SHKODER_2027_LEGACY_PATHS = [
  '/paragonShkoder2027',
  '/zgjedhjet-vendore-2027/shkoder',
] as const;

export interface ParagonShkoder2027Route {
  page: 'paragonShkoder2027';
}

function normalizePath(pathname: string): string {
  return pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
}

/** `/paragon-shkoder-2027`, the old query, and typed legacy paths open the same PARAGON® hub. */
export function routeParagonShkoder2027FromLocation(
  pathname: string,
  search = '',
): ParagonShkoder2027Route | null {
  const path = normalizePath(pathname);
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  const page = params.get('page');
  if (path === PARAGON_SHKODER_2027_PATH) {
    if (!page || page === PARAGON_SHKODER_2027_QUERY_PAGE) return { page: 'paragonShkoder2027' };
    return null;
  }
  if ((PARAGON_SHKODER_2027_LEGACY_PATHS as readonly string[]).includes(path)) {
    return { page: 'paragonShkoder2027' };
  }
  if ((path === '/' || path === '') && page === PARAGON_SHKODER_2027_QUERY_PAGE) {
    return { page: 'paragonShkoder2027' };
  }
  return null;
}

export function isParagonShkoder2027CanonicalLocation(pathname: string, search = ''): boolean {
  return normalizePath(pathname) === PARAGON_SHKODER_2027_PATH && !search;
}
