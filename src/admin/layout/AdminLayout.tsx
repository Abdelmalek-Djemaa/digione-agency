import { useEffect, useRef, type ReactNode } from 'react';
import { Link } from 'react-router';
import {
  CircleHelp, ExternalLink, Images, Inbox, Layers, LayoutDashboard, LogOut, MessageSquareQuote, Settings,
  type LucideIcon,
} from 'lucide-react';
import { formatNumber } from '../lib/format';
import { VIEW_TITLE, viewHref, type ViewId } from '../lib/navigation';
import { useAdminData } from '../state/data';
import { useSession } from '../state/session';
import { Button, buttonClass } from '../ui/Button';
import { cx } from '../ui/cx';
import { Brand } from './Brand';

const NAV_ITEMS: ReadonlyArray<{ id: ViewId; icon: LucideIcon }> = [
  { id: 'dashboard', icon: LayoutDashboard },
  { id: 'requests', icon: Inbox },
  { id: 'testimonials', icon: MessageSquareQuote },
  { id: 'portfolio', icon: Images },
  { id: 'faqs', icon: CircleHelp },
  { id: 'services', icon: Layers },
  { id: 'settings', icon: Settings },
];

interface NavCount {
  value: number;
  /** Highlighted badge (new requests waiting). */
  highlight: boolean;
  srLabel: string;
}

function useNavCounts(): (id: ViewId) => NavCount | null {
  const { requests, counts } = useAdminData();
  const newCount = requests ? requests.filter((request) => request.status === 'new').length : null;
  return (id) => {
    if (id === 'requests') {
      if (newCount === null) return null;
      return { value: newCount, highlight: newCount > 0, srLabel: `${newCount} nouvelle${newCount > 1 ? 's' : ''}` };
    }
    if (id === 'testimonials' || id === 'portfolio' || id === 'faqs') {
      const value = counts[id];
      return value === null ? null : { value, highlight: false, srLabel: `${value} élément${value > 1 ? 's' : ''}` };
    }
    return null;
  };
}

function CountBadge({ count, compact = false }: { count: NavCount; compact?: boolean }) {
  if (!count.highlight && compact) return null;
  return (
    <span
      className={cx(
        'ml-auto inline-flex min-w-5 items-center justify-center rounded-full px-1.5 text-[0.7rem] leading-5 font-semibold tabular-nums',
        count.highlight ? 'bg-brand-500 text-white' : 'bg-white/[0.07] text-muted',
        compact && 'ml-0',
      )}
    >
      <span aria-hidden="true">{formatNumber(count.value)}</span>
      <span className="sr-only">({count.srLabel})</span>
    </span>
  );
}

export function AdminLayout({ view, children }: { view: ViewId; children: ReactNode }) {
  const { backend, user, signOut, signingOut } = useSession();
  const countFor = useNavCounts();
  const activeMobileItem = useRef<HTMLAnchorElement>(null);
  const demo = backend.kind === 'demo';
  const initial = (user.email ?? '?').charAt(0).toUpperCase();

  // Keeps the active tab visible in the horizontally scrolling mobile menu.
  useEffect(() => {
    activeMobileItem.current?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [view]);

  return (
    <div className="flex flex-1 lg:items-start">
      {/* Desktop sidebar */}
      <aside className="sticky top-[var(--admin-offset)] hidden h-[calc(100dvh-var(--admin-offset))] w-64 shrink-0 flex-col border-r border-line bg-night-2/60 lg:flex">
        <div className="flex h-16 items-center border-b border-line px-5">
          <Link to={viewHref('dashboard')} className="rounded-md" aria-label="Tableau de bord DigiOne Admin">
            <Brand demo={demo} />
          </Link>
        </div>
        <nav aria-label="Administration" className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {NAV_ITEMS.map(({ id, icon: Icon }) => {
              const active = id === view;
              const count = countFor(id);
              return (
                <li key={id}>
                  <Link
                    to={viewHref(id)}
                    aria-current={active ? 'page' : undefined}
                    className={cx(
                      'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                      active
                        ? 'bg-brand-500/[0.12] text-white ring-1 ring-brand-400/25 ring-inset'
                        : 'text-muted hover:bg-white/[0.05] hover:text-white',
                    )}
                  >
                    <Icon className={cx('size-[18px] shrink-0', active ? 'text-brand-300' : '')} aria-hidden="true" />
                    <span className="truncate">{VIEW_TITLE[id]}</span>
                    {count && <CountBadge count={count} />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="border-t border-line px-5 py-4 text-xs leading-relaxed text-muted">
          <p>Connecté en tant que</p>
          <p className="truncate font-medium text-mist" title={user.email ?? undefined}>
            {user.email ?? 'Administrateur'}
          </p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar (+ mobile navigation) */}
        <header className="sticky top-[var(--admin-offset)] z-30 border-b border-line bg-night/85 backdrop-blur-md">
          <div className="flex h-14 items-center gap-3 px-4 sm:px-6 lg:h-16 lg:px-8">
            <Link to={viewHref('dashboard')} className="rounded-md lg:hidden" aria-label="Tableau de bord DigiOne Admin">
              <Brand demo={demo} />
            </Link>
            <p className="hidden min-w-0 truncate text-sm text-muted lg:block">
              Administration <span aria-hidden="true">/</span> <span className="text-mist">{VIEW_TITLE[view]}</span>
            </p>
            <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
              <span className="hidden items-center gap-2 md:flex" title={user.email ?? undefined}>
                <span
                  className="flex size-7 items-center justify-center rounded-full bg-brand-500/20 text-xs font-bold text-brand-100"
                  aria-hidden="true"
                >
                  {initial}
                </span>
                <span className="max-w-52 truncate text-sm text-mist">{user.email}</span>
              </span>
              <a
                href="/"
                target="_blank"
                rel="noopener"
                className={buttonClass('ghost', 'sm', 'h-9 sm:h-8')}
                aria-label="Voir le site (nouvel onglet)"
              >
                <ExternalLink className="size-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Voir le site</span>
              </a>
              <Button
                variant="secondary"
                size="sm"
                icon={LogOut}
                loading={signingOut}
                onClick={() => void signOut()}
                aria-label="Se déconnecter"
                className="h-9 sm:h-8"
              >
                <span className="hidden sm:inline">Déconnexion</span>
              </Button>
            </div>
          </div>

          <nav aria-label="Administration" className="lg:hidden">
            <ul className="scrollbar-none flex gap-1 overflow-x-auto px-3 pb-2.5 sm:px-5">
              {NAV_ITEMS.map(({ id, icon: Icon }) => {
                const active = id === view;
                const count = countFor(id);
                return (
                  <li key={id} className="shrink-0">
                    <Link
                      ref={active ? activeMobileItem : undefined}
                      to={viewHref(id)}
                      aria-current={active ? 'page' : undefined}
                      className={cx(
                        'flex h-9 items-center gap-2 rounded-full border px-3.5 text-sm font-medium whitespace-nowrap transition-colors',
                        active
                          ? 'border-brand-400/40 bg-brand-500/15 text-white'
                          : 'border-line text-muted hover:border-line-strong hover:text-white',
                      )}
                    >
                      <Icon className={cx('size-4', active && 'text-brand-300')} aria-hidden="true" />
                      {VIEW_TITLE[id]}
                      {count && <CountBadge count={count} compact />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
