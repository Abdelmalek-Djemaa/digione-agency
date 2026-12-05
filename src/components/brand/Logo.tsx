import { useId } from 'react';
import { cn } from '../../lib/cn';

/**
 * D1 monogram: a "D" holding an italic "1", wrapped by an orbit that passes
 * behind the letter at the top and in front of it at the bottom, with
 * "pixels" escaping from the top-left corner.
 */
export function LogoMark({ className, title }: { className?: string; title?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const blue = `d1b${uid}`;
  const shine = `d1s${uid}`;
  const orange = `d1o${uid}`;
  const ring = `d1r${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <defs>
        <linearGradient id={blue} x1="14" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#6FA8FF" />
          <stop offset="0.45" stopColor="#2F74FF" />
          <stop offset="1" stopColor="#1544C2" />
        </linearGradient>
        <linearGradient id={shine} x1="14" y1="10" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.38" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={orange} x1="30" y1="22" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFC15C" />
          <stop offset="1" stopColor="#FF7A00" />
        </linearGradient>
        <linearGradient id={ring} x1="6" y1="40" x2="60" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FF7A00" stopOpacity="0.35" />
          <stop offset="0.4" stopColor="#FF8A14" />
          <stop offset="1" stopColor="#FFB347" />
        </linearGradient>
      </defs>

      {/* Orbit, back half (hidden behind the D) */}
      <path d="M6.08 43.72A28 9.6-16 0 1 59.92 28.28A28 8.5-16 0 0 6.08 43.72Z" fill={`url(#${ring})`} opacity="0.55" />

      {/* Pixels */}
      <rect x="8.3" y="2.6" width="4.6" height="4.6" rx="1.1" fill="#FF8500" />
      <rect x="2.4" y="8.6" width="4.2" height="4.2" rx="1" fill="#246BFE" />
      <rect x="8.5" y="8.8" width="4.1" height="4.1" rx="1" fill="#5B8EFF" />
      <rect x="3.9" y="14.8" width="3.1" height="3.1" rx="0.8" fill="#246BFE" opacity="0.8" />

      {/* D */}
      <path
        fillRule="evenodd"
        d="M14 10H31C45.4 10 56 20.3 56 32C56 43.7 45.4 54 31 54H14ZM24 19.5V44.5H30.5C39.3 44.5 46 39 46 32C46 25 39.3 19.5 30.5 19.5Z"
        fill={`url(#${blue})`}
      />
      <path fillRule="evenodd" d="M14 10H31C38 10 44 12.6 48.5 16.8L41.6 23.4C38.9 21 35 19.5 30.5 19.5H24V44.5H14Z" fill={`url(#${shine})`} />

      {/* 1 */}
      <path d="M33.6 23.5H38.6V40.5H33.6V28.7L29.6 31.2V26.9Z" transform="translate(4.4 0) skewX(-8)" fill={`url(#${orange})`} />

      {/* Orbit, front half */}
      <path d="M6.08 43.72A28 10.6-16 0 0 59.92 28.28A28 7.9-16 0 1 6.08 43.72Z" fill={`url(#${ring})`} />
    </svg>
  );
}

/** Mark + "DigiOne" wordmark. Always LTR, whatever the page direction. */
export function Logo({ className, showAgency = false, markClassName }: { className?: string; showAgency?: boolean; markClassName?: string }) {
  return (
    <span dir="ltr" className={cn('keep-tracking inline-flex items-center gap-2.5', className)}>
      <LogoMark className={cn('h-9 w-9 shrink-0', markClassName)} />
      <span className="flex flex-col leading-none">
        <span className="font-[Plus_Jakarta_Sans_Variable,sans-serif] text-[1.35rem] font-extrabold tracking-[-0.03em] text-white">
          Digi<span className="text-gradient-accent">One</span>
        </span>
        {showAgency && (
          <span className="mt-1 flex items-center gap-1.5 text-[0.6rem] font-semibold tracking-[0.42em] text-mist">
            <span className="h-px w-3 bg-accent-500" aria-hidden />
            AGENCY
            <span className="h-px w-3 bg-accent-500" aria-hidden />
          </span>
        )}
      </span>
    </span>
  );
}
