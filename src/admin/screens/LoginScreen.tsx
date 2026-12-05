import { useState, type FormEvent } from 'react';
import { Eye, EyeOff, FlaskConical, LockKeyhole } from 'lucide-react';
import type { AdminBackend, AdminUser } from '../../lib/backend/types';
import { errorMessage, reportError } from '../lib/errors';
import { isEmail } from '../lib/validation';
import { Button } from '../ui/Button';
import { Callout, Field, Input, inputClass } from '../ui/form';
import { cx } from '../ui/cx';
import { ScreenFrame } from './ScreenFrame';

export function LoginScreen({
  backend,
  onSignedIn,
}: {
  backend: AdminBackend;
  onSignedIn: (user: AdminUser) => void;
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // The demo backend only exists in development builds: the hint is stripped from production.
  const demo = import.meta.env.DEV && backend.kind === 'demo';

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    const address = email.trim();
    if (!address || !password) {
      setError('Renseignez votre adresse e-mail et votre mot de passe.');
      return;
    }
    if (!isEmail(address)) {
      setError("L'adresse e-mail n'est pas valide.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const user = await backend.signIn(address, password);
      onSignedIn(user);
    } catch (caught) {
      reportError(caught);
      setError(errorMessage(caught));
      setBusy(false);
    }
  };

  return (
    <ScreenFrame demo={demo}>
      <div className="mb-6">
        <span
          className="flex size-11 items-center justify-center rounded-xl bg-brand-500/15 text-brand-300 ring-1 ring-brand-400/25 ring-inset"
          aria-hidden="true"
        >
          <LockKeyhole className="size-5" />
        </span>
        <h1 className="mt-4 text-xl font-bold text-white">Connexion à l'administration</h1>
        <p className="mt-1 text-sm text-muted">Espace réservé à l'équipe DigiOne.</p>
      </div>

      {demo && (
        <Callout tone="warning" className="mb-5" title="Mode démo">
          <span className="inline-flex items-start gap-1.5">
            <FlaskConical className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
            <span>
              Utilisez n'importe quelle adresse e-mail et le mot de passe{' '}
              <code className="rounded bg-night-2 px-1.5 py-0.5 font-mono text-amber-100">demo1234</code>.
            </span>
          </span>
        </Callout>
      )}

      <form onSubmit={submit} noValidate className="space-y-4">
        <Field label="Adresse e-mail">
          {(control) => (
            <Input
              {...control}
              type="email"
              name="email"
              autoComplete="username"
              inputMode="email"
              autoCapitalize="none"
              spellCheck={false}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={busy}
              autoFocus
            />
          )}
        </Field>

        <Field label="Mot de passe">
          {(control) => (
            <div className="relative">
              <input
                {...control}
                type={showPassword ? 'text' : 'password'}
                name="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                disabled={busy}
                className={cx(inputClass, 'pr-12')}
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                aria-pressed={showPassword}
                className="absolute top-1/2 right-1.5 flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-muted transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                {showPassword ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
              </button>
            </div>
          )}
        </Field>

        {error && (
          <p role="alert" className="rounded-xl border border-rose-400/25 bg-rose-500/[0.08] px-4 py-3 text-sm text-rose-100">
            {error}
          </p>
        )}

        <Button type="submit" size="lg" className="w-full" loading={busy}>
          {busy ? 'Connexion…' : 'Se connecter'}
        </Button>
      </form>

      {!demo && (
        <p className="mt-5 text-xs leading-relaxed text-muted">
          Mot de passe oublié ? Demandez au responsable du projet Supabase de réinitialiser votre accès.
        </p>
      )}
    </ScreenFrame>
  );
}
