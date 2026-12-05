import type { MouseEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import { ChevronRight, Paperclip } from 'lucide-react';
import { requestReference, type RequestRecord } from '../../../lib/backend/types';
import { formatListDate, formatWilaya } from '../../lib/format';
import type { DrawerState } from '../../lib/navigation';
import { useLabels } from '../../state/labels';
import { StatusBadge } from '../../ui/Badge';
import { cx } from '../../ui/cx';

const DRAWER_STATE: DrawerState = { fromList: true };

function subjectOf(record: RequestRecord, service: (id: string | null) => string): string {
  if (record.source === 'contact_form') return record.subject?.trim() || 'Formulaire de contact';
  return service(record.service);
}

export function RequestList({
  records,
  hrefFor,
  selectedId,
}: {
  records: RequestRecord[];
  hrefFor: (id: string) => string;
  selectedId: string | null;
}) {
  const labels = useLabels();
  const navigate = useNavigate();

  const onRowClick = (event: MouseEvent<HTMLTableRowElement>, id: string) => {
    // Links and buttons inside the row handle their own clicks.
    if ((event.target as HTMLElement).closest('a, button')) return;
    navigate(hrefFor(id), { state: DRAWER_STATE });
  };

  return (
    <>
      {/* Desktop: table */}
      <div className="hidden overflow-hidden rounded-2xl border border-line bg-panel lg:block">
        <table className="w-full table-fixed text-left text-sm">
          <thead className="border-b border-line bg-night-2/50 text-xs font-semibold tracking-wide text-muted uppercase">
            <tr>
              <th scope="col" className="w-36 px-4 py-3">
                Référence
              </th>
              <th scope="col" className="w-36 px-4 py-3">
                Reçue
              </th>
              <th scope="col" className="px-4 py-3">
                Client
              </th>
              <th scope="col" className="px-4 py-3">
                Service / objet
              </th>
              <th scope="col" className="w-40 px-4 py-3">
                Wilaya
              </th>
              <th scope="col" className="w-48 px-4 py-3">
                Statut
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {records.map((record) => {
              const { date, time } = formatListDate(record.created_at);
              const isNew = record.status === 'new';
              return (
                <tr
                  key={record.id}
                  onClick={(event) => onRowClick(event, record.id)}
                  className={cx(
                    'cursor-pointer transition-colors hover:bg-white/[0.03]',
                    record.id === selectedId && 'bg-brand-500/[0.07]',
                  )}
                >
                  <td className="px-4 py-3.5 align-top">
                    <Link
                      to={hrefFor(record.id)}
                      state={DRAWER_STATE}
                      className="rounded font-mono text-xs font-semibold text-brand-200 hover:text-white"
                    >
                      {requestReference(record.id)}
                    </Link>
                  </td>
                  <td className="px-4 py-3.5 align-top text-mist">
                    <span className="block">{date}</span>
                    <span className="block text-xs text-muted">{time}</span>
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    <span className={cx('flex items-center gap-2 truncate', isNew ? 'font-semibold text-white' : 'text-mist')}>
                      {isNew && <span className="size-1.5 shrink-0 rounded-full bg-brand-400" aria-hidden="true" />}
                      <span className="truncate" dir="auto">
                        {record.full_name}
                      </span>
                    </span>
                    <span className="block truncate text-xs text-muted" dir="ltr">
                      {record.phone}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 align-top text-mist">
                    <span className="flex items-center gap-1.5">
                      <span className="truncate" dir="auto">
                        {subjectOf(record, labels.service)}
                      </span>
                      {record.attachment_path && (
                        <Paperclip className="size-3.5 shrink-0 text-muted" role="img" aria-label="Pièce jointe" />
                      )}
                    </span>
                    {record.source === 'request_form' && record.category && (
                      <span className="block truncate text-xs text-muted">{labels.category(record.category)}</span>
                    )}
                  </td>
                  <td className="truncate px-4 py-3.5 align-top text-mist">{formatWilaya(record.wilaya)}</td>
                  <td className="px-4 py-3.5 align-top">
                    <StatusBadge status={record.status} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile and tablet: cards */}
      <ul className="space-y-2.5 lg:hidden">
        {records.map((record) => {
          const { date, time } = formatListDate(record.created_at);
          const isNew = record.status === 'new';
          return (
            <li key={record.id}>
              <Link
                to={hrefFor(record.id)}
                state={DRAWER_STATE}
                className={cx(
                  'flex items-start gap-3 rounded-2xl border bg-panel p-4 transition-colors active:bg-panel-2',
                  isNew ? 'border-brand-400/30' : 'border-line',
                )}
              >
                <span className="min-w-0 flex-1">
                  <span className="flex items-start justify-between gap-3">
                    <span
                      className={cx('truncate text-[0.95rem]', isNew ? 'font-semibold text-white' : 'font-medium text-mist')}
                      dir="auto"
                    >
                      {record.full_name}
                    </span>
                    <StatusBadge status={record.status} className="shrink-0" />
                  </span>
                  <span className="mt-1 flex items-center gap-1.5 text-sm text-mist">
                    <span className="truncate" dir="auto">
                      {subjectOf(record, labels.service)}
                    </span>
                    {record.attachment_path && (
                      <Paperclip className="size-3.5 shrink-0 text-muted" role="img" aria-label="Pièce jointe" />
                    )}
                  </span>
                  <span className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
                    <span className="font-mono font-semibold text-brand-200">{requestReference(record.id)}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {date} {time}
                    </span>
                    {record.wilaya && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{formatWilaya(record.wilaya)}</span>
                      </>
                    )}
                  </span>
                </span>
                <ChevronRight className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
