/** Build a same-origin resized WebP URL for a remote news card image. */
export function newsImageSrc(url: string | null | undefined, width = 800): string | null {
  if (!url) return null;
  if (url.startsWith('/api/v1/img')) {
    try {
      const u = new URL(url, 'https://media.novaric.al');
      u.searchParams.set('w', String(width));
      return `${u.pathname}?${u.searchParams.toString()}`;
    } catch {
      return url;
    }
  }
  if (!/^https?:\/\//i.test(url)) return url;
  return `/api/v1/img?url=${encodeURIComponent(url)}&w=${width}`;
}

export function newsImageSrcSet(url: string | null | undefined): string | undefined {
  if (!url) return undefined;
  return `${newsImageSrc(url, 400)} 400w, ${newsImageSrc(url, 800)} 800w`;
}
