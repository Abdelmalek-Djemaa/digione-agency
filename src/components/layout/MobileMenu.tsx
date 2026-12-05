import { useEffect, useRef, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, X } from 'lucide-react';
import { Link, NavLink } from 'react-router';
import { CATEGORIES } from '../../data/catalog';
import { categoryContent } from '../../i18n/content';
import { useI18n } from '../../i18n/I18nProvider';
import { categoryPath, ROUTES } from '../../i18n/paths';
import { cn } from '../../lib/cn';
import { Logo } from '../brand/Logo';
import { CategoryIcon } from '../icons/CategoryIcon';
import { WhatsAppButton } from '../shared/WhatsAppButton';
import { LinkButton } from '../ui/Button';
import { LanguageLinks } from './LanguageSwitcher';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  returnFocusTo: RefObject<HTMLButtonElement | null>;
}

/** Full-screen navigation dialog for phones and tablets (focus trapped, Escape closes). */
export function MobileMenu({ open, onClose, returnFocusTo }: MobileMenuProps) {
  const { t, locale, path, dir } = useI18n();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus();
    const trigger = returnFocusTo.current;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
      trigger?.focus();
    };
  }, [open, onClose, returnFocusTo]);

  if (!open) return null;

  const links = [
    { to: ROUTES.home, label: t.nav.home, end: true },
    { to: ROUTES.services, label: t.nav.services },
    { to: ROUTES.about, label: t.nav.about },
    { to: ROUTES.how, label: t.nav.how },
    { to: ROUTES.faq, label: t.nav.faq },
    { to: ROUTES.contact, label: t.nav.contact },
  ];

  return createPortal(
    <div className="fixed inset-0 z-[60] xl:hidden" dir={dir}>
      <div className="absolute inset-0 animate-fade-in bg-night/70 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={t.a11y.mainNav}
        className="absolute inset-y-0 end-0 flex w-full max-w-md animate-fade-in flex-col overflow-y-auto border-s border-line bg-night shadow-2xl"
      >
        <div className="flex h-[4.5rem] shrink-0 items-center justify-between border-b border-line px-5">
          <Link to={path(ROUTES.home)} onClick={onClose} aria-label={t.a11y.homeLink}>
            <Logo />
          </Link>
          <button
            type="button"
            onClick={onClose}
            data-autofocus
            aria-label={t.a11y.closeMenu}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-line-strong text-white transition hover:bg-white/[0.06]"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>

        <nav aria-label={t.a11y.mainNav} className="px-3 py-4">
          <ul className="space-y-1">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={path(link.to)}
                  end={link.end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center justify-between rounded-xl px-4 py-3 text-lg font-semibold transition',
                      isActive ? 'bg-brand-500/12 text-white' : 'text-mist hover:bg-white/[0.05] hover:text-white',
                    )
                  }
                >
                  {link.label}
                  <ArrowRight className="h-4 w-4 opacity-50 rtl:-scale-x-100" aria-hidden />
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-line px-5 py-5">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-muted">{t.nav.menuTitle}</p>
          <ul className="grid grid-cols-2 gap-2">
            {CATEGORIES.map((category) => (
              <li key={category.id}>
                <Link
                  to={path(categoryPath(category))}
                  onClick={onClose}
                  className="flex items-center gap-2.5 rounded-xl border border-line bg-panel/60 px-3 py-2.5 text-sm font-medium text-mist transition hover:border-brand-400/40 hover:text-white"
                >
                  <CategoryIcon id={category.id} className="h-[18px] w-[18px] shrink-0 text-brand-200" />
                  <span className="truncate">{categoryContent(locale, category.id).shortTitle}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-line px-5 py-5">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-muted">{t.footer.languagesTitle}</p>
          <LanguageLinks />
        </div>

        <div className="mt-auto grid gap-2 border-t border-line p-5">
          <LinkButton to={path(ROUTES.request)} onClick={onClose} size="lg">
            {t.nav.request}
          </LinkButton>
          <WhatsAppButton size="lg" variant="secondary" />
        </div>
      </div>
    </div>,
    document.body,
  );
}
