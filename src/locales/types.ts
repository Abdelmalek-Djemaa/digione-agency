import type { CategoryId } from '../data/catalog';
import type { CategoryLocale, LegalDocs } from '../data/types';
import type { UiStrings } from './fr/ui';

export type { UiStrings };

/** Everything the site needs to render in one language. */
export interface Locale {
  ui: UiStrings;
  legal: LegalDocs;
  categories: { [C in CategoryId]: CategoryLocale<C> };
}
