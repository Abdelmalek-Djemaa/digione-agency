import { getService, type CategoryId, type ServiceId } from '../data/catalog';
import type { CategoryContent, ServiceContent } from '../data/types';
import type { Locale } from '../locales/types';

/** Texts of a service in the given locale. */
export function serviceContent(locale: Locale, id: ServiceId): ServiceContent {
  const def = getService(id);
  if (!def) throw new Error(`Unknown service: ${id}`);
  return (locale.categories[def.category].services as Record<string, ServiceContent>)[id];
}

/** Texts of a category in the given locale. */
export function categoryContent(locale: Locale, id: CategoryId): CategoryContent {
  return locale.categories[id].category;
}
