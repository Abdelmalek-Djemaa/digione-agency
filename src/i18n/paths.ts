import { getCategory, type CategoryDef, type ServiceDef } from '../data/catalog';
import { DEFAULT_LANG, isLang, type Lang } from './types';

/**
 * Route paths (shared by all languages). French lives at the root,
 * Arabic under /ar/ and English under /en/. Every path ends with a slash so
 * that links match the prerendered `<path>/index.html` files.
 */
export const ROUTES = {
  home: '/',
  services: '/services/',
  about: '/a-propos/',
  how: '/comment-ca-marche/',
  request: '/demande/',
  faq: '/faq/',
  contact: '/contact/',
  privacy: '/confidentialite/',
  terms: '/conditions/',
} as const;

export function categoryPath(category: CategoryDef): string {
  return `/services/${category.slug}/`;
}

export function servicePath(service: ServiceDef): string {
  const category = getCategory(service.category);
  return `/services/${category?.slug}/${service.slug}/`;
}

/** Prefixes a route path with the language segment (none for French). */
export function localize(lang: Lang, path: string): string {
  if (lang === DEFAULT_LANG) return path;
  return `/${lang}${path}`;
}

/** Splits a pathname into its language and the language-independent rest. */
export function splitLang(pathname: string): { lang: Lang; rest: string } {
  const match = pathname.match(/^\/([a-z]{2})(\/.*)?$/);
  if (match && isLang(match[1]) && match[1] !== DEFAULT_LANG) {
    return { lang: match[1], rest: match[2] || '/' };
  }
  return { lang: DEFAULT_LANG, rest: pathname || '/' };
}

/** Same page in another language. */
export function switchLang(pathname: string, target: Lang): string {
  return localize(target, splitLang(pathname).rest);
}
