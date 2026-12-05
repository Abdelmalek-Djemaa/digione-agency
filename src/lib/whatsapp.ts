/** wa.me link for a digits-only international number, or null when no number is configured. */
export function whatsappUrl(number: string | null | undefined, text?: string): string | null {
  const digits = (number ?? '').replace(/\D/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

/** Opens WhatsApp in a new tab/app. Returns false when it could not be opened. */
export function openWhatsApp(url: string): boolean {
  const opened = window.open(url, '_blank', 'noopener,noreferrer');
  if (opened) return true;
  // Pop-up blocked: navigate in the current tab instead.
  window.location.href = url;
  return true;
}
