import { useMemo } from 'react';
import { Link } from 'react-router';
import { ArrowRight, CalendarDays, ChevronRight, Inbox, Layers, RefreshCw, Sparkles } from 'lucide-react';
import { REQUEST_STATUSES, requestReference, type RequestStatus } from '../../lib/backend/types';
import { formatNumber, formatRelative, formatWilaya, plural } from '../lib/format';
import { STATUS_LABEL, STATUS_STYLE } from '../lib/labels';
import { viewHref } from '../lib/navigation';
import { useAdminData } from '../state/data';
import { useLabels } from '../state/labels';
import { Button, buttonClass } from '../ui/Button';
import { cx } from '../ui/cx';
import { EmptyState, ErrorState, PageHeader, Panel, PanelHeader, Skeleton } from '../ui/layout';

const WEEK_MS = 7 * 24 * 3600 * 1000;

export function DashboardView() {
  const { requests, requestsError, requestsLoading, refreshRequests } = useAdminData();
  const labels = useLabels();

  const stats = useMemo(() => {
    const byStatus = Object.fromEntries(REQUEST_STATUSES.map((status) => [status, 0])) as Record<RequestStatus, number>;
    let lastWeek = 0;
    const weekAgo = Date.now() - WEEK_MS;
    for (const request of requests ?? []) {
      byStatus[request.status] += 1;
      if (new Date(request.created_at).getTime() >= weekAgo) lastWeek += 1;
    }
    const latestNew = (requests ?? []).filter((request) => request.status === 'new').slice(0, 5);
    return { byStatus, lastWeek, total: requests?.length ?? 0, latestNew };
  }, [requests]);

  const refreshButton = (
    <Button
      variant="secondary"
      size="sm"
      icon={RefreshCw}
      loading={requestsLoading && requests !== null}
      onClick={() => void refreshRequests({ manual: true })}
    >
      Actualiser
    </Button>
  );

  if (requests === null) {
    return (
      <>
        <PageHeader title="Tableau de bord" description="Vue d'ensemble des demandes reçues sur le site." />
        {requestsError && !requestsLoading ? (
          <ErrorState error={requestsError} onRetry={() => void refreshRequests()} />
        ) : (
          <div role="status" className="space-y-6">
            <span className="sr-only">Chargement…</span>
            <div className="grid gap-4 md:grid-cols-3">
              {[0, 1, 2].map((index) => (
                <Skeleton key={index} className="h-32 rounded-2xl" />
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
              {REQUEST_STATUSES.map((status) => (
                <Skeleton key={status} className="h-20 rounded-2xl" />
              ))}
            </div>
            <Skeleton className="h-64 rounded-2xl" />
          </div>
        )}
      </>
    );
  }

  const newCount = stats.byStatus.new;

  return (
    <>
      <PageHeader
        title="Tableau de bord"
        description="Vue d'ensemble des demandes reçues sur le site."
        actions={refreshButton}
      />

      <div className="grid gap-4 md:grid-cols-3">
        <div
          className={cx(
            'relative overflow-hidden rounded-2xl border p-5 md:col-span-1',
            newCount > 0 ? 'border-brand-400/35 bg-linear-to-br from-brand-500/25 to-panel' : 'border-line bg-panel',
          )}
        >
          <div className="flex items-center gap-2 text-sm font-medium text-brand-100">
            <Sparkles className="size-4" aria-hidden="true" />
            Nouvelles demandes
          </div>
          <p className="mt-3 text-4xl font-bold tracking-tight text-white tabular-nums">{formatNumber(newCount)}</p>
          <p className="mt-1 text-sm text-mist">
            {newCount > 0 ? 'En attente d’une première prise de contact.' : 'Tout est à jour, aucune demande en attente.'}
          </p>
          {newCount > 0 && (
            <Link to={viewHref('requests', { status: 'new' })} className={buttonClass('primary', 'sm', 'mt-4')}>
              Traiter les demandes
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>
        <div className="rounded-2xl border border-line bg-panel p-5">
          <div className="flex items-center gap-2 text-sm font-medium text-muted">
            <CalendarDays className="size-4" aria-hidden="true" />7 derniers jours
          </div>
          <p className="mt-3 text-4xl font-bold tracking-tight text-white tabular-nums">{formatNumber(stats.lastWeek)}</p>
          <p className="mt-1 text-sm text-muted">{plural(stats.lastWeek, 'demande reçue', 'demandes reçues')}</p>
        </div>
        <div className="rounded-2xl border border-line bg-panel p-5">
          <div className="flex items-center gap-2 text-sm font-medium text-muted">
            <Layers className="size-4" aria-hidden="true" />
            Total
          </div>
          <p className="mt-3 text-4xl font-bold tracking-tight text-white tabular-nums">{formatNumber(stats.total)}</p>
          <p className="mt-1 text-sm text-muted">{plural(stats.total, 'demande enregistrée', 'demandes enregistrées')}</p>
        </div>
      </div>

      <h2 className="mt-8 mb-3 text-sm font-semibold tracking-wide text-muted uppercase">Par statut</h2>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {REQUEST_STATUSES.map((status) => (
          <li key={status}>
            <Link
              to={viewHref('requests', { status })}
              className={cx(
                'flex h-full flex-col rounded-2xl border border-line bg-panel p-4 transition-colors hover:bg-panel-2',
                STATUS_STYLE[status].card,
              )}
            >
              <span className="flex items-center gap-2 text-xs font-medium text-mist">
                <span className={cx('size-2 shrink-0 rounded-full', STATUS_STYLE[status].dot)} aria-hidden="true" />
                {STATUS_LABEL[status]}
              </span>
              <span className="mt-2 text-2xl font-bold text-white tabular-nums">{formatNumber(stats.byStatus[status])}</span>
            </Link>
          </li>
        ))}
      </ul>

      <Panel className="mt-8">
        <PanelHeader
          title="Dernières nouvelles demandes"
          description="Les 5 plus récentes, à contacter en priorité."
          actions={
            <Link
              to={viewHref('requests')}
              className="inline-flex items-center gap-1 rounded-md text-sm font-medium text-brand-300 hover:text-brand-200"
            >
              Toutes les demandes
              <ChevronRight className="size-4" aria-hidden="true" />
            </Link>
          }
        />
        {stats.latestNew.length === 0 ? (
          <EmptyState
            icon={Inbox}
            title="Aucune nouvelle demande"
            description="Les demandes envoyées depuis le site apparaîtront ici."
          />
        ) : (
          <ul className="divide-y divide-line">
            {stats.latestNew.map((request) => (
              <li key={request.id}>
                <Link
                  to={viewHref('requests', { status: 'new', id: request.id })}
                  className="flex items-center gap-4 px-4 py-3.5 transition-colors hover:bg-white/[0.03] sm:px-5"
                >
                  <span
                    className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-500/15 text-sm font-bold text-brand-100"
                    aria-hidden="true"
                  >
                    {request.full_name.trim().charAt(0).toUpperCase() || '?'}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold text-white" dir="auto">
                      {request.full_name}
                    </span>
                    <span className="block truncate text-xs text-muted">
                      {request.source === 'contact_form'
                        ? request.subject || 'Formulaire de contact'
                        : labels.service(request.service)}
                      {request.wilaya ? ` · ${formatWilaya(request.wilaya)}` : ''}
                    </span>
                    <span className="block text-xs text-muted sm:hidden">{formatRelative(request.created_at)}</span>
                  </span>
                  <span className="hidden shrink-0 text-right sm:block">
                    <span className="block font-mono text-xs text-mist">{requestReference(request.id)}</span>
                    <span className="block text-xs text-muted">{formatRelative(request.created_at)}</span>
                  </span>
                  <ChevronRight className="size-4 shrink-0 text-muted" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </>
  );
}
