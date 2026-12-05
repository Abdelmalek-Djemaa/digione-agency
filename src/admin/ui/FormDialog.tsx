import { useId, useState, type ReactNode, type RefObject } from 'react';
import { Save } from 'lucide-react';
import { Button } from './Button';
import { ConfirmDialog } from './ConfirmDialog';
import { Modal, ModalBody, ModalFooter, ModalHeader } from './Modal';

interface FormDialogProps {
  title: string;
  description?: ReactNode;
  /** Unsaved changes: closing asks for confirmation first. */
  dirty: boolean;
  saving: boolean;
  submitLabel?: string;
  size?: 'sm' | 'md' | 'lg';
  formRef?: RefObject<HTMLFormElement | null>;
  onSubmit: () => void;
  onClose: () => void;
  children: ReactNode;
}

/** Create / edit dialog: header, scrollable fields, Cancel + Save footer. Mount it only while editing. */
export function FormDialog({
  title,
  description,
  dirty,
  saving,
  submitLabel = 'Enregistrer',
  size = 'lg',
  formRef,
  onSubmit,
  onClose,
  children,
}: FormDialogProps) {
  const titleId = useId();
  const [confirmDiscard, setConfirmDiscard] = useState(false);

  const requestClose = () => {
    if (saving) return;
    if (dirty) setConfirmDiscard(true);
    else onClose();
  };

  return (
    <Modal open onClose={requestClose} labelledBy={titleId} size={size}>
      <form
        ref={formRef}
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          if (!saving) onSubmit();
        }}
        className="flex min-h-0 flex-1 flex-col"
      >
        <ModalHeader titleId={titleId} title={title} description={description} onClose={requestClose} />
        <ModalBody className="space-y-5">{children}</ModalBody>
        <ModalFooter>
          <Button variant="secondary" onClick={requestClose} disabled={saving}>
            Annuler
          </Button>
          <Button type="submit" icon={Save} loading={saving}>
            {submitLabel}
          </Button>
        </ModalFooter>
      </form>
      <ConfirmDialog
        open={confirmDiscard}
        title="Abandonner les modifications ?"
        confirmLabel="Abandonner"
        cancelLabel="Continuer l'édition"
        onConfirm={() => {
          setConfirmDiscard(false);
          onClose();
        }}
        onCancel={() => setConfirmDiscard(false)}
      >
        <p>Les modifications non enregistrées seront perdues.</p>
      </ConfirmDialog>
    </Modal>
  );
}

/** Moves focus to the first field flagged invalid (after React has rendered the errors). */
export function focusFirstInvalid(form: HTMLFormElement | null): void {
  requestAnimationFrame(() => {
    form?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  });
}
