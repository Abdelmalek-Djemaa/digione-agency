import type { ReactNode } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';
import { ROUTES } from '../../i18n/paths';
import { cn } from '../../lib/cn';
import type { FaqItem } from '../../data/types';
import { Accordion } from '../ui/Accordion';
import { LinkButton } from '../ui/Button';
import { Container, Eyebrow } from '../ui/layout';
import { Breadcrumbs, type Crumb } from '../ui/Breadcrumbs';
import { WhatsAppButton } from './WhatsAppButton';

/** Top of inner pages: breadcrumbs, eyebrow, H1, intro and optional actions. */
export function PageHero({
  eyebrow,
  title,
  text,
  crumbs,
  children,
  aside,
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  text?: ReactNode;
  crumbs?: Crumb[];
  children?: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn('relative pb-14 pt-10 sm:pt-14 lg:pb-20', className)}>
      <Container>
        {crumbs && <Breadcrumbs items={crumbs} />}
        <div className={cn('mt-8 grid items-center gap-10', aside ? 'lg:grid-cols-[1.3fr_1fr]' : undefined)}>
          <div className="max-w-3xl">
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.4rem]">{title}</h1>
            {text && <div className="mt-5 text-lg leading-relaxed text-mist/90">{text}</div>}
            {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
          </div>
          {aside}
        </div>
      </Container>
    </section>
  );
}

/** Closing call to action used at the bottom of most pages. */
export function CtaBanner({
  title,
  text,
  note,
  primaryLabel,
  primaryTo,
  whatsappMessage,
  secondary,
}: {
  title: ReactNode;
  text: ReactNode;
  note?: ReactNode;
  primaryLabel?: string;
  primaryTo?: string;
  whatsappMessage?: string;
  secondary?: ReactNode;
}) {
  const { t, path } = useI18n();
  return (
    <section className="pb-20 pt-6 sm:pb-24 sm:pt-8">
      <Container>
        <div className="reveal relative overflow-hidden rounded-[2rem] border border-brand-400/25 bg-[linear-gradient(135deg,rgb(36_107_254/0.22),rgb(17_28_48/0.9)_45%,rgb(17_28_48/0.95))] px-6 py-14 text-center shadow-[0_40px_120px_-40px_rgb(36_107_254/0.6)] sm:px-12 lg:py-20">
          <div className="bg-grid mask-radial pointer-events-none absolute inset-0 opacity-60" aria-hidden />
          <div className="pointer-events-none absolute -top-24 start-1/2 h-64 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-brand-500/30 blur-3xl rtl:translate-x-1/2" aria-hidden />
          <div className="pointer-events-none absolute -bottom-28 end-10 h-48 w-48 rounded-full bg-accent-500/20 blur-3xl" aria-hidden />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">{title}</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-mist">{text}</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <LinkButton
                to={primaryTo ?? path(ROUTES.request)}
                variant="accent"
                size="lg"
                iconEnd={<ArrowRight className="h-5 w-5 transition group-hover/btn:translate-x-0.5 rtl:-scale-x-100" aria-hidden />}
              >
                {primaryLabel ?? t.home.finalCta.primary}
              </LinkButton>
              {secondary ?? <WhatsAppButton size="lg" variant="secondary" message={whatsappMessage} />}
            </div>
            {note && (
              <p className="mt-6 inline-flex items-center gap-2 text-sm text-muted">
                <ShieldCheck className="h-4 w-4 text-brand-300" aria-hidden />
                {note}
              </p>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function FaqAccordion({ items, className }: { items: FaqItem[]; className?: string }) {
  return (
    <Accordion
      className={className}
      items={items.map((item, i) => ({ id: String(i), title: item.q, content: <p>{item.a}</p> }))}
    />
  );
}

/** Bulleted list with check marks. */
export function CheckList({ items, className, icon }: { items: string[]; className?: string; icon?: ReactNode }) {
  return (
    <ul className={cn('grid gap-3', className)}>
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-mist">
          <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-brand-300">
            {icon ?? (
              <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="m3.5 8.5 3 3 6-7" />
              </svg>
            )}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
