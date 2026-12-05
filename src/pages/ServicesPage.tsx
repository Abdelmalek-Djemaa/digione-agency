import { useEffect, useId, useMemo, useState } from 'react';
import { ArrowRight, Search, SearchX, Sparkles, X } from 'lucide-react';
import { Link, useSearchParams } from 'react-router';
import { CategoryIcon } from '../components/icons/CategoryIcon';
import { ServiceCard } from '../components/services/ServiceCards';
import { PageHero } from '../components/shared/blocks';
import { WhatsAppButton } from '../components/shared/WhatsAppButton';
import { LinkButton } from '../components/ui/Button';
import { Container } from '../components/ui/layout';
import { CATEGORIES, type CategoryId } from '../data/catalog';
import { categoryContent, serviceContent } from '../i18n/content';
import { plural } from '../i18n/format';
import { useI18n } from '../i18n/I18nProvider';
import { categoryPath, ROUTES } from '../i18n/paths';
import { cn } from '../lib/cn';
import { useServices } from '../lib/public-content';
import { matchesAll, normalizeForSearch, tokenize } from '../lib/search';
import { Seo } from '../lib/seo';
import { breadcrumbSchema, withoutNulls } from '../lib/structured-data';

export default function ServicesPage() {
  const { t, lang, locale, path } = useI18n();
  const page = t.servicesPage;
  const services = useServices();
  const [params, setParams] = useSearchParams();
  const searchId = useId();

  // Filters live in the URL (?q=…&cat=…) so results can be shared. They are read
  // after mount: the prerendered HTML always shows the full catalogue.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const query = mounted ? (params.get('q') ?? '') : '';
  const catParam = mounted ? params.get('cat') : null;
  const activeCategory = CATEGORIES.find((c) => c.id === catParam || c.slug === catParam)?.id ?? null;

  const update = (next: { q?: string; cat?: CategoryId | null }) => {
    const p = new URLSearchParams(params);
    if (next.q !== undefined) (next.q ? p.set('q', next.q) : p.delete('q'));
    if (next.cat !== undefined) (next.cat ? p.set('cat', next.cat) : p.delete('cat'));
    setParams(p, { replace: true, preventScrollReset: true });
  };

  const index = useMemo(
    () =>
      services.map((service) => {
        const c = serviceContent(locale, service.id);
        const cat = categoryContent(locale, service.category);
        return {
          service,
          haystack: normalizeForSearch([c.title, c.summary, c.keywords.join(' '), cat.title, cat.shortTitle, c.deliverables.join(' ')].join(' ')),
        };
      }),
    [services, locale],
  );

  const tokens = tokenize(query);
  const filtered = index
    .filter((entry) => (!activeCategory || entry.service.category === activeCategory) && matchesAll(entry.haystack, tokens))
    .map((entry) => entry.service);
  const grouped = !tokens.length && !activeCategory;

  const counts = useMemo(() => {
    const map = new Map<CategoryId, number>();
    for (const entry of index) if (matchesAll(entry.haystack, tokens)) map.set(entry.service.category, (map.get(entry.service.category) ?? 0) + 1);
    return map;
  }, [index, tokens]);

  return (
    <>
      <Seo
        title={page.seo.title}
        description={page.seo.description}
        path={ROUTES.services}
        jsonLd={withoutNulls([breadcrumbSchema(lang, [{ name: t.nav.home, path: ROUTES.home }, { name: t.nav.services, path: ROUTES.services }])])}
      />
      <PageHero eyebrow={page.eyebrow} title={page.title} text={page.text} crumbs={[{ name: t.nav.home, path: ROUTES.home }, { name: t.nav.services }]} className="pb-8 lg:pb-10" />

      {/* Search & filters */}
      <div className="sticky top-[4.5rem] z-30 border-y border-line bg-night/85 backdrop-blur-xl">
        <Container className="flex flex-col gap-3 py-4 lg:flex-row lg:items-center">
          <div className="relative lg:w-[22rem] lg:shrink-0">
            <label htmlFor={searchId} className="sr-only">
              {page.searchLabel}
            </label>
            <Search className="pointer-events-none absolute start-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted" aria-hidden />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => update({ q: e.target.value })}
              placeholder={page.searchPlaceholder}
              autoComplete="off"
              enterKeyHint="search"
              className="h-12 w-full rounded-xl border border-line-strong bg-night-2/80 pe-11 ps-11 text-[0.95rem] text-white placeholder:text-muted/70 focus:border-brand-400 focus:outline-none focus:ring-4 focus:ring-brand-500/15 [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => update({ q: '' })}
                className="absolute end-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-muted hover:bg-white/10 hover:text-white"
                aria-label={page.clearSearch}
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            )}
          </div>
          <div role="group" aria-label={page.filterLabel} className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-wrap lg:px-0">
            <FilterChip active={!activeCategory} onClick={() => update({ cat: null })}>
              {page.all}
            </FilterChip>
            {CATEGORIES.map((category) => (
              <FilterChip key={category.id} active={activeCategory === category.id} onClick={() => update({ cat: activeCategory === category.id ? null : category.id })}>
                <CategoryIcon id={category.id} className="h-4 w-4" />
                {categoryContent(locale, category.id).shortTitle}
                <span className="text-xs text-muted">{counts.get(category.id) ?? 0}</span>
              </FilterChip>
            ))}
          </div>
        </Container>
      </div>

      <Container className="py-10 lg:py-14">
        <p className="text-sm text-muted" aria-live="polite">
          {plural(lang, page.results, filtered.length)}
        </p>

        {filtered.length === 0 ? (
          <div className="mt-8 flex flex-col items-center rounded-3xl border border-dashed border-line-strong px-6 py-16 text-center">
            <SearchX className="h-10 w-10 text-muted" aria-hidden />
            <h2 className="mt-5 text-xl font-bold">{page.emptyTitle}</h2>
            <p className="mt-3 max-w-md text-muted">{page.emptyText}</p>
            <LinkButton to={`${path(ROUTES.request)}?service=other`} className="mt-7">
              {page.customCta}
            </LinkButton>
          </div>
        ) : grouped ? (
          <div className="mt-6 space-y-16">
            {CATEGORIES.map((category) => {
              const items = filtered.filter((s) => s.category === category.id);
              if (!items.length) return null;
              const content = categoryContent(locale, category.id);
              return (
                <section key={category.id} aria-labelledby={`cat-${category.id}`}>
                  <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
                    <div className="flex items-center gap-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-400/30 bg-brand-500/15 text-white">
                        <CategoryIcon id={category.id} className="h-6 w-6" />
                      </span>
                      <div>
                        <h2 id={`cat-${category.id}`} className="text-2xl font-bold">
                          {content.title}
                        </h2>
                        <p className="mt-0.5 text-sm text-muted">{content.tagline}</p>
                      </div>
                    </div>
                    <Link to={path(categoryPath(category))} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300 hover:text-brand-200">
                      {t.common.learnMore}
                      <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
                    </Link>
                  </div>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((service) => (
                      <ServiceCard key={service.id} service={service} showCategory={false} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((service) => (
              <ServiceCard key={service.id} service={service} showCategory={!activeCategory} />
            ))}
          </div>
        )}

        {/* Custom request */}
        <div className="mt-16 flex flex-col items-start gap-6 rounded-3xl border border-accent-500/25 bg-[linear-gradient(120deg,rgb(255_133_0/0.10),rgb(17_28_48/0.6)_55%)] p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-500/15 text-accent-400">
              <Sparkles className="h-6 w-6" aria-hidden />
            </span>
            <div>
              <h2 className="text-xl font-bold">{page.customTitle}</h2>
              <p className="mt-2 max-w-2xl text-muted">{page.customText}</p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <LinkButton to={`${path(ROUTES.request)}?service=other`} variant="accent">
              {page.customCta}
            </LinkButton>
            <WhatsAppButton variant="secondary" message={t.whatsapp.custom} />
          </div>
        </div>
      </Container>
    </>
  );
}

function FilterChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-sm font-medium transition',
        active ? 'border-brand-400/70 bg-brand-500/20 text-white' : 'border-line-strong bg-white/[0.03] text-mist hover:border-white/30 hover:text-white',
      )}
    >
      {children}
    </button>
  );
}
