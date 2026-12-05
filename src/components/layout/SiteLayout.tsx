import { useEffect, useRef, type ReactNode } from 'react';
import { useLocation } from 'react-router';
import { useI18n } from '../../i18n/I18nProvider';
import { ToastProvider } from '../ui/Toast';
import { Footer } from './Footer';
import { Header } from './Header';
import { LanguageHint } from './LanguageHint';
import { WhatsAppFloat } from './WhatsAppFloat';

/** Becomes true after the first client render: later navigations animate in. */
let hasNavigated = false;

function useRouteEffects(mainRef: React.RefObject<HTMLElement | null>) {
  const { pathname, hash } = useLocation();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      hasNavigated = true;
      return;
    }
    if (hash) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
    // Move focus to the new page for keyboard and screen-reader users.
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname, hash, mainRef]);
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  useRouteEffects(mainRef);

  return (
    <ToastProvider closeLabel={t.common.close}>
      <div className="relative flex min-h-dvh flex-col overflow-x-clip">
        <a
          href="#main"
          className="sr-only z-[80] rounded-xl bg-brand-500 px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
        >
          {t.a11y.skipToContent}
        </a>
        {/* Ambient background: grid + glow at the top of every page */}
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[56rem] overflow-hidden" aria-hidden>
          <div className="bg-grid mask-radial-top absolute inset-0 opacity-70" />
          <div className="absolute -top-64 start-1/2 h-[40rem] w-[64rem] max-w-none -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(36_107_254/0.24),transparent)] rtl:translate-x-1/2" />
        </div>
        <LanguageHint />
        <Header />
        <main id="main" ref={mainRef} tabIndex={-1} key={pathname} className={hasNavigated ? 'animate-page-in outline-none' : 'outline-none'}>
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </ToastProvider>
  );
}
