import type { ReactNode } from 'react';
import { CircleAlert, Clock3, FileText, Info, KeyRound, ListChecks, MessageSquareText, ReceiptText, Tag, Users } from 'lucide-react';
import { useParams } from 'react-router';
import { CategoryIcon } from '../components/icons/CategoryIcon';
import { ServiceCard, usePriceLabel } from '../components/services/ServiceCards';
import { CheckList, CtaBanner, FaqAccordion } from '../components/shared/blocks';
import { WhatsAppButton } from '../components/shared/WhatsAppButton';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { LinkButton } from '../components/ui/Button';
import { Badge, Container, IconTile } from '../components/ui/layout';
import { getServiceBySlug } from '../data/catalog';
import { categoryContent, serviceContent } from '../i18n/content';
import { fmt } from '../i18n/format';
import { useI18n } from '../i18n/I18nProvider';
import { categoryPath, ROUTES, servicePath } from '../i18n/paths';
import { usePublicContent, useServices } from '../lib/public-content';
import { Seo } from '../lib/seo';
import { breadcrumbSchema, faqSchema, serviceSchema, withoutNulls } from '../lib/structured-data';
import NotFoundPage from './NotFoundPage';

function Block({ id, icon, title, children }: { id: string; icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="reveal scroll-mt-28 border-t border-line pt-10 first:border-t-0 first:pt-0">
      <div className="flex items-center gap-3">
        <IconTile size="sm">{icon}</IconTile>
        <h2 id={id} className="text-2xl font-bold">
          {title}
        </h2>
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function ServicePage() {
  const { categorySlug = '', serviceSlug = '' } = useParams();
  const { t, lang, locale, path } = useI18n();
  const services = useServices();
  const { status } = usePublicContent();
  const priceLabel = usePriceLabel();

  const base = getServiceBySlug(categorySlug, serviceSlug);
  if (!base) return <NotFoundPage />;

  // Admin overrides (price, visibility) once loaded; static definition before.
  const service = services.find((s) => s.id === base.id) ?? base;
  const unavailable = status === 'ready' && !services.some((s) => s.id === base.id);
  const content = serviceContent(locale, service.id);
  const category = categoryContent(locale, service.category);
  const page = t.servicePage;
  const Icon = service.icon;

  const crumbs = [
    { name: t.nav.home, path: ROUTES.home },
    { name: t.nav.services, path: ROUTES.services },
    { name: category.title, path: categoryPath({ id: service.category, slug: categorySlug }) },
    { name: content.title, path: servicePath(service) },
  ];
  const requestTo = `${path(ROUTES.request)}?service=${service.id}`;
  const whatsappMessage = fmt(t.whatsapp.service, { service: content.title, category: category.title });
  const related = services.filter((s) => s.category === service.category && s.id !== service.id).slice(0, 3);
  const seoTitle = `${content.title} — ${category.shortTitle}`;

  return (
    <>
      <Seo
        title={seoTitle.length <= 52 ? seoTitle : content.title}
        description={content.summary}
        path={servicePath(service)}
        jsonLd={withoutNulls([
          breadcrumbSchema(lang, crumbs),
          serviceSchema(lang, { name: content.title, description: content.summary, category: category.title, path: servicePath(service) }),
          faqSchema(content.faqs),
        ])}
      />

      <section className="relative pb-12 pt-10 sm:pt-14">
        <Container>
          <Breadcrumbs items={[crumbs[0], crumbs[1], crumbs[2], { name: content.title }]} />
          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-start">
            <IconTile size="lg" className="max-sm:hidden">
              <Icon strokeWidth={1.6} aria-hidden />
            </IconTile>
            <div className="max-w-3xl">
              <Badge tone="brand">
                <CategoryIcon id={service.category} className="h-3.5 w-3.5" />
                {category.title}
              </Badge>
              <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">{content.title}</h1>
              <p className="mt-5 text-lg leading-relaxed text-mist/90">{content.summary}</p>
              {unavailable ? (
                <div className="mt-8 flex gap-3 rounded-2xl border border-accent-500/35 bg-accent-500/10 p-5">
                  <CircleAlert className="mt-0.5 h-5 w-5 shrink-0 text-accent-400" aria-hidden />
                  <div>
                    <p className="font-semibold text-white">{page.unavailableTitle}</p>
                    <p className="mt-1 text-sm text-mist">{page.unavailableText}</p>
                  </div>
                </div>
              ) : (
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <LinkButton to={requestTo} size="lg">
                    {t.common.requestThis}
                  </LinkButton>
                  <WhatsAppButton size="lg" variant="secondary" message={whatsappMessage} />
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      <Container className="pb-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_22rem] lg:gap-14">
          <div className="space-y-10">
            <Block id="overview" icon={<FileText aria-hidden />} title={page.overview}>
              <div className="space-y-4 text-[1.02rem] leading-relaxed text-mist">
                {content.description.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </Block>

            <Block id="audience" icon={<Users aria-hidden />} title={page.audience}>
              <CheckList items={content.audience} />
            </Block>

            <Block id="deliverables" icon={<ListChecks aria-hidden />} title={page.deliverables}>
              <div className="grid gap-3 sm:grid-cols-2">
                {content.deliverables.map((item) => (
                  <div key={item} className="surface flex items-start gap-3 rounded-xl p-4 text-[0.95rem] leading-relaxed text-mist">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent-500" aria-hidden />
                    {item}
                  </div>
                ))}
              </div>
            </Block>

            <Block id="requirements" icon={<FileText aria-hidden />} title={page.requirements}>
              {content.requirements.length ? (
                <>
                  <CheckList items={content.requirements} />
                  <p className="mt-5 flex items-start gap-2 text-sm text-muted">
                    <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                    {page.requirementsNote}
                  </p>
                </>
              ) : (
                <p className="text-mist">{page.noRequirements}</p>
              )}
            </Block>

            <Block id="process" icon={<MessageSquareText aria-hidden />} title={page.process}>
              <ol className="relative space-y-6 before:absolute before:inset-y-2 before:start-[1.05rem] before:w-px before:bg-line-strong">
                {content.process.map((step, i) => (
                  <li key={step.title} className="relative flex gap-5">
                    <span className="relative z-10 flex h-[2.1rem] w-[2.1rem] shrink-0 items-center justify-center rounded-full border border-brand-400/50 bg-night text-sm font-bold text-brand-200">
                      {i + 1}
                    </span>
                    <div className="pt-1">
                      <h3 className="font-bold text-white">{step.title}</h3>
                      <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Block>

            <div className="grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
              <section aria-labelledby="timing" className="reveal surface rounded-2xl p-6">
                <h2 id="timing" className="flex items-center gap-2.5 text-lg font-bold">
                  <Clock3 className="h-5 w-5 text-brand-300" aria-hidden />
                  {page.timing}
                </h2>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-mist">{content.timing}</p>
              </section>
              <section aria-labelledby="pricing" className="reveal surface rounded-2xl p-6">
                <h2 id="pricing" className="flex items-center gap-2.5 text-lg font-bold">
                  <ReceiptText className="h-5 w-5 text-brand-300" aria-hidden />
                  {page.pricing}
                </h2>
                <p className="mt-3 text-xl font-bold text-white">{priceLabel(service.price)}</p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-mist">{page.pricingText}</p>
              </section>
            </div>

            <section aria-labelledby="notice" className="reveal rounded-2xl border border-accent-500/30 bg-accent-500/[0.07] p-6 sm:p-7">
              <h2 id="notice" className="flex items-center gap-2.5 text-lg font-bold">
                <Info className="h-5 w-5 text-accent-400" aria-hidden />
                {page.notice}
              </h2>
              {content.notice && <p className="mt-3 text-[0.95rem] leading-relaxed text-mist">{content.notice}</p>}
              <p className="mt-3 text-[0.95rem] leading-relaxed text-mist">
                <span className="font-semibold text-white">{category.notice.title}. </span>
                {category.notice.text}
              </p>
            </section>

            {content.faqs.length > 0 && (
              <section aria-labelledby="service-faq" className="border-t border-line pt-10">
                <h2 id="service-faq" className="text-2xl font-bold">
                  {page.faq}
                </h2>
                <FaqAccordion items={content.faqs} className="mt-6" />
              </section>
            )}
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="surface rounded-3xl p-6">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-muted">{page.summaryTitle}</p>
              <dl className="mt-5 divide-y divide-line text-sm">
                {[
                  { icon: <Tag className="h-4 w-4" aria-hidden />, label: page.categoryLabel, value: category.title },
                  { icon: <ReceiptText className="h-4 w-4" aria-hidden />, label: page.priceLabel, value: priceLabel(service.price) },
                  { icon: <Clock3 className="h-4 w-4" aria-hidden />, label: page.timingLabel, value: page.timingShort },
                  { icon: <MessageSquareText className="h-4 w-4" aria-hidden />, label: page.channelLabel, value: page.channelValue },
                ].map((row) => (
                  <div key={row.label} className="flex items-start justify-between gap-4 py-3">
                    <dt className="flex items-center gap-2 text-muted">
                      {row.icon}
                      {row.label}
                    </dt>
                    <dd className="text-end font-medium text-white">{row.value}</dd>
                  </div>
                ))}
              </dl>
              {!unavailable && (
                <div className="mt-6 grid gap-2.5">
                  <LinkButton to={requestTo}>{t.common.requestThis}</LinkButton>
                  <WhatsAppButton variant="secondary" message={whatsappMessage} />
                </div>
              )}
              <p className="mt-5 flex items-start gap-2 rounded-xl bg-white/[0.03] p-3 text-xs leading-relaxed text-muted">
                <KeyRound className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" aria-hidden />
                {page.safety}
              </p>
            </div>
          </aside>
        </div>
      </Container>

      {related.length > 0 && (
        <section aria-labelledby="related" className="py-16 sm:py-20">
          <Container>
            <h2 id="related" className="text-2xl font-bold sm:text-3xl">
              {page.related}
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ServiceCard key={item.id} service={item} showCategory={false} className="reveal" />
              ))}
            </div>
          </Container>
        </section>
      )}

      <CtaBanner title={t.categoryPage.ctaTitle} text={t.categoryPage.ctaText} primaryLabel={t.common.requestThis} primaryTo={requestTo} whatsappMessage={whatsappMessage} />
    </>
  );
}
