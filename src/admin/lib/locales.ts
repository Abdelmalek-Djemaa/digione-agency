/**
 * Site texts used by the dashboard: French service/category titles, and the
 * built-in FAQ (all three languages) for the one-click import.
 */
import { getCategory, getService } from '../../data/catalog';
import { categoryContent, serviceContent } from '../../i18n/content';
import type { Lang } from '../../i18n/types';
import { FAQ_GROUPS, type FaqGroup, type FaqRecord } from '../../lib/backend/types';
import type { Locale } from '../../locales/types';

let frenchLocale: Promise<Locale> | null = null;

export function loadFrenchLocale(): Promise<Locale> {
  frenchLocale ??= import('../../locales/fr')
    .then((module) => module.default)
    .catch((error: unknown) => {
      frenchLocale = null; // allow a retry
      throw error;
    });
  return frenchLocale;
}

async function loadAllLocales(): Promise<Record<Lang, Locale>> {
  const [fr, ar, en] = await Promise.all([
    loadFrenchLocale(),
    import('../../locales/ar').then((module) => module.default),
    import('../../locales/en').then((module) => module.default),
  ]);
  return { fr, ar, en };
}

/** Display names for catalogue ids, in French. Falls back to the raw id until the texts are loaded. */
export interface CatalogLabels {
  ready: boolean;
  service(id: string | null | undefined): string;
  category(id: string | null | undefined): string;
}

export function createCatalogLabels(locale: Locale | null): CatalogLabels {
  return {
    ready: locale !== null,
    service(id) {
      if (!id) return '—';
      if (id === 'other') return 'Autre / non listé';
      const def = getService(id);
      if (!def || !locale) return id;
      try {
        return serviceContent(locale, def.id).title;
      } catch {
        return id;
      }
    },
    category(id) {
      if (!id) return '—';
      if (id === 'other') return 'Autre';
      const def = getCategory(id);
      if (!def || !locale) return id;
      try {
        return categoryContent(locale, def.id).title;
      } catch {
        return id;
      }
    },
  };
}

interface BuiltInFaqItem {
  id: string;
  group: string;
  q: string;
  a: string;
}

function faqItems(locale: Locale): readonly BuiltInFaqItem[] {
  return locale.ui.faq.items;
}

const isFaqGroup = (value: string): value is FaqGroup => (FAQ_GROUPS as readonly string[]).includes(value);

/** The site's built-in FAQ (src/locales/<lang>/ui.ts), ready to be inserted. */
export async function buildDefaultFaqs(): Promise<Array<Omit<FaqRecord, 'id'>>> {
  const { fr, ar, en } = await loadAllLocales();
  const arById = new Map(faqItems(ar).map((item) => [item.id, item]));
  const enById = new Map(faqItems(en).map((item) => [item.id, item]));
  return faqItems(fr).map((item, index) => {
    const arItem = arById.get(item.id);
    const enItem = enById.get(item.id);
    return {
      faq_group: isFaqGroup(item.group) ? item.group : 'general',
      // A missing translation stays empty: the site then shows the French text.
      question: { fr: item.q, ar: arItem?.q ?? '', en: enItem?.q ?? '' },
      answer: { fr: item.a, ar: arItem?.a ?? '', en: enItem?.a ?? '' },
      published: true,
      sort_order: index,
    };
  });
}
