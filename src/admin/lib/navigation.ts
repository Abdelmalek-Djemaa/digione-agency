/**
 * The admin is served from a single static page (/admin/index.html), so views
 * are selected with query parameters instead of nested paths:
 *   /admin/?view=requests&status=new&id=<uuid>
 * Search-only links ("?view=…") keep the current pathname, trailing slash included.
 */
import { useCallback } from 'react';
import { useSearchParams, type NavigateOptions } from 'react-router';
import { REQUEST_STATUSES, type RequestSource, type RequestStatus } from '../../lib/backend/types';

export const VIEWS = ['dashboard', 'requests', 'testimonials', 'portfolio', 'faqs', 'services', 'settings'] as const;
export type ViewId = (typeof VIEWS)[number];

export const VIEW_TITLE: Record<ViewId, string> = {
  dashboard: 'Tableau de bord',
  requests: 'Demandes',
  testimonials: 'Témoignages',
  portfolio: 'Réalisations',
  faqs: 'FAQ',
  services: 'Services',
  settings: 'Paramètres',
};

export function parseView(value: string | null): ViewId {
  return (VIEWS as readonly string[]).includes(value ?? '') ? (value as ViewId) : 'dashboard';
}

export type StatusFilter = RequestStatus | 'all';
export type SourceFilter = RequestSource | 'all';

export function parseStatusFilter(value: string | null): StatusFilter {
  return (REQUEST_STATUSES as readonly string[]).includes(value ?? '') ? (value as RequestStatus) : 'all';
}

export function parseSourceFilter(value: string | null): SourceFilter {
  return value === 'request_form' || value === 'contact_form' ? value : 'all';
}

/** "?view=requests&status=new" */
export function viewHref(view: ViewId, params: Record<string, string | null | undefined> = {}): string {
  const search = new URLSearchParams({ view });
  for (const [key, value] of Object.entries(params)) if (value) search.set(key, value);
  return `?${search.toString()}`;
}

/** Location state set when a request is opened from the list (closing then goes back in history). */
export interface DrawerState {
  fromList: true;
}

export function isDrawerState(state: unknown): state is DrawerState {
  return typeof state === 'object' && state !== null && (state as Partial<DrawerState>).fromList === true;
}

/** Updates some query parameters and keeps the others. `null` removes a parameter. */
export function useUpdateParams() {
  const [params, setParams] = useSearchParams();
  return useCallback(
    (patch: Record<string, string | null>, options?: NavigateOptions) => {
      const next = new URLSearchParams(params);
      for (const [key, value] of Object.entries(patch)) {
        if (value === null) next.delete(key);
        else next.set(key, value);
      }
      setParams(next, options);
    },
    [params, setParams],
  );
}
