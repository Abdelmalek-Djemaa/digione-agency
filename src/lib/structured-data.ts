/** schema.org builders (JSON-LD). URLs are only included when siteConfig.siteUrl is set. */
import { siteConfig } from '../config/site';
import type { FaqItem } from '../data/types';
import { localize } from '../i18n/paths';
import type { Lang } from '../i18n/types';
import type { UiStrings } from '../locales/types';
import { absoluteUrl, type JsonLd } from './seo';

const CONTEXT = 'https://schema.org';
const ALGERIA = { '@type': 'Country', name: 'Algeria' };

function compact<T extends Record<string, unknown>>(obj: T): T {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v != null && v !== '' && !(Array.isArray(v) && !v.length))) as T;
}

function organizationRef() {
  return compact({ '@type': 'Organization', name: siteConfig.legalName, url: absoluteUrl('/') });
}

export function organizationSchema(t: UiStrings): JsonLd {
  const { address, social, email, phone } = siteConfig;
  return compact({
    '@context': CONTEXT,
    '@type': address.locality ? ['Organization', 'ProfessionalService'] : 'Organization',
    name: siteConfig.legalName,
    alternateName: siteConfig.brand,
    url: absoluteUrl('/'),
    logo: absoluteUrl('/icon-512.png'),
    image: absoluteUrl('/og-image.jpg'),
    slogan: t.meta.slogan,
    description: t.meta.organizationDescription,
    areaServed: ALGERIA,
    email: email || null,
    telephone: phone || null,
    address: address.locality
      ? compact({ '@type': 'PostalAddress', addressLocality: address.locality, addressRegion: address.region, addressCountry: address.country })
      : null,
    sameAs: Object.values(social).filter(Boolean),
  });
}

export function websiteSchema(lang: Lang, t: UiStrings): JsonLd {
  return compact({
    '@context': CONTEXT,
    '@type': 'WebSite',
    name: siteConfig.legalName,
    url: absoluteUrl(localize(lang, '/')),
    inLanguage: lang,
    description: t.meta.defaultDescription,
    publisher: organizationRef(),
  });
}

export function breadcrumbSchema(lang: Lang, items: Array<{ name: string; path: string }>): JsonLd | null {
  if (!absoluteUrl('/')) return null;
  return {
    '@context': CONTEXT,
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(localize(lang, item.path)),
    })),
  };
}

export function serviceSchema(lang: Lang, opts: { name: string; description: string; category: string; path: string }): JsonLd {
  return compact({
    '@context': CONTEXT,
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    serviceType: opts.category,
    url: absoluteUrl(localize(lang, opts.path)),
    inLanguage: lang,
    areaServed: ALGERIA,
    provider: organizationRef(),
  });
}

export function faqSchema(items: FaqItem[]): JsonLd | null {
  if (!items.length) return null;
  return {
    '@context': CONTEXT,
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

export const withoutNulls = (items: Array<JsonLd | null>): JsonLd[] => items.filter((x): x is JsonLd => x !== null);
