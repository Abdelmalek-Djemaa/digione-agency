import { ArrowRight, BadgeCheck, BadgeX, Compass, KeyRound, Landmark, PackageCheck, Quote, ReceiptText, Send, ShieldCheck, Star } from 'lucide-react';
import { Link } from 'react-router';
import { CATEGORIES } from '../../data/catalog';
import { fmt } from '../../i18n/format';
import { useI18n } from '../../i18n/I18nProvider';
import { ROUTES } from '../../i18n/paths';
import { cn } from '../../lib/cn';
import { useFaqEntries, useServices, useTestimonials } from '../../lib/public-content';
import { CategoryCard, ServiceCard } from '../services/ServiceCards';
import { FaqAccordion } from '../shared/blocks';
import { WhatsAppButton } from '../shared/WhatsAppButton';
import { LinkButton } from '../ui/Button';
import { Badge, Container, IconTile, Section, SectionHeader } from '../ui/layout';

export function CategoriesSection() {
  const { t } = useI18n();
  const services = useServices();
  return (
    <Section labelledBy="categories-title" className="pt-8 sm:pt-10">
      <Container>
        <SectionHeader id="categories-title" eyebrow={t.home.categories.eyebrow} title={t.home.categories.title} text={t.home.categories.text} />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category) => (
            <CategoryCard key={category.id} category={category} count={services.filter((s) => s.category === category.id).length} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

const STEP_ICONS = [Compass, Send, BadgeCheck, PackageCheck];

export function HowItWorksSection() {
  const { t, path } = useI18n();
  const how = t.home.how;
  return (
    <Section labelledBy="how-title" className="bg-night-2/40">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" aria-hidden />
      <Container>
        <SectionHeader id="how-title" eyebrow={how.eyebrow} title={how.title} text={how.text} align="center" />
        <ol className="relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute inset-x-[12%] top-8 hidden h-px bg-gradient-to-r from-brand-500/0 via-brand-400/50 to-brand-500/0 lg:block" aria-hidden />
          {how.steps.map((step, i) => {
            const Icon = STEP_ICONS[i];
            return (
              <li key={step.title} className="reveal relative flex flex-col items-center text-center">
                <div className="relative">
                  <IconTile size="lg" className="bg-night">
                    <Icon strokeWidth={1.6} aria-hidden />
                  </IconTile>
                  <span className="absolute -end-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-accent-500 px-1.5 text-xs font-extrabold text-night">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 max-w-xs text-[0.95rem] leading-relaxed text-muted">{step.text}</p>
              </li>
            );
          })}
        </ol>
        <div className="mt-12 text-center">
          <Link to={path(ROUTES.how)} className="inline-flex items-center gap-2 font-semibold text-brand-300 hover:text-brand-200">
            {how.cta}
            <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
          </Link>
        </div>
      </Container>
    </Section>
  );
}

export function FeaturedServicesSection() {
  const { t, path } = useI18n();
  const services = useServices().filter((s) => s.featured);
  if (!services.length) return null;
  return (
    <Section labelledBy="featured-title">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader id="featured-title" eyebrow={t.home.featured.eyebrow} title={t.home.featured.title} text={t.home.featured.text} />
          <LinkButton to={path(ROUTES.services)} variant="secondary" iconEnd={<ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />}>
            {t.home.featured.cta}
          </LinkButton>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} className="reveal" />
          ))}
        </div>
      </Container>
    </Section>
  );
}

const TRUST_ICONS = [ShieldCheck, Landmark, BadgeX, KeyRound, ReceiptText];

export function TrustSection() {
  const { t } = useI18n();
  const trust = t.home.trust;
  return (
    <Section labelledBy="trust-title">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader id="trust-title" eyebrow={trust.eyebrow} title={trust.title} text={trust.text} />
          <div className="reveal mt-8 hidden rounded-2xl border border-line bg-panel/60 p-6 lg:block">
            <div className="flex items-center gap-4">
              <IconTile tone="accent">
                <ShieldCheck strokeWidth={1.6} aria-hidden />
              </IconTile>
              <p className="text-sm leading-relaxed text-mist">{t.footer.independent}</p>
            </div>
          </div>
        </div>
        <ul className="surface divide-y divide-line overflow-hidden rounded-3xl">
          {trust.items.map((item, i) => {
            const Icon = TRUST_ICONS[i] ?? ShieldCheck;
            return (
              <li key={item.title} className="reveal flex gap-5 p-6 sm:p-7">
                <IconTile size="sm" className="mt-0.5">
                  <Icon strokeWidth={1.7} aria-hidden />
                </IconTile>
                <div>
                  <h3 className="font-bold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{item.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}

export function TestimonialsSection() {
  const { t } = useI18n();
  const copy = t.home.testimonials;
  const testimonials = useTestimonials();

  return (
    <Section labelledBy="testimonials-title" className="bg-night-2/40">
      <Container>
        <SectionHeader id="testimonials-title" eyebrow={copy.eyebrow} title={copy.title} text={copy.text} align="center" />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {testimonials.length
            ? testimonials.slice(0, 6).map((item) => (
                <figure key={item.id} className="reveal surface flex flex-col rounded-2xl p-7">
                  <Quote className="h-7 w-7 text-brand-400/70 rtl:-scale-x-100" aria-hidden />
                  {item.rating != null && (
                    <div className="mt-4 flex gap-0.5" role="img" aria-label={fmt(copy.rating, { n: item.rating })}>
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star key={i} className={cn('h-4 w-4', i < item.rating! ? 'fill-accent-500 text-accent-500' : 'text-line-strong')} aria-hidden />
                      ))}
                    </div>
                  )}
                  <blockquote className="mt-4 flex-1 text-[0.98rem] leading-relaxed text-mist" lang={item.lang} dir="auto">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="mt-6 border-t border-line pt-5">
                    <p className="font-semibold text-white" dir="auto">
                      {item.author_name}
                    </p>
                    {item.author_context && (
                      <p className="mt-0.5 text-sm text-muted" dir="auto">
                        {item.author_context}
                      </p>
                    )}
                  </figcaption>
                </figure>
              ))
            : [0, 1, 2].map((i) => (
                <div key={i} className="reveal flex flex-col rounded-2xl border border-dashed border-line-strong bg-panel/30 p-7" aria-hidden={i > 0}>
                  <div className="flex items-center justify-between">
                    <Quote className="h-7 w-7 text-line-strong rtl:-scale-x-100" aria-hidden />
                    <Badge tone="accent">{copy.placeholderBadge}</Badge>
                  </div>
                  <p className="mt-5 flex-1 text-[0.95rem] leading-relaxed text-muted">{copy.placeholderText}</p>
                  <div className="mt-6 flex items-center gap-3 border-t border-line pt-5" aria-hidden>
                    <span className="h-10 w-10 rounded-full bg-white/[0.06]" />
                    <span className="space-y-2">
                      <span className="block h-2.5 w-28 rounded-full bg-white/[0.08]" />
                      <span className="block h-2 w-20 rounded-full bg-white/[0.05]" />
                    </span>
                  </div>
                </div>
              ))}
        </div>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 text-center sm:flex-row">
          <p className="text-mist">{copy.shareTitle}</p>
          <WhatsAppButton variant="secondary" size="sm" message={t.whatsapp.feedback}>
            {copy.shareCta}
          </WhatsAppButton>
        </div>
      </Container>
    </Section>
  );
}

export function FaqPreviewSection() {
  const { t, lang, path } = useI18n();
  const faq = t.home.faq;
  const all = useFaqEntries(lang, t.faq.items);
  const builtIn = all === t.faq.items;
  const items = builtIn ? t.faq.homeIds.map((id) => all.find((item) => item.id === id)).filter((x) => x !== undefined) : all.slice(0, 5);

  return (
    <Section labelledBy="faq-preview-title">
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeader id="faq-preview-title" eyebrow={faq.eyebrow} title={faq.title} text={faq.text} />
          <LinkButton to={path(ROUTES.faq)} variant="secondary" className="reveal mt-8" iconEnd={<ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />}>
            {faq.cta}
          </LinkButton>
        </div>
        <FaqAccordion items={items} className="reveal" />
      </Container>
    </Section>
  );
}
