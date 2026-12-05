import { ClipboardList, Compass, KeyRound, PackageCheck, Rocket, Send } from 'lucide-react';
import { WhatsAppIcon } from '../components/icons/BrandIcons';
import { CheckList, CtaBanner, PageHero } from '../components/shared/blocks';
import { WhatsAppButton } from '../components/shared/WhatsAppButton';
import { LinkButton } from '../components/ui/Button';
import { Container, IconTile, Section, SectionHeader } from '../components/ui/layout';
import { useI18n } from '../i18n/I18nProvider';
import { ROUTES } from '../i18n/paths';
import { Seo } from '../lib/seo';
import { breadcrumbSchema, withoutNulls } from '../lib/structured-data';

const STEP_ICONS = [Compass, Send, ClipboardList, Rocket, PackageCheck];

export default function HowItWorksPage() {
  const { t, lang, path } = useI18n();
  const how = t.how;

  return (
    <>
      <Seo
        title={how.seo.title}
        description={how.seo.description}
        path={ROUTES.how}
        jsonLd={withoutNulls([breadcrumbSchema(lang, [{ name: t.nav.home, path: ROUTES.home }, { name: t.nav.how, path: ROUTES.how }])])}
      />
      <PageHero eyebrow={how.eyebrow} title={how.title} text={how.text} crumbs={[{ name: t.nav.home, path: ROUTES.home }, { name: t.nav.how }]} />

      {/* Visual workflow */}
      <Container>
        <ol className="relative">
          <div className="absolute bottom-10 start-[1.7rem] top-10 w-px bg-gradient-to-b from-brand-400/60 via-brand-400/30 to-accent-500/50 sm:start-[2.2rem]" aria-hidden />
          {how.steps.map((step, i) => {
            const Icon = STEP_ICONS[i];
            return (
              <li key={step.title} className="reveal relative flex gap-5 pb-8 last:pb-0 sm:gap-8">
                <div className="relative z-10 shrink-0">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-400/40 bg-night shadow-[0_0_0_6px_var(--color-night)] sm:h-[4.4rem] sm:w-[4.4rem]">
                    <Icon className="h-6 w-6 text-white sm:h-7 sm:w-7" strokeWidth={1.6} aria-hidden />
                  </span>
                  <span className="absolute -end-1.5 -top-1.5 flex h-6 min-w-6 items-center justify-center rounded-full bg-accent-500 px-1.5 text-xs font-extrabold text-night">
                    {i + 1}
                  </span>
                </div>
                <div className="surface flex-1 rounded-2xl p-6 sm:p-7">
                  <h2 className="text-xl font-bold sm:text-2xl">{step.title}</h2>
                  <dl className="mt-5 grid gap-4 md:grid-cols-2">
                    <div className="rounded-xl border border-line bg-night-2/60 p-4">
                      <dt className="text-xs font-bold uppercase tracking-[0.16em] text-accent-400">{how.youLabel}</dt>
                      <dd className="mt-2 text-[0.95rem] leading-relaxed text-mist">{step.you}</dd>
                    </div>
                    <div className="rounded-xl border border-brand-400/25 bg-brand-500/[0.07] p-4">
                      <dt className="text-xs font-bold uppercase tracking-[0.16em] text-brand-300">{how.weLabel}</dt>
                      <dd className="mt-2 text-[0.95rem] leading-relaxed text-mist">{step.we}</dd>
                    </div>
                  </dl>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>

      <Section labelledBy="pricing-title">
        <Container className="grid gap-6 lg:grid-cols-2">
          <div className="reveal surface rounded-3xl p-8 sm:p-10">
            <h2 id="pricing-title" className="text-2xl font-bold sm:text-3xl">
              {how.pricingTitle}
            </h2>
            <div className="mt-5 space-y-4 text-[1.02rem] leading-relaxed text-mist">
              {how.pricingText.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="reveal surface rounded-3xl p-8 sm:p-10">
            <h2 className="flex items-center gap-3 text-2xl font-bold sm:text-3xl">
              {how.prepareTitle}
              <KeyRound className="h-6 w-6 text-accent-400" aria-hidden />
            </h2>
            <CheckList items={how.prepare} className="mt-6" />
          </div>
        </Container>
      </Section>

      <Section labelledBy="channels-title" className="bg-night-2/40">
        <Container>
          <SectionHeader id="channels-title" title={how.channelsTitle} align="center" />
          <div className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-2">
            <div className="reveal surface flex flex-col rounded-3xl p-8">
              <IconTile>
                <ClipboardList strokeWidth={1.6} aria-hidden />
              </IconTile>
              <h3 className="mt-6 text-xl font-bold">{how.formChannel.title}</h3>
              <p className="mt-2 flex-1 text-muted">{how.formChannel.text}</p>
              <LinkButton to={path(ROUTES.request)} className="mt-7 self-start">
                {how.formChannel.cta}
              </LinkButton>
            </div>
            <div className="reveal surface flex flex-col rounded-3xl p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-whatsapp/30 bg-whatsapp/10 text-whatsapp">
                <WhatsAppIcon className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-xl font-bold">{how.whatsappChannel.title}</h3>
              <p className="mt-2 flex-1 text-muted">{how.whatsappChannel.text}</p>
              <WhatsAppButton className="mt-7 self-start">{how.whatsappChannel.cta}</WhatsAppButton>
            </div>
          </div>
        </Container>
      </Section>

      <CtaBanner title={t.home.finalCta.title} text={t.home.finalCta.text} note={t.home.finalCta.note} primaryLabel={t.home.finalCta.primary} />
    </>
  );
}
