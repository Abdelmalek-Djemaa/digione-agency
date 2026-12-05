/**
 * Quick-contact links for a request, written in the customer's language.
 */
import { siteConfig } from '../../config/site';
import type { Lang } from '../../i18n/types';
import { requestReference, type RequestRecord } from '../../lib/backend/types';
import { telHref, toInternationalDigits } from '../../lib/phone';

const BRAND = siteConfig.legalName || siteConfig.brand;

const GREETING: Record<Lang, (name: string, reference: string) => string> = {
  fr: (name, reference) => `Bonjour ${name}, ici ${BRAND} au sujet de votre demande ${reference}.`,
  ar: (name, reference) => `السلام عليكم ${name}، معكم فريق ${BRAND} بخصوص طلبكم رقم ${reference}.`,
  en: (name, reference) => `Hello ${name}, this is ${BRAND} about your request ${reference}.`,
};

const EMAIL_SUBJECT: Record<Lang, (reference: string) => string> = {
  fr: (reference) => `Votre demande ${reference} — ${BRAND}`,
  ar: (reference) => `طلبكم ${reference} — ${BRAND}`,
  en: (reference) => `Your request ${reference} — ${BRAND}`,
};

function greeting(record: RequestRecord): string {
  const lang = GREETING[record.lang] ? record.lang : 'fr';
  return GREETING[lang](record.full_name.trim(), requestReference(record.id));
}

/** wa.me link with a short greeting, or null when the number is unusable. */
export function whatsappHref(record: RequestRecord): string | null {
  const digits = toInternationalDigits(record.phone);
  if (digits.length < 8 || digits.length > 15) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(greeting(record))}`;
}

/**
 * Local numbers (leading 0) are assumed to be Algerian (+213). For customers
 * living abroad that guess may be wrong, so the dashboard shows a hint.
 */
export function phoneNeedsCountryCheck(record: RequestRecord): boolean {
  const raw = record.phone.trim();
  return record.wilaya === 'abroad' && !raw.startsWith('+') && !raw.replace(/\D/g, '').startsWith('00');
}

export function callHref(record: RequestRecord): string {
  return telHref(record.phone);
}

export function mailHref(record: RequestRecord): string | null {
  if (!record.email) return null;
  const lang = EMAIL_SUBJECT[record.lang] ? record.lang : 'fr';
  const subject = EMAIL_SUBJECT[lang](requestReference(record.id));
  return `mailto:${record.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${greeting(record)}\n\n`)}`;
}

/** Copies text to the clipboard (with a fallback for older browsers / insecure contexts). */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the legacy method.
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}
