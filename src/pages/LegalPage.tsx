import { Link } from 'react-router';
import { PageHero } from '../components/shared/blocks';
import { Container } from '../components/ui/layout';
import { fmt, formatDate } from '../i18n/format';
import { useI18n } from '../i18n/I18nProvider';
import { ROUTES } from '../i18n/paths';
import { Seo } from '../lib/seo';
import { breadcrumbSchema, withoutNulls } from '../lib/structured-data';

export default function LegalPage({ doc }: { doc: 'privacy' | 'terms' }) {
  const { t, lang, locale, path } = useI18n();
  const content = locale.legal[doc];
  const route = doc === 'privacy' ? ROUTES.privacy : ROUTES.terms;
  const other = doc === 'privacy' ? { to: ROUTES.terms, label: t.legal.terms } : { to: ROUTES.privacy, label: t.legal.privacy };

  return (
    <>
      <Seo
        title={content.title}
        description={content.description}
        path={route}
        type="article"
        jsonLd={withoutNulls([breadcrumbSchema(lang, [{ name: t.nav.home, path: ROUTES.home }, { name: content.title, path: route }])])}
      />
      <PageHero
        title={content.title}
        crumbs={[{ name: t.nav.home, path: ROUTES.home }, { name: content.title }]}
        text={<p className="text-base text-muted">{fmt(t.legal.updated, { date: formatDate(lang, content.updated) })}</p>}
        className="pb-8 lg:pb-10"
      />
      <Container className="pb-24">
        <div className="grid gap-12 lg:grid-cols-[16rem_1fr]">
          <nav aria-label={t.legal.toc} className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">{t.legal.toc}</p>
            <ol className="mt-4 space-y-1 border-s border-line">
              {content.sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="-ms-px block border-s border-transparent py-1.5 ps-4 text-sm text-muted transition hover:border-brand-400 hover:text-white">
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
            <Link to={path(other.to)} className="mt-6 inline-block text-sm font-semibold text-brand-300 hover:text-brand-200">
              {other.label}
            </Link>
          </nav>

          <article className="prose-digione max-w-3xl text-[1.02rem] leading-relaxed text-mist">
            <div className="space-y-4">
              {content.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {content.sections.map((section) => (
              <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-28 border-t border-line pt-8 mt-10">
                <h2 id={`${section.id}-title`} className="mb-4 text-xl font-bold sm:text-2xl">
                  {section.title}
                </h2>
                {section.body.map((block, i) =>
                  typeof block === 'string' ? (
                    <p key={i}>{block}</p>
                  ) : (
                    <ul key={i}>
                      {block.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ),
                )}
              </section>
            ))}
          </article>
        </div>
      </Container>
    </>
  );
}
