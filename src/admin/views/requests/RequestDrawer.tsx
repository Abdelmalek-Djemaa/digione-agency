import { useId, useState, type ReactNode } from 'react';
import { Copy, Mail, MessageCircle, Phone, SearchX, Trash2, X } from 'lucide-react';
import { REQUEST_STATUSES, requestReference, type RequestRecord, type RequestStatus } from '../../../lib/backend/types';
import { callHref, copyText, mailHref, phoneNeedsCountryCheck, whatsappHref } from '../../lib/contact-links';
import { errorMessage, reportError } from '../../lib/errors';
import { formatDateTime, formatWilaya } from '../../lib/format';
import { CONTACT_METHOD_LABEL, LANG_NAME, SOURCE_LABEL, STATUS_LABEL } from '../../lib/labels';
import { useAdminData } from '../../state/data';
import { useLabels } from '../../state/labels';
import { useSession } from '../../state/session';
import { StatusBadge } from '../../ui/Badge';
import { Button, buttonClass } from '../../ui/Button';
import { ConfirmDialog } from '../../ui/ConfirmDialog';
import { Callout, Select } from '../../ui/form';
import { EmptyState, Skeleton } from '../../ui/layout';
import { Modal } from '../../ui/Modal';
import { useToast } from '../../ui/Toast';
import { AttachmentLink } from './AttachmentLink';
import { NotesEditor } from './NotesEditor';

/** Side panel with every detail of a request; `id` comes from the URL (?id=…). */
export function RequestDrawer({ id, onClose }: { id: string | null; onClose: () => void }) {
  const titleId = useId();
  const { requests } = useAdminData();
  const [notesDirty, setNotesDirty] = useState(false);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [deletedId, setDeletedId] = useState<string | null>(null);
  const record = id ? (requests?.find((item) => item.id === id) ?? null) : null;

  const requestClose = () => {
    if (notesDirty) setConfirmDiscard(true);
    else onClose();
  };

  return (
    <Modal open={id !== null} onClose={requestClose} labelledBy={titleId} variant="drawer">
      {record ? (
        <RequestDetail
          key={record.id}
          record={record}
          titleId={titleId}
          onClose={requestClose}
          onDeleted={() => {
            setDeletedId(record.id);
            onClose();
          }}
          onNotesDirtyChange={setNotesDirty}
        />
      ) : (
        <DrawerPlaceholder
          titleId={titleId}
          onClose={onClose}
          state={requests === null ? 'loading' : id !== null && id === deletedId ? 'deleted' : 'missing'}
        />
      )}
      <ConfirmDialog
        open={confirmDiscard}
        title="Abandonner la note ?"
        confirmLabel="Abandonner la note"
        cancelLabel="Continuer l'édition"
        onConfirm={() => {
          setConfirmDiscard(false);
          setNotesDirty(false);
          onClose();
        }}
        onCancel={() => setConfirmDiscard(false)}
      >
        <p>La note interne que vous avez saisie n'a pas été enregistrée.</p>
      </ConfirmDialog>
    </Modal>
  );
}

function DrawerPlaceholder({
  titleId,
  onClose,
  state,
}: {
  titleId: string;
  onClose: () => void;
  state: 'loading' | 'missing' | 'deleted';
}) {
  return (
    <>
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
        <h2 id={titleId} className="text-base font-semibold text-white">
          {state === 'loading' ? 'Chargement de la demande…' : state === 'deleted' ? 'Demande supprimée' : 'Demande introuvable'}
        </h2>
        <Button variant="ghost" size="icon-sm" onClick={onClose} aria-label="Fermer">
          <X className="size-4" aria-hidden="true" />
        </Button>
      </div>
      {state === 'loading' ? (
        <div className="space-y-4 p-6" role="status">
          <span className="sr-only">Chargement…</span>
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      ) : state === 'missing' ? (
        <EmptyState
          icon={SearchX}
          title="Cette demande n'existe pas ou plus"
          description="Elle a peut-être été supprimée, ou le lien est incomplet."
          action={
            <Button variant="secondary" onClick={onClose}>
              Retour à la liste
            </Button>
          }
        />
      ) : null}
    </>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line px-5 py-5 sm:px-6">
      <h3 className="mb-3 text-xs font-semibold tracking-wide text-muted uppercase">{title}</h3>
      {children}
    </section>
  );
}

function Detail({ label, children, wide = false }: { label: string; children: ReactNode; wide?: boolean }) {
  return (
    <div className={wide ? 'min-w-0 sm:col-span-2' : 'min-w-0'}>
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-0.5 text-sm break-words text-white">{children}</dd>
    </div>
  );
}

const linkClass = 'rounded text-brand-200 underline decoration-brand-400/40 underline-offset-2 hover:text-white';

function RequestDetail({
  record,
  titleId,
  onClose,
  onDeleted,
  onNotesDirtyChange,
}: {
  record: RequestRecord;
  titleId: string;
  onClose: () => void;
  onDeleted: () => void;
  onNotesDirtyChange: (dirty: boolean) => void;
}) {
  const { backend } = useSession();
  const { patchRequest, removeRequest } = useAdminData();
  const labels = useLabels();
  const toast = useToast();
  const [savingStatus, setSavingStatus] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const statusSelectId = useId();

  const reference = requestReference(record.id);
  const whatsapp = whatsappHref(record);
  const mail = mailHref(record);

  const changeStatus = async (next: RequestStatus) => {
    if (next === record.status || savingStatus) return;
    const previous = { status: record.status, updated_at: record.updated_at };
    patchRequest(record.id, { status: next, updated_at: new Date().toISOString() });
    setSavingStatus(true);
    try {
      await backend.updateRequest(record.id, { status: next });
      toast.success(`Statut mis à jour : ${STATUS_LABEL[next]}.`);
    } catch (error) {
      reportError(error);
      patchRequest(record.id, previous);
      toast.error(errorMessage(error));
    } finally {
      setSavingStatus(false);
    }
  };

  const copyReference = async () => {
    if (await copyText(reference)) toast.success(`Référence ${reference} copiée.`);
    else toast.error(`Copie impossible. Référence : ${reference}`);
  };

  const remove = async () => {
    setDeleting(true);
    try {
      await backend.deleteRequest(record.id);
      toast.success(`Demande ${reference} supprimée.`);
      setConfirmDelete(false);
      onDeleted();
      removeRequest(record.id);
    } catch (error) {
      reportError(error);
      toast.error(errorMessage(error));
      setDeleting(false);
    }
  };

  return (
    <>
      <div className="flex items-start gap-3 px-5 pt-5 pb-4 sm:px-6">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-semibold tracking-wider text-brand-200">{reference}</span>
            <StatusBadge status={record.status} />
          </div>
          <h2 id={titleId} className="mt-1.5 text-lg leading-snug font-bold break-words text-white" dir="auto">
            {record.full_name}
          </h2>
          <p className="mt-0.5 text-xs text-muted">
            {SOURCE_LABEL[record.source]} · reçue le {formatDateTime(record.created_at)}
          </p>
        </div>
        <Button variant="ghost" size="icon-sm" onClick={onClose} aria-label="Fermer" className="-mr-1.5">
          <X className="size-4" aria-hidden="true" />
        </Button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-[env(safe-area-inset-bottom)]">
        {/* Quick actions */}
        <div className="grid grid-cols-2 gap-2 px-5 pb-5 sm:grid-cols-4 sm:px-6">
          {whatsapp ? (
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={buttonClass('whatsapp', 'md', 'w-full')}>
              <MessageCircle className="size-4" aria-hidden="true" />
              WhatsApp
            </a>
          ) : (
            <Button variant="secondary" disabled className="w-full" icon={MessageCircle} title="Numéro inutilisable pour WhatsApp">
              WhatsApp
            </Button>
          )}
          <a href={callHref(record)} className={buttonClass('secondary', 'md', 'w-full')}>
            <Phone className="size-4" aria-hidden="true" />
            Appeler
          </a>
          {mail ? (
            <a href={mail} className={buttonClass('secondary', 'md', 'w-full')}>
              <Mail className="size-4" aria-hidden="true" />
              E-mail
            </a>
          ) : null}
          <Button variant="secondary" icon={Copy} onClick={() => void copyReference()} className="w-full">
            Copier la réf.
          </Button>
        </div>
        {phoneNeedsCountryCheck(record) && (
          <div className="px-5 pb-5 sm:px-6">
            <Callout tone="warning">
              Client à l'étranger avec un numéro sans indicatif : le lien WhatsApp suppose un numéro algérien (+213).
              Vérifiez l'indicatif du pays.
            </Callout>
          </div>
        )}

        <Section title="Suivi">
          <label htmlFor={statusSelectId} className="mb-1.5 block text-sm font-medium text-white">
            Statut
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Select
              id={statusSelectId}
              value={record.status}
              disabled={savingStatus}
              onChange={(event) => {
                const next = event.target.value;
                if ((REQUEST_STATUSES as readonly string[]).includes(next)) void changeStatus(next as RequestStatus);
              }}
              wrapperClassName="flex-1"
            >
              {REQUEST_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {STATUS_LABEL[status]}
                </option>
              ))}
            </Select>
            {record.status === 'new' && (
              <Button variant="secondary" onClick={() => void changeStatus('contacted')} disabled={savingStatus}>
                Marquer comme contacté
              </Button>
            )}
          </div>
          <p className="mt-2 text-xs text-muted">Dernière mise à jour : {formatDateTime(record.updated_at)}</p>
        </Section>

        <Section title="Client">
          <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
            <Detail label="Nom complet">
              <span dir="auto">{record.full_name}</span>
            </Detail>
            <Detail label="Téléphone">
              <a href={callHref(record)} className={linkClass} dir="ltr">
                {record.phone}
              </a>
            </Detail>
            <Detail label="E-mail">
              {record.email ? (
                <a href={mail ?? `mailto:${record.email}`} className={linkClass}>
                  {record.email}
                </a>
              ) : (
                <span className="text-muted">Non renseigné</span>
              )}
            </Detail>
            <Detail label="Wilaya">{formatWilaya(record.wilaya)}</Detail>
            <Detail label="Contact préféré">{CONTACT_METHOD_LABEL[record.contact_method] ?? record.contact_method}</Detail>
            <Detail label="Langue utilisée sur le site">
              {LANG_NAME[record.lang] ?? record.lang} ({record.lang.toUpperCase()})
            </Detail>
          </dl>
        </Section>

        <Section title="Demande">
          <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
            <Detail label="Source">{SOURCE_LABEL[record.source] ?? record.source}</Detail>
            {record.category && <Detail label="Domaine">{labels.category(record.category)}</Detail>}
            {record.service && (
              <Detail label="Service" wide={!record.category}>
                {labels.service(record.service)}
              </Detail>
            )}
            {record.subject && (
              <Detail label="Objet" wide>
                <span dir="auto">{record.subject}</span>
              </Detail>
            )}
          </dl>
          <p className="mt-4 mb-1.5 text-xs text-muted">Message</p>
          <div
            className="rounded-xl border border-line bg-night-2/60 p-4 text-sm leading-relaxed break-words whitespace-pre-wrap text-white"
            dir="auto"
          >
            {record.message}
          </div>
          {record.attachment_path && (
            <div className="mt-4">
              <p className="mb-1.5 text-xs text-muted">Pièce jointe</p>
              <AttachmentLink path={record.attachment_path} name={record.attachment_name} />
            </div>
          )}
        </Section>

        <Section title="Notes de l'équipe">
          <NotesEditor key={record.id} record={record} onDirtyChange={onNotesDirtyChange} />
        </Section>

        <Section title="Zone sensible">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-muted">
              La suppression est définitive (demande et pièce jointe). Utile pour répondre à une demande d'effacement.
            </p>
            <Button variant="danger-soft" icon={Trash2} onClick={() => setConfirmDelete(true)} className="shrink-0">
              Supprimer
            </Button>
          </div>
        </Section>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        title="Supprimer cette demande ?"
        confirmLabel="Supprimer définitivement"
        busy={deleting}
        onConfirm={() => void remove()}
        onCancel={() => setConfirmDelete(false)}
      >
        <p>
          La demande <span className="font-mono text-white">{reference}</span> de{' '}
          <span className="font-medium text-white" dir="auto">
            {record.full_name}
          </span>{' '}
          sera supprimée définitivement{record.attachment_path ? ', ainsi que sa pièce jointe' : ''}.
        </p>
        <p>Cette action est irréversible.</p>
      </ConfirmDialog>
    </>
  );
}
