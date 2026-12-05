import { ArrowRight } from 'lucide-react';
import { LogoMark } from '../components/brand/Logo';
import { LinkButton } from '../components/ui/Button';
import { Container } from '../components/ui/layout';
import { useI18n } from '../i18n/I18nProvider';
import { ROUTES } from '../i18n/paths';
import { Seo } from '../lib/seo';

export default function NotFoundPage() {
  const { t, path } = useI18n();
  return (
    <>
      <Seo title={t.notFound.title} description={t.notFound.text} noindex />
      <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-brand-500/30 blur-3xl" aria-hidden />
          <LogoMark className="relative h-24 w-24" />
        </div>
        <p className="mt-8 text-sm font-bold tracking-[0.3em] text-accent-400">404</p>
        <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">{t.notFound.title}</h1>
        <p className="mt-4 max-w-md text-lg text-muted">{t.notFound.text}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={path(ROUTES.home)} size="lg">
            {t.notFound.home}
          </LinkButton>
          <LinkButton to={path(ROUTES.services)} size="lg" variant="secondary" iconEnd={<ArrowRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden />}>
            {t.notFound.services}
          </LinkButton>
        </div>
      </Container>
    </>
  );
}
