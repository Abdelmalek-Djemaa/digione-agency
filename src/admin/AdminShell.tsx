import { useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import type { AdminBackend, AdminUser } from '../lib/backend/types';
import { AdminLayout } from './layout/AdminLayout';
import { parseView, type ViewId } from './lib/navigation';
import { AdminDataProvider } from './state/data';
import { LabelsProvider } from './state/labels';
import { SessionContext, type AdminSession } from './state/session';
import { DashboardView } from './views/DashboardView';
import { FaqsView } from './views/faqs/FaqsView';
import { PortfolioView } from './views/portfolio/PortfolioView';
import { RequestsView } from './views/requests/RequestsView';
import { ServicesView } from './views/ServicesView';
import { SettingsView } from './views/SettingsView';
import { TestimonialsView } from './views/testimonials/TestimonialsView';

function CurrentView({ view }: { view: ViewId }) {
  switch (view) {
    case 'requests':
      return <RequestsView />;
    case 'testimonials':
      return <TestimonialsView />;
    case 'portfolio':
      return <PortfolioView />;
    case 'faqs':
      return <FaqsView />;
    case 'services':
      return <ServicesView />;
    case 'settings':
      return <SettingsView />;
    default:
      return <DashboardView />;
  }
}

function ShellContent() {
  const [params] = useSearchParams();
  const view = parseView(params.get('view'));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  return (
    <AdminLayout view={view}>
      <CurrentView view={view} />
    </AdminLayout>
  );
}

/** The dashboard itself, for a signed-in administrator. */
export function AdminShell({
  backend,
  user,
  signOut,
  signingOut,
}: {
  backend: AdminBackend;
  user: AdminUser;
  signOut: () => Promise<void>;
  signingOut: boolean;
}) {
  const session = useMemo<AdminSession>(
    () => ({ backend, user, signOut, signingOut }),
    [backend, user, signOut, signingOut],
  );

  return (
    <SessionContext value={session}>
      <LabelsProvider>
        <AdminDataProvider>
          <ShellContent />
        </AdminDataProvider>
      </LabelsProvider>
    </SessionContext>
  );
}
