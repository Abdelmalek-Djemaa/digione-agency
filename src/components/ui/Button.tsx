import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Link } from 'react-router';
import { cn } from '../../lib/cn';

type Variant = 'primary' | 'accent' | 'secondary' | 'ghost' | 'whatsapp';
type Size = 'sm' | 'md' | 'lg';

const base =
  'group/btn relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold transition duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-55';

const variants: Record<Variant, string> = {
  primary:
    'bg-brand-500 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.22),0_8px_24px_-10px_rgb(36_107_254/0.8)] hover:bg-brand-400 hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_12px_30px_-10px_rgb(36_107_254/0.9)] active:bg-brand-600',
  accent:
    'bg-accent-500 text-night shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_8px_24px_-10px_rgb(255_133_0/0.75)] hover:bg-accent-400 active:bg-accent-600',
  secondary:
    'border border-line-strong bg-white/[0.04] text-white hover:border-brand-400/60 hover:bg-white/[0.08]',
  ghost: 'text-mist hover:bg-white/[0.06] hover:text-white',
  whatsapp:
    'bg-whatsapp text-[#06260f] shadow-[inset_0_1px_0_rgb(255_255_255/0.3),0_8px_24px_-12px_rgb(37_211_102/0.7)] hover:brightness-110 active:brightness-95',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-3.5 text-sm',
  md: 'h-11 px-5 text-[0.95rem]',
  lg: 'h-13 px-6 text-base sm:px-7',
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  /** Icon before the label. */
  icon?: ReactNode;
  /** Icon after the label (arrows are mirrored in RTL by the caller with `rtl:-scale-x-100`). */
  iconEnd?: ReactNode;
  className?: string;
  children?: ReactNode;
}

export function buttonClasses(variant: Variant = 'primary', size: Size = 'md', className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonProps = CommonProps & Omit<ComponentPropsWithoutRef<'button'>, keyof CommonProps>;

export function Button({ variant, size, icon, iconEnd, className, children, type = 'button', ...rest }: ButtonProps) {
  return (
    <button type={type} className={buttonClasses(variant, size, className)} {...rest}>
      {icon}
      {children}
      {iconEnd}
    </button>
  );
}

type LinkButtonProps = CommonProps & { to: string } & Omit<ComponentPropsWithoutRef<typeof Link>, keyof CommonProps | 'to'>;

export function LinkButton({ variant, size, icon, iconEnd, className, children, ...rest }: LinkButtonProps) {
  return (
    <Link className={buttonClasses(variant, size, className)} {...rest}>
      {icon}
      {children}
      {iconEnd}
    </Link>
  );
}

type AnchorButtonProps = CommonProps & Omit<ComponentPropsWithoutRef<'a'>, keyof CommonProps>;

export function AnchorButton({ variant, size, icon, iconEnd, className, children, ...rest }: AnchorButtonProps) {
  return (
    <a className={buttonClasses(variant, size, className)} {...rest}>
      {icon}
      {children}
      {iconEnd}
    </a>
  );
}
