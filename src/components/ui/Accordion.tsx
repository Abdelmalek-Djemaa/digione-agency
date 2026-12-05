import { useId, useState, type ReactNode } from 'react';
import { Plus } from 'lucide-react';
import { cn } from '../../lib/cn';

export interface AccordionItem {
  id: string;
  title: ReactNode;
  content: ReactNode;
}

/**
 * Disclosure list (WAI-ARIA accordion pattern). Answers stay in the DOM, so
 * they are indexed and findable with Ctrl+F; height animates via grid rows.
 */
export function Accordion({ items, className, defaultOpen }: { items: AccordionItem[]; className?: string; defaultOpen?: string }) {
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null);
  const baseId = useId();

  return (
    <div className={cn('divide-y divide-line overflow-hidden rounded-2xl border border-line bg-panel/60', className)}>
      {items.map((item) => {
        const isOpen = open === item.id;
        const buttonId = `${baseId}-b-${item.id}`;
        const panelId = `${baseId}-p-${item.id}`;
        return (
          <div key={item.id} className={cn('transition-colors', isOpen && 'bg-white/[0.025]')}>
            <h3 className="text-base font-semibold">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : item.id)}
                className="group flex w-full items-center justify-between gap-4 px-5 py-5 text-start text-white transition-colors hover:text-brand-200 sm:px-6"
              >
                <span>{item.title}</span>
                <span
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line-strong text-mist transition duration-300',
                    isOpen && 'rotate-45 border-brand-400/50 bg-brand-500/15 text-brand-200',
                  )}
                  aria-hidden
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn('grid transition-[grid-template-rows] duration-300 ease-out', isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <div className="px-5 pb-6 text-[0.95rem] leading-relaxed text-mist sm:px-6">{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
