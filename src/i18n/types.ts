export const LANGS = ['fr', 'ar', 'en'] as const;
export type Lang = (typeof LANGS)[number];

/** French is the primary language and is served without a URL prefix. */
export const DEFAULT_LANG: Lang = 'fr';

export const LANG_DIR: Record<Lang, 'ltr' | 'rtl'> = { fr: 'ltr', ar: 'rtl', en: 'ltr' };

export const LANG_LABEL: Record<Lang, { native: string; short: string }> = {
  fr: { native: 'Français', short: 'FR' },
  ar: { native: 'العربية', short: 'ع' },
  en: { native: 'English', short: 'EN' },
};

/** BCP 47 tags used for Intl formatting and hreflang. */
export const LANG_TAG: Record<Lang, string> = { fr: 'fr-DZ', ar: 'ar-DZ', en: 'en' };

/** Open Graph locale codes. */
export const OG_LOCALE: Record<Lang, string> = { fr: 'fr_FR', ar: 'ar_AR', en: 'en_US' };

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && (LANGS as readonly string[]).includes(value);
}
