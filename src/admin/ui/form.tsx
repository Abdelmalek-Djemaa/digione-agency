import { useId, type ComponentPropsWithRef, type ReactNode } from 'react';
import { ChevronDown, CircleAlert, Info, TriangleAlert, type LucideIcon } from 'lucide-react';
import { cx } from './cx';

export const inputClass = cx(
  'block w-full rounded-xl border border-line-strong bg-night-2/80 px-3.5 py-2.5 text-sm text-white',
  'placeholder:text-muted/70 transition-colors hover:border-white/25',
  'focus:border-brand-400 focus:outline-hidden focus:ring-2 focus:ring-brand-500/35',
  'disabled:cursor-not-allowed disabled:opacity-60',
  'aria-[invalid=true]:border-rose-400/70 aria-[invalid=true]:focus:ring-rose-500/30',
);

/** Props a Field passes to its control so label, hint and error are wired for assistive tech. */
export interface FieldControlProps {
  id: string;
  'aria-invalid': true | undefined;
  'aria-describedby': string | undefined;
  'aria-required': true | undefined;
}

interface FieldProps {
  label: ReactNode;
  error?: string | null;
  hint?: ReactNode;
  required?: boolean;
  optional?: boolean;
  /** Shows "12/120" next to the label. */
  counter?: { value: number; max: number };
  /** Visually hides the label (it stays available to screen readers). */
  hideLabel?: boolean;
  className?: string;
  children: (control: FieldControlProps) => ReactNode;
}

export function Field({ label, error, hint, required, optional, counter, hideLabel, className, children }: FieldProps) {
  const id = useId();
  const errorId = error ? `${id}-error` : undefined;
  const hintId = hint ? `${id}-hint` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cx('min-w-0 space-y-1.5', className)}>
      <div className={cx('flex items-baseline justify-between gap-3', hideLabel && 'sr-only')}>
        <label htmlFor={id} className="text-sm font-medium text-white">
          {label}
          {required && (
            <span className="text-rose-300" aria-hidden="true">
              {' '}
              *
            </span>
          )}
          {optional && <span className="ml-1.5 text-xs font-normal text-muted">(facultatif)</span>}
        </label>
        {counter && (
          <span className={cx('text-xs tabular-nums', counter.value > counter.max ? 'text-rose-300' : 'text-muted')}>
            {counter.value}/{counter.max}
          </span>
        )}
      </div>
      {children({
        id,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': describedBy,
        'aria-required': required ? true : undefined,
      })}
      {error && (
        <p id={errorId} className="flex items-start gap-1.5 text-xs leading-relaxed text-rose-300">
          <CircleAlert className="mt-px size-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
      {hint && (
        <p id={hintId} className="text-xs leading-relaxed text-muted">
          {hint}
        </p>
      )}
    </div>
  );
}

export function Input({ className, ...props }: ComponentPropsWithRef<'input'>) {
  return <input className={cx(inputClass, className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentPropsWithRef<'textarea'>) {
  return <textarea className={cx(inputClass, 'min-h-28 resize-y leading-relaxed', className)} {...props} />;
}

interface SelectProps extends ComponentPropsWithRef<'select'> {
  wrapperClassName?: string;
}

export function Select({ className, wrapperClassName, children, ...props }: SelectProps) {
  return (
    <div className={cx('relative min-w-0', wrapperClassName)}>
      <select className={cx(inputClass, 'cursor-pointer appearance-none pr-10', className)} {...props}>
        {children}
      </select>
      <ChevronDown
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted"
        aria-hidden="true"
      />
    </div>
  );
}

type CalloutTone = 'info' | 'warning' | 'danger';

const CALLOUT: Record<CalloutTone, { box: string; icon: LucideIcon; iconClass: string }> = {
  info: { box: 'border-brand-400/25 bg-brand-500/[0.08] text-brand-100', icon: Info, iconClass: 'text-brand-300' },
  warning: { box: 'border-amber-400/25 bg-amber-500/[0.08] text-amber-100', icon: TriangleAlert, iconClass: 'text-amber-300' },
  danger: { box: 'border-rose-400/25 bg-rose-500/[0.08] text-rose-100', icon: CircleAlert, iconClass: 'text-rose-300' },
};

export function Callout({
  tone = 'info',
  title,
  children,
  className,
}: {
  tone?: CalloutTone;
  title?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  const style = CALLOUT[tone];
  const Icon = style.icon;
  return (
    <div className={cx('flex gap-3 rounded-xl border px-4 py-3 text-sm leading-relaxed', style.box, className)}>
      <Icon className={cx('mt-0.5 size-4 shrink-0', style.iconClass)} aria-hidden="true" />
      <div className="min-w-0 space-y-1">
        {title && <p className="font-semibold text-white">{title}</p>}
        {children && <div>{children}</div>}
      </div>
    </div>
  );
}
