import { useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router';
import { Inbox, RefreshCw, Search, SearchX, X } from 'lucide-react';
import { REQUEST_STATUSES, type RequestStatus } from '../../../lib/backend/types';
import { formatNumber, plural } from '../../lib/format';
import { SOURCE_LABEL, STATUS_LABEL, STATUS_STYLE } from '../../lib/labels';
import {
  isDrawerState, parseSourceFilter, parseStatusFilter, useUpdateParams, type SourceFilter, type StatusFilter,
} from '../../lib/navigation';
import { matchesRequestSearch, requestSearchText } from '../../lib/request-filter';
import { useAdminData } from '../../state/data';
import { Button } from '../../ui/Button';
import { cx } from '../../ui/cx';
import { Input, Select } from '../../ui/form';
import { EmptyState, ErrorState, PageHeader, SkeletonList } from '../../ui/layout';
import { RequestDrawer } from './RequestDrawer';
import { RequestList } from './RequestList';

const PAGE_SIZE = 40;

const STATUS_TABS: ReadonlyArray<{ id: StatusFilter; label: string }> = [
  { id: 'all', label: 'Toutes' },
  ...REQUEST_STATUSES.map((status) => ({ id: status, label: STATUS_LABEL[status] })),
];

export function RequestsView() {
  const [params] = useSearchParams();
  const updateParams = useUpdateParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { requests, requestsError, requestsLoading, refreshRequests } = useAdminData();

  const status = parseStatusFilter(params.get('status'));
  const source = parseSourceFilter(params.get('source'));
  const selectedId = params.get('id');
  const [search, setSearch] = useState('');
  const query = useDeferredValue(search);
  const [limit, setLimit] = useState(PAGE_SIZE);

  // Search text is computed once per list, not on every keystroke.
  const indexed = useMemo(
    () => (requests ?? []).map((record) => ({ record, text: requestSearchText(record) })),
    [requests],
  );

  const matching = useMemo(
    () =>
      indexed
        .filter(({ record, text }) => (source === 'all' || record.source === source) && matchesRequestSearch(record, text, query))
        .map(({ record }) => record),
    [indexed, source, query],
  );

  const statusCounts = useMemo(() => {
    const counts = Object.fromEntries(REQUEST_STATUSES.map((s) => [s, 0])) as Record<RequestStatus, number>;
    for (const record of matching) counts[record.status] += 1;
    return { ...counts, all: matching.length } satisfies Record<StatusFilter, number>;
  }, [matching]);

  const visible = useMemo(
    () => (status === 'all' ? matching : matching.filter((record) => record.status === status)),
    [matching, status],
  );

  useEffect(() => {
    setLimit(PAGE_SIZE);
  }, [status, source, query]);

  const hrefFor = useCallback(
    (id: string) => {
      const next = new URLSearchParams(params);
      next.set('id', id);
      return `?${next.toString()}`;
    },
    [params],
  );

  const closeDrawer = useCallback(() => {
    // Opened from the list: going back keeps the history clean (and matches the phone's back button).
    if (isDrawerState(location.state)) navigate(-1);
    else updateParams({ id: null }, { replace: true });
  }, [location.state, navigate, updateParams]);

  const setStatus = (next: StatusFilter) => updateParams({ status: next === 'all' ? null : next }, { replace: true });
  const setSource = (next: SourceFilter) => updateParams({ source: next === 'all' ? null : next }, { replace: true });
  const filtersActive = status !== 'all' || source !== 'all' || search.trim() !== '';

  const resetFilters = () => {
    setSearch('');
    updateParams({ status: null, source: null }, { replace: true });
  };

  let content;
  if (requests === null) {
    content =
      requestsError && !requestsLoading ? (
        <ErrorState error={requestsError} onRetry={() => void refreshRequests()} />
      ) : (
        <SkeletonList rows={6} />
      );
  } else if (requests.length === 0) {
    content = (
      <div className="rounded-2xl border border-line bg-panel">
        <EmptyState
          icon={Inbox}
          title="Aucune demande pour le moment"
          description="Les demandes envoyées depuis le formulaire de demande et le formulaire de contact du site apparaîtront ici."
        />
      </div>
    );
  } else if (visible.length === 0) {
    content = (
      <div className="rounded-2xl border border-line bg-panel">
        <EmptyState
          icon={SearchX}
          title="Aucune demande ne correspond"
          description="Modifiez la recherche ou les filtres."
          action={
            filtersActive && (
              <Button variant="secondary" onClick={resetFilters}>
                Réinitialiser les filtres
              </Button>
            )
          }
        />
      </div>
    );
  } else {
    content = (
      <>
        <RequestList records={visible.slice(0, limit)} hrefFor={hrefFor} selectedId={selectedId} />
        {visible.length > limit && (
          <div className="mt-4 flex justify-center">
            <Button variant="secondary" onClick={() => setLimit((value) => value + PAGE_SIZE)}>
              Afficher plus ({formatNumber(visible.length - limit)} restantes)
            </Button>
          </div>
        )}
      </>
    );
  }

  return (
    <>
      <PageHeader
        title="Demandes"
        description="Demandes de service et messages reçus via le site. Ouvrez une demande pour contacter le client et suivre son traitement."
        actions={
          <Button
            variant="secondary"
            size="sm"
            icon={RefreshCw}
            loading={requestsLoading && requests !== null}
            onClick={() => void refreshRequests({ manual: true })}
          >
            Actualiser
          </Button>
        }
      />

      {/* Status filter */}
      <div className="scrollbar-none -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <div role="group" aria-label="Filtrer par statut" className="flex w-max gap-1.5 sm:w-auto sm:flex-wrap">
          {STATUS_TABS.map((tab) => {
            const active = status === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setStatus(tab.id)}
                className={cx(
                  'inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-sm font-medium whitespace-nowrap transition-colors',
                  active
                    ? 'border-brand-400/50 bg-brand-500/15 text-white'
                    : 'border-line bg-panel text-muted hover:border-line-strong hover:text-white',
                )}
              >
                {tab.id !== 'all' && (
                  <span className={cx('size-2 rounded-full', STATUS_STYLE[tab.id].dot)} aria-hidden="true" />
                )}
                {tab.label}
                <span
                  className={cx(
                    'rounded-full px-1.5 text-xs tabular-nums',
                    active ? 'bg-brand-500/30 text-white' : 'bg-white/[0.06] text-muted',
                  )}
                >
                  {requests === null ? '…' : formatNumber(statusCounts[tab.id])}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search and source */}
      <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
        <div className="relative min-w-0 flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Escape' && search) {
                event.preventDefault();
                setSearch('');
              }
            }}
            placeholder="Nom, téléphone, e-mail, message ou référence DG-…"
            aria-label="Rechercher une demande"
            enterKeyHint="search"
            autoComplete="off"
            spellCheck={false}
            className="pr-10 pl-10 [&::-webkit-search-cancel-button]:appearance-none"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              className="absolute top-1/2 right-2 flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted hover:bg-white/[0.06] hover:text-white"
              aria-label="Effacer la recherche"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>
        <Select
          value={source}
          onChange={(event) => setSource(parseSourceFilter(event.target.value))}
          aria-label="Filtrer par source"
          wrapperClassName="sm:w-64"
        >
          <option value="all">Toutes les sources</option>
          <option value="request_form">{SOURCE_LABEL.request_form}</option>
          <option value="contact_form">{SOURCE_LABEL.contact_form}</option>
        </Select>
      </div>

      {requests !== null && requests.length > 0 && (
        <p className="mt-4 mb-3 text-sm text-muted" aria-live="polite">
          {plural(visible.length, 'demande')}
          {filtersActive && ` sur ${formatNumber(requests.length)}`}
        </p>
      )}
      <div className={requests !== null && requests.length > 0 ? '' : 'mt-4'}>{content}</div>

      <RequestDrawer id={selectedId} onClose={closeDrawer} />
    </>
  );
}
