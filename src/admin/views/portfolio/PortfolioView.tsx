import { useCallback, useEffect, useMemo, useState } from 'react';
import { ExternalLink, ImageOff, Images, Pencil, Plus, Trash2 } from 'lucide-react';
import type { PortfolioItem } from '../../../lib/backend/types';
import { errorMessage, reportError } from '../../lib/errors';
import { byCreatedAtDesc } from '../../lib/request-filter';
import { useResource } from '../../lib/useResource';
import { nextSortOrder } from '../../lib/validation';
import { useAdminData } from '../../state/data';
import { useLabels } from '../../state/labels';
import { useSession } from '../../state/session';
import { Badge, PublishedBadge } from '../../ui/Badge';
import { Button } from '../../ui/Button';
import { ConfirmDialog } from '../../ui/ConfirmDialog';
import { EmptyState, ErrorState, PageHeader, Skeleton } from '../../ui/layout';
import { useToast } from '../../ui/Toast';
import { PortfolioForm } from './PortfolioForm';

const byOrder = (a: PortfolioItem, b: PortfolioItem) => a.sort_order - b.sort_order || byCreatedAtDesc(a, b);

export function PortfolioView() {
  const { backend } = useSession();
  const { setCount } = useAdminData();
  const labels = useLabels();
  const toast = useToast();
  const fetcher = useCallback(() => backend.listPortfolio(), [backend]);
  const { data, error, loading, reload, setData } = useResource(fetcher);
  const [editing, setEditing] = useState<PortfolioItem | 'new' | null>(null);
  const [toDelete, setToDelete] = useState<PortfolioItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (data) setCount('portfolio', data.length);
  }, [data, setCount]);

  const items = useMemo(() => (data ? [...data].sort(byOrder) : []), [data]);

  const onSaved = (saved: PortfolioItem, created: boolean) => {
    setData((previous) => {
      const list = previous ?? [];
      return created ? [saved, ...list] : list.map((item) => (item.id === saved.id ? saved : item));
    });
    setEditing(null);
    toast.success(created ? 'Réalisation ajoutée.' : 'Réalisation enregistrée.');
  };

  const remove = async () => {
    if (!toDelete) return;
    setDeleting(true);
    try {
      await backend.deletePortfolioItem(toDelete.id);
      setData((previous) => previous?.filter((item) => item.id !== toDelete.id) ?? previous);
      toast.success('Réalisation supprimée.');
      setToDelete(null);
    } catch (caught) {
      reportError(caught);
      toast.error(errorMessage(caught));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Réalisations"
        description="Exemples de travaux présentés sur le site (avec l'accord des clients concernés et sans données personnelles visibles)."
        actions={
          <Button icon={Plus} onClick={() => setEditing('new')} disabled={!data}>
            Ajouter une réalisation
          </Button>
        }
      />

      {!data ? (
        error && !loading ? (
          <ErrorState error={error} onRetry={() => void reload()} />
        ) : (
          <div role="status" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <span className="sr-only">Chargement…</span>
            {[0, 1, 2].map((index) => (
              <Skeleton key={index} className="h-72 rounded-2xl" />
            ))}
          </div>
        )
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-line bg-panel">
          <EmptyState
            icon={Images}
            title="Aucune réalisation"
            description="Ajoutez des exemples de logos, CV, sites ou documents réalisés pour montrer votre savoir-faire."
            action={
              <Button icon={Plus} onClick={() => setEditing('new')}>
                Ajouter une réalisation
              </Button>
            }
          />
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <li key={item.id} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-panel">
              <div className="relative aspect-[4/3] bg-night-2">
                {item.image_url ? (
                  <img src={item.image_url} alt="" loading="lazy" className="size-full object-cover" />
                ) : (
                  <div className="flex size-full items-center justify-center text-muted">
                    <ImageOff className="size-6" aria-hidden="true" />
                    <span className="sr-only">Sans image</span>
                  </div>
                )}
                <div className="absolute top-3 left-3">
                  <PublishedBadge published={item.published} />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge>{labels.category(item.category)}</Badge>
                  <span className="ml-auto text-xs text-muted tabular-nums">Ordre {item.sort_order}</span>
                </div>
                <h2 className="mt-2.5 line-clamp-2 text-sm font-semibold text-white">{item.title.fr || '(sans titre)'}</h2>
                {item.description.fr && <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">{item.description.fr}</p>}
                {item.project_url && (
                  <a
                    href={item.project_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex max-w-full items-center gap-1 self-start rounded text-xs text-brand-300 hover:text-brand-200"
                  >
                    <ExternalLink className="size-3 shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.project_url.replace(/^https?:\/\//, '')}</span>
                  </a>
                )}
                <div className="mt-auto flex gap-2 border-t border-line pt-3.5">
                  <Button variant="secondary" size="sm" icon={Pencil} onClick={() => setEditing(item)}>
                    Modifier
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={Trash2}
                    onClick={() => setToDelete(item)}
                    className="text-rose-300 hover:text-rose-200"
                  >
                    Supprimer
                  </Button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {editing && (
        <PortfolioForm
          item={editing === 'new' ? null : editing}
          defaultSortOrder={nextSortOrder(items)}
          onClose={() => setEditing(null)}
          onSaved={onSaved}
        />
      )}

      <ConfirmDialog
        open={toDelete !== null}
        title="Supprimer cette réalisation ?"
        confirmLabel="Supprimer"
        busy={deleting}
        onConfirm={() => void remove()}
        onCancel={() => setToDelete(null)}
      >
        <p>
          « <span className="font-medium text-white">{toDelete?.title.fr}</span> » sera supprimée définitivement, ainsi
          que son image{toDelete?.published ? ', et retirée du site' : ''}.
        </p>
      </ConfirmDialog>
    </>
  );
}
