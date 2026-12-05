import type { CategoryId } from '../../data/catalog';

/**
 * Custom duotone icons for the six service domains: a white line drawing
 * with one orange accent, on the 24px grid used by the Lucide icons.
 */
const ACCENT = '#FF8500';

const icons: Record<CategoryId, React.ReactNode> = {
  administrative: (
    <>
      <path d="M7 3h7l5 5v4.5M19 20v.1M12.5 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2" />
      <path d="M14 3v5h5" />
      <path d="M8.5 11.5h6M8.5 15h3.5" />
      <circle cx="17" cy="17.5" r="4" fill={ACCENT} stroke="none" />
      <path d="m15.3 17.6 1.2 1.2 2.3-2.4" stroke="#fff" strokeWidth="1.6" />
    </>
  ),
  visa: (
    <>
      <rect x="4" y="2.5" width="12.5" height="19" rx="2" />
      <circle cx="10.25" cy="10" r="3.2" />
      <path d="M7.05 10h6.4M10.25 6.8c1.3 1.6 1.3 4.8 0 6.4M10.25 6.8c-1.3 1.6-1.3 4.8 0 6.4" />
      <path d="M7.5 16.8h5.5" />
      <path d="m13.6 15.4 7.9-4.1-2.9 9-1.9-3.2-3.1-1.7Z" fill={ACCENT} stroke={ACCENT} strokeLinejoin="round" />
    </>
  ),
  students: (
    <>
      <path d="m2.5 9.5 9.5-4.6 9.5 4.6-9.5 4.6-9.5-4.6Z" />
      <path d="M6.5 11.6v4.3c0 1.6 2.5 3 5.5 3s5.5-1.4 5.5-3v-4.3" />
      <path d="M19.8 10.4v5.2" stroke={ACCENT} strokeWidth="1.8" />
      <circle cx="19.8" cy="17.3" r="1.6" fill={ACCENT} stroke="none" />
    </>
  ),
  career: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2.5" />
      <path d="M9 7V5.6A1.6 1.6 0 0 1 10.6 4h2.8A1.6 1.6 0 0 1 15 5.6V7" />
      <path d="M3 12.6h7.2M13.8 12.6H21" />
      <rect x="10.2" y="10.8" width="3.6" height="3.6" rx="0.9" fill={ACCENT} stroke="none" />
    </>
  ),
  design: (
    <>
      <path d="M4 19.5C6.5 9 16.5 16 20 5" />
      <path d="M20 5 13.5 3.2" />
      <rect x="2.5" y="18" width="3" height="3" rx="0.6" />
      <rect x="18.5" y="3.5" width="3" height="3" rx="0.6" />
      <circle cx="13.5" cy="3.2" r="1.3" />
      <circle cx="11.6" cy="12.6" r="2.4" fill={ACCENT} stroke="none" />
    </>
  ),
  digital: (
    <>
      <rect x="3" y="5" width="18" height="15" rx="2.5" />
      <path d="M3 9h12.5" />
      <path d="m9.6 12.2-2.6 2.6 2.6 2.6M14.4 12.2l2.6 2.6-2.6 2.6" />
      <path
        d="m19.6 1.6.95 2.25 2.25.95-2.25.95-.95 2.25-.95-2.25-2.25-.95 2.25-.95.95-2.25Z"
        fill={ACCENT}
        stroke={ACCENT}
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
    </>
  ),
};

export function CategoryIcon({ id, className }: { id: CategoryId; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {icons[id]}
    </svg>
  );
}
