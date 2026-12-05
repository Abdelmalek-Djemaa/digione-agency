import type { Locale } from '../locales/types';
import type { Lang } from './types';

/**
 * Each language is a separate chunk, so visitors only download the texts of
 * the language they read. The server registers all locales up front.
 */
const loaders: Record<Lang, () => Promise<{ default: Locale }>> = {
  fr: () => import('../locales/fr'),
  ar: () => import('../locales/ar'),
  en: () => import('../locales/en'),
};

const cache = new Map<Lang, Locale>();
const pending = new Map<Lang, Promise<Locale>>();

/** French typography: no-break spaces before ; ! ? : % » and after «. */
function frenchSpacing(text: string): string {
  return text
    .replace(/ ([;!?])/g, ' $1')
    .replace(/ ([:%»])/g, ' $1')
    .replace(/« /g, '« ');
}

function mapStrings<T>(value: T, fn: (s: string) => string): T {
  if (typeof value === 'string') return fn(value) as T;
  if (Array.isArray(value)) return value.map((item) => mapStrings(item, fn)) as T;
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) out[key] = mapStrings(item, fn);
    return out as T;
  }
  return value;
}

function prepare(lang: Lang, locale: Locale): Locale {
  return lang === 'fr' ? mapStrings(locale, frenchSpacing) : locale;
}

export function registerLocale(lang: Lang, locale: Locale): void {
  cache.set(lang, prepare(lang, locale));
}

export function getLoadedLocale(lang: Lang): Locale | undefined {
  return cache.get(lang);
}

export function loadLocale(lang: Lang): Promise<Locale> {
  const loaded = cache.get(lang);
  if (loaded) return Promise.resolve(loaded);
  let promise = pending.get(lang);
  if (!promise) {
    promise = loaders[lang]().then((mod) => {
      const locale = prepare(lang, mod.default);
      cache.set(lang, locale);
      pending.delete(lang);
      return locale;
    });
    pending.set(lang, promise);
  }
  return promise;
}
