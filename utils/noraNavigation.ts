export const NORA_PATH = '/nora';
export const NORA_QUERY_PAGE = 'noraAiProfile';

export interface NoraRoute {
  page: 'noraAiProfile';
}

/** `/nora` and the existing `?page=noraAiProfile` open the same Nora profile. */
export function routeNoraFromLocation(pathname: string, search = ''): NoraRoute | null {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (path === NORA_PATH) return { page: 'noraAiProfile' };
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  if ((path === '/' || path === '') && params.get('page') === NORA_QUERY_PAGE) {
    return { page: 'noraAiProfile' };
  }
  return null;
}
