import { useCallback, useEffect, useMemo, useState } from 'react';
import { MessageSquareQuote, Pencil, Plus, Quote, Star, Trash2 } from 'lucide-react';
import type { Testimonial } from '../../../lib/backend/types';
import { errorMessage, reportError } from '../../lib/errors';
import { LANG_NAME } from '../../lib/labels';
import { byCreatedAtDesc } from '../../lib/request-filter';
import { useResource } from '../../lib/useResource';
import { nextSortOrder } from '../../lib/validation';
import { useAdminData } from '../../state/data';
import { useLabels } from '../../state/labels';
import { useSession } from '../../state/session';
import { Badge, PublishedBadge } from '../../ui/Badge';
import { Button } from '../../ui/Button';
import { ConfirmDialog } from '../../ui/ConfirmDialog';
import { Callout } from '../../ui/form';
import { EmptyState, ErrorState, PageHeader, SkeletonList } from '../../ui/layout';
import { useToast } from '../../ui/Toast';
import { TestimonialForm } from './TestimonialForm';

function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" role="img" aria-label={`Note : ${rating} sur 5`}>
      {[1, 2, 3, 4, 5].map((value) => (
        <Star
          key={value}
          className={value <= rating ? 'size-3.5 fill-amber-400 text-amber-400' : 'size-3.5 text-white/20'}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

const byOrder = (a: Testimonial, b: Testimonial) => a.sort_order - b.sort_order || byCreatedAtDesc(a, b);

export function TestimonialsView() {
  const { backend } = useSession();
  const { setCount } = useAdminData();
  const labels = useLabels();
  const toast = useToast();
  const fetcher = useCallback(() => backend.listTestimonials(), [backend]);
  const { data, error, loading, reload, setData } = useResource(fetcher);
  const [editing, setEditing] = useState<Testimonial | 'new' | null>(null);
  const [toDelete, setToDelete] = useState<Testimonial | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (data) setCount('testimonials', data.length);
  }, [data, setCount]);

  const items = useMemo(() => (data ? [...data].sort(byOrder) : []), [data]);
  const publishedCount = items.filter((item) => item.published).length;

  const onSaved = (saved: Testimonial, created: boolean) => {
    setData((previous) => {
      const list = previous ?? [];
      return created ? [saved, ...list] : list.map((item) => (item.id === saved.id ? saved : item));
    });
    setEditing(null);
    toast.success(created ? 'Témoignage ajouté.' : 'Témoignage enregistré.');
  };

  const remove = async () => {
    if (!toDelete) return;
    setDeleting(true);
    try {
      await backend.deleteTestimonial(toDelete.id);
      setData((previous) => previous?.filter((item) => item.id !== toDelete.id) ?? previous);
      toast.success('Témoignage supprimé.');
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
        title="Témoignages"
        description="Avis de clients affichés sur le site. Seuls les témoignages publiés sont visibles par les visiteurs."
        actions={
          <Button icon={Plus} onClick={() => setEditing('new')} disabled={!data}>
            Ajouter un témoignage
          </Button>
        }
      />

      <Callout tone="warning" className="mb-6" title="Publiez uniquement de vrais avis, avec l'accord du client." />

      {!data ? (
        error && !loading ? (
          <ErrorState error={error} onRetry={() => void reload()} />
        ) : (
          <SkeletonList rows={3} />
        )
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-line bg-panel">
          <EmptyState
            icon={MessageSquareQuote}
            title="Aucun témoignage"
            description="Ajoutez les avis que vos clients vous ont transmis (avec leur accord) pour les afficher sur le site."
            action={
              <Button icon={Plus} onClick={() => setEditing('new')}>
                Ajouter un témoignage
              </Button>
            }
          />
        </div>
      ) : (
        <>
          <p className="mb-3 text-sm text-muted">
            {items.length} témoignage{items.length > 1 ? 's' : ''} · {publishedCount} publié{publishedCount > 1 ? 's' : ''}
          </p>
          <ul className="grid gap-4 lg:grid-cols-2">
            {items.map((item) => (
              <li key={item.id} className="flex flex-col rounded-2xl border border-line bg-panel p-5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <PublishedBadge published={item.published} />
                  <Badge>{LANG_NAME[item.lang] ?? item.lang}</Badge>
                  {item.category && <Badge>{labels.category(item.category)}</Badge>}
                  <span className="ml-auto text-xs text-muted tabular-nums">Ordre {item.sort_order}</span>
                </div>
                <div className="mt-4 flex gap-3">
                  <Quote className="size-5 shrink-0 text-brand-400/70" aria-hidden="true" />
                  <blockquote
                    className="line-clamp-5 text-sm leading-relaxed whitespace-pre-line text-white"
                    dir="auto"
                    lang={item.lang}
                  >
                    {item.quote}
                  </blockquote>
                </div>
                <div className="mt-4 flex flex-wrap items-end justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white" dir="auto">
                      {item.author_name}
                    </p>
                    {item.author_context && (
                      <p className="truncate text-xs text-muted" dir="auto">
                        {item.author_context}
                      </p>
                    )}
                  </div>
                  {item.rating ? <Stars rating={item.rating} /> : null}
                </div>
                <div className="mt-4 flex gap-2 border-t border-line pt-4">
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
              </li>
            ))}
          </ul>
        </>
      )}

      {editing && (
        <TestimonialForm
          item={editing === 'new' ? null : editing}
          defaultSortOrder={nextSortOrder(items)}
          onClose={() => setEditing(null)}
          onSaved={onSaved}
        />
      )}

      <ConfirmDialog
        open={toDelete !== null}
        title="Supprimer ce témoignage ?"
        confirmLabel="Supprimer"
        busy={deleting}
        onConfirm={() => void remove()}
        onCancel={() => setToDelete(null)}
      >
        <p>
          Le témoignage de <span className="font-medium text-white">{toDelete?.author_name}</span> sera supprimé
          définitivement{toDelete?.published ? ' et retiré du site' : ''}.
        </p>
      </ConfirmDialog>
    </>
  );
}
