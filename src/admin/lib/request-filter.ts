/**
 * Request search shared by the dashboard (instant client-side filtering) and
 * the demo backend. The Supabase backend implements the same rules in SQL
 * filters (see admin-supabase.ts).
 */
import { requestReference, type RequestFilter, type RequestRecord } from '../../lib/backend/types';

/** Lowercase, without accents/diacritics (so "bejaia" finds "Béjaïa"). */
export function normalizeText(value: string): string {
  return value.normalize('NFD').replace(/\p{M}+/gu, '').toLowerCase();
}

/**
 * Digits a phone search should look for, without the Algerian prefixes
 * (0, 213, 00213), so "0550 12 34 56", "+213550123456" and "550123456" all
 * match each other. Null when the query does not look like a phone number.
 */
export function phoneSearchDigits(query: string): string | null {
  const raw = query.trim();
  if (!/^\+?[\d\s().-]+$/.test(raw)) return null;
  const digits = raw.replace(/\D/g, '');
  if (digits.length < 3) return null;
  const core = digits.replace(/^(00213|213|0)/, '');
  return core.length >= 3 ? core : digits;
}

/** Hex characters of a reference search ("DG-1A2B3C4D", "dg1a2b", "1a2b3c4d"), or null. */
export function referenceSearchHex(query: string): string | null {
  const match = query.trim().toLowerCase().match(/^(?:dg-?)?([0-9a-f]{4,8})$/);
  return match ? match[1] : null;
}

/** Pre-computed, normalised text of the searchable fields of a request. */
export function requestSearchText(record: RequestRecord): string {
  return normalizeText(
    [record.full_name, record.phone, record.email ?? '', record.subject ?? '', record.message].join('\n'),
  );
}

/** True when the request matches the free-text search (name, phone, e-mail, message or reference). */
export function matchesRequestSearch(record: RequestRecord, searchText: string, query: string): boolean {
  const raw = query.trim();
  if (!raw) return true;
  const q = normalizeText(raw);
  if (searchText.includes(q)) return true;
  if ((q.length >= 4 || q.startsWith('dg')) && requestReference(record.id).toLowerCase().includes(q)) return true;
  const digits = phoneSearchDigits(raw);
  return digits !== null && record.phone.replace(/\D/g, '').includes(digits);
}

export function matchesRequestFilter(record: RequestRecord, filter: RequestFilter = {}): boolean {
  const { status = 'all', source = 'all', search = '' } = filter;
  if (status !== 'all' && record.status !== status) return false;
  if (source !== 'all' && record.source !== source) return false;
  return search.trim() ? matchesRequestSearch(record, requestSearchText(record), search) : true;
}

/** Newest first. */
export function byCreatedAtDesc(a: { created_at: string }, b: { created_at: string }): number {
  return a.created_at < b.created_at ? 1 : a.created_at > b.created_at ? -1 : 0;
}
