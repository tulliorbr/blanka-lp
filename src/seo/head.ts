import { absolute, buildJsonLd, seo } from './schema.ts';

const esc = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** JSON dentro de <script>: "<" escapado para nunca fechar a tag por engano. */
const safeJson = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

/** Tags do <head> (inseridas pelo plugin do Vite em dev e no build). */
export function renderHead(siteUrl: string, dateModified: string) {
  const url = absolute(siteUrl);
  const ogImage = absolute(siteUrl, seo.ogImage.path);
  const meta = (attr: 'name' | 'property', key: string, content: string | number) =>
    `<meta ${attr}="${key}" content="${esc(String(content))}" />`;

  return [
    `<title>${esc(seo.title)}</title>`,
    meta('name', 'description', seo.description),
    meta(
      'name',
      'robots',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ),
    meta('name', 'author', 'Blanka Finoketti'),
    meta('name', 'geo.region', seo.region),
    meta('name', 'geo.placename', seo.placename),
    meta('name', 'format-detection', 'telephone=no'),
    meta('name', 'google-site-verification', seo.verification.google),
    meta('name', 'msvalidate.01', seo.verification.bing),
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="${seo.language}" href="${url}" />`,
    `<link rel="alternate" hreflang="x-default" href="${url}" />`,
    // Ícones e manifest
    // Google usa o favicon na busca: quadrado, múltiplo de 48px e também em /favicon.ico.
    `<link rel="icon" href="/favicon.ico" sizes="48x48" />`,
    `<link rel="icon" href="/favicon.svg" type="image/svg+xml" />`,
    `<link rel="icon" href="/icons/favicon-48.png" sizes="48x48" type="image/png" />`,
    `<link rel="icon" href="/icons/favicon-96.png" sizes="96x96" type="image/png" />`,
    `<link rel="icon" href="/icons/icon-192.png" sizes="192x192" type="image/png" />`,
    `<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />`,
    `<link rel="manifest" href="/site.webmanifest" />`,
    // Open Graph (WhatsApp, Instagram, Facebook, LinkedIn)
    meta('property', 'og:type', 'website'),
    meta('property', 'og:locale', seo.locale),
    meta('property', 'og:site_name', seo.siteName),
    meta('property', 'og:title', seo.ogTitle),
    meta('property', 'og:description', seo.ogDescription),
    meta('property', 'og:url', url),
    meta('property', 'og:image', ogImage),
    meta('property', 'og:image:secure_url', ogImage),
    meta('property', 'og:image:type', 'image/jpeg'),
    meta('property', 'og:image:width', seo.ogImage.width),
    meta('property', 'og:image:height', seo.ogImage.height),
    meta('property', 'og:image:alt', seo.ogImage.alt),
    // X/Twitter
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', seo.ogTitle),
    meta('name', 'twitter:description', seo.ogDescription),
    meta('name', 'twitter:image', ogImage),
    meta('name', 'twitter:image:alt', seo.ogImage.alt),
    `<script type="application/ld+json">${safeJson(buildJsonLd(siteUrl, dateModified))}</script>`,
  ].join('\n    ');
}
