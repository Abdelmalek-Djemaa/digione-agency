import { LIMITS } from './constants';

export const isEmail = (value: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

/** Error message for an http(s) URL, or null when valid. `domains` restricts the host (e.g. instagram.com). */
export function urlError(value: string, domains?: readonly string[]): string | null {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return 'Adresse invalide : copiez le lien complet, commençant par https://';
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return "L'adresse doit commencer par https://";
  if (domains && !domains.some((domain) => url.hostname === domain || url.hostname.endsWith(`.${domain}`))) {
    return `Lien attendu sur ${domains[0]}`;
  }
  if (value.length > LIMITS.url) return `${LIMITS.url} caractères maximum.`;
  return null;
}

/** Parses a sort order field ("", "3", "-1"). */
export function parseSortOrder(value: string): number | null {
  const trimmed = value.trim();
  if (trimmed === '') return 0;
  const number = Number(trimmed);
  return Number.isInteger(number) && Math.abs(number) <= LIMITS.sortOrder ? number : null;
}

export const SORT_ORDER_ERROR = `Nombre entier entre -${LIMITS.sortOrder} et ${LIMITS.sortOrder}.`;

/** Next sort order for a new item: after the last one. */
export function nextSortOrder(items: ReadonlyArray<{ sort_order: number }>): number {
  return items.reduce((max, item) => Math.max(max, item.sort_order), -1) + 1;
}

export function tooLong(value: string, max: number): string | null {
  return value.length > max ? `${max} caractères maximum (actuellement ${value.length}).` : null;
}
