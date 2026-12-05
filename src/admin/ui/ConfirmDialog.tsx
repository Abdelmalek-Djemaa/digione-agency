import { useId, useRef, type ReactNode } from 'react';
import { TriangleAlert } from 'lucide-react';
import { Button } from './Button';
import { Modal, ModalFooter } from './Modal';

interface ConfirmDialogProps {
  open: boolean;
  title: ReactNode;
  children: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: 'danger' | 'primary';
  /** While true, the buttons are disabled and Escape does nothing. */
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/** Confirmation before a destructive or irreversible action. Focus starts on "Annuler". */
export function ConfirmDialog({
  open,
  title,
  children,
  confirmLabel = 'Confirmer',
  cancelLabel = 'Annuler',
  tone = 'danger',
  busy = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const titleId = useId();
  const descriptionId = useId();
  const cancelRef = useRef<HTMLButtonElement>(null);

  return (
    <Modal
      open={open}
      onClose={() => {
        if (!busy) onCancel();
      }}
      labelledBy={titleId}
      describedBy={descriptionId}
      role="alertdialog"
      size="sm"
      initialFocus={cancelRef}
    >
      <div className="flex gap-4 px-5 pt-6 pb-5 sm:px-6">
        <span
          className={
            tone === 'danger'
              ? 'flex size-10 shrink-0 items-center justify-center rounded-full bg-rose-500/15 text-rose-300'
              : 'flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-brand-300'
          }
          aria-hidden="true"
        >
          <TriangleAlert className="size-5" />
        </span>
        <div className="min-w-0">
          <h2 id={titleId} className="text-base font-semibold text-white">
            {title}
          </h2>
          <div id={descriptionId} className="mt-2 space-y-2 text-sm leading-relaxed text-mist">
            {children}
          </div>
        </div>
      </div>
      <ModalFooter>
        <Button ref={cancelRef} variant="secondary" onClick={onCancel} disabled={busy}>
          {cancelLabel}
        </Button>
        <Button variant={tone === 'danger' ? 'danger' : 'primary'} onClick={onConfirm} loading={busy}>
          {confirmLabel}
        </Button>
      </ModalFooter>
    </Modal>
  );
}
