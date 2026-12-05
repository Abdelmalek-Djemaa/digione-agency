import { ArrowRight, Check } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';
import { ROUTES } from '../../i18n/paths';
import { LinkButton } from '../ui/Button';
import { Container } from '../ui/layout';
import { HeroVisual } from './HeroVisual';

export function Hero() {
  const { t, path } = useI18n();
  const hero = t.home.hero;

  return (
    <section className="relative pb-16 pt-8 sm:pt-12 lg:pb-24 lg:pt-16">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.08fr_1fr] lg:gap-8">
        <div className="relative z-10 max-w-2xl">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-white/[0.04] py-1.5 pe-4 ps-2 text-xs font-semibold text-mist backdrop-blur sm:text-sm">
            <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-accent-500/15">
              <span className="absolute h-2 w-2 rounded-full bg-accent-500 motion-safe:animate-beacon" aria-hidden />
              <span className="h-2 w-2 rounded-full bg-accent-500" aria-hidden />
            </span>
            {hero.eyebrow}
          </p>

          <h1 className="mt-7 text-[2.35rem] font-extrabold leading-[1.06] tracking-[-0.035em] sm:text-6xl lg:text-[4rem]">
            <span className="block text-white">{hero.titleLine1}</span>
            <span className="text-gradient inline-block pb-1">{hero.titleLine2}</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist/90 sm:text-xl">{hero.text}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <LinkButton
              to={path(ROUTES.services)}
              size="lg"
              iconEnd={<ArrowRight className="h-5 w-5 transition group-hover/btn:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover/btn:-translate-x-0.5" aria-hidden />}
            >
              {hero.primaryCta}
            </LinkButton>
            <LinkButton to={path(ROUTES.request)} size="lg" variant="secondary">
              {hero.secondaryCta}
            </LinkButton>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-mist">
            {hero.points.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-500/20 text-brand-300">
                  <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <HeroVisual />
        </div>
      </Container>
    </section>
  );
}
