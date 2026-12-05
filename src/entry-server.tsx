/**
 * Server entry used only at build time by scripts/prerender.ts to turn every
 * route into a static, crawlable HTML page.
 */
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { App } from './App';
import { siteConfig } from './config/site';
import { CATEGORIES, SERVICES } from './data/catalog';
import { categoryPath, localize, ROUTES, servicePath } from './i18n/paths';
import { loadLocale } from './i18n/registry';
import { LANG_DIR, LANG_TAG, LANGS, type Lang } from './i18n/types';
import { HeadContext, renderHeadToString, type HeadCollector } from './lib/seo';

// Every language is loaded before rendering, so pages never suspend on the server.
await Promise.all(LANGS.map(loadLocale));

export interface RenderResult {
  html: string;
  head: string;
  lang: Lang;
  dir: 'ltr' | 'rtl';
  noindex: boolean;
}

export function render(url: string): RenderResult {
  const collector: HeadCollector = { head: null };
  const html = renderToString(
    <HeadContext value={collector}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HeadContext>,
  );
  const lang = collector.head?.lang ?? 'fr';
  return {
    html,
    head: collector.head ? renderHeadToString(collector.head) : '',
    lang,
    dir: LANG_DIR[lang],
    noindex: collector.head?.noindex ?? true,
  };
}

/** Language-independent paths of every public page. */
function publicPaths(): string[] {
  return [
    ...Object.values(ROUTES),
    ...CATEGORIES.map(categoryPath),
    ...SERVICES.map(servicePath),
  ];
}

export function prerenderRoutes(): string[] {
  return [...LANGS.flatMap((lang) => publicPaths().map((path) => localize(lang, path))), '/admin/'];
}

export interface SitemapEntry {
  loc: string;
  alternates: Array<{ hreflang: string; href: string }>;
}

/** Sitemap entries (absolute URLs), or null when siteConfig.siteUrl is not set. */
export function sitemapEntries(): SitemapEntry[] | null {
  const base = siteConfig.siteUrl.replace(/\/+$/, '');
  if (!base) return null;
  return publicPaths().flatMap((path) => {
    const alternates = [
      ...LANGS.map((lang) => ({ hreflang: LANG_TAG[lang].split('-')[0], href: base + localize(lang, path) })),
      { hreflang: 'x-default', href: base + localize('fr', path) },
    ];
    return LANGS.map((lang) => ({ loc: base + localize(lang, path), alternates }));
  });
}

export const siteUrl = siteConfig.siteUrl.replace(/\/+$/, '');
export const NOT_FOUND_URL = '/__not-found__/';
