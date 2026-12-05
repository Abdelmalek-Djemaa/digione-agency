import type { ReactNode } from 'react';
import { BadgeCheck, Check, KeyRound, Laptop, LockKeyhole, Smartphone, Wifi } from 'lucide-react';
import { CATEGORIES } from '../../data/catalog';
import { categoryContent } from '../../i18n/content';
import { useI18n } from '../../i18n/I18nProvider';
import { cn } from '../../lib/cn';
import { LogoMark } from '../brand/Logo';
import { CategoryIcon } from '../icons/CategoryIcon';
import { Container, IconTile, Section, SectionHeader } from '../ui/layout';
import { SpotlightCard } from '../ui/SpotlightCard';

function Tile({ title, text, children, className }: { title: string; text: string; children?: ReactNode; className?: string }) {
  return (
    <SpotlightCard className={cn('reveal flex flex-col overflow-hidden p-6 sm:p-7', className)}>
      {children && <div className="mb-6 flex-1">{children}</div>}
      <h3 className="text-lg font-bold text-white">{title}</h3>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{text}</p>
    </SpotlightCard>
  );
}

/** Six service pills converging into a single "one click" action. */
function ConvergeIllustration() {
  const { t, locale } = useI18n();
  return (
    <div className="flex h-full flex-col items-center justify-center gap-5 py-2 sm:flex-row sm:gap-6">
      <ul className="flex max-w-xs flex-wrap justify-center gap-2 sm:max-w-sm sm:justify-start">
        {CATEGORIES.map((category) => (
          <li key={category.id} className="flex items-center gap-1.5 rounded-full border border-line-strong bg-night-2/80 px-2.5 py-1.5 text-xs font-medium text-mist">
            <CategoryIcon id={category.id} className="h-3.5 w-3.5 text-brand-200" />
            {categoryContent(locale, category.id).shortTitle}
          </li>
        ))}
      </ul>
      <svg viewBox="0 0 60 24" className="h-6 w-14 shrink-0 rotate-90 text-brand-400/70 sm:rotate-0 rtl:sm:-scale-x-100" aria-hidden>
        <path d="M2 4c18 0 22 8 40 8M2 20c18 0 22-8 40-8M42 12h14m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="3 3" />
      </svg>
      <div className="relative flex items-center gap-2.5 rounded-2xl border border-brand-400/40 bg-brand-500/15 px-4 py-3 shadow-[0_12px_40px_-12px_rgb(36_107_254/0.8)]">
        <LogoMark className="h-8 w-8" />
        <span className="whitespace-nowrap text-sm font-bold text-white">{t.home.hero.clickLabel}</span>
        <svg viewBox="0 0 24 24" className="absolute -bottom-3 -end-3 h-6 w-6 drop-shadow" aria-hidden>
          <path d="M4 2.6v17.2l4.7-4.4 3.1 6.9 3.1-1.4-3-6.8 6.4-.3Z" fill="#FF8500" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

function DevicesIllustration() {
  const { t } = useI18n();
  const [phone, computer] = t.home.why.devices;
  return (
    <div className="flex h-full items-end justify-center gap-4 pt-2">
      {[
        { Icon: Smartphone, label: phone },
        { Icon: Laptop, label: computer },
      ].map(({ Icon, label }) => (
        <div key={label} className="flex flex-col items-center gap-2">
          <div className="relative">
            <IconTile size="lg">
              <Icon strokeWidth={1.6} aria-hidden />
            </IconTile>
            <span className="absolute -end-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400/90 text-night">
              <Wifi className="h-3 w-3" strokeWidth={2.6} aria-hidden />
            </span>
          </div>
          <span className="text-xs font-medium text-muted">{label}</span>
        </div>
      ))}
    </div>
  );
}

function ChatIllustration() {
  const { t } = useI18n();
  const why = t.home.why;
  return (
    <div className="flex h-full flex-col justify-end gap-3">
      <span className="self-center rounded-full border border-line px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">{why.illustration}</span>
      <p className="max-w-[85%] self-start rounded-2xl rounded-ss-sm border border-line bg-night-2/90 px-4 py-3 text-sm leading-relaxed text-mist">{why.chatCustomer}</p>
      <div className="flex max-w-[88%] items-end gap-2 self-end">
        <p className="rounded-2xl rounded-se-sm bg-brand-500 px-4 py-3 text-sm leading-relaxed text-white shadow-[0_10px_30px_-12px_rgb(36_107_254/0.9)]">{why.chatAgent}</p>
        <LogoMark className="h-7 w-7 shrink-0" />
      </div>
    </div>
  );
}

function ChecklistIllustration() {
  const { t } = useI18n();
  const steps = t.home.why.checklist;
  return (
    <ol className="space-y-2.5">
      {steps.map((step, i) => {
        const done = i < steps.length - 1;
        return (
          <li key={step} className="flex items-center gap-3 text-sm">
            <span
              className={cn(
                'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border',
                done ? 'border-brand-400/60 bg-brand-500/20 text-brand-200' : 'border-accent-500/60 text-accent-400',
              )}
            >
              {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden /> : <span className="h-2 w-2 rounded-full bg-accent-500 motion-safe:animate-pulse" />}
            </span>
            <span className={done ? 'text-mist' : 'font-semibold text-white'}>{step}</span>
          </li>
        );
      })}
    </ol>
  );
}

function ShieldIllustration() {
  const { t } = useI18n();
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-brand-500/25 blur-xl" aria-hidden />
        <IconTile size="lg" className="relative">
          <LockKeyhole strokeWidth={1.6} aria-hidden />
        </IconTile>
      </div>
      <span className="inline-flex items-center gap-2 rounded-full border border-accent-500/35 bg-accent-500/10 px-3 py-1.5 text-xs font-semibold text-accent-300">
        <KeyRound className="h-3.5 w-3.5" aria-hidden />
        <span className="line-through decoration-accent-400/70">••••••</span>
        {t.home.why.noPassword}
      </span>
    </div>
  );
}

export function WhyDigiOne() {
  const { t } = useI18n();
  const why = t.home.why;
  return (
    <Section labelledBy="why-title">
      <Container>
        <SectionHeader id="why-title" eyebrow={why.eyebrow} title={why.title} text={why.text} />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Tile title={why.convenience.title} text={why.convenience.text} className="md:col-span-2">
            <ConvergeIllustration />
          </Tile>
          <Tile title={why.online.title} text={why.online.text}>
            <DevicesIllustration />
          </Tile>
          <Tile title={why.personal.title} text={why.personal.text} className="lg:row-span-2">
            <ChatIllustration />
          </Tile>
          <Tile title={why.time.title} text={why.time.text}>
            <ChecklistIllustration />
          </Tile>
          <Tile title={why.confidential.title} text={why.confidential.text}>
            <ShieldIllustration />
          </Tile>
          <Tile title={why.professional.title} text={why.professional.text}>
            <div className="flex h-full items-center">
              <IconTile size="lg" tone="accent">
                <BadgeCheck strokeWidth={1.6} aria-hidden />
              </IconTile>
            </div>
          </Tile>
        </div>
      </Container>
    </Section>
  );
}
