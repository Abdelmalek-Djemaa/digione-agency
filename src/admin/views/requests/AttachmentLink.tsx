import { useCallback, useEffect, useState, type MouseEvent } from 'react';
import { ExternalLink, Paperclip, RefreshCw } from 'lucide-react';
import { errorMessage, reportError } from '../../lib/errors';
import { useSession } from '../../state/session';
import { Button, buttonClass, Spinner } from '../../ui/Button';
import { useToast } from '../../ui/Toast';

/** Signed links expire after 15 minutes: refresh them a little before. */
const STALE_AFTER_MS = 12 * 60 * 1000;

type LinkState =
  | { status: 'loading' }
  | { status: 'ready'; url: string; createdAt: number }
  | { status: 'error'; error: unknown };

/**
 * The short-lived link is prepared as soon as the request is opened, so the
 * file opens from a real link (no pop-up blocker on phones).
 */
export function AttachmentLink({ path, name }: { path: string; name: string | null }) {
  const { backend } = useSession();
  const toast = useToast();
  const [state, setState] = useState<LinkState>({ status: 'loading' });
  const fileName = name || path.split('/').pop() || 'Pièce jointe';

  const load = useCallback(async () => {
    setState({ status: 'loading' });
    try {
      const url = await backend.getAttachmentUrl(path);
      setState({ status: 'ready', url, createdAt: Date.now() });
    } catch (error) {
      reportError(error);
      setState({ status: 'error', error });
    }
  }, [backend, path]);

  useEffect(() => {
    void load();
  }, [load]);

  // Demo mode returns blob: URLs, which must be released.
  useEffect(() => {
    if (state.status !== 'ready' || !state.url.startsWith('blob:')) return;
    const { url } = state;
    return () => URL.revokeObjectURL(url);
  }, [state]);

  const onOpen = (event: MouseEvent<HTMLAnchorElement>) => {
    if (state.status !== 'ready' || state.url.startsWith('blob:')) return;
    if (Date.now() - state.createdAt < STALE_AFTER_MS) return;
    event.preventDefault();
    void load().then(() => toast.info('Lien actualisé : cliquez à nouveau pour ouvrir le fichier.'));
  };

  return (
    <div>
      <div className="flex items-center gap-3 rounded-xl border border-line bg-night-2/60 p-3">
        <span
          className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-500/15 text-brand-300"
          aria-hidden="true"
        >
          <Paperclip className="size-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-white" dir="auto" title={fileName}>
            {fileName}
          </p>
          <p className="text-xs text-muted">
            {state.status === 'loading'
              ? 'Préparation du lien sécurisé…'
              : state.status === 'error'
                ? 'Lien indisponible'
                : 'Lien sécurisé à durée limitée'}
          </p>
        </div>
        {state.status === 'ready' ? (
          <a
            href={state.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onOpen}
            className={buttonClass('secondary', 'sm')}
          >
            <ExternalLink className="size-3.5" aria-hidden="true" />
            Ouvrir
          </a>
        ) : state.status === 'loading' ? (
          <Spinner label="Préparation du lien…" />
        ) : (
          <Button variant="secondary" size="sm" icon={RefreshCw} onClick={() => void load()}>
            Réessayer
          </Button>
        )}
      </div>
      {state.status === 'error' && <p className="mt-1.5 text-xs text-rose-300">{errorMessage(state.error)}</p>}
    </div>
  );
}
