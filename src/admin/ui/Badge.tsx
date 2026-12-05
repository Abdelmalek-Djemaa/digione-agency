import type { ReactNode } from 'react';
import type { RequestStatus } from '../../lib/backend/types';
import { STATUS_LABEL, STATUS_STYLE } from '../lib/labels';
import { cx } from './cx';

export type BadgeTone = 'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'muted';

const TONE: Record<BadgeTone, string> = {
  neutral: 'bg-white/[0.06] text-mist ring-white/10',
  brand: 'bg-brand-500/15 text-brand-200 ring-brand-400/30',
  success: 'bg-emerald-500/15 text-emerald-200 ring-emerald-400/25',
  warning: 'bg-amber-500/15 text-amber-200 ring-amber-400/25',
  danger: 'bg-rose-500/15 text-rose-200 ring-rose-400/25',
  muted: 'bg-slate-500/15 text-slate-300 ring-slate-400/20',
};

const BASE = 'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ring-1 ring-inset';

export function Badge({ tone = 'neutral', children, className }: { tone?: BadgeTone; children: ReactNode; className?: string }) {
  return <span className={cx(BASE, TONE[tone], className)}>{children}</span>;
}

export function StatusBadge({ status, className }: { status: RequestStatus; className?: string }) {
  const style = STATUS_STYLE[status];
  return (
    <span className={cx(BASE, style.badge, className)}>
      <span className={cx('size-1.5 rounded-full', style.dot)} aria-hidden="true" />
      {STATUS_LABEL[status]}
    </span>
  );
}

export function PublishedBadge({ published }: { published: boolean }) {
  return published ? <Badge tone="success">Publié</Badge> : <Badge tone="muted">Brouillon</Badge>;
}
