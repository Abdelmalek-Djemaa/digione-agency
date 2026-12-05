import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import type { RequestRecord } from '../../../lib/backend/types';
import { LIMITS } from '../../lib/constants';
import { errorMessage, reportError } from '../../lib/errors';
import { tooLong } from '../../lib/validation';
import { useAdminData } from '../../state/data';
import { useSession } from '../../state/session';
import { Button } from '../../ui/Button';
import { Field, Textarea } from '../../ui/form';
import { useToast } from '../../ui/Toast';

/** Internal notes of a request (mount it with `key={record.id}`). */
export function NotesEditor({
  record,
  onDirtyChange,
}: {
  record: RequestRecord;
  onDirtyChange: (dirty: boolean) => void;
}) {
  const { backend } = useSession();
  const { patchRequest } = useAdminData();
  const toast = useToast();
  const saved = record.admin_notes ?? '';
  const [value, setValue] = useState(saved);
  const [saving, setSaving] = useState(false);
  const dirty = value.trim() !== saved.trim();
  const error = tooLong(value, LIMITS.adminNotes);

  useEffect(() => {
    onDirtyChange(dirty);
  }, [dirty, onDirtyChange]);

  useEffect(() => () => onDirtyChange(false), [onDirtyChange]);

  const save = async () => {
    if (!dirty || error || saving) return;
    const next = value.trim() || null;
    setSaving(true);
    try {
      await backend.updateRequest(record.id, { admin_notes: next });
      patchRequest(record.id, { admin_notes: next, updated_at: new Date().toISOString() });
      setValue(next ?? '');
      toast.success(next ? 'Note enregistrée.' : 'Note supprimée.');
    } catch (caught) {
      reportError(caught);
      toast.error(errorMessage(caught));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <Field
        label="Notes internes"
        hint="Visibles uniquement par l'équipe, jamais par le client. Ctrl + Entrée pour enregistrer."
        counter={{ value: value.length, max: LIMITS.adminNotes }}
        error={error}
      >
        {(control) => (
          <Textarea
            {...control}
            rows={4}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
                event.preventDefault();
                void save();
              }
            }}
            placeholder="Ex. : rappelé le 12/11, en attente du passeport scanné…"
            readOnly={saving}
            dir="auto"
          />
        )}
      </Field>
      <div className="mt-2.5 flex justify-end gap-2">
        {dirty && (
          <Button variant="ghost" size="sm" onClick={() => setValue(saved)} disabled={saving}>
            Annuler
          </Button>
        )}
        <Button size="sm" icon={Save} onClick={() => void save()} loading={saving} disabled={!dirty || Boolean(error)}>
          Enregistrer la note
        </Button>
      </div>
    </div>
  );
}
