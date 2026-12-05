import { Check, ChevronDown, Globe } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { useDisclosure } from '../../hooks/useDisclosure';
import { useI18n } from '../../i18n/I18nProvider';
import { switchLang } from '../../i18n/paths';
import { LANGS, LANG_LABEL, LANG_TAG } from '../../i18n/types';
import { cn } from '../../lib/cn';

/** Compact dropdown for the header. */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, t } = useI18n();
  const { pathname, search, hash } = useLocation();
  const { open, setOpen, containerRef, triggerRef } = useDisclosure<HTMLDivElement>();

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={`${t.a11y.chooseLanguage} (${LANG_LABEL[lang].native})`}
        onClick={() => setOpen(!open)}
        className="flex h-10 items-center gap-1.5 rounded-xl px-2.5 text-sm font-semibold text-mist transition hover:bg-white/[0.06] hover:text-white"
      >
        <Globe className="h-[18px] w-[18px]" aria-hidden />
        <span>{LANG_LABEL[lang].short}</span>
        <ChevronDown className={cn('h-3.5 w-3.5 transition', open && 'rotate-180')} aria-hidden />
      </button>
      {open && (
        <ul className="absolute end-0 top-full z-50 mt-2 w-44 animate-slide-in overflow-hidden rounded-2xl border border-line-strong bg-panel-2/95 p-1.5 shadow-2xl shadow-black/50 backdrop-blur-xl">
          {LANGS.map((l) => (
            <li key={l}>
              <Link
                to={switchLang(pathname, l) + search + hash}
                hrefLang={LANG_TAG[l]}
                lang={LANG_TAG[l]}
                aria-current={l === lang ? 'true' : undefined}
                className={cn(
                  'flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition',
                  l === lang ? 'bg-brand-500/15 text-white' : 'text-mist hover:bg-white/[0.06] hover:text-white',
                )}
              >
                {LANG_LABEL[l].native}
                {l === lang && <Check className="h-4 w-4 text-brand-300" aria-hidden />}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Inline list (footer, mobile menu). */
export function LanguageLinks({ className }: { className?: string }) {
  const { lang } = useI18n();
  const { pathname, search } = useLocation();
  return (
    <ul className={cn('flex flex-wrap gap-2', className)}>
      {LANGS.map((l) => (
        <li key={l}>
          <Link
            to={switchLang(pathname, l) + search}
            hrefLang={LANG_TAG[l]}
            lang={LANG_TAG[l]}
            aria-current={l === lang ? 'true' : undefined}
            className={cn(
              'inline-flex h-9 items-center rounded-full border px-4 text-sm font-medium transition',
              l === lang ? 'border-brand-400/60 bg-brand-500/15 text-white' : 'border-line-strong text-mist hover:border-white/30 hover:text-white',
            )}
          >
            {LANG_LABEL[l].native}
          </Link>
        </li>
      ))}
    </ul>
  );
}
