/**
 * Accessible modal dialog and side drawer: focus is moved inside and trapped,
 * Escape closes the top-most one, the page behind does not scroll, and focus
 * returns to the element that opened it.
 */
import { useEffect, useRef, type ReactNode, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { Button } from './Button';
import { cx } from './cx';
import { usePortalNode } from './Portal';

// ───────────────────────── Shared state ─────────────────────────

const openModals: number[] = [];
let modalCounter = 0;
let scrollLocks = 0;
let savedOverflow = '';
let savedPaddingRight = '';

function lockScroll(): void {
  if (scrollLocks++ > 0) return;
  const root = document.documentElement;
  const scrollbar = window.innerWidth - root.clientWidth;
  savedOverflow = root.style.overflow;
  savedPaddingRight = document.body.style.paddingRight;
  root.style.overflow = 'hidden';
  if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
}

function unlockScroll(): void {
  if (--scrollLocks > 0) return;
  document.documentElement.style.overflow = savedOverflow;
  document.body.style.paddingRight = savedPaddingRight;
}

const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

function focusableIn(node: HTMLElement): HTMLElement[] {
  return Array.from(node.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.getClientRects().length > 0);
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// ───────────────────────── Modal ─────────────────────────

export interface ModalProps {
  open: boolean;
  /** Called on Escape, backdrop click and the close button. */
  onClose: () => void;
  /** Id of the element holding the dialog title. */
  labelledBy: string;
  describedBy?: string;
  variant?: 'dialog' | 'drawer';
  size?: 'sm' | 'md' | 'lg';
  role?: 'dialog' | 'alertdialog';
  /** Element focused on open; otherwise the first `[data-autofocus]` element, otherwise the panel. */
  initialFocus?: RefObject<HTMLElement | null>;
  children: ReactNode;
}

export function Modal(props: ModalProps) {
  const host = usePortalNode();
  if (!props.open || !host) return null;
  return createPortal(<ModalSurface {...props} />, host);
}

const SIZE_CLASS = { sm: 'sm:max-w-md', md: 'sm:max-w-xl', lg: 'sm:max-w-3xl' } as const;

function ModalSurface({
  onClose,
  labelledBy,
  describedBy,
  variant = 'dialog',
  size = 'md',
  role = 'dialog',
  initialFocus,
  children,
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    const id = ++modalCounter;
    openModals.push(id);
    const isTopMost = () => openModals[openModals.length - 1] === id;
    const panel = panelRef.current;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    lockScroll();

    const target = initialFocus?.current ?? panel?.querySelector<HTMLElement>('[data-autofocus]') ?? panel;
    target?.focus({ preventScroll: true });

    if (panel && typeof panel.animate === 'function' && !prefersReducedMotion()) {
      panel.animate(
        variant === 'drawer'
          ? [{ transform: 'translateX(48px)', opacity: 0 }, { transform: 'none', opacity: 1 }]
          : [{ transform: 'translateY(14px) scale(0.985)', opacity: 0 }, { transform: 'none', opacity: 1 }],
        { duration: 280, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      );
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (!isTopMost() || event.isComposing) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab' || !panel) return;
      const items = focusableIn(panel);
      if (items.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || active === panel)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    // Keeps focus inside the top-most dialog (e.g. after a click on the backdrop).
    const onFocusIn = (event: FocusEvent) => {
      if (!isTopMost() || !panel) return;
      if (event.target instanceof Node && !panel.contains(event.target)) panel.focus({ preventScroll: true });
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('focusin', onFocusIn);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('focusin', onFocusIn);
      const index = openModals.indexOf(id);
      if (index >= 0) openModals.splice(index, 1);
      unlockScroll();
      if (previouslyFocused?.isConnected) previouslyFocused.focus({ preventScroll: true });
    };
    // Runs once per opening (the latest onClose is read through a ref).
  }, []);

  const backdrop = (
    <div
      className="absolute inset-0 animate-fade-in bg-night/75 backdrop-blur-[2px]"
      onClick={() => onCloseRef.current()}
      aria-hidden="true"
    />
  );

  if (variant === 'drawer') {
    return (
      <div className="fixed inset-0 z-50">
        {backdrop}
        <div
          ref={panelRef}
          role={role}
          aria-modal="true"
          aria-labelledby={labelledBy}
          aria-describedby={describedBy}
          tabIndex={-1}
          className="absolute inset-y-0 right-0 flex w-full flex-col border-l border-line bg-night-2 shadow-[0_0_80px_-12px_rgb(0_0_0/0.85)] focus:outline-none sm:max-w-xl"
        >
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      {backdrop}
      <div
        ref={panelRef}
        role={role}
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        tabIndex={-1}
        className={cx(
          'relative flex max-h-[94dvh] w-full flex-col overflow-hidden rounded-t-2xl border border-line bg-panel shadow-2xl focus:outline-none',
          'sm:max-h-[calc(100dvh-3rem)] sm:rounded-2xl',
          SIZE_CLASS[size],
        )}
      >
        {children}
      </div>
    </div>
  );
}

// ───────────────────────── Building blocks ─────────────────────────

export function ModalHeader({
  titleId,
  title,
  description,
  onClose,
  children,
}: {
  titleId: string;
  title: ReactNode;
  description?: ReactNode;
  onClose: () => void;
  children?: ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 border-b border-line px-5 py-4 sm:px-6">
      <div className="min-w-0 flex-1">
        <h2 id={titleId} className="text-base font-semibold text-white">
          {title}
        </h2>
        {description && <div className="mt-0.5 text-sm text-muted">{description}</div>}
      </div>
      {children}
      <Button variant="ghost" size="icon-sm" onClick={onClose} aria-label="Fermer" className="-mr-1.5">
        <X className="size-4" aria-hidden="true" />
      </Button>
    </div>
  );
}

export function ModalBody({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx('min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6', className)}>{children}</div>;
}

export function ModalFooter({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cx(
        'flex flex-col-reverse gap-2 border-t border-line bg-night-2/50 px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-end sm:px-6 sm:pb-4',
        className,
      )}
    >
      {children}
    </div>
  );
}
