/** Static Open Graph tags injected into a copy of index.html at build time. */

import { formatPersonName } from './formatPersonName';

export const OG_SITE = 'https://media.novaric.al';
export const LISTING_PATH = '/figurat-politike';
export const LISTING_TITLE = 'Figurat Politike';
export const LISTING_DESCRIPTION = 'Profilet e figurave politike shqiptare · PARAGON®';
export const LISTING_IMAGE = `${OG_SITE}/og/figurat-politike.png`;

export interface OgFields {
  title: string;
  description: string;
  url: string;
  image: string;
  imageAlt: string;
  type?: 'website' | 'article';
  jsonLd?: unknown;
  robots?: string;
  author?: string;
  /** When set, used as the HTML document title instead of the default suffix. */
  documentTitle?: string;
  siteName?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageType?: string;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function listingOg(): OgFields {
  return {
    title: LISTING_TITLE,
    description: LISTING_DESCRIPTION,
    url: `${OG_SITE}${LISTING_PATH}`,
    image: LISTING_IMAGE,
    imageAlt: LISTING_TITLE,
  };
}

export const MEDIA_LISTING_PATH = '/personalitete-mediatike';
export const MEDIA_LISTING_TITLE = 'Personalitete Mediatike';
export const MEDIA_LISTING_DESCRIPTION = 'Profilet e personaliteteve mediatike · MARAGON®. Pa vlerësim të publikuar.';
export const MEDIA_LISTING_IMAGE = `${OG_SITE}/og/personalitete-mediatike.png`;

export function mediaListingOg(): OgFields {
  return {
    title: MEDIA_LISTING_TITLE,
    description: MEDIA_LISTING_DESCRIPTION,
    url: `${OG_SITE}${MEDIA_LISTING_PATH}`,
    image: MEDIA_LISTING_IMAGE,
    imageAlt: MEDIA_LISTING_TITLE,
  };
}

export function mediaProfileOg(profile: { name?: string | null; slug?: string | null; primaryRole?: string | null }): OgFields {
  const name = formatPersonName(profile.name) || 'Profil mediatik';
  const role = (profile.primaryRole || '').trim();
  const description = role
    ? `${name}. ${role}. Pa vlerësim.`
    : `${name}. Profil në Personalitete Mediatike. Pa vlerësim.`;
  const slug = (profile.slug || '').trim();
  return {
    title: name,
    description,
    url: `${OG_SITE}${MEDIA_LISTING_PATH}/${slug}`,
    image: `${OG_SITE}/og/personalitete-mediatike/${slug}.png`,
    imageAlt: name,
  };
}

export function profileOg(profile: { name?: string | null; slug?: string | null; primaryRole?: string | null }): OgFields {
  const name = formatPersonName(profile.name) || 'Profil politik';
  const role = (profile.primaryRole || '').trim();
  const description = role
    ? `${name}. ${role}.`
    : `${name}. Profil në Figurat Politike.`;
  const slug = (profile.slug || '').trim();
  return {
    title: name,
    description,
    url: `${OG_SITE}${LISTING_PATH}/${slug}`,
    image: `${OG_SITE}/og/profiles/${slug}.png`,
    imageAlt: name,
  };
}

export function ogMetaBlock(fields: OgFields): string {
  const title = escapeHtml(fields.title);
  const documentTitle = fields.documentTitle
    ? escapeHtml(fields.documentTitle)
    : fields.title.includes('NOVARIC® Lajme me IA')
      ? title
      : `${title} | NOVARIC® Lajme me IA`;
  const description = escapeHtml(fields.description);
  const url = escapeHtml(fields.url);
  const image = escapeHtml(fields.image);
  const imageAlt = escapeHtml(fields.imageAlt);
  const type = fields.type || 'website';
  const siteName = escapeHtml(fields.siteName || 'NOVARIC® Lajme me IA');
  const imageWidth = String(fields.imageWidth || 1200);
  const imageHeight = String(fields.imageHeight || 630);
  const lines = [
    `<title>${documentTitle}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="sq" href="${url}" />`,
    `<link rel="alternate" hreflang="x-default" href="${url}" />`,
    `<meta property="og:locale" content="sq_AL" />`,
    `<meta property="og:site_name" content="${siteName}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${image}" />`,
  ];
  if (fields.imageType) {
    lines.push(`<meta property="og:image:secure_url" content="${image}" />`);
    lines.push(`<meta property="og:image:type" content="${escapeHtml(fields.imageType)}" />`);
  }
  lines.push(
    `<meta property="og:image:alt" content="${imageAlt}" />`,
    `<meta property="og:image:width" content="${imageWidth}" />`,
    `<meta property="og:image:height" content="${imageHeight}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:type" content="${type}" />`,
  );
  lines.push(
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:site" content="@novaricmedia" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${imageAlt}" />`,
  );
  if (fields.author) {
    lines.push(`<meta name="author" content="${escapeHtml(fields.author)}" />`);
  }
  if (fields.robots) {
    lines.push(`<meta name="robots" content="${escapeHtml(fields.robots)}" />`);
  }
  if (fields.jsonLd) {
    const json = JSON.stringify(fields.jsonLd).replace(/</g, '\\u003c');
    lines.push(`<script type="application/ld+json" data-novaric-seo="1">${json}</script>`);
  }
  return lines.join('\n  ');
}

/** Replace the shell title and canonical link. The SPA scripts stay in place. */
export function applyOgToIndexHtml(html: string, fields: OgFields): string {
  const stripped = html
    .replace(/<title>[\s\S]*?<\/title>/gi, '')
    .replace(/<link rel="canonical"[^>]*>/gi, '')
    .replace(/<link rel="alternate" hreflang="[^"]+"[^>]*>/gi, '')
    .replace(/<meta\s+name="description"[^>]*>/gi, '')
    .replace(/<meta\s+property="og:[^"]+"[^>]*>/gi, '')
    .replace(/<meta\s+name="twitter:[^"]+"[^>]*>/gi, '')
    .replace(/<script type="application\/ld\+json" data-novaric-seo="1">[\s\S]*?<\/script>/gi, '');
  const block = ogMetaBlock(fields);
  if (!stripped.includes('<meta charset="UTF-8">')) {
    throw new Error('index.html is missing the charset marker');
  }
  return stripped.replace('<meta charset="UTF-8">', `<meta charset="UTF-8">\n  ${block}`);
}
