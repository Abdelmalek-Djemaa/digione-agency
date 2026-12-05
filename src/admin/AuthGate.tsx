import { useCallback, useEffect, useState } from 'react';
import type { AdminBackend, AdminUser } from '../lib/backend/types';
import { AdminShell } from './AdminShell';
import { errorMessage, reportError } from './lib/errors';
import { LoginScreen } from './screens/LoginScreen';
import { AccessDeniedScreen, ErrorScreen, LoadingScreen } from './screens/StatusScreens';
import { useToast } from './ui/Toast';

type AdminCheck =
  | { userId: string; status: 'checking' | 'granted' | 'denied' }
  | { userId: string; status: 'error'; error: unknown };

const sameUser = (a: AdminUser | null | undefined, b: AdminUser | null) =>
  a !== undefined && a?.id === b?.id && a?.email === b?.email;

/**
 * Session handling: login form when signed out, "Accès refusé" when the
 * account is not listed in `admin_users`, the dashboard otherwise.
 */
export function AuthGate({ backend }: { backend: AdminBackend }) {
  const toast = useToast();
  /** undefined while the session is being read. */
  const [user, setUser] = useState<AdminUser | null | undefined>(undefined);
  const [userError, setUserError] = useState<unknown>(null);
  const [check, setCheck] = useState<AdminCheck | null>(null);
  const [signingOut, setSigningOut] = useState(false);
  const demo = backend.kind === 'demo';

  const applyUser = useCallback((next: AdminUser | null) => {
    setUser((previous) => (sameUser(previous, next) ? previous : next));
  }, []);

  const loadUser = useCallback(async () => {
    setUserError(null);
    try {
      applyUser(await backend.getUser());
    } catch (error) {
      reportError(error);
      setUserError(error);
    }
  }, [backend, applyUser]);

  useEffect(() => {
    void loadUser();
  }, [loadUser]);

  useEffect(() => backend.onAuthChange(applyUser), [backend, applyUser]);

  const runCheck = useCallback(
    async (userId: string) => {
      setCheck({ userId, status: 'checking' });
      try {
        const granted = await backend.isAdmin();
        setCheck((current) => (current?.userId === userId ? { userId, status: granted ? 'granted' : 'denied' } : current));
      } catch (error) {
        reportError(error);
        setCheck((current) => (current?.userId === userId ? { userId, status: 'error', error } : current));
      }
    },
    [backend],
  );

  const userId = user?.id ?? null;
  useEffect(() => {
    if (userId) void runCheck(userId);
    else setCheck(null);
  }, [userId, runCheck]);

  const signOut = useCallback(async () => {
    setSigningOut(true);
    try {
      await backend.signOut();
      applyUser(null);
    } catch (error) {
      reportError(error);
      toast.error(errorMessage(error));
    } finally {
      setSigningOut(false);
    }
  }, [backend, applyUser, toast]);

  if (user === undefined) {
    return userError ? (
      <ErrorScreen error={userError} onRetry={() => void loadUser()} demo={demo} />
    ) : (
      <LoadingScreen label="Vérification de la session…" />
    );
  }

  if (user === null) return <LoginScreen backend={backend} onSignedIn={applyUser} />;

  if (!check || check.userId !== user.id || check.status === 'checking') {
    return <LoadingScreen label="Vérification des droits d'accès…" />;
  }

  if (check.status === 'error') {
    return (
      <ErrorScreen
        title="Vérification des droits impossible"
        error={check.error}
        onRetry={() => void runCheck(user.id)}
        onSignOut={() => void signOut()}
        demo={demo}
      />
    );
  }

  if (check.status === 'denied') {
    return <AccessDeniedScreen email={user.email} onSignOut={() => void signOut()} signingOut={signingOut} demo={demo} />;
  }

  return <AdminShell backend={backend} user={user} signOut={signOut} signingOut={signingOut} />;
}
