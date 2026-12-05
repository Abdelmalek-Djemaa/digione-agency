import type { ReactNode } from 'react';
import { CloudOff, Database, LoaderCircle, LogOut, RefreshCw, ShieldX } from 'lucide-react';
import { errorMessage } from '../lib/errors';
import { Button } from '../ui/Button';
import { ScreenFrame } from './ScreenFrame';

function ScreenIcon({ children, tone = 'brand' }: { children: ReactNode; tone?: 'brand' | 'danger' }) {
  return (
    <span
      className={
        tone === 'danger'
          ? 'mx-auto flex size-12 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-300 ring-1 ring-rose-400/25 ring-inset'
          : 'mx-auto flex size-12 items-center justify-center rounded-2xl bg-brand-500/15 text-brand-300 ring-1 ring-brand-400/25 ring-inset'
      }
      aria-hidden="true"
    >
      {children}
    </span>
  );
}

export function LoadingScreen({ label = 'Chargement…' }: { label?: string }) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 px-4 py-16" role="status">
      <LoaderCircle className="size-7 animate-spin text-brand-400" aria-hidden="true" />
      <p className="text-sm text-muted">{label}</p>
    </main>
  );
}

export function ErrorScreen({
  title = 'Connexion au serveur impossible',
  error,
  onRetry,
  onSignOut,
  demo,
}: {
  title?: string;
  error: unknown;
  onRetry: () => void;
  onSignOut?: () => void;
  demo?: boolean;
}) {
  return (
    <ScreenFrame demo={demo}>
      <div className="text-center" role="alert">
        <ScreenIcon tone="danger">
          <CloudOff className="size-5" />
        </ScreenIcon>
        <h1 className="mt-4 text-xl font-bold text-white">{title}</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">{errorMessage(error)}</p>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Button icon={RefreshCw} onClick={onRetry}>
            Réessayer
          </Button>
          {onSignOut && (
            <Button variant="secondary" icon={LogOut} onClick={onSignOut}>
              Se déconnecter
            </Button>
          )}
        </div>
      </div>
    </ScreenFrame>
  );
}

function Code({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-md border border-line bg-night-2 px-1.5 py-0.5 font-mono text-[0.8em] text-brand-100 break-all">
      {children}
    </code>
  );
}

/**
 * Shown when no backend is configured. Deliberately has no login form: the
 * dashboard must never be reachable without real authentication.
 */
export function NotConfiguredScreen() {
  return (
    <ScreenFrame wide>
      <div className="text-center">
        <ScreenIcon>
          <Database className="size-5" />
        </ScreenIcon>
        <h1 className="mt-4 text-xl font-bold text-white">Espace d'administration non configuré</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Le site fonctionne sans base de données : les formulaires orientent les visiteurs vers WhatsApp. Le tableau
          de bord (demandes, témoignages, réalisations, FAQ, services, coordonnées) est une option qui nécessite un
          projet Supabase.
        </p>
      </div>
      <ol className="mt-6 space-y-4 text-sm leading-relaxed text-mist">
        {[
          <>
            Créez un projet Supabase et exécutez la migration <Code>supabase/migrations/20261126000000_init.sql</Code>.
          </>,
          <>
            Définissez <Code>VITE_SUPABASE_URL</Code> et <Code>VITE_SUPABASE_ANON_KEY</Code> dans <Code>.env.local</Code>{' '}
            et dans les variables d'environnement de l'hébergeur, puis reconstruisez le site.
          </>,
          <>
            Créez le premier compte administrateur (Authentication → Users) et ajoutez-le à la table{' '}
            <Code>admin_users</Code>.
          </>,
        ].map((step, index) => (
          <li key={index} className="flex gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-xs font-bold text-brand-200">
              {index + 1}
            </span>
            <span className="min-w-0">{step}</span>
          </li>
        ))}
      </ol>
      <p className="mt-6 rounded-xl border border-line bg-night-2/60 px-4 py-3 text-xs leading-relaxed text-muted">
        Guide pas à pas : <Code>supabase/README.md</Code> dans le code source du site.
      </p>
    </ScreenFrame>
  );
}

export function AccessDeniedScreen({
  email,
  onSignOut,
  signingOut,
  demo,
}: {
  email: string | null;
  onSignOut: () => void;
  signingOut: boolean;
  demo?: boolean;
}) {
  return (
    <ScreenFrame demo={demo}>
      <div className="text-center">
        <ScreenIcon tone="danger">
          <ShieldX className="size-5" />
        </ScreenIcon>
        <h1 className="mt-4 text-xl font-bold text-white">Accès refusé</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {email ? (
            <>
              Le compte <span className="font-medium break-all text-white">{email}</span> n'a pas les droits
              d'administration.
            </>
          ) : (
            "Ce compte n'a pas les droits d'administration."
          )}{' '}
          Demandez à un administrateur de l'ajouter à la table <span className="font-mono text-mist">admin_users</span>.
        </p>
        <Button className="mt-6 w-full sm:w-auto" variant="secondary" icon={LogOut} loading={signingOut} onClick={onSignOut}>
          Se déconnecter
        </Button>
      </div>
    </ScreenFrame>
  );
}
