import { useRef, type KeyboardEvent, type ReactNode } from 'react';
import { LANGS, type Lang } from '../../i18n/types';
import { LANG_NATIVE } from '../lib/labels';
import { cx } from './cx';

const tabId = (base: string, lang: Lang) => `${base}-tab-${lang}`;
const panelId = (base: string, lang: Lang) => `${base}-panel-${lang}`;

interface LangTabsProps {
  idBase: string;
  active: Lang;
  onChange: (lang: Lang) => void;
  /** Languages with a field to correct (marked with a red dot). */
  invalid?: Partial<Record<Lang, boolean>>;
  /** Languages not translated yet (marked with an amber dot; the site then shows the French text). */
  missing?: Partial<Record<Lang, boolean>>;
  label?: string;
}

/** FR / AR / EN tabs for translated fields (arrow keys move between tabs). */
export function LangTabs({ idBase, active, onChange, invalid, missing, label = 'Langue du contenu' }: LangTabsProps) {
  const tabs = useRef<Partial<Record<Lang, HTMLButtonElement | null>>>({});

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number | null = null;
    if (event.key === 'ArrowRight') next = (index + 1) % LANGS.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + LANGS.length) % LANGS.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = LANGS.length - 1;
    if (next === null) return;
    event.preventDefault();
    const lang = LANGS[next];
    onChange(lang);
    tabs.current[lang]?.focus();
  };

  return (
    <div role="tablist" aria-label={label} className="inline-flex max-w-full rounded-xl border border-line bg-night-2/70 p-1">
      {LANGS.map((lang, index) => {
        const selected = lang === active;
        return (
          <button
            key={lang}
            ref={(element) => {
              tabs.current[lang] = element;
            }}
            type="button"
            role="tab"
            id={tabId(idBase, lang)}
            aria-controls={panelId(idBase, lang)}
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(lang)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={cx(
              'inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
              selected ? 'bg-brand-500 text-white shadow-sm' : 'text-muted hover:bg-white/[0.06] hover:text-white',
            )}
          >
            <span lang={lang}>{LANG_NATIVE[lang]}</span>
            {invalid?.[lang] ? (
              <>
                <span className="size-1.5 rounded-full bg-rose-400" aria-hidden="true" />
                <span className="sr-only">(à corriger)</span>
              </>
            ) : missing?.[lang] ? (
              <>
                <span className="size-1.5 rounded-full bg-amber-400" aria-hidden="true" />
                <span className="sr-only">(à traduire)</span>
              </>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export function LangPanel({
  idBase,
  lang,
  active,
  children,
}: {
  idBase: string;
  lang: Lang;
  active: Lang;
  children: ReactNode;
}) {
  return (
    <div
      role="tabpanel"
      id={panelId(idBase, lang)}
      aria-labelledby={tabId(idBase, lang)}
      hidden={lang !== active}
      className="space-y-4"
    >
      {children}
    </div>
  );
}

/** Hint under an optional translation field. */
export function translationHint(lang: Lang): string | undefined {
  if (lang === 'fr') return undefined;
  return `Facultatif : laissé vide, le texte français s'affiche sur la version ${lang === 'ar' ? 'arabe' : 'anglaise'} du site.`;
}

/** Props for an input holding text in `lang` (right-to-left for Arabic). */
export function langInputProps(lang: Lang): { lang: Lang; dir: 'ltr' | 'rtl' } {
  return { lang, dir: lang === 'ar' ? 'rtl' : 'ltr' };
}
