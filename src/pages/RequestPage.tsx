import { KeyRound } from 'lucide-react';
import { WhatsAppIcon } from '../components/icons/BrandIcons';
import { RequestForm } from '../components/request/RequestForm';
import { PageHero } from '../components/shared/blocks';
import { WhatsAppButton } from '../components/shared/WhatsAppButton';
import { Container } from '../components/ui/layout';
import { useI18n } from '../i18n/I18nProvider';
import { ROUTES } from '../i18n/paths';
import { Seo } from '../lib/seo';
import { breadcrumbSchema, withoutNulls } from '../lib/structured-data';

export default function RequestPage() {
  const { t, lang } = useI18n();
  const copy = t.request;

  return (
    <>
      <Seo
        title={copy.seo.title}
        description={copy.seo.description}
        path={ROUTES.request}
        jsonLd={withoutNulls([breadcrumbSchema(lang, [{ name: t.nav.home, path: ROUTES.home }, { name: copy.title, path: ROUTES.request }])])}
      />
      <PageHero eyebrow={copy.eyebrow} title={copy.title} text={copy.text} crumbs={[{ name: t.nav.home, path: ROUTES.home }, { name: copy.title }]} className="pb-8 lg:pb-12" />

      <Container className="pb-24">
        <div className="grid gap-8 lg:grid-cols-[1fr_21rem] lg:gap-10">
          <RequestForm />

          <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <div className="surface rounded-3xl p-6">
              <h2 className="text-lg font-bold">{copy.aside.nextTitle}</h2>
              <ol className="mt-5 space-y-4">
                {copy.aside.next.map((step, i) => (
                  <li key={step} className="flex gap-3 text-sm leading-relaxed text-mist">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-500 text-xs font-extrabold text-night">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-3xl border border-whatsapp/25 bg-whatsapp/[0.06] p-6">
              <h2 className="flex items-center gap-2.5 text-lg font-bold">
                <WhatsAppIcon className="h-5 w-5 text-whatsapp" />
                {copy.aside.whatsappTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-mist">{copy.aside.whatsappText}</p>
              <WhatsAppButton size="sm" className="mt-4" />
            </div>
            <div className="rounded-3xl border border-accent-500/30 bg-accent-500/[0.07] p-6">
              <h2 className="flex items-center gap-2.5 text-lg font-bold">
                <KeyRound className="h-5 w-5 text-accent-400" aria-hidden />
                {copy.aside.safetyTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-mist">{copy.aside.safetyText}</p>
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}
