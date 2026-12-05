import { Accessibility, Ban, Check, Eye, HandHeart, Lock, Scale, ShieldCheck, Target, Telescope, UserRound, X } from 'lucide-react';
import { LogoMark } from '../components/brand/Logo';
import { CtaBanner, PageHero } from '../components/shared/blocks';
import { LinkButton } from '../components/ui/Button';
import { Container, IconTile, Section, SectionHeader } from '../components/ui/layout';
import { SpotlightCard } from '../components/ui/SpotlightCard';
import { useI18n } from '../i18n/I18nProvider';
import { ROUTES } from '../i18n/paths';
import { Seo } from '../lib/seo';
import { breadcrumbSchema, organizationSchema, withoutNulls } from '../lib/structured-data';

const VALUE_ICONS = [UserRound, Accessibility, ShieldCheck, Lock, Eye, Scale];

export default function AboutPage() {
  const { t, lang, path } = useI18n();
  const about = t.about;

  return (
    <>
      <Seo
        title={about.seo.title}
        description={about.seo.description}
        path={ROUTES.about}
        jsonLd={withoutNulls([organizationSchema(t), breadcrumbSchema(lang, [{ name: t.nav.home, path: ROUTES.home }, { name: t.nav.about, path: ROUTES.about }])])}
      />
      <PageHero
        eyebrow={about.eyebrow}
        title={about.title}
        crumbs={[{ name: t.nav.home, path: ROUTES.home }, { name: t.nav.about }]}
        text={
          <div className="space-y-4">
            {about.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        }
        aside={
          <div className="relative mx-auto hidden w-full max-w-sm lg:block" aria-hidden>
            <div className="absolute inset-0 rounded-full bg-brand-500/20 blur-3xl" />
            <div className="relative rounded-[2.5rem] border border-white/10 bg-[linear-gradient(160deg,rgb(23_37_64/0.9),rgb(8_13_25/0.9))] p-14 shadow-[0_40px_90px_-30px_rgb(36_107_254/0.7)]">
              <LogoMark className="h-full w-full" />
            </div>
          </div>
        }
      />

      <Container>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            { Icon: Target, ...about.mission },
            { Icon: Telescope, ...about.vision },
          ].map(({ Icon, title, text }) => (
            <SpotlightCard key={title} className="reveal p-8 sm:p-10">
              <IconTile>
                <Icon strokeWidth={1.6} aria-hidden />
              </IconTile>
              <h2 className="mt-6 text-2xl font-bold">{title}</h2>
              <p className="mt-3 text-lg leading-relaxed text-mist">{text}</p>
            </SpotlightCard>
          ))}
        </div>
      </Container>

      <Section labelledBy="values-title">
        <Container>
          <SectionHeader id="values-title" title={about.valuesTitle} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {about.values.map((value, i) => {
              const Icon = VALUE_ICONS[i] ?? HandHeart;
              return (
                <div key={value.title} className="reveal surface rounded-2xl p-7">
                  <IconTile size="sm" tone={i === about.values.length - 1 ? 'accent' : 'brand'}>
                    <Icon strokeWidth={1.7} aria-hidden />
                  </IconTile>
                  <h3 className="mt-5 text-lg font-bold text-white">{value.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{value.text}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section labelledBy="approach-title" className="bg-night-2/40">
        <Container>
          <SectionHeader id="approach-title" title={about.approachTitle} align="center" />
          <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {about.approach.map((step, i) => (
              <li key={step.title} className="reveal relative rounded-2xl border border-line bg-night/60 p-7">
                <span className="text-4xl font-extrabold text-brand-500/40">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section labelledBy="is-title">
        <Container className="grid gap-4 md:grid-cols-2">
          <div className="reveal rounded-3xl border border-brand-400/30 bg-brand-500/[0.07] p-8 sm:p-10">
            <h2 id="is-title" className="text-2xl font-bold">
              {about.isTitle}
            </h2>
            <ul className="mt-6 space-y-4">
              {about.is.map((item) => (
                <li key={item} className="flex items-start gap-3 text-mist">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-500/25 text-brand-200">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal rounded-3xl border border-line bg-panel/50 p-8 sm:p-10">
            <h2 className="flex items-center gap-2 text-2xl font-bold">
              {about.isNotTitle}
              <Ban className="h-5 w-5 text-muted" aria-hidden />
            </h2>
            <ul className="mt-6 space-y-4">
              {about.isNot.map((item) => (
                <li key={item} className="flex items-start gap-3 text-mist">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-muted">
                    <X className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <CtaBanner
        title={about.ctaTitle}
        text={about.ctaText}
        primaryLabel={t.nav.request}
        secondary={
          <LinkButton to={path(ROUTES.contact)} size="lg" variant="secondary">
            {t.nav.contact}
          </LinkButton>
        }
      />
    </>
  );
}
