/**
 * Contract between the website and its optional backend.
 *
 * Two implementations exist:
 *  - Supabase (production): enabled when VITE_SUPABASE_URL and
 *    VITE_SUPABASE_ANON_KEY are set. Schema: supabase/migrations.
 *  - Demo (development only): data kept in this browser's localStorage,
 *    enabled with `npm run demo`. It is compiled out of production builds.
 *
 * Field names are snake_case to map 1:1 onto the database columns.
 */
import type { CategoryId, ServiceId } from '../../data/catalog';
import type { Lang } from '../../i18n/types';

export const REQUEST_STATUSES = ['new', 'contacted', 'in_progress', 'waiting_customer', 'completed', 'cancelled'] as const;
export type RequestStatus = (typeof REQUEST_STATUSES)[number];

export const CONTACT_METHODS = ['whatsapp', 'phone', 'email'] as const;
export type ContactMethod = (typeof CONTACT_METHODS)[number];

export type RequestSource = 'request_form' | 'contact_form';

/** What the public site sends when a visitor submits the request or contact form. */
export interface NewRequest {
  /** Generated in the browser (crypto.randomUUID) so a reference can be shown without reading the row back. */
  id: string;
  source: RequestSource;
  full_name: string;
  phone: string;
  email: string | null;
  /** Wilaya code ('01'…'58') or 'abroad'; null for the contact form. */
  wilaya: string | null;
  category: CategoryId | 'other' | null;
  service: ServiceId | 'other' | null;
  /** Contact form subject; null for service requests. */
  subject: string | null;
  message: string;
  contact_method: ContactMethod;
  /** Language the visitor used on the site. */
  lang: Lang;
  /** Storage path inside the private `request-attachments` bucket. */
  attachment_path: string | null;
  attachment_name: string | null;
}

export interface RequestRecord extends NewRequest {
  status: RequestStatus;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Localized {
  fr: string;
  ar: string;
  en: string;
}

export interface Testimonial {
  id: string;
  author_name: string;
  /** Free text, e.g. "Étudiante, Béjaïa". */
  author_context: string | null;
  /** Written in the customer's own words and language. */
  quote: string;
  lang: Lang;
  /** 1–5, only when the customer actually gave a rating. */
  rating: number | null;
  category: CategoryId | null;
  published: boolean;
  sort_order: number;
  created_at: string;
}

export interface PortfolioItem {
  id: string;
  title: Localized;
  description: Localized;
  category: CategoryId;
  image_url: string | null;
  project_url: string | null;
  published: boolean;
  sort_order: number;
  created_at: string;
}

export const FAQ_GROUPS = ['general', 'requests', 'pricing', 'privacy', 'guarantees'] as const;
export type FaqGroup = (typeof FAQ_GROUPS)[number];

export interface FaqRecord {
  id: string;
  faq_group: FaqGroup;
  question: Localized;
  answer: Localized;
  published: boolean;
  sort_order: number;
}

export type PriceType = 'quote' | 'from' | 'fixed';

/** Per-service settings layered over the static catalogue (src/data/catalog.ts). */
export interface ServiceOverride {
  service_id: ServiceId;
  /** Hide the service from the website. */
  hidden: boolean;
  /** null keeps the catalogue default. */
  featured: boolean | null;
  price_type: PriceType;
  /** Amount in Algerian dinars (DA) for 'from' / 'fixed'. */
  price_amount: number | null;
}

export interface SiteSettings {
  whatsapp_number: string | null;
  phone: string | null;
  email: string | null;
  instagram_url: string | null;
  facebook_url: string | null;
  tiktok_url: string | null;
  linkedin_url: string | null;
  location: Localized | null;
  hours: Localized | null;
}

/** Everything the public site reads from the backend, in one call. */
export interface PublicContent {
  settings: Partial<SiteSettings> | null;
  services: ServiceOverride[];
  testimonials: Testimonial[];
  portfolio: PortfolioItem[];
  faqs: FaqRecord[];
}

export interface AdminUser {
  id: string;
  email: string | null;
}

export interface RequestFilter {
  status?: RequestStatus | 'all';
  source?: RequestSource | 'all';
  /** Matches name, phone, email, message or reference. */
  search?: string;
}

export type Draft<T extends { id: string }> = Omit<T, 'id' | 'created_at'> & { id?: string };

export interface AdminBackend {
  kind: 'supabase' | 'demo';

  // Authentication
  getUser(): Promise<AdminUser | null>;
  signIn(email: string, password: string): Promise<AdminUser>;
  signOut(): Promise<void>;
  onAuthChange(callback: (user: AdminUser | null) => void): () => void;
  /** True when the signed-in user is listed in `admin_users`. */
  isAdmin(): Promise<boolean>;

  // Requests
  listRequests(filter?: RequestFilter): Promise<RequestRecord[]>;
  updateRequest(id: string, patch: Partial<Pick<RequestRecord, 'status' | 'admin_notes'>>): Promise<void>;
  deleteRequest(id: string): Promise<void>;
  /** Short-lived URL to download a request attachment. */
  getAttachmentUrl(path: string): Promise<string>;

  // Testimonials
  listTestimonials(): Promise<Testimonial[]>;
  saveTestimonial(item: Draft<Testimonial>): Promise<Testimonial>;
  deleteTestimonial(id: string): Promise<void>;

  // Portfolio
  listPortfolio(): Promise<PortfolioItem[]>;
  savePortfolioItem(item: Draft<PortfolioItem>): Promise<PortfolioItem>;
  deletePortfolioItem(id: string): Promise<void>;
  /** Uploads to the public `portfolio` bucket and returns the public URL. */
  uploadPortfolioImage(file: File): Promise<string>;

  // FAQ
  listFaqs(): Promise<FaqRecord[]>;
  saveFaq(item: Omit<FaqRecord, 'id'> & { id?: string }): Promise<FaqRecord>;
  deleteFaq(id: string): Promise<void>;

  // Services (price / visibility / featured)
  listServiceOverrides(): Promise<ServiceOverride[]>;
  saveServiceOverride(override: ServiceOverride): Promise<void>;

  // Contact settings
  getSettings(): Promise<SiteSettings>;
  saveSettings(settings: SiteSettings): Promise<void>;
}

/** Human-friendly reference shown to the customer, derived from the request id. */
export function requestReference(id: string): string {
  return `DG-${id.replace(/-/g, '').slice(0, 8).toUpperCase()}`;
}

export const ATTACHMENT_MAX_BYTES = 10 * 1024 * 1024;
export const ATTACHMENT_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
] as const;
export const ATTACHMENT_ACCEPT = '.pdf,.jpg,.jpeg,.png,.webp,.doc,.docx';
