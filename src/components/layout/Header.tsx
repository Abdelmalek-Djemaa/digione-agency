import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router';
import { CATEGORIES } from '../../data/catalog';
import { useDisclosure, useScrolled } from '../../hooks/useDisclosure';
import { categoryContent } from '../../i18n/content';
import { useI18n } from '../../i18n/I18nProvider';
import { categoryPath, ROUTES, splitLang } from '../../i18n/paths';
import { cn } from '../../lib/cn';
import { Logo } from '../brand/Logo';
import { CategoryIcon } from '../icons/CategoryIcon';
import { WhatsAppButton } from '../shared/WhatsAppButton';
import { LinkButton } from '../ui/Button';
import { Container, IconTile } from '../ui/layout';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MobileMenu } from './MobileMenu';

const navItem =
  'relative flex h-10 items-center gap-1 rounded-xl px-3 text-[0.92rem] font-medium transition-colors hover:text-white';

function ServicesMenu() {
  const { t, locale, path } = useI18n();
  const { pathname } = useLocation();
  const { open, setOpen, containerRef, triggerRef } = useDisclosure<HTMLDivElement>();
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const panelId = useId();
  const active = splitLang(pathname).rest.startsWith(ROUTES.services);

  const enter = () => {
    clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 180);
  };

  return (
    <div ref={containerRef} onPointerEnter={(e) => e.pointerType === 'mouse' && enter()} onPointerLeave={(e) => e.pointerType === 'mouse' && leave()}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className={cn(navItem, active || open ? 'text-white' : 'text-mist')}
      >
        {t.nav.services}
        <ChevronDown className={cn('h-4 w-4 transition', open && 'rotate-180')} aria-hidden />
        {active && <span className="absolute inset-x-3 -bottom-px h-px bg-gradient-to-r from-transparent via-brand-400 to-transparent" aria-hidden />}
      </button>
      {open && (
        <div id={panelId} className="absolute inset-x-0 top-full z-50 animate-slide-in px-4 pt-2 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-line-strong bg-panel/95 shadow-2xl shadow-black/60 backdrop-blur-xl">
            <div className="grid gap-1 p-3 sm:grid-cols-2">
              {CATEGORIES.map((category) => {
                const content = categoryContent(locale, category.id);
                return (
                  <Link
                    key={category.id}
                    to={path(categoryPath(category))}
                    className="group flex items-start gap-4 rounded-2xl p-4 transition hover:bg-white/[0.05]"
                  >
                    <IconTile size="sm">
                      <CategoryIcon id={category.id} />
                    </IconTile>
                    <span>
                      <span className="block font-semibold text-white group-hover:text-brand-200">{content.title}</span>
                      <span className="mt-1 block text-sm leading-snug text-muted">{content.tagline}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-white/[0.02] px-7 py-4">
              <p className="text-sm text-muted">{t.nav.menuText}</p>
              <Link to={path(ROUTES.services)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300 hover:text-brand-200">
                {t.nav.allServices}
                <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function Header() {
  const { t, path } = useI18n();
  const { pathname } = useLocation();
  const scrolled = useScrolled();
  // The mobile menu is portaled to <body>, so it manages Escape/overlay clicks itself.
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  const closeMobile = useCallback(() => setMobileOpen(false), []);
  useEffect(() => setMobileOpen(false), [pathname]);

  const links = [
    { to: ROUTES.home, label: t.nav.home, end: true },
    { to: ROUTES.about, label: t.nav.about },
    { to: ROUTES.how, label: t.nav.how },
    { to: ROUTES.faq, label: t.nav.faq },
    { to: ROUTES.contact, label: t.nav.contact },
  ];

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300',
        scrolled || mobileOpen ? 'border-line bg-night/80 backdrop-blur-xl' : 'border-transparent bg-transparent',
      )}
    >
      <Container className="relative flex h-[4.5rem] items-center gap-4">
        <Link to={path(ROUTES.home)} aria-label={t.a11y.homeLink} className="shrink-0 rounded-lg">
          <Logo />
        </Link>

        <nav aria-label={t.a11y.mainNav} className="ms-6 hidden flex-1 items-center gap-0.5 xl:flex">
          <NavLink to={path(links[0].to)} end className={({ isActive }) => cn(navItem, isActive ? 'text-white' : 'text-mist')}>
            {links[0].label}
          </NavLink>
          <ServicesMenu />
          {links.slice(1).map((link) => (
            <NavLink key={link.to} to={path(link.to)} className={({ isActive }) => cn(navItem, isActive ? 'text-white' : 'text-mist')}>
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && <span className="absolute inset-x-3 -bottom-px h-px bg-gradient-to-r from-transparent via-brand-400 to-transparent" aria-hidden />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="ms-auto flex items-center gap-1.5 sm:gap-2">
          <LanguageSwitcher className="hidden sm:block" />
          <WhatsAppButton variant="ghost" size="sm" iconOnlyLabel={t.a11y.whatsappFloat} className="h-10 w-10 max-sm:hidden" />
          <LinkButton to={path(ROUTES.request)} size="sm" className="h-10 px-4 max-sm:hidden">
            {t.nav.request}
          </LinkButton>
          <div className="xl:hidden">
            <button
              ref={mobileTrigger}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-label={t.a11y.openMenu}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-line-strong text-white transition hover:bg-white/[0.06]"
            >
              <Menu className="h-5 w-5" aria-hidden />
            </button>
            <MobileMenu open={mobileOpen} onClose={closeMobile} returnFocusTo={mobileTrigger} />
          </div>
        </div>
      </Container>
    </header>
  );
}
