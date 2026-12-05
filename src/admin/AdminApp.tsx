/**
 * DigiOne admin dashboard — mounted lazily by src/App.tsx at /admin/*.
 *
 * The site is deployed as static files where only /admin/index.html exists,
 * so views are chosen with query parameters (/admin/?view=requests&id=…),
 * never with nested paths. See src/admin/lib/navigation.ts.
 *
 * Without a configured backend this renders an explanation screen and no
 * login form: the dashboard is never usable without real authentication.
 */
import { useCallback, useEffect, useState } from 'react';
import { backendMode, loadAdminBackend } from '../lib/backend';
import type { AdminBackend } from '../lib/backend/types';
import { AuthGate } from './AuthGate';
import { DemoBanner } from './layout/Brand';
import { reportError } from './lib/errors';
import { loadFrenchLocale } from './lib/locales';
import { ErrorScreen, LoadingScreen, NotConfiguredScreen } from './screens/StatusScreens';
import { cx } from './ui/cx';
import { PortalHost } from './ui/Portal';
import { ToastProvider } from './ui/Toast';

type BackendState =
  | { status: 'loading' }
  | { status: 'unconfigured' }
  | { status: 'error'; error: unknown }
  | { status: 'ready'; backend: AdminBackend };

export default function AdminApp() {
  const [state, setState] = useState<BackendState>(() =>
    backendMode() === null ? { status: 'unconfigured' } : { status: 'loading' },
  );

  const load = useCallback(async () => {
    setState({ status: 'loading' });
    try {
      const backend = await loadAdminBackend();
      setState(backend ? { status: 'ready', backend } : { status: 'unconfigured' });
    } catch (error) {
      reportError(error);
      setState({ status: 'error', error });
    }
  }, []);

  useEffect(() => {
    if (backendMode() === null) return;
    void load();
    // Service titles are needed right after login: fetch them in parallel.
    loadFrenchLocale().catch(reportError);
  }, [load]);

  const demo = state.status === 'ready' && state.backend.kind === 'demo';

  return (
    <div
      dir="ltr"
      lang="fr"
      className={cx(
        'flex min-h-dvh flex-col bg-night font-sans text-sm text-mist antialiased [color-scheme:dark]',
        // Height of the sticky demo banner: the top bar and sidebar stick just below it.
        demo ? '[--admin-offset:2.25rem]' : '[--admin-offset:0px]',
      )}
    >
      <PortalHost>
        <ToastProvider>
          {demo && <DemoBanner />}
          {state.status === 'unconfigured' ? (
            <NotConfiguredScreen />
          ) : state.status === 'error' ? (
            <ErrorScreen title="Chargement de l'administration impossible" error={state.error} onRetry={() => void load()} />
          ) : state.status === 'loading' ? (
            <LoadingScreen />
          ) : (
            <AuthGate backend={state.backend} />
          )}
        </ToastProvider>
      </PortalHost>
    </div>
  );
}
