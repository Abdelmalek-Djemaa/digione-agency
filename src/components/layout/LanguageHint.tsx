import { useEffect, useState } from 'react';
import { Languages, X } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { LANG_STORAGE_KEY, useI18n } from '../../i18n/I18nProvider';
import { switchLang } from '../../i18n/paths';
import { isLang, LANG_TAG, type Lang } from '../../i18n/types';

const DISMISS_KEY = 'digione:lang-hint-dismissed';

let checked = false;

/** Written in the suggested language itself, since that locale isn't loaded yet. */
const COPY: Record<Lang, { text: string; action: string; close: string }> = {
  fr: { text: 'Ce site est aussi disponible en français.', action: 'Voir en français', close: 'Fermer' },
  ar: { text: 'هذا الموقع متوفر أيضًا باللغة العربية.', action: 'التصفح بالعربية', close: 'إغلاق' },
  en: { text: 'This website is also available in English.', action: 'View in English', close: 'Close' },
};

function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

/**
 * Suggests the visitor's language (last language read on the site, else the
 * browser's) when the current page is in another one. Client-only, dismissible.
 */
export function LanguageHint() {
  const { lang } = useI18n();
  const { pathname, search } = useLocation();
  const [suggested, setSuggested] = useState<Lang | null>(null);

  useEffect(() => {
    // Only on the page the visitor arrives on: switching language inside the
    // site remounts the layout and must not suggest the language just left.
    if (checked) return;
    checked = true;
    if (readStorage(DISMISS_KEY)) return;
    // Runs before the provider records the current language, so `stored` is the previous visit's.
    const stored = readStorage(LANG_STORAGE_KEY);
    const browser = navigator.languages?.map((l) => l.slice(0, 2).toLowerCase()).find(isLang) ?? null;
    const preferred = isLang(stored) ? stored : browser;
    if (preferred && preferred !== lang) setSuggested(preferred);
  }, [lang]);

  if (!suggested || suggested === lang) return null;
  const copy = COPY[suggested];
  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // ignore
    }
    setSuggested(null);
  };

  return (
    <div lang={LANG_TAG[suggested]} dir={suggested === 'ar' ? 'rtl' : 'ltr'} className="animate-slide-in border-b border-brand-400/20 bg-brand-500/10">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5 text-sm sm:px-6 lg:px-8">
        <Languages className="h-4 w-4 shrink-0 text-brand-300" aria-hidden />
        <p className="flex-1 text-mist">
          {copy.text}{' '}
          <Link to={switchLang(pathname, suggested) + search} hrefLang={LANG_TAG[suggested]} onClick={dismiss} className="font-semibold text-brand-200 underline-offset-4 hover:underline">
            {copy.action}
          </Link>
        </p>
        <button type="button" onClick={dismiss} aria-label={copy.close} className="rounded-md p-1 text-muted transition hover:text-white">
          <X className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
