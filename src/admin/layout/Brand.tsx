import { FlaskConical } from 'lucide-react';

export function Brand({ demo = false }: { demo?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="text-lg font-extrabold tracking-tight text-white">
        Digi<span className="text-brand-400">One</span>
      </span>
      <span className="rounded-md bg-brand-500/15 px-1.5 py-0.5 text-[0.65rem] font-bold tracking-[0.12em] text-brand-200 uppercase ring-1 ring-brand-400/30 ring-inset">
        Admin
      </span>
      {demo && (
        <span className="rounded-md bg-accent-500/15 px-1.5 py-0.5 text-[0.65rem] font-bold tracking-[0.12em] text-accent-300 uppercase ring-1 ring-accent-400/30 ring-inset">
          Démo
        </span>
      )}
    </span>
  );
}

/**
 * Persistent notice shown on every admin screen in demo mode. It stays at the
 * top of the screen; its height is the `--admin-offset` set by AdminApp.
 */
export function DemoBanner() {
  return (
    <div
      role="note"
      className="sticky top-0 z-40 flex h-9 items-center justify-center gap-2 border-b border-accent-500/20 bg-[#1d1710] px-4 text-xs font-medium text-accent-300"
    >
      <FlaskConical className="size-3.5 shrink-0" aria-hidden="true" />
      <span className="truncate">Mode démo — données stockées uniquement dans ce navigateur</span>
    </div>
  );
}
