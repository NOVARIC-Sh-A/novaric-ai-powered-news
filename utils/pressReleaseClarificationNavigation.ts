export const PRESS_RELEASE_CLARIFICATION_PATH = '/njoftime-shtypi/sqarim-publik-vizat-tarifat-rimbursimet';
export const PRESS_RELEASE_CLARIFICATION_QUERY_PAGE = 'pressReleaseNovaricClarification';
export const PRESS_RELEASE_CLARIFICATION_URL = `https://media.novaric.al${PRESS_RELEASE_CLARIFICATION_PATH}`;

export interface PressReleaseClarificationRoute {
  page: 'pressReleaseNovaricClarification';
}

/** `/njoftime-shtypi/sqarim-publik-vizat-tarifat-rimbursimet` and `?page=pressReleaseNovaricClarification` open the same press release. */
export function routePressReleaseClarificationFromLocation(pathname: string, search = ''): PressReleaseClarificationRoute | null {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (path === PRESS_RELEASE_CLARIFICATION_PATH) return { page: 'pressReleaseNovaricClarification' };
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  if ((path === '/' || path === '') && params.get('page') === PRESS_RELEASE_CLARIFICATION_QUERY_PAGE) {
    return { page: 'pressReleaseNovaricClarification' };
  }
  return null;
}
