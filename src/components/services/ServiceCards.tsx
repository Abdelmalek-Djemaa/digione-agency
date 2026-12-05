import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import { servicesIn, type CategoryDef, type PriceDef, type ServiceDef } from '../../data/catalog';
import { categoryContent, serviceContent } from '../../i18n/content';
import { fmt, formatNumber, plural } from '../../i18n/format';
import { useI18n } from '../../i18n/I18nProvider';
import { categoryPath, servicePath } from '../../i18n/paths';
import { cn } from '../../lib/cn';
import { CategoryIcon } from '../icons/CategoryIcon';
import { Badge, IconTile } from '../ui/layout';
import { SpotlightCard } from '../ui/SpotlightCard';

export function usePriceLabel() {
  const { t, lang } = useI18n();
  return (price: PriceDef) => {
    if (price.type === 'quote') return t.common.priceOnRequest;
    const amount = formatNumber(lang, price.amount);
    return fmt(price.type === 'from' ? t.common.priceFrom : t.common.priceFixed, { amount });
  };
}

export function ServiceCard({ service, showCategory = true, className }: { service: ServiceDef; showCategory?: boolean; className?: string }) {
  const { t, locale, path } = useI18n();
  const priceLabel = usePriceLabel();
  const content = serviceContent(locale, service.id);
  const Icon = service.icon;

  return (
    <SpotlightCard className={cn('group relative flex h-full flex-col p-6 transition duration-300 hover:-translate-y-0.5 hover:border-brand-400/35', className)}>
      <div className="flex items-start justify-between gap-3">
        <IconTile>
          <Icon strokeWidth={1.7} aria-hidden />
        </IconTile>
        {showCategory && <Badge>{categoryContent(locale, service.category).shortTitle}</Badge>}
      </div>
      <h3 className="mt-5 text-lg font-bold leading-snug text-white">
        <Link to={path(servicePath(service))} className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:outline-brand-400">
          {content.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{content.summary}</p>
      <div className="mt-auto flex items-center justify-between gap-3 pt-6 text-sm">
        <span className="font-medium text-mist">{priceLabel(service.price)}</span>
        <span className="inline-flex items-center gap-1 font-semibold text-brand-300 transition group-hover:gap-2 group-hover:text-brand-200">
          {t.common.viewDetails}
          <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
        </span>
      </div>
    </SpotlightCard>
  );
}

export function CategoryCard({ category, count, className }: { category: CategoryDef; count?: number; className?: string }) {
  const { t, lang, locale, path } = useI18n();
  const content = categoryContent(locale, category.id);
  const total = count ?? servicesIn(category.id).length;

  return (
    <SpotlightCard className={cn('reveal group relative flex h-full flex-col overflow-hidden p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-400/35', className)}>
      <div className="pointer-events-none absolute -end-16 -top-16 h-44 w-44 rounded-full bg-brand-500/10 blur-2xl transition duration-500 group-hover:bg-brand-500/20" aria-hidden />
      <div className="flex items-center justify-between">
        <IconTile size="lg">
          <CategoryIcon id={category.id} />
        </IconTile>
        <span className="text-xs font-semibold text-muted">{plural(lang, t.common.servicesCount, total)}</span>
      </div>
      <h3 className="mt-6 text-xl font-bold text-white">
        <Link to={path(categoryPath(category))} className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:outline-brand-400">
          {content.title}
        </Link>
      </h3>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{content.tagline}</p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-semibold text-brand-300 transition group-hover:gap-2.5 group-hover:text-brand-200">
        {t.common.viewServices}
        <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
      </span>
    </SpotlightCard>
  );
}
