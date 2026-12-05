/**
 * Data shared by several views: the full request list (dashboard, requests,
 * sidebar badge) and the number of testimonials / portfolio items / FAQs.
 * The request list refreshes when the tab becomes visible again and every
 * two minutes while it is visible, so new requests show up on their own.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { RequestRecord } from '../../lib/backend/types';
import { errorMessage, reportError } from '../lib/errors';
import { useToast } from '../ui/Toast';
import { useSession } from './session';

const AUTO_REFRESH_MS = 120_000;
const REFRESH_ON_FOCUS_AFTER_MS = 30_000;

export interface ContentCounts {
  testimonials: number | null;
  portfolio: number | null;
  faqs: number | null;
}

interface AdminData {
  /** All requests, newest first; null until the first load succeeds. */
  requests: RequestRecord[] | null;
  requestsError: unknown;
  requestsLoading: boolean;
  /** `manual` shows an error toast when the refresh fails. */
  refreshRequests: (options?: { manual?: boolean }) => Promise<void>;
  /** Applies a change locally after it was saved (no reload needed). */
  patchRequest: (id: string, patch: Partial<RequestRecord>) => void;
  removeRequest: (id: string) => void;
  counts: ContentCounts;
  setCount: (kind: keyof ContentCounts, value: number) => void;
}

const AdminDataContext = createContext<AdminData | null>(null);

export function useAdminData(): AdminData {
  const data = useContext(AdminDataContext);
  if (!data) throw new Error('useAdminData() must be used inside <AdminDataProvider>.');
  return data;
}

export function AdminDataProvider({ children }: { children: ReactNode }) {
  const { backend } = useSession();
  const toast = useToast();
  const [requests, setRequests] = useState<RequestRecord[] | null>(null);
  const [requestsError, setRequestsError] = useState<unknown>(null);
  const [requestsLoading, setRequestsLoading] = useState(true);
  const [counts, setCounts] = useState<ContentCounts>({ testimonials: null, portfolio: null, faqs: null });
  const knownIds = useRef<Set<string> | null>(null);
  const inFlight = useRef<Promise<void> | null>(null);
  const lastLoadedAt = useRef(0);

  const refreshRequests = useCallback(
    (options?: { manual?: boolean }): Promise<void> => {
      if (inFlight.current) return inFlight.current;
      const run = (async () => {
        setRequestsLoading(true);
        try {
          const items = await backend.listRequests();
          const previous = knownIds.current;
          if (previous) {
            const arrived = items.filter((item) => item.status === 'new' && !previous.has(item.id)).length;
            if (arrived > 0) {
              toast.info(arrived === 1 ? 'Une nouvelle demande est arrivée.' : `${arrived} nouvelles demandes sont arrivées.`);
            }
          }
          knownIds.current = new Set(items.map((item) => item.id));
          setRequests(items);
          setRequestsError(null);
        } catch (error) {
          reportError(error);
          setRequestsError(error);
          if (options?.manual) toast.error(errorMessage(error));
        } finally {
          lastLoadedAt.current = Date.now();
          inFlight.current = null;
          setRequestsLoading(false);
        }
      })();
      inFlight.current = run;
      return run;
    },
    [backend, toast],
  );

  useEffect(() => {
    void refreshRequests();
    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') void refreshRequests();
    }, AUTO_REFRESH_MS);
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible' && Date.now() - lastLoadedAt.current > REFRESH_ON_FOCUS_AFTER_MS) {
        void refreshRequests();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [refreshRequests]);

  // Sidebar counts for the content sections (each view keeps them up to date afterwards).
  useEffect(() => {
    let active = true;
    void Promise.allSettled([backend.listTestimonials(), backend.listPortfolio(), backend.listFaqs()]).then(
      ([testimonials, portfolio, faqs]) => {
        if (!active) return;
        setCounts((previous) => ({
          testimonials: testimonials.status === 'fulfilled' ? testimonials.value.length : previous.testimonials,
          portfolio: portfolio.status === 'fulfilled' ? portfolio.value.length : previous.portfolio,
          faqs: faqs.status === 'fulfilled' ? faqs.value.length : previous.faqs,
        }));
      },
    );
    return () => {
      active = false;
    };
  }, [backend]);

  const patchRequest = useCallback((id: string, patch: Partial<RequestRecord>) => {
    setRequests((previous) => previous?.map((item) => (item.id === id ? { ...item, ...patch } : item)) ?? previous);
  }, []);

  const removeRequest = useCallback((id: string) => {
    setRequests((previous) => previous?.filter((item) => item.id !== id) ?? previous);
  }, []);

  const setCount = useCallback((kind: keyof ContentCounts, value: number) => {
    setCounts((previous) => (previous[kind] === value ? previous : { ...previous, [kind]: value }));
  }, []);

  const value = useMemo<AdminData>(
    () => ({
      requests,
      requestsError,
      requestsLoading,
      refreshRequests,
      patchRequest,
      removeRequest,
      counts,
      setCount,
    }),
    [requests, requestsError, requestsLoading, refreshRequests, patchRequest, removeRequest, counts, setCount],
  );

  return <AdminDataContext value={value}>{children}</AdminDataContext>;
}
