/**
 * Light phone validation: accepts Algerian numbers (mobile 05/06/07 + 8 digits,
 * landlines 0 + 8 digits) and international numbers (+XXX or 00XXX).
 */
export function isValidPhone(input: string): boolean {
  const raw = input.trim();
  if (!/^\+?[\d\s().-]+$/.test(raw)) return false;
  const digits = raw.replace(/\D/g, '');
  if (raw.startsWith('+')) return digits.length >= 8 && digits.length <= 15;
  if (digits.startsWith('00')) return digits.length >= 10 && digits.length <= 17;
  if (digits.startsWith('0')) return digits.length === 9 || digits.length === 10;
  return digits.length >= 8 && digits.length <= 15;
}

/**
 * Converts a phone number to the digits-only international form used by
 * wa.me links. Local Algerian numbers (leading 0) get the 213 prefix.
 */
export function toInternationalDigits(input: string, countryCode = '213'): string {
  const raw = input.trim();
  const digits = raw.replace(/\D/g, '');
  if (raw.startsWith('+')) return digits;
  if (digits.startsWith('00')) return digits.slice(2);
  if (digits.startsWith('0')) return countryCode + digits.slice(1);
  return digits;
}

/** `tel:` URI for a displayed phone number. */
export function telHref(input: string): string {
  const raw = input.trim();
  return `tel:${raw.startsWith('+') ? '+' : ''}${raw.replace(/\D/g, '')}`;
}
