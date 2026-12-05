import { ArrowRight, Info } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { CategoryIcon } from '../components/icons/CategoryIcon';
import { PortfolioShowcase } from '../components/services/Portfolio';
import { ServiceCard } from '../components/services/ServiceCards';
import { CtaBanner, FaqAccordion, PageHero } from '../components/shared/blocks';
import { WhatsAppButton } from '../components/shared/WhatsAppButton';
import { LinkButton } from '../components/ui/Button';
import { Container, Section, SectionHeader } from '../components/ui/layout';
import { CATEGORIES, getCategoryBySlug } from '../data/catalog';
import { categoryContent } from '../i18n/content';
import { fmt } from '../i18n/format';
import { useI18n } from '../i18n/I18nProvider';
import { categoryPath, ROUTES } from '../i18n/paths';
import { useServices } from '../lib/public-content';
import { Seo } from '../lib/seo';
import { breadcrumbSchema, faqSchema, withoutNulls } from '../lib/structured-data';
import NotFoundPage from './NotFoundPage';

export default function CategoryPage() {
  const { categorySlug = '' } = useParams();
  const { t, lang, locale, path } = useI18n();
  const services = useServices();
  const category = getCategoryBySlug(categorySlug);
  if (!category) return <NotFoundPage />;

  const content = categoryContent(locale, category.id);
  const items = services.filter((s) => s.category === category.id);
  const crumbs = [
    { name: t.nav.home, path: ROUTES.home },
    { name: t.nav.services, path: ROUTES.services },
    { name: content.title, path: categoryPath(category) },
  ];
  const showcase = category.id === 'design' || category.id === 'digital';

  return (
    <>
      <Seo
        title={content.seo.title}
        description={content.seo.description}
        path={categoryPath(category)}
        jsonLd={withoutNulls([breadcrumbSchema(lang, crumbs), faqSchema(content.faqs)])}
      />
      <PageHero
        eyebrow={content.shortTitle}
        title={content.title}
        text={content.intro[0]}
        crumbs={[crumbs[0], crumbs[1], { name: content.title }]}
        aside={
          <div className="relative mx-auto hidden aspect-square w-full max-w-xs items-center justify-center lg:flex" aria-hidden>
            <div className="absolute inset-0 rounded-full border border-brand-400/15" />
            <div className="absolute inset-8 rounded-full border border-dashed border-brand-400/25 motion-safe:animate-spin-slow" />
            <div className="absolute inset-16 rounded-full bg-brand-500/20 blur-2xl" />
            <div className="relative flex h-32 w-32 items-center justify-center rounded-[2rem] border border-white/10 bg-[linear-gradient(150deg,rgb(36_107_254/0.45),rgb(17_28_48/0.95))] shadow-[0_30px_70px_-25px_rgb(36_107_254/0.9)]">
              <CategoryIcon id={category.id} className="h-16 w-16 text-white" />
            </div>
          </div>
        }
      >
        <LinkButton to={`${path(ROUTES.request)}?category=${category.id}`} size="lg">
          {t.common.requestService}
        </LinkButton>
        <WhatsAppButton size="lg" variant="secondary" message={fmt(t.whatsapp.category, { category: content.title })} />
      </PageHero>

      <Container>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          {content.intro.slice(1).map((paragraph, i) => (
            <p key={i} className="text-lg leading-relaxed text-mist/90">
              {paragraph}
            </p>
          ))}
          <aside className="flex gap-4 rounded-2xl border border-accent-500/30 bg-accent-500/[0.07] p-6 lg:col-start-2" aria-label={t.categoryPage.noticeLabel}>
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-accent-400" aria-hidden />
            <div>
              <p className="font-bold text-white">{content.notice.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-mist">{content.notice.text}</p>
            </div>
          </aside>
        </div>
      </Container>

      <Section labelledBy="category-services" className="py-16 sm:py-20">
        <Container>
          <SectionHeader id="category-services" title={t.categoryPage.servicesTitle} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((service) => (
              <ServiceCard key={service.id} service={service} showCategory={false} className="reveal" />
            ))}
          </div>
        </Container>
      </Section>

      <Section labelledBy="category-highlights" className="bg-night-2/40 py-16 sm:py-20">
        <Container>
          <SectionHeader id="category-highlights" title={t.categoryPage.highlightsTitle} />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {content.highlights.map((highlight, i) => (
              <div key={highlight.title} className="reveal surface rounded-2xl p-7">
                <span className="text-sm font-extrabold text-accent-400">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-bold text-white">{highlight.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{highlight.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {showcase && <PortfolioShowcase category={category.id} />}

      <Section labelledBy="category-faq" className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeader id="category-faq" title={t.categoryPage.faqTitle} />
            <div className="mt-8">
              <p className="mb-3 text-sm font-semibold text-white">{t.categoryPage.otherCategories}</p>
              <ul className="flex flex-wrap gap-2">
                {CATEGORIES.filter((c) => c.id !== category.id).map((other) => (
                  <li key={other.id}>
                    <Link
                      to={path(categoryPath(other))}
                      className="inline-flex items-center gap-2 rounded-full border border-line-strong px-3.5 py-2 text-sm text-mist transition hover:border-brand-400/50 hover:text-white"
                    >
                      <CategoryIcon id={other.id} className="h-4 w-4" />
                      {categoryContent(locale, other.id).shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <FaqAccordion items={content.faqs} />
        </Container>
      </Section>

      <CtaBanner
        title={t.categoryPage.ctaTitle}
        text={t.categoryPage.ctaText}
        primaryLabel={t.common.requestService}
        primaryTo={`${path(ROUTES.request)}?category=${category.id}`}
        whatsappMessage={fmt(t.whatsapp.category, { category: content.title })}
        secondary={
          <LinkButton to={path(ROUTES.services)} size="lg" variant="secondary" iconEnd={<ArrowRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden />}>
            {t.nav.allServices}
          </LinkButton>
        }
      />
    </>
  );
}
