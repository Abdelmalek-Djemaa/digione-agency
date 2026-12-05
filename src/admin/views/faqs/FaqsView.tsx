import { useCallback, useEffect, useMemo, useState } from 'react';
import { CircleHelp, Import, Pencil, Plus, Trash2 } from 'lucide-react';
import { FAQ_GROUPS, type FaqGroup, type FaqRecord } from '../../../lib/backend/types';
import { errorMessage, reportError } from '../../lib/errors';
import { FAQ_GROUP_LABEL } from '../../lib/labels';
import { buildDefaultFaqs } from '../../lib/locales';
import { useResource } from '../../lib/useResource';
import { nextSortOrder } from '../../lib/validation';
import { useAdminData } from '../../state/data';
import { useSession } from '../../state/session';
import { PublishedBadge } from '../../ui/Badge';
import { Button } from '../../ui/Button';
import { ConfirmDialog } from '../../ui/ConfirmDialog';
import { EmptyState, ErrorState, PageHeader, Panel, PanelHeader, SkeletonList } from '../../ui/layout';
import { useToast } from '../../ui/Toast';
import { FaqForm } from './FaqForm';

type Editing = { item: FaqRecord } | { group: FaqGroup } | null;

export function FaqsView() {
  const { backend } = useSession();
  const { setCount } = useAdminData();
  const toast = useToast();
  const fetcher = useCallback(() => backend.listFaqs(), [backend]);
  const { data, error, loading, reload, setData } = useResource(fetcher);
  const [editing, setEditing] = useState<Editing>(null);
  const [toDelete, setToDelete] = useState<FaqRecord | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [importing, setImporting] = useState<{ done: number; total: number } | null>(null);

  useEffect(() => {
    if (data) setCount('faqs', data.length);
  }, [data, setCount]);

  const groups = useMemo(() => {
    const sorted = [...(data ?? [])].sort((a, b) => a.sort_order - b.sort_order);
    return FAQ_GROUPS.map((group) => ({ group, items: sorted.filter((item) => item.faq_group === group) })).filter(
      ({ items }) => items.length > 0,
    );
  }, [data]);

  const onSaved = (saved: FaqRecord, created: boolean) => {
    setData((previous) => {
      const list = previous ?? [];
      return created ? [...list, saved] : list.map((item) => (item.id === saved.id ? saved : item));
    });
    setEditing(null);
    toast.success(created ? 'Question ajoutée.' : 'Question enregistrée.');
  };

  const remove = async () => {
    if (!toDelete) return;
    setDeleting(true);
    try {
      await backend.deleteFaq(toDelete.id);
      setData((previous) => previous?.filter((item) => item.id !== toDelete.id) ?? previous);
      toast.success('Question supprimée.');
      setToDelete(null);
    } catch (caught) {
      reportError(caught);
      toast.error(errorMessage(caught));
    } finally {
      setDeleting(false);
    }
  };

  const importDefaults = async () => {
    setImporting({ done: 0, total: 0 });
    let imported = 0;
    try {
      const defaults = await buildDefaultFaqs();
      if (defaults.length === 0) {
        toast.info('Aucune question par défaut trouvée dans les textes du site.');
        return;
      }
      const created: FaqRecord[] = [];
      for (const faq of defaults) {
        setImporting({ done: created.length, total: defaults.length });
        created.push(await backend.saveFaq(faq));
        imported = created.length;
      }
      setData((previous) => [...(previous ?? []), ...created]);
      toast.success(`${created.length} questions importées. Vous pouvez maintenant les modifier.`);
    } catch (caught) {
      reportError(caught);
      toast.error(
        imported > 0
          ? `Importation interrompue après ${imported} question(s) : ${errorMessage(caught)}`
          : errorMessage(caught),
      );
      if (imported > 0) void reload();
    } finally {
      setImporting(null);
    }
  };

  const total = data?.length ?? 0;

  return (
    <>
      <PageHeader
        title="FAQ"
        description="Questions fréquentes affichées sur la page FAQ, classées par rubrique."
        actions={
          <Button icon={Plus} onClick={() => setEditing({ group: 'general' })} disabled={!data || importing !== null}>
            Ajouter une question
          </Button>
        }
      />

      {!data ? (
        error && !loading ? (
          <ErrorState error={error} onRetry={() => void reload()} />
        ) : (
          <SkeletonList rows={4} />
        )
      ) : total === 0 ? (
        <div className="rounded-2xl border border-line bg-panel">
          <EmptyState
            icon={CircleHelp}
            title="Aucune question enregistrée"
            description="Tant que la liste est vide, le site affiche ses questions intégrées. Importez-les pour pouvoir les modifier ici, ou ajoutez vos propres questions."
            action={
              <>
                <Button icon={Import} onClick={() => void importDefaults()} loading={importing !== null}>
                  {importing && importing.total > 0
                    ? `Importation… ${importing.done}/${importing.total}`
                    : 'Importer les questions par défaut'}
                </Button>
                <Button
                  variant="secondary"
                  icon={Plus}
                  onClick={() => setEditing({ group: 'general' })}
                  disabled={importing !== null}
                >
                  Ajouter une question
                </Button>
              </>
            }
          />
        </div>
      ) : (
        <div className="space-y-5">
          {groups.map(({ group, items }) => (
            <Panel key={group}>
              <PanelHeader
                title={FAQ_GROUP_LABEL[group]}
                description={`${items.length} question${items.length > 1 ? 's' : ''}`}
                actions={
                  <Button variant="ghost" size="sm" icon={Plus} onClick={() => setEditing({ group })}>
                    Ajouter
                  </Button>
                }
              />
              <ul className="divide-y divide-line">
                {items.map((item) => (
                  <li key={item.id} className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-start sm:px-5">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <PublishedBadge published={item.published} />
                        <span className="text-xs text-muted tabular-nums">Ordre {item.sort_order}</span>
                      </div>
                      <p className="mt-2 text-sm font-semibold text-white">{item.question.fr || '(question sans texte)'}</p>
                      <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted">{item.answer.fr}</p>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <Button variant="secondary" size="sm" icon={Pencil} onClick={() => setEditing({ item })}>
                        Modifier
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => setToDelete(item)}
                        className="text-rose-300 hover:text-rose-200"
                        aria-label="Supprimer la question"
                        title="Supprimer"
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            </Panel>
          ))}
        </div>
      )}

      {editing && (
        <FaqForm
          item={'item' in editing ? editing.item : null}
          defaultGroup={'group' in editing ? editing.group : editing.item.faq_group}
          defaultSortOrder={nextSortOrder(data ?? [])}
          onClose={() => setEditing(null)}
          onSaved={onSaved}
        />
      )}

      <ConfirmDialog
        open={toDelete !== null}
        title="Supprimer cette question ?"
        confirmLabel="Supprimer"
        busy={deleting}
        onConfirm={() => void remove()}
        onCancel={() => setToDelete(null)}
      >
        <p>
          « <span className="font-medium text-white">{toDelete?.question.fr}</span> » sera supprimée définitivement dans
          les trois langues.
        </p>
      </ConfirmDialog>
    </>
  );
}
