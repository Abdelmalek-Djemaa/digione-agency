/**
 * Accent- and script-tolerant search: "inscriptión" finds "inscription",
 * "ادارية" finds "إدارية", and every word of the query must match.
 */
export function normalizeForSearch(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // Latin diacritics
    .replace(/[ً-ٰٟـ]/g, '') // Arabic harakat, dagger alif, tatweel
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .toLowerCase()
    .replace(/[  ]/g, ' ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

export function tokenize(query: string): string[] {
  return normalizeForSearch(query).split(' ').filter(Boolean);
}

/** True when every query token appears in the haystack (already normalized). */
export function matchesAll(haystack: string, tokens: string[]): boolean {
  return tokens.every((token) => haystack.includes(token));
}
