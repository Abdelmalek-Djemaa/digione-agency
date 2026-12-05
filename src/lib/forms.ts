import { ATTACHMENT_MAX_BYTES, ATTACHMENT_TYPES } from './backend/types';
import { hasBackend } from './backend';

export const DESCRIPTION_MAX = 1500;

/** RFC 4122 v4 id; falls back to getRandomValues where randomUUID is unavailable (non-secure contexts). */
export function uuid(): string {
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) && value.trim().length <= 160;
}

const EXTENSIONS = ['pdf', 'jpg', 'jpeg', 'png', 'webp', 'doc', 'docx'];

export function fileProblem(file: File): 'size' | 'type' | null {
  if (file.size > ATTACHMENT_MAX_BYTES) return 'size';
  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  const typeOk = (ATTACHMENT_TYPES as readonly string[]).includes(file.type) || (!file.type && EXTENSIONS.includes(ext));
  return typeOk && EXTENSIONS.includes(ext) ? null : 'type';
}

/**
 * How a form is sent:
 *  - 'backend': stored in the database (a reference is shown);
 *  - 'whatsapp': a prefilled WhatsApp message the visitor sends themselves;
 *  - 'copy': no channel configured yet — the visitor can only copy their text.
 */
export type SubmitMode = 'backend' | 'whatsapp' | 'copy';

export function submitMode(whatsappNumber: string): SubmitMode {
  if (hasBackend()) return 'backend';
  return whatsappNumber ? 'whatsapp' : 'copy';
}

/** "Label: value" lines, skipping empty values (French puts a space before the colon). */
export function detailLines(lang: string, rows: Array<[label: string, value: string | null | undefined]>): string {
  const sep = lang === 'fr' ? ' : ' : ': ';
  return rows
    .filter(([, value]) => value && value.trim())
    .map(([label, value]) => `• ${label}${sep}${value!.trim()}`)
    .join('\n');
}

/** The database's anti-spam trigger rejects with PT429 (HTTP 429). */
export function isRateLimited(error: unknown): boolean {
  const e = error as { code?: string; status?: number; statusCode?: string | number } | null;
  return e?.code === 'PT429' || e?.status === 429 || String(e?.statusCode) === '429';
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
