import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8', className)}>{children}</div>;
}

export function Section({ id, className, children, labelledBy }: { id?: string; className?: string; children: ReactNode; labelledBy?: string }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn('relative py-20 sm:py-24 lg:py-28', className)}>
      {children}
    </section>
  );
}

/** Small uppercase label above section titles (letter-spacing is removed in Arabic). */
export function Eyebrow({ children, className, tone = 'brand' }: { children: ReactNode; className?: string; tone?: 'brand' | 'accent' }) {
  return (
    <p
      className={cn(
        'inline-flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.18em]',
        tone === 'brand' ? 'text-brand-300' : 'text-accent-400',
        className,
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', tone === 'brand' ? 'bg-accent-500' : 'bg-brand-400')} aria-hidden />
      {children}
    </p>
  );
}

interface SectionHeaderProps {
  id?: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  text?: ReactNode;
  align?: 'start' | 'center';
  className?: string;
  as?: 'h1' | 'h2';
  children?: ReactNode;
}

export function SectionHeader({ id, eyebrow, title, text, align = 'start', className, as: Heading = 'h2', children }: SectionHeaderProps) {
  return (
    <div className={cn('reveal max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Heading
        id={id}
        className={cn(
          'mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.6rem]',
          Heading === 'h1' && 'sm:text-5xl lg:text-[3.2rem]',
        )}
      >
        {title}
      </Heading>
      {text && <p className="mt-4 text-base text-muted sm:text-lg">{text}</p>}
      {children}
    </div>
  );
}

export function Badge({ children, className, tone = 'neutral' }: { children: ReactNode; className?: string; tone?: 'neutral' | 'brand' | 'accent' | 'success' }) {
  const tones = {
    neutral: 'border-line-strong bg-white/[0.04] text-mist',
    brand: 'border-brand-400/30 bg-brand-500/10 text-brand-200',
    accent: 'border-accent-500/35 bg-accent-500/10 text-accent-300',
    success: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  };
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold', tones[tone], className)}>
      {children}
    </span>
  );
}

/** Icon in a softly lit square tile. */
export function IconTile({ children, className, size = 'md', tone = 'brand' }: { children: ReactNode; className?: string; size?: 'sm' | 'md' | 'lg'; tone?: 'brand' | 'accent' }) {
  const sizes = { sm: 'h-9 w-9 rounded-lg [&_svg]:h-[18px] [&_svg]:w-[18px]', md: 'h-12 w-12 rounded-xl [&_svg]:h-6 [&_svg]:w-6', lg: 'h-16 w-16 rounded-2xl [&_svg]:h-8 [&_svg]:w-8' };
  return (
    <span
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center border text-white',
        tone === 'brand'
          ? 'border-brand-400/30 bg-[linear-gradient(145deg,rgb(36_107_254/0.32),rgb(36_107_254/0.08))] shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_10px_24px_-14px_rgb(36_107_254/0.9)]'
          : 'border-accent-500/30 bg-[linear-gradient(145deg,rgb(255_133_0/0.28),rgb(255_133_0/0.06))] shadow-[inset_0_1px_0_rgb(255_255_255/0.12)]',
        sizes[size],
        className,
      )}
    >
      {children}
    </span>
  );
}
