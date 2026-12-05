import { useId, useRef, useState, type ChangeEvent, type DragEvent, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { ChevronDown, CircleAlert, FileUp, Paperclip, X } from 'lucide-react';
import { cn } from '../../lib/cn';

const control =
  'w-full rounded-xl border bg-night-2/70 text-[0.95rem] text-white placeholder:text-muted/60 transition duration-150 focus:outline-none focus:ring-4 disabled:opacity-60';
const stateOk = 'border-line-strong hover:border-white/25 focus:border-brand-400 focus:ring-brand-500/15';
const stateError = 'border-rose-400/70 focus:border-rose-400 focus:ring-rose-500/15';

export interface FieldRenderProps {
  id: string;
  'aria-invalid': boolean;
  'aria-describedby'?: string;
  'aria-required'?: boolean;
}

interface FieldProps {
  label: ReactNode;
  required?: boolean;
  optionalLabel?: string;
  hint?: ReactNode;
  error?: string | null;
  className?: string;
  children: (props: FieldRenderProps) => ReactNode;
}

/** Label + control + hint + error, wired together for assistive technologies. */
export function Field({ label, required, optionalLabel, hint, error, className, children }: FieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-baseline gap-2 text-sm font-semibold text-white">
        {label}
        {required ? (
          <span className="text-accent-400" aria-hidden>
            *
          </span>
        ) : (
          optionalLabel && <span className="text-xs font-normal text-muted">({optionalLabel})</span>
        )}
      </label>
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': describedBy, 'aria-required': required || undefined })}
      {error && (
        <p id={errorId} className="mt-2 flex items-start gap-1.5 text-sm text-rose-300">
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          {error}
        </p>
      )}
      {hint && (
        <p id={hintId} className="mt-2 text-xs leading-relaxed text-muted">
          {hint}
        </p>
      )}
    </div>
  );
}

export function TextInput({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(control, 'h-12 px-4', props['aria-invalid'] ? stateError : stateOk, className)} {...props} />;
}

export function TextArea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(control, 'min-h-36 resize-y px-4 py-3 leading-relaxed', props['aria-invalid'] ? stateError : stateOk, className)} {...props} />;
}

export function SelectInput({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select
        className={cn(control, 'h-12 cursor-pointer appearance-none pe-11 ps-4 [&>option]:bg-night-2', props['aria-invalid'] ? stateError : stateOk, className)}
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute end-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
    </div>
  );
}

export function Checkbox({ label, error, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: ReactNode; error?: string | null }) {
  const id = useId();
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          id={id}
          type="checkbox"
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded-md border-line-strong accent-brand-500"
          {...props}
        />
        <label htmlFor={id} className="text-sm leading-relaxed text-mist">
          {label}
        </label>
      </div>
      {error && (
        <p id={errorId} className="mt-2 flex items-start gap-1.5 text-sm text-rose-300">
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          {error}
        </p>
      )}
    </div>
  );
}

interface RadioCardsProps<T extends string> {
  name: string;
  legend: ReactNode;
  value: T;
  options: Array<{ value: T; label: string; icon?: ReactNode }>;
  onChange: (value: T) => void;
}

export function RadioCards<T extends string>({ name, legend, value, options, onChange }: RadioCardsProps<T>) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold text-white">{legend}</legend>
      <div className="grid gap-2 sm:grid-cols-3">
        {options.map((option) => {
          const checked = option.value === value;
          return (
            <label
              key={option.value}
              className={cn(
                'flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand-500/25',
                checked ? 'border-brand-400/70 bg-brand-500/12 text-white' : 'border-line-strong bg-night-2/60 text-mist hover:border-white/25',
              )}
            >
              <input type="radio" name={name} value={option.value} checked={checked} onChange={() => onChange(option.value)} className="sr-only" />
              <span className={cn('flex h-4 w-4 shrink-0 items-center justify-center rounded-full border', checked ? 'border-brand-400' : 'border-muted/60')} aria-hidden>
                {checked && <span className="h-2 w-2 rounded-full bg-brand-400" />}
              </span>
              {option.icon}
              {option.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

interface FileDropProps {
  label: ReactNode;
  hint: ReactNode;
  chooseLabel: string;
  dropLabel: string;
  removeLabel: string;
  optionalLabel?: string;
  accept: string;
  file: File | null;
  error?: string | null;
  onChange: (file: File | null) => void;
}

export function FileDrop({ label, hint, chooseLabel, dropLabel, removeLabel, optionalLabel, accept, file, error, onChange }: FileDropProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const pick = (event: ChangeEvent<HTMLInputElement>) => onChange(event.target.files?.[0] ?? null);
  const drop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    const dropped = event.dataTransfer.files?.[0];
    if (dropped) onChange(dropped);
  };
  const clear = () => {
    onChange(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div>
      <p className="mb-2 flex items-baseline gap-2 text-sm font-semibold text-white" id={`${id}-label`}>
        {label}
        {optionalLabel && <span className="text-xs font-normal text-muted">({optionalLabel})</span>}
      </p>
      {file ? (
        <div className="flex items-center gap-3 rounded-xl border border-brand-400/40 bg-brand-500/10 px-4 py-3">
          <Paperclip className="h-5 w-5 shrink-0 text-brand-300" aria-hidden />
          <span className="min-w-0 flex-1 truncate text-sm text-white" dir="auto">
            {file.name}
          </span>
          <span className="shrink-0 text-xs text-muted">{(file.size / 1024 / 1024).toFixed(1)} MB</span>
          <button type="button" onClick={clear} className="rounded-lg p-1.5 text-muted transition hover:bg-white/10 hover:text-white" aria-label={removeLabel}>
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>
      ) : (
        <div
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={drop}
          className={cn(
            'flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-4 py-6 text-center transition sm:flex-row sm:gap-3',
            dragging ? 'border-brand-400 bg-brand-500/10' : error ? 'border-rose-400/70' : 'border-line-strong bg-night-2/50 hover:border-white/30',
          )}
        >
          <FileUp className="h-6 w-6 text-brand-300" aria-hidden />
          <label htmlFor={id} className="cursor-pointer text-sm font-semibold text-brand-300 underline-offset-4 hover:text-brand-200 hover:underline">
            {chooseLabel}
          </label>
          <span className="hidden text-sm text-muted sm:inline">{dropLabel}</span>
          <input
            ref={inputRef}
            id={id}
            type="file"
            accept={accept}
            onChange={pick}
            className="sr-only"
            aria-labelledby={`${id}-label`}
            aria-describedby={`${id}-hint`}
            aria-invalid={Boolean(error)}
          />
        </div>
      )}
      {error && (
        <p className="mt-2 flex items-start gap-1.5 text-sm text-rose-300">
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          {error}
        </p>
      )}
      <p id={`${id}-hint`} className="mt-2 text-xs leading-relaxed text-muted">
        {hint}
      </p>
    </div>
  );
}
