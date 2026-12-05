import type { Plural } from '../locales/fr/ui';
import { LANG_TAG, type Lang } from './types';

/** Replaces {placeholders} in a template. Unknown placeholders are left as is. */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in vars ? String(vars[key]) : match));
}

/** Western digits in every language (the norm in Algeria, including in Arabic). */
export function formatNumber(lang: Lang, value: number): string {
  return new Intl.NumberFormat(LANG_TAG[lang], { numberingSystem: 'latn' }).format(value);
}

/** Picks the right plural form for `n` and fills {n}. */
export function plural(lang: Lang, forms: Plural, n: number): string {
  const category = new Intl.PluralRules(LANG_TAG[lang]).select(n) as keyof Plural;
  return fmt(forms[category] ?? forms.other, { n: formatNumber(lang, n) });
}

export function formatDate(lang: Lang, iso: string): string {
  const date = new Date(`${iso.slice(0, 10)}T12:00:00Z`);
  return new Intl.DateTimeFormat(LANG_TAG[lang], {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    numberingSystem: 'latn',
    timeZone: 'UTC',
  }).format(date);
}
