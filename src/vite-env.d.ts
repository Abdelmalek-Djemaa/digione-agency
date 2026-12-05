/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Supabase project URL, e.g. https://xyzcompany.supabase.co */
  readonly VITE_SUPABASE_URL?: string;
  /** Supabase anon / publishable key (safe to expose; access is enforced by RLS). */
  readonly VITE_SUPABASE_ANON_KEY?: string;
  /** Development only: 'true' enables the in-browser demo backend (see README). */
  readonly VITE_DEMO_BACKEND?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
