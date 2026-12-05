/**
 * Per-page <head> management without a dependency:
 *  - during prerendering, <Seo> writes into a collector (HeadContext) that the
 *    prerender script serializes into the static HTML;
 *  - in the browser, it updates document.head after each navigation.
 */
import { createContext, useContext, useEffect } from 'react';
import { siteConfig } from '../config/site';
import { localize } from '../i18n/paths';
import { useI18n } from '../i18n/I18nProvider';
import { DEFAULT_LANG, LANGS, LANG_TAG, OG_LOCALE, type Lang } from '../i18n/types';

export type JsonLd = Record<string, unknown>;

export interface HeadData {
  lang: Lang;
  title: string;
  description: string;
  canonical: string | null;
  alternates: Array<{ hreflang: string; href: string }>;
  image: string | null;
  type: 'website' | 'article';
  noindex: boolean;
  jsonLd: JsonLd[];
}

export interface HeadCollector {
  head: HeadData | null;
}

export const HeadContext = createContext<HeadCollector | null>(null);

/** Absolute URL for a site path, or null when `siteConfig.siteUrl` is not set. */
export function absoluteUrl(path: string): string | null {
  const base = siteConfig.siteUrl.replace(/\/+$/, '');
  return base ? `${base}${path}` : null;
}

interface SeoProps {
  title: string;
  description: string;
  /** Language-independent route path, e.g. '/services/'. Omit for pages that must not be indexed. */
  path?: string;
  /** Append " | DigiOne" to the title (default true). */
  brand?: boolean;
  noindex?: boolean;
  type?: 'website' | 'article';
  jsonLd?: JsonLd[];
}

export function buildHead(lang: Lang, { title, description, path, brand = true, noindex = false, type = 'website', jsonLd = [] }: SeoProps): HeadData {
  const canonical = path ? absoluteUrl(localize(lang, path)) : null;
  const alternates: HeadData['alternates'] = [];
  if (path && canonical && !noindex) {
    for (const l of LANGS) alternates.push({ hreflang: LANG_TAG[l].split('-')[0], href: absoluteUrl(localize(l, path))! });
    alternates.push({ hreflang: 'x-default', href: absoluteUrl(localize(DEFAULT_LANG, path))! });
  }
  return {
    lang,
    title: brand ? `${title} | ${siteConfig.brand}` : title,
    description,
    canonical,
    alternates,
    image: absoluteUrl('/og-image.jpg'),
    type,
    noindex,
    jsonLd,
  };
}

export function Seo(props: SeoProps) {
  const { lang } = useI18n();
  const collector = useContext(HeadContext);
  const head = buildHead(lang, props);
  if (collector) collector.head = head;

  const key = JSON.stringify(head);
  useEffect(() => {
    applyHead(JSON.parse(key) as HeadData);
  }, [key]);
  return null;
}

/** Head for routes rendered outside <I18nProvider> (admin). */
export function StaticSeo({ title, noindex = true }: { title: string; noindex?: boolean }) {
  const collector = useContext(HeadContext);
  const head = buildHead(DEFAULT_LANG, { title, description: '', noindex, brand: true });
  if (collector) collector.head = head;
  useEffect(() => {
    applyHead(head);
  });
  return null;
}

// ───────────────────────── Serialization (prerender) ─────────────────────────

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const jsonForScript = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');

function metaTags(head: HeadData): Array<{ attr: 'name' | 'property'; key: string; content: string }> {
  const tags: Array<{ attr: 'name' | 'property'; key: string; content: string }> = [];
  if (head.description) tags.push({ attr: 'name', key: 'description', content: head.description });
  tags.push({ attr: 'name', key: 'robots', content: head.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large' });
  if (!head.noindex) {
    tags.push({ attr: 'property', key: 'og:type', content: head.type });
    tags.push({ attr: 'property', key: 'og:site_name', content: siteConfig.legalName });
    tags.push({ attr: 'property', key: 'og:title', content: head.title });
    if (head.description) tags.push({ attr: 'property', key: 'og:description', content: head.description });
    tags.push({ attr: 'property', key: 'og:locale', content: OG_LOCALE[head.lang] });
    for (const l of LANGS) if (l !== head.lang) tags.push({ attr: 'property', key: 'og:locale:alternate', content: OG_LOCALE[l] });
    if (head.canonical) tags.push({ attr: 'property', key: 'og:url', content: head.canonical });
    if (head.image) {
      tags.push({ attr: 'property', key: 'og:image', content: head.image });
      tags.push({ attr: 'property', key: 'og:image:width', content: '1280' });
      tags.push({ attr: 'property', key: 'og:image:height', content: '640' });
      tags.push({ attr: 'property', key: 'og:image:alt', content: `${siteConfig.legalName} — logo` });
    }
    tags.push({ attr: 'name', key: 'twitter:card', content: head.image ? 'summary_large_image' : 'summary' });
    tags.push({ attr: 'name', key: 'twitter:title', content: head.title });
    if (head.description) tags.push({ attr: 'name', key: 'twitter:description', content: head.description });
    if (head.image) tags.push({ attr: 'name', key: 'twitter:image', content: head.image });
  }
  return tags;
}

export function renderHeadToString(head: HeadData): string {
  const lines = [`<title>${escapeHtml(head.title)}</title>`];
  for (const tag of metaTags(head)) lines.push(`<meta ${tag.attr}="${tag.key}" content="${escapeHtml(tag.content)}" data-seo />`);
  if (head.canonical) lines.push(`<link rel="canonical" href="${escapeHtml(head.canonical)}" data-seo />`);
  for (const alt of head.alternates) lines.push(`<link rel="alternate" hreflang="${alt.hreflang}" href="${escapeHtml(alt.href)}" data-seo />`);
  for (const data of head.jsonLd) lines.push(`<script type="application/ld+json" data-seo>${jsonForScript(data)}</script>`);
  return lines.join('\n    ');
}

// ───────────────────────── Browser updates ─────────────────────────

function applyHead(head: HeadData) {
  document.title = head.title;
  document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove());
  const fragment = document.createDocumentFragment();
  for (const tag of metaTags(head)) {
    const meta = document.createElement('meta');
    meta.setAttribute(tag.attr, tag.key);
    meta.content = tag.content;
    meta.dataset.seo = '';
    fragment.append(meta);
  }
  const link = (rel: string, href: string, hreflang?: string) => {
    const el = document.createElement('link');
    el.rel = rel;
    el.href = href;
    if (hreflang) el.hreflang = hreflang;
    el.dataset.seo = '';
    fragment.append(el);
  };
  if (head.canonical) link('canonical', head.canonical);
  for (const alt of head.alternates) link('alternate', alt.href, alt.hreflang);
  for (const data of head.jsonLd) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(data);
    script.dataset.seo = '';
    fragment.append(script);
  }
  document.head.append(fragment);
}
