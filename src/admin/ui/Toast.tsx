import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { CircleAlert, CircleCheck, Info, X, type LucideIcon } from 'lucide-react';
import { cx } from './cx';
import { usePortalNode } from './Portal';

type ToastTone = 'success' | 'error' | 'info';

interface ToastItem {
  id: number;
  tone: ToastTone;
  message: string;
}

export interface ToastApi {
  success: (message: string) => void;
  error: (message: string) => void;
  info: (message: string) => void;
}

const ToastContext = createContext<ToastApi | null>(null);

export function useToast(): ToastApi {
  const api = useContext(ToastContext);
  if (!api) throw new Error('useToast() must be used inside <ToastProvider>.');
  return api;
}

const TONE: Record<ToastTone, { icon: LucideIcon; box: string; iconClass: string }> = {
  success: { icon: CircleCheck, box: 'border-emerald-400/25', iconClass: 'text-emerald-300' },
  error: { icon: CircleAlert, box: 'border-rose-400/35', iconClass: 'text-rose-300' },
  info: { icon: Info, box: 'border-brand-400/30', iconClass: 'text-brand-300' },
};

let toastCounter = 0;

/** Must be rendered inside <PortalHost>. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const timers = useRef(new Map<number, ReturnType<typeof setTimeout>>());
  const host = usePortalNode();

  const dismiss = useCallback((id: number) => {
    setItems((previous) => previous.filter((item) => item.id !== id));
    const timer = timers.current.get(id);
    if (timer) clearTimeout(timer);
    timers.current.delete(id);
  }, []);

  const push = useCallback(
    (tone: ToastTone, message: string) => {
      const id = ++toastCounter;
      setItems((previous) => [...previous.slice(-3), { id, tone, message }]);
      timers.current.set(
        id,
        setTimeout(() => dismiss(id), tone === 'error' ? 7000 : 4000),
      );
    },
    [dismiss],
  );

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((timer) => clearTimeout(timer));
  }, []);

  const api = useMemo<ToastApi>(
    () => ({
      success: (message) => push('success', message),
      error: (message) => push('error', message),
      info: (message) => push('info', message),
    }),
    [push],
  );

  return (
    <ToastContext value={api}>
      {children}
      {host &&
        createPortal(
          <div
            role="region"
            aria-label="Notifications"
            aria-live="polite"
            className="pointer-events-none fixed inset-x-0 bottom-0 z-[70] flex flex-col items-center gap-2 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:inset-x-auto sm:right-0 sm:items-end sm:px-6 sm:pb-6"
          >
            {items.map((item) => {
              const tone = TONE[item.tone];
              const Icon = tone.icon;
              return (
                <div
                  key={item.id}
                  role={item.tone === 'error' ? 'alert' : undefined}
                  className={cx(
                    'pointer-events-auto flex w-full max-w-sm animate-slide-in items-start gap-3 rounded-xl border bg-panel-2/95 px-4 py-3 text-sm text-white shadow-[0_18px_40px_-16px_rgb(0_0_0/0.8)] backdrop-blur',
                    tone.box,
                  )}
                >
                  <Icon className={cx('mt-0.5 size-4 shrink-0', tone.iconClass)} aria-hidden="true" />
                  <p className="min-w-0 flex-1 leading-relaxed">{item.message}</p>
                  <button
                    type="button"
                    onClick={() => dismiss(item.id)}
                    className="-mr-1 rounded-md p-0.5 text-muted transition-colors hover:text-white"
                    aria-label="Fermer la notification"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>,
          host,
        )}
    </ToastContext>
  );
}
