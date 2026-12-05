import { createContext, use, useContext, useEffect, useMemo, type ReactNode } from 'react';
import type { Locale, UiStrings } from '../locales/types';
import { localize } from './paths';
import { getLoadedLocale, loadLocale } from './registry';
import { LANG_DIR, type Lang } from './types';

export interface I18n {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  locale: Locale;
  t: UiStrings;
  /** Localizes a route path, e.g. path('/services/') → '/ar/services/'. */
  path: (route: string) => string;
}

const I18nContext = createContext<I18n | null>(null);

export const LANG_STORAGE_KEY = 'digione:lang';

export function I18nProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  // Suspends (keeping the previous page visible during navigation) until the
  // language chunk is loaded. On first load it is preloaded before hydration.
  const locale = getLoadedLocale(lang) ?? use(loadLocale(lang));

  const value = useMemo<I18n>(
    () => ({ lang, dir: LANG_DIR[lang], locale, t: locale.ui, path: (route) => localize(lang, route) }),
    [lang, locale],
  );

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = LANG_DIR[lang];
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Storage unavailable (private mode): nothing to remember.
    }
  }, [lang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18n {
  const value = useContext(I18nContext);
  if (!value) throw new Error('useI18n must be used inside <I18nProvider>');
  return value;
}
