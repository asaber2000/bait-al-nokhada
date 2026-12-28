import { arabicEquivalents, legacyArArticles, legacyEnArticles } from "./legacy-slugs";

const SITE_HOST = /^(https?:)?\/\/(www\.)?baitalnokhada\.com(?=[/?#]|$)/i;

/** Adds the trailing slash (the canonical form) to an internal path. */
export function withTrailingSlash(path: string): string {
  const [, pathname, suffix] = path.match(/^([^?#]*)(.*)$/) as RegExpMatchArray;
  const isFile = /\.[a-z0-9]+$/i.test(pathname);
  return pathname.endsWith("/") || isFile ? path : `${pathname}/${suffix}`;
}

/**
 * Turns a link coming from the CMS into the final URL, so the site never links
 * to a redirect. External, mailto:, tel: and #anchor links are returned as is.
 */
export function normalizeHref(href: string): string {
  let path = href.trim();
  if (SITE_HOST.test(path)) path = path.replace(SITE_HOST, "") || "/";
  if (!path.startsWith("/") || path.startsWith("//")) return href;

  const legacy = path.match(/^(\/ar)?\/([^/?#]+)\/?([?#].*)?$/);
  if (legacy) {
    const [, arPrefix, slug, suffix = ""] = legacy;
    const inAr = legacyArArticles.includes(slug);
    const inEn = legacyEnArticles.includes(slug);
    if (arPrefix && inAr) return `/ar/news/${slug}/${suffix}`;
    if (arPrefix && inEn) return `${arabicEquivalents[slug]}${suffix}`;
    if (inEn) return `/news/${slug}/${suffix}`;
    if (inAr) return `/ar/news/${slug}/${suffix}`;
  }
  return withTrailingSlash(path);
}
