import type { CSSProperties } from 'react';
import { CATEGORIES } from '../../data/catalog';
import { categoryContent } from '../../i18n/content';
import { useI18n } from '../../i18n/I18nProvider';
import { LogoMark } from '../brand/Logo';
import { CategoryIcon } from '../icons/CategoryIcon';

/** Node positions (% of the square) on a hexagon around the centre. */
const NODES: Array<{ x: number; y: number }> = [
  { x: 31, y: 20 }, // administrative
  { x: 69, y: 20 }, // visa
  { x: 85, y: 50 }, // students
  { x: 69, y: 80 }, // career
  { x: 31, y: 80 }, // design
  { x: 15, y: 50 }, // digital
];

/**
 * "One click. All your services": the six domains converge on the D1 mark,
 * which a cursor clicks. Decorative (one accessible label for the whole).
 */
export function HeroVisual() {
  const { t, locale } = useI18n();

  return (
    <div role="img" aria-label={t.a11y.heroVisual} className="relative mx-auto aspect-square w-full max-w-[34rem] select-none" dir="ltr">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        <defs>
          <radialGradient id="hero-core" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#246BFE" stopOpacity="0.45" />
            <stop offset="0.55" stopColor="#246BFE" stopOpacity="0.12" />
            <stop offset="1" stopColor="#246BFE" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hero-line" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8DB0FF" stopOpacity="0.15" />
            <stop offset="1" stopColor="#8DB0FF" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        <circle cx="50" cy="50" r="30" fill="url(#hero-core)" className="animate-glow" />
        <circle cx="50" cy="50" r="46" fill="none" stroke="rgb(148 163 184 / 0.10)" strokeWidth="0.2" />
        <g className="origin-center animate-spin-slow [transform-box:fill-box]">
          <circle cx="50" cy="50" r="36" fill="none" stroke="rgb(141 176 255 / 0.28)" strokeWidth="0.25" strokeDasharray="0.6 2.4" />
        </g>
        <circle cx="50" cy="50" r="24" fill="none" stroke="rgb(141 176 255 / 0.16)" strokeWidth="0.2" />

        {NODES.map((node, i) => (
          <g key={i}>
            <line x1={node.x} y1={node.y} x2="50" y2="50" stroke="url(#hero-line)" strokeWidth="0.22" />
            <line
              x1={node.x}
              y1={node.y}
              x2="50"
              y2="50"
              stroke={i % 2 ? '#FF9F33' : '#8DB0FF'}
              strokeWidth="0.75"
              strokeLinecap="round"
              strokeDasharray="0.01 7.99"
              className="animate-flow"
              style={{ animationDuration: `${4.2 + (i % 3) * 0.7}s`, animationDelay: `${-i * 0.6}s` }}
            />
          </g>
        ))}
      </svg>

      {/* Click ripple + D1 mark */}
      <div className="absolute left-1/2 top-1/2 w-[32%] -translate-x-1/2 -translate-y-1/2">
        <div className="absolute inset-0 animate-ripple rounded-full border border-brand-300/60" aria-hidden />
        <div className="relative aspect-square rounded-[28%] border border-white/10 bg-[linear-gradient(160deg,rgb(23_37_64/0.95),rgb(8_13_25/0.95))] p-[14%] shadow-[0_30px_60px_-20px_rgb(36_107_254/0.65),inset_0_1px_0_rgb(255_255_255/0.08)]">
          <LogoMark className="h-full w-full drop-shadow-[0_6px_18px_rgb(36_107_254/0.55)]" />
        </div>
        {/* light reflection under the mark, as in the logo */}
        <div className="absolute -bottom-[22%] left-1/2 h-[10%] w-[90%] -translate-x-1/2 rounded-full bg-brand-500/60 blur-xl" aria-hidden />
      </div>

      {/* Cursor clicking the mark */}
      <div className="absolute left-[58%] top-[57%] w-[11%]" aria-hidden>
        <svg viewBox="0 0 24 24" className="absolute -left-[38%] -top-[42%] w-[70%] origin-bottom-right animate-rays overflow-visible">
          <g stroke="#FFB766" strokeWidth="1.8" strokeLinecap="round">
            <path d="M12 2.5v4.2M3.5 7.5l3.2 2.6M2.8 16.2l4-.9" />
          </g>
        </svg>
        <svg viewBox="0 0 24 24" className="w-full origin-top-left animate-press drop-shadow-[0_8px_14px_rgb(0_0_0/0.5)]">
          <path d="M4 2.6v17.2l4.7-4.4 3.1 6.9 3.1-1.4-3-6.8 6.4-.3Z" fill="#FF8500" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Service domain chips */}
      {CATEGORIES.map((category, i) => {
        const node = NODES[i];
        const style: CSSProperties = { left: `${node.x}%`, top: `${node.y}%` };
        return (
          <div key={category.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={style}>
            <div className="animate-float" style={{ animationDelay: `${-i * 1.15}s`, animationDuration: `${6.5 + (i % 3)}s` }}>
              <div className="glass flex items-center gap-1.5 rounded-full py-1.5 pe-3 ps-1.5 shadow-[0_12px_30px_-14px_rgb(0_0_0/0.8)] sm:gap-2 sm:py-2 sm:pe-4 sm:ps-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-500/25 text-white sm:h-7 sm:w-7">
                  <CategoryIcon id={category.id} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </span>
                <span className="max-w-[6.5rem] truncate text-[0.68rem] font-semibold text-white sm:max-w-[9rem] sm:text-xs" dir="auto">
                  {categoryContent(locale, category.id).shortTitle}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
