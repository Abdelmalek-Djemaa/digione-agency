import { ABROAD, wilayaName } from '../../data/wilayas';

// fr-DZ defaults to a 12-hour clock in CLDR: force the 24-hour clock used in Algeria.
const dateTimeFormat = new Intl.DateTimeFormat('fr-DZ', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});
const dateFormat = new Intl.DateTimeFormat('fr-DZ', { day: '2-digit', month: 'short', year: 'numeric' });
const timeFormat = new Intl.DateTimeFormat('fr-DZ', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
const relativeFormat = new Intl.RelativeTimeFormat('fr', { numeric: 'auto' });
const numberFormat = new Intl.NumberFormat('fr-DZ', { maximumFractionDigits: 0 });

function toDate(iso: string): Date | null {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** "26 nov. 2026, 18:30" */
export function formatDateTime(iso: string): string {
  const date = toDate(iso);
  return date ? dateTimeFormat.format(date) : '—';
}

/** Compact form for lists: time only for today, date otherwise. */
export function formatListDate(iso: string, now = new Date()): { date: string; time: string } {
  const date = toDate(iso);
  if (!date) return { date: '—', time: '' };
  const sameDay = date.toDateString() === now.toDateString();
  return { date: sameDay ? "Aujourd'hui" : dateFormat.format(date), time: timeFormat.format(date) };
}

/** "il y a 3 heures", "hier"… */
export function formatRelative(iso: string, now = Date.now()): string {
  const date = toDate(iso);
  if (!date) return '—';
  const seconds = Math.round((date.getTime() - now) / 1000);
  const abs = Math.abs(seconds);
  if (abs < 60) return "à l'instant";
  if (abs < 3600) return relativeFormat.format(Math.round(seconds / 60), 'minute');
  if (abs < 86_400) return relativeFormat.format(Math.round(seconds / 3600), 'hour');
  if (abs < 86_400 * 30) return relativeFormat.format(Math.round(seconds / 86_400), 'day');
  return dateFormat.format(date);
}

export function formatNumber(value: number): string {
  return numberFormat.format(value);
}

/** "2 500 DA" */
export function formatAmount(value: number): string {
  return `${numberFormat.format(value)} DA`;
}

/** "06 — Béjaïa", "À l'étranger" or "—". */
export function formatWilaya(code: string | null): string {
  if (!code) return '—';
  if (code === ABROAD) return "À l'étranger";
  const name = wilayaName(code, 'fr');
  return name && name !== code ? `${code} — ${name}` : code;
}

/** "1 demande", "3 demandes" */
export function plural(count: number, singular: string, pluralForm = `${singular}s`): string {
  return `${formatNumber(count)} ${count > 1 ? pluralForm : singular}`;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} o`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} Ko`;
  return `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} Mo`;
}
