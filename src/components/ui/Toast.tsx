import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { Info, X } from 'lucide-react';
import { Link } from 'react-router';

interface ToastAction {
  label: string;
  to: string;
}

interface ToastItem {
  id: number;
  message: string;
  action?: ToastAction;
}

type Notify = (message: string, action?: ToastAction) => void;

const ToastContext = createContext<Notify>(() => {});

export function useToast(): Notify {
  return useContext(ToastContext);
}

/** Minimal accessible toasts (polite live region), stacked at the bottom of the screen. */
export function ToastProvider({ children, closeLabel }: { children: ReactNode; closeLabel: string }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const nextId = useRef(1);
  const timers = useRef(new Map<number, ReturnType<typeof setTimeout>>());

  const dismiss = useCallback((id: number) => {
    setItems((current) => current.filter((item) => item.id !== id));
    clearTimeout(timers.current.get(id));
    timers.current.delete(id);
  }, []);

  const notify = useCallback<Notify>(
    (message, action) => {
      const id = nextId.current++;
      setItems((current) => [...current.filter((item) => item.message !== message), { id, message, action }].slice(-3));
      timers.current.set(id, setTimeout(() => dismiss(id), 6500));
    },
    [dismiss],
  );

  useEffect(() => {
    const map = timers.current;
    return () => map.forEach(clearTimeout);
  }, []);

  return (
    <ToastContext.Provider value={notify}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-[70] flex flex-col items-center gap-2 px-4 sm:bottom-6">
        {items.map((item) => (
          <div
            key={item.id}
            role="status"
            className="pointer-events-auto flex w-full max-w-md animate-slide-in items-start gap-3 rounded-2xl border border-line-strong bg-panel-2/95 p-4 text-sm text-mist shadow-2xl shadow-black/50 backdrop-blur"
          >
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" aria-hidden />
            <div className="flex-1">
              <p>{item.message}</p>
              {item.action && (
                <Link to={item.action.to} onClick={() => dismiss(item.id)} className="mt-2 inline-block font-semibold text-brand-300 hover:text-brand-200">
                  {item.action.label}
                </Link>
              )}
            </div>
            <button type="button" onClick={() => dismiss(item.id)} className="rounded-md p-1 text-muted hover:text-white" aria-label={closeLabel}>
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
