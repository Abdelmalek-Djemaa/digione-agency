import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Locale } from '../../locales/types';
import { reportError } from '../lib/errors';
import { createCatalogLabels, loadFrenchLocale, type CatalogLabels } from '../lib/locales';

const LabelsContext = createContext<CatalogLabels>(createCatalogLabels(null));

/** Loads the French site texts once and exposes service / category titles. */
export function LabelsProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale | null>(null);

  useEffect(() => {
    let active = true;
    loadFrenchLocale()
      .then((loaded) => {
        if (active) setLocale(loaded);
      })
      .catch(reportError); // Titles then fall back to the catalogue ids.
    return () => {
      active = false;
    };
  }, []);

  const labels = useMemo(() => createCatalogLabels(locale), [locale]);
  return <LabelsContext value={labels}>{children}</LabelsContext>;
}

export function useLabels(): CatalogLabels {
  return useContext(LabelsContext);
}
