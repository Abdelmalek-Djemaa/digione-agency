import type { ComponentPropsWithRef } from 'react';
import { LoaderCircle, type LucideIcon } from 'lucide-react';
import { cx } from './cx';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'danger-soft' | 'whatsapp';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm';

const VARIANT: Record<ButtonVariant, string> = {
  primary: 'bg-brand-500 text-white shadow-[0_10px_24px_-12px_rgb(36_107_254/0.85)] hover:bg-brand-600',
  secondary: 'border border-line-strong bg-white/[0.04] text-white hover:border-white/25 hover:bg-white/[0.08]',
  ghost: 'text-mist hover:bg-white/[0.06] hover:text-white',
  danger: 'bg-rose-600 text-white hover:bg-rose-500',
  'danger-soft': 'border border-rose-500/30 bg-rose-500/10 text-rose-200 hover:border-rose-400/50 hover:bg-rose-500/20',
  whatsapp: 'bg-whatsapp text-night hover:bg-whatsapp-600',
};

const SIZE: Record<ButtonSize, string> = {
  sm: 'h-8 gap-1.5 rounded-lg px-3 text-xs',
  md: 'h-10 gap-2 rounded-xl px-4 text-sm',
  lg: 'h-12 gap-2 rounded-xl px-5 text-base',
  icon: 'size-10 rounded-xl',
  'icon-sm': 'size-8 rounded-lg',
};

/** Button styles, also usable on links (<a>, <Link>). */
export function buttonClass(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', extra?: string): string {
  return cx(
    'inline-flex shrink-0 items-center justify-center font-semibold whitespace-nowrap transition-colors select-none',
    'disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50',
    VARIANT[variant],
    SIZE[size],
    extra,
  );
}

interface ButtonProps extends ComponentPropsWithRef<'button'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Shows a spinner and disables the button. */
  loading?: boolean;
  icon?: LucideIcon;
}

export function Button({
  variant,
  size,
  loading = false,
  icon: Icon,
  className,
  children,
  disabled,
  type = 'button',
  ...rest
}: ButtonProps) {
  const iconClass = size === 'sm' || size === 'icon-sm' ? 'size-3.5' : 'size-4';
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClass(variant, size, className)}
      {...rest}
    >
      {loading ? (
        <LoaderCircle className={cx(iconClass, 'animate-spin')} aria-hidden="true" />
      ) : Icon ? (
        <Icon className={iconClass} aria-hidden="true" />
      ) : null}
      {children}
    </button>
  );
}

export function Spinner({ className, label = 'Chargement…' }: { className?: string; label?: string }) {
  return (
    <span role="status" className={cx('inline-flex items-center gap-2 text-muted', className)}>
      <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </span>
  );
}
