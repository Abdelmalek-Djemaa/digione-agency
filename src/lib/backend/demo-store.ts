/**
 * Development-only demo backend: everything is kept in this browser's
 * localStorage so the request flow and the admin dashboard can be tried
 * without Supabase. Never bundled in production (see ./index.ts).
 */
import type {
  FaqRecord, NewRequest, PortfolioItem, PublicContent, RequestRecord, ServiceOverride, SiteSettings, Testimonial,
} from './types';

const PREFIX = 'digione-demo:';

export interface DemoCollections {
  requests: RequestRecord;
  testimonials: Testimonial;
  portfolio: PortfolioItem;
  faqs: FaqRecord;
  services: ServiceOverride;
}

export function readCollection<K extends keyof DemoCollections>(name: K): DemoCollections[K][] {
  try {
    const raw = localStorage.getItem(PREFIX + name);
    return raw ? (JSON.parse(raw) as DemoCollections[K][]) : [];
  } catch {
    return [];
  }
}

export function writeCollection<K extends keyof DemoCollections>(name: K, items: DemoCollections[K][]): void {
  localStorage.setItem(PREFIX + name, JSON.stringify(items));
}

export function readSettings(): SiteSettings | null {
  try {
    const raw = localStorage.getItem(PREFIX + 'settings');
    return raw ? (JSON.parse(raw) as SiteSettings) : null;
  } catch {
    return null;
  }
}

export function writeSettings(settings: SiteSettings): void {
  localStorage.setItem(PREFIX + 'settings', JSON.stringify(settings));
}

/** Small attachments are kept as data URLs so they can be "downloaded" from the demo admin. */
export function readAttachment(path: string): string | null {
  try {
    return localStorage.getItem(PREFIX + 'file:' + path);
  } catch {
    return null;
  }
}

export function writeAttachment(path: string, dataUrl: string): void {
  localStorage.setItem(PREFIX + 'file:' + path, dataUrl);
}

export function fileToDataUrl(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

/** Simulated network latency, so loading states are visible in demo mode. */
export const demoDelay = (ms = 350) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const bySortOrder = <T extends { sort_order: number }>(a: T, b: T) => a.sort_order - b.sort_order;

export async function demoSubmitRequest(request: NewRequest, attachment?: File | null): Promise<void> {
  await demoDelay(700);
  let attachment_path: string | null = null;
  let attachment_name: string | null = null;
  if (attachment) {
    attachment_path = `requests/${request.id}/${attachment.name}`;
    attachment_name = attachment.name;
    if (attachment.size <= 1_500_000) {
      try {
        writeAttachment(attachment_path, await fileToDataUrl(attachment));
      } catch {
        // localStorage full: keep the request without the file content.
      }
    }
  }
  const now = new Date().toISOString();
  const record: RequestRecord = {
    ...request,
    attachment_path,
    attachment_name,
    status: 'new',
    admin_notes: null,
    created_at: now,
    updated_at: now,
  };
  writeCollection('requests', [record, ...readCollection('requests')]);
}

export async function demoPublicContent(): Promise<PublicContent> {
  await demoDelay(150);
  return {
    settings: readSettings(),
    services: readCollection('services'),
    testimonials: readCollection('testimonials').filter((t) => t.published).sort(bySortOrder),
    portfolio: readCollection('portfolio').filter((p) => p.published).sort(bySortOrder),
    faqs: readCollection('faqs').filter((f) => f.published).sort(bySortOrder),
  };
}
