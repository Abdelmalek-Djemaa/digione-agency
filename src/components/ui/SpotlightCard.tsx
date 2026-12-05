import type { HTMLAttributes, PointerEvent } from 'react';
import { cn } from '../../lib/cn';

/** Card with a soft light that follows the pointer (desktop only, CSS in index.css). */
export function SpotlightCard({ className, children, onPointerMove, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
    onPointerMove?.(event);
  };
  return (
    <div className={cn('spotlight surface rounded-2xl', className)} onPointerMove={handleMove} {...rest}>
      {children}
    </div>
  );
}
