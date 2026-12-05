import { createContext, useContext } from 'react';
import type { AdminBackend, AdminUser } from '../../lib/backend/types';

export interface AdminSession {
  backend: AdminBackend;
  user: AdminUser;
  signOut: () => Promise<void>;
  signingOut: boolean;
}

export const SessionContext = createContext<AdminSession | null>(null);

/** Backend and signed-in admin (only available inside the dashboard shell). */
export function useSession(): AdminSession {
  const session = useContext(SessionContext);
  if (!session) throw new Error('useSession() must be used inside the admin shell.');
  return session;
}
