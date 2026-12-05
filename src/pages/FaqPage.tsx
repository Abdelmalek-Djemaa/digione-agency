import { useId, useMemo, useState } from 'react';
import { MessageCircleQuestion, Search, X } from 'lucide-react';
import { CtaBanner, FaqAccordion, PageHero } from '../components/shared/blocks';
import { LinkButton } from '../components/ui/Button';
import { Container } from '../components/ui/layout';
import { useI18n } from '../i18n/I18nProvider';
import { ROUTES } from '../i18n/paths';
import { cn } from '../lib/cn';
import { FAQ_GROUPS, type FaqGroup } from '../lib/backend/types';
import { useFaqEntries } from '../lib/public-content';
import { matchesAll, normalizeForSearch, tokenize } from '../lib/search';
import { Seo } from '../lib/seo';
import { breadcrumbSchema, faqSchema, withoutNulls } from '../lib/structured-data';

export default function FaqPage() {
  const { t, lang, path } = useI18n();
  const faq = t.faq;
  const entries = useFaqEntries(lang, faq.items);
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<FaqGroup | 'all'>('all');
  const searchId = useId();

  const indexed = useMemo(() => entries.map((entry) => ({ entry, haystack: normalizeForSearch(`${entry.q} ${entry.a}`) })), [entries]);
  const tokens = tokenize(query);
  const visible = indexed.filter(({ entry, haystack }) => (group === 'all' || entry.group === group) && matchesAll(haystack, tokens)).map(({ entry }) => entry);
  const groups = FAQ_GROUPS.filter((g) => entries.some((e) => e.group === g));

  return (
    <>
      <Seo
        title={faq.seo.title}
        description={faq.seo.description}
        path={ROUTES.faq}
        jsonLd={withoutNulls([breadcrumbSchema(lang, [{ name: t.nav.home, path: ROUTES.home }, { name: t.nav.faq, path: ROUTES.faq }]), faqSchema(faq.items)])}
      />
      <PageHero eyebrow={faq.eyebrow} title={faq.title} text={faq.text} crumbs={[{ name: t.nav.home, path: ROUTES.home }, { name: t.nav.faq }]}>
        <div className="relative w-full max-w-xl">
          <label htmlFor={searchId} className="sr-only">
            {faq.searchLabel}
          </label>
          <Search className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" aria-hidden />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={faq.searchPlaceholder}
            className="h-14 w-full rounded-2xl border border-line-strong bg-night-2/80 pe-12 ps-12 text-white placeholder:text-muted/70 focus:border-brand-400 focus:outline-none focus:ring-4 focus:ring-brand-500/15 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute end-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-muted hover:bg-white/10 hover:text-white"
              aria-label={t.servicesPage.clearSearch}
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          )}
        </div>
      </PageHero>

      <Container className="pb-8">
        <div className="grid gap-10 lg:grid-cols-[15rem_1fr]">
          <div role="group" aria-label={faq.title} className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 lg:sticky lg:top-28 lg:mx-0 lg:flex-col lg:self-start lg:overflow-visible lg:px-0">
            {(['all', ...groups] as const).map((g) => (
              <button
                key={g}
                type="button"
                aria-pressed={group === g}
                onClick={() => setGroup(g)}
                className={cn(
                  'shrink-0 whitespace-nowrap rounded-xl px-4 py-2.5 text-start text-sm font-medium transition',
                  group === g ? 'bg-brand-500/15 text-white ring-1 ring-brand-400/50' : 'text-mist hover:bg-white/[0.05] hover:text-white',
                )}
              >
                {g === 'all' ? faq.all : faq.groups[g]}
              </button>
            ))}
          </div>

          <div aria-live="polite">
            {visible.length ? (
              group === 'all' && !tokens.length ? (
                <div className="space-y-10">
                  {groups.map((g) => (
                    <section key={g} aria-labelledby={`faq-${g}`}>
                      <h2 id={`faq-${g}`} className="mb-4 text-xl font-bold">
                        {faq.groups[g]}
                      </h2>
                      <FaqAccordion items={visible.filter((e) => e.group === g)} />
                    </section>
                  ))}
                </div>
              ) : (
                <FaqAccordion items={visible} />
              )
            ) : (
              <div className="rounded-3xl border border-dashed border-line-strong px-6 py-14 text-center">
                <MessageCircleQuestion className="mx-auto h-10 w-10 text-muted" aria-hidden />
                <p className="mt-4 text-mist">{faq.empty}</p>
              </div>
            )}
          </div>
        </div>
      </Container>

      <CtaBanner
        title={faq.stillTitle}
        text={faq.stillText}
        primaryLabel={faq.stillCta}
        primaryTo={path(ROUTES.contact)}
        secondary={
          <LinkButton to={path(ROUTES.request)} size="lg" variant="secondary">
            {t.nav.request}
          </LinkButton>
        }
      />
    </>
  );
}
