import { ExternalLink, ImageIcon } from 'lucide-react';
import type { CategoryId } from '../../data/catalog';
import { useI18n } from '../../i18n/I18nProvider';
import { usePortfolio } from '../../lib/public-content';
import { Container, Section, SectionHeader } from '../ui/layout';

/** Real projects published from the admin dashboard; an honest empty state until then. */
export function PortfolioShowcase({ category }: { category: CategoryId }) {
  const { t, lang } = useI18n();
  const copy = t.categoryPage.portfolio;
  const items = usePortfolio().filter((item) => item.category === category);

  return (
    <Section labelledBy="portfolio-title" className="py-16 sm:py-20">
      <Container>
        <SectionHeader id="portfolio-title" title={copy.title} text={copy.text} />
        {items.length ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => {
              const title = item.title[lang] || item.title.fr;
              const description = item.description[lang] || item.description.fr;
              return (
                <article key={item.id} className="surface group overflow-hidden rounded-2xl">
                  <div className="aspect-[4/3] overflow-hidden bg-night-2">
                    {item.image_url ? (
                      <img src={item.image_url} alt={title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                    ) : (
                      <div className="flex h-full items-center justify-center text-muted">
                        <ImageIcon className="h-10 w-10" aria-hidden />
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-white">{title}</h3>
                    {description && <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>}
                    {item.project_url && (
                      <a
                        href={item.project_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300 hover:text-brand-200"
                      >
                        {copy.viewProject}
                        <ExternalLink className="h-4 w-4" aria-hidden />
                        <span className="sr-only">{t.a11y.newTab}</span>
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex aspect-[4/3] flex-col items-center justify-center rounded-2xl border border-dashed border-line-strong bg-panel/30 p-6 text-center" aria-hidden={i > 0}>
                <ImageIcon className="h-8 w-8 text-line-strong" aria-hidden />
                {i === 0 ? (
                  <>
                    <p className="mt-4 font-semibold text-mist">{copy.emptyTitle}</p>
                    <p className="mt-1 text-sm text-muted">{copy.emptyText}</p>
                  </>
                ) : (
                  <span className="mt-4 h-2.5 w-24 rounded-full bg-white/[0.06]" />
                )}
              </div>
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
