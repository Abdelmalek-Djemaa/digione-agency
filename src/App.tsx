import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router';
import { LogoMark } from './components/brand/Logo';
import { SiteLayout } from './components/layout/SiteLayout';
import { I18nProvider } from './i18n/I18nProvider';
import type { Lang } from './i18n/types';
import { StaticSeo } from './lib/seo';
import AboutPage from './pages/AboutPage';
import CategoryPage from './pages/CategoryPage';
import ContactPage from './pages/ContactPage';
import FaqPage from './pages/FaqPage';
import HomePage from './pages/HomePage';
import HowItWorksPage from './pages/HowItWorksPage';
import LegalPage from './pages/LegalPage';
import NotFoundPage from './pages/NotFoundPage';
import RequestPage from './pages/RequestPage';
import ServicePage from './pages/ServicePage';
import ServicesPage from './pages/ServicesPage';

const AdminApp = lazy(() => import('./admin/AdminApp'));

function FullPageLoader() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-night">
      <LogoMark className="h-14 w-14 motion-safe:animate-pulse" />
    </div>
  );
}

function LocalizedSite({ lang }: { lang: Lang }) {
  return (
    <I18nProvider lang={lang}>
      <SiteLayout>
        <Routes>
          <Route index element={<HomePage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/:categorySlug" element={<CategoryPage />} />
          <Route path="services/:categorySlug/:serviceSlug" element={<ServicePage />} />
          <Route path="a-propos" element={<AboutPage />} />
          <Route path="comment-ca-marche" element={<HowItWorksPage />} />
          <Route path="demande" element={<RequestPage />} />
          <Route path="faq" element={<FaqPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="confidentialite" element={<LegalPage doc="privacy" />} />
          <Route path="conditions" element={<LegalPage doc="terms" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </SiteLayout>
    </I18nProvider>
  );
}

/** /fr/... is served without prefix: redirect old or hand-typed links. */
function StripFrenchPrefix() {
  const { pathname, search, hash } = useLocation();
  return <Navigate replace to={(pathname.replace(/^\/fr(?=\/|$)/, '') || '/') + search + hash} />;
}

function AdminRoute() {
  return (
    <>
      <StaticSeo title="Administration" />
      <Suspense fallback={<FullPageLoader />}>
        <AdminApp />
      </Suspense>
    </>
  );
}

export function App() {
  return (
    <Suspense fallback={<FullPageLoader />}>
      <Routes>
        <Route path="/admin/*" element={<AdminRoute />} />
        <Route path="/fr/*" element={<StripFrenchPrefix />} />
        <Route path="/ar/*" element={<LocalizedSite lang="ar" />} />
        <Route path="/en/*" element={<LocalizedSite lang="en" />} />
        <Route path="/*" element={<LocalizedSite lang="fr" />} />
      </Routes>
    </Suspense>
  );
}
