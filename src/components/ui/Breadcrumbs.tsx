import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
import { useI18n } from '../../i18n/I18nProvider';

export interface Crumb {
  name: string;
  /** Route path; omit for the current page. */
  path?: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const { t, path } = useI18n();
  return (
    <nav aria-label={t.a11y.breadcrumb} className="text-sm">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-muted">
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-1.5">
            {index > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60 rtl:-scale-x-100" aria-hidden />}
            {item.path ? (
              <Link to={path(item.path)} className="transition-colors hover:text-white">
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-mist">
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
