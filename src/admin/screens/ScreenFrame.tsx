import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Brand } from '../layout/Brand';

/** Centered card used by the full-page screens (login, errors, not configured…). */
export function ScreenFrame({
  children,
  demo = false,
  wide = false,
}: {
  children: ReactNode;
  demo?: boolean;
  wide?: boolean;
}) {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-10 sm:py-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid mask-radial-top opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl"
      />
      <div className={wide ? 'relative w-full max-w-xl' : 'relative w-full max-w-md'}>
        <div className="mb-6 flex justify-center">
          <Brand demo={demo} />
        </div>
        <div className="rounded-2xl border border-line bg-panel/95 p-6 shadow-card sm:p-8">{children}</div>
        <p className="mt-6 text-center">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-muted transition-colors hover:text-white"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Retour au site
          </a>
        </p>
      </div>
    </main>
  );
}
