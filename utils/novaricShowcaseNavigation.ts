export const NOVARIC_SHOWCASE_PATH = '/novaric-showcase';
export const NOVARIC_SHOWCASE_QUERY_PAGE = 'novaricShowcase';
export const NOVARIC_SHOWCASE_URL = `https://media.novaric.al${NOVARIC_SHOWCASE_PATH}`;

export interface NovaricShowcaseRoute {
  page: 'novaricShowcase';
}

/** `/novaric-showcase` and the old `?page=novaricShowcase` open the same showcase. */
export function routeNovaricShowcaseFromLocation(pathname: string, search = ''): NovaricShowcaseRoute | null {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (path === NOVARIC_SHOWCASE_PATH) return { page: 'novaricShowcase' };
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  if ((path === '/' || path === '') && params.get('page') === NOVARIC_SHOWCASE_QUERY_PAGE) {
    return { page: 'novaricShowcase' };
  }
  return null;
}
