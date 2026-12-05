import { SUPABASE_KEY, SUPABASE_URL } from './env';
import type { AdminBackend, NewRequest, PublicContent } from './types';

export type BackendMode = 'supabase' | 'demo' | null;

/** Which backend is active. `null` means none: forms fall back to WhatsApp. */
export function backendMode(): BackendMode {
  // The demo backend only exists in development builds (`npm run demo`).
  if (import.meta.env.DEV && import.meta.env.VITE_DEMO_BACKEND === 'true') return 'demo';
  if (SUPABASE_URL && SUPABASE_KEY) return 'supabase';
  return null;
}

export const hasBackend = (): boolean => backendMode() !== null;

/** Stores a request (and optional attachment). Throws if no backend is configured. */
export async function submitRequest(request: NewRequest, attachment?: File | null): Promise<void> {
  const mode = backendMode();
  if (import.meta.env.DEV && mode === 'demo') {
    return (await import('./demo-store')).demoSubmitRequest(request, attachment);
  }
  if (mode === 'supabase') {
    return (await import('./public-supabase')).supabaseSubmitRequest(request, attachment);
  }
  throw new Error('No backend configured');
}

/** Reads the published dynamic content (settings, testimonials, portfolio…). */
export async function fetchPublicContent(): Promise<PublicContent | null> {
  const mode = backendMode();
  if (import.meta.env.DEV && mode === 'demo') {
    return (await import('./demo-store')).demoPublicContent();
  }
  if (mode === 'supabase') {
    // A plain fetch to the RPC endpoint keeps the Supabase SDK out of page loads.
    const headers: Record<string, string> = { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' };
    // Legacy anon keys are JWTs and also go in the Authorization header.
    if (SUPABASE_KEY.startsWith('eyJ')) headers.Authorization = `Bearer ${SUPABASE_KEY}`;
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/get_public_content`, { method: 'POST', headers, body: '{}' });
    if (!res.ok) throw new Error(`get_public_content failed (${res.status})`);
    return (await res.json()) as PublicContent;
  }
  return null;
}

/** Loads the admin implementation on demand (keeps it out of public pages). */
export async function loadAdminBackend(): Promise<AdminBackend | null> {
  const mode = backendMode();
  if (import.meta.env.DEV && mode === 'demo') {
    return (await import('./admin-demo')).createDemoAdminBackend();
  }
  if (mode === 'supabase') {
    return (await import('./admin-supabase')).createSupabaseAdminBackend();
  }
  return null;
}
