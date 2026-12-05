/**
 * Supabase implementation of the admin backend (production).
 *
 * Access control is enforced by Postgres Row Level Security
 * (supabase/migrations/20261126000000_init.sql): every query below only
 * succeeds for users listed in `public.admin_users`.
 */
import { isAuthError, isAuthRetryableFetchError, type User } from '@supabase/supabase-js';
import { LIMITS, PORTFOLIO_IMAGE_MAX_BYTES, PORTFOLIO_IMAGE_TYPES } from '../../admin/lib/constants';
import { AdminError } from '../../admin/lib/errors';
import { phoneSearchDigits, referenceSearchHex } from '../../admin/lib/request-filter';
import { SUPABASE_URL } from './env';
import { ATTACHMENTS_BUCKET, safeFileName } from './public-supabase';
import { getSupabase } from './supabase-client';
import type {
  AdminBackend, AdminUser, Draft, FaqRecord, PortfolioItem, RequestFilter, RequestRecord, ServiceOverride, SiteSettings,
  Testimonial,
} from './types';

const PORTFOLIO_BUCKET = 'portfolio';
/** Signed attachment links stay valid for 15 minutes. */
const SIGNED_URL_TTL_SECONDS = 15 * 60;
/** PostgREST returns at most 1000 rows per request by default: requests are read page by page. */
const PAGE_SIZE = 1000;
const MAX_REQUEST_ROWS = 20_000;

const EMPTY_SETTINGS: SiteSettings = {
  whatsapp_number: null,
  phone: null,
  email: null,
  instagram_url: null,
  facebook_url: null,
  tiktok_url: null,
  linkedin_url: null,
  location: null,
  hours: null,
};

// ───────────────────────── Errors ─────────────────────────

interface ErrorShape {
  message?: unknown;
  code?: unknown;
  status?: unknown;
  statusCode?: unknown;
}

function messageOf(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === 'object' && error !== null && 'message' in error) return String((error as ErrorShape).message);
  return String(error);
}

function isNetworkError(error: unknown): boolean {
  if (isAuthRetryableFetchError(error)) return true;
  return /failed to fetch|networkerror|network request failed|load failed|fetch failed|err_network|timed? ?out/i.test(
    messageOf(error),
  );
}

/** Maps Supabase (auth, PostgREST, storage) errors onto AdminError codes. */
function toAdminError(error: unknown): AdminError {
  if (error instanceof AdminError) return error;
  const cause = { cause: error };
  if (isNetworkError(error)) return new AdminError('network', undefined, cause);

  if (isAuthError(error)) {
    const { code, status } = error;
    if (code === 'invalid_credentials' || /invalid login credentials/i.test(error.message)) {
      return new AdminError('invalid_credentials', undefined, cause);
    }
    if (code === 'email_not_confirmed') return new AdminError('email_not_confirmed', undefined, cause);
    if (status === 429 || (typeof code === 'string' && code.startsWith('over_'))) {
      return new AdminError('rate_limited', undefined, cause);
    }
    if (status === 401 || status === 403 || code === 'session_not_found' || code === 'refresh_token_not_found') {
      return new AdminError('session_expired', undefined, cause);
    }
    return new AdminError('unknown', undefined, cause);
  }

  const shape = (typeof error === 'object' && error !== null ? error : {}) as ErrorShape;
  const message = messageOf(error);

  // Storage errors carry an HTTP `statusCode` string.
  if (shape.statusCode !== undefined) {
    const statusCode = String(shape.statusCode);
    const code = typeof shape.code === 'string' ? shape.code : '';
    if (statusCode === '413' || code === 'EntityTooLarge' || /maximum allowed size|too large/i.test(message)) {
      return new AdminError('file_too_large', undefined, cause);
    }
    if (statusCode === '415' || code === 'InvalidMimeType' || /mime type/i.test(message)) {
      return new AdminError('file_type', undefined, cause);
    }
    if (statusCode === '404' || code === 'NoSuchKey') return new AdminError('not_found', undefined, cause);
    if (statusCode === '409' || code === 'KeyAlreadyExists' || code === 'ResourceAlreadyExists') {
      return new AdminError('conflict', undefined, cause);
    }
    if (statusCode === '401' || code === 'InvalidJWT') return new AdminError('session_expired', undefined, cause);
    if (statusCode === '403' || /row-level security/i.test(message)) return new AdminError('forbidden', undefined, cause);
    return new AdminError('unknown', undefined, cause);
  }

  // PostgREST / Postgres errors carry a SQLSTATE or PGRST code.
  switch (shape.code) {
    case '42501':
      return new AdminError('forbidden', undefined, cause);
    case 'PGRST301':
    case 'PGRST302':
    case 'PGRST303':
      return new AdminError('session_expired', undefined, cause);
    case 'PGRST116':
      return new AdminError('not_found', undefined, cause);
    case '23505':
      return new AdminError('conflict', undefined, cause);
    case '23502':
    case '23514':
    case '22001':
    case '22P02':
      return new AdminError('validation', undefined, cause);
    case 'PT429':
      return new AdminError('rate_limited', undefined, cause);
    default:
      return new AdminError('unknown', undefined, cause);
  }
}

interface SupabaseResult<T> {
  data: T | null;
  error: unknown;
}

/** Awaits a Supabase query and returns its data, throwing an AdminError on failure. */
async function run<T>(query: PromiseLike<SupabaseResult<T>>): Promise<T> {
  let result: SupabaseResult<T>;
  try {
    result = await query;
  } catch (error) {
    throw toAdminError(error);
  }
  if (result.error) throw toAdminError(result.error);
  return result.data as T;
}

// ───────────────────────── Helpers ─────────────────────────

function toAdminUser(user: User): AdminUser {
  return { id: user.id, email: user.email ?? null };
}

/** Double-quoted PostgREST filter value (so commas, dots and parentheses are safe). */
function quoted(value: string): string {
  return `"${value.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
}

/**
 * PostgREST `or` filter for the free-text search: name, phone, e-mail, subject,
 * message, phone digits (ignoring spaces and the 0 / 213 prefixes) and the
 * DG-XXXXXXXX reference (= first 8 hex characters of the uuid).
 */
function searchFilter(search: string | undefined): string | null {
  const term = (search ?? '').replace(/[%\\"]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 100);
  if (!term) return null;
  const like = quoted(`%${term}%`);
  const parts = ['full_name', 'phone', 'email', 'subject', 'message'].map((column) => `${column}.ilike.${like}`);
  const digits = phoneSearchDigits(term);
  if (digits) parts.push(`phone.match.${quoted(digits.split('').join('[^0-9]*'))}`);
  const hex = referenceSearchHex(term);
  if (hex) {
    const low = `${hex.padEnd(8, '0')}-0000-0000-0000-000000000000`;
    const high = `${hex.padEnd(8, 'f')}-ffff-ffff-ffff-ffffffffffff`;
    parts.push(`and(id.gte.${low},id.lte.${high})`);
  }
  return parts.join(',');
}

/** Storage path inside the public portfolio bucket, when `url` points to it. */
function portfolioPath(url: string | null): string | null {
  if (!url || !SUPABASE_URL || !url.startsWith(SUPABASE_URL)) return null;
  const marker = `/storage/v1/object/public/${PORTFOLIO_BUCKET}/`;
  const index = url.indexOf(marker);
  if (index < 0) return null;
  try {
    return decodeURIComponent(url.slice(index + marker.length).split(/[?#]/)[0]);
  } catch {
    return null;
  }
}

function testimonialFields(item: Draft<Testimonial>) {
  return {
    author_name: item.author_name,
    author_context: item.author_context,
    quote: item.quote,
    lang: item.lang,
    rating: item.rating,
    category: item.category,
    published: item.published,
    sort_order: item.sort_order,
  };
}

function portfolioFields(item: Draft<PortfolioItem>) {
  return {
    title: item.title,
    description: item.description,
    category: item.category,
    image_url: item.image_url,
    project_url: item.project_url,
    published: item.published,
    sort_order: item.sort_order,
  };
}

function faqFields(item: Omit<FaqRecord, 'id'>) {
  return {
    faq_group: item.faq_group,
    question: item.question,
    answer: item.answer,
    published: item.published,
    sort_order: item.sort_order,
  };
}

function settingsFields(settings: Partial<SiteSettings>): SiteSettings {
  return {
    whatsapp_number: settings.whatsapp_number ?? null,
    phone: settings.phone ?? null,
    email: settings.email ?? null,
    instagram_url: settings.instagram_url ?? null,
    facebook_url: settings.facebook_url ?? null,
    tiktok_url: settings.tiktok_url ?? null,
    linkedin_url: settings.linkedin_url ?? null,
    location: settings.location ?? null,
    hours: settings.hours ?? null,
  };
}

// ───────────────────────── Backend ─────────────────────────

export function createSupabaseAdminBackend(): AdminBackend {
  const supabase = getSupabase();

  /** Best-effort removal of a portfolio image (public content: a leftover file is harmless). */
  async function removePortfolioImage(url: string | null): Promise<void> {
    const path = portfolioPath(url);
    if (!path) return;
    try {
      await supabase.storage.from(PORTFOLIO_BUCKET).remove([path]);
    } catch {
      // Ignore.
    }
  }

  return {
    kind: 'supabase',

    // Authentication
    async getUser() {
      let result;
      try {
        result = await supabase.auth.getSession();
      } catch (error) {
        throw toAdminError(error);
      }
      const { data, error } = result;
      if (error) {
        // A network failure is worth a retry; an invalid or expired session just means "signed out".
        if (isNetworkError(error)) throw toAdminError(error);
        return null;
      }
      return data.session ? toAdminUser(data.session.user) : null;
    },

    async signIn(email, password) {
      let result;
      try {
        result = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      } catch (error) {
        throw toAdminError(error);
      }
      if (result.error) throw toAdminError(result.error);
      if (!result.data.user) throw new AdminError('unknown');
      return toAdminUser(result.data.user);
    },

    async signOut() {
      // 'local': ends the session on this device only (other devices stay signed in).
      const { error } = await supabase.auth.signOut({ scope: 'local' });
      if (error) throw toAdminError(error);
    },

    onAuthChange(callback) {
      const { data } = supabase.auth.onAuthStateChange((_event, session) => {
        const user = session ? toAdminUser(session.user) : null;
        // Deferred: Supabase advises against running other calls inside this callback.
        setTimeout(() => callback(user), 0);
      });
      return () => data.subscription.unsubscribe();
    },

    async isAdmin() {
      const data = await run<unknown>(supabase.rpc('is_admin'));
      return data === true;
    },

    // Requests
    async listRequests(filter: RequestFilter = {}) {
      const byId = new Map<string, RequestRecord>();
      const search = searchFilter(filter.search);
      let total: number | null = null;
      let from = 0;
      while (from < MAX_REQUEST_ROWS) {
        let query = supabase
          .from('requests')
          .select('*', { count: from === 0 ? 'exact' : undefined })
          .order('created_at', { ascending: false })
          .order('id', { ascending: false });
        if (filter.status && filter.status !== 'all') query = query.eq('status', filter.status);
        if (filter.source && filter.source !== 'all') query = query.eq('source', filter.source);
        if (search) query = query.or(search);

        let result;
        try {
          result = await query.range(from, from + PAGE_SIZE - 1);
        } catch (error) {
          throw toAdminError(error);
        }
        if (result.error) throw toAdminError(result.error);
        const page = (result.data ?? []) as RequestRecord[];
        if (from === 0) total = result.count ?? null;
        // A request created while paging shifts the offsets by one: the Map drops the duplicate.
        for (const row of page) byId.set(row.id, row);
        // Advance by what was actually returned (projects may lower PostgREST's "max rows").
        from += page.length;
        if (page.length === 0) break;
        if (total !== null ? from >= total : page.length < PAGE_SIZE) break;
      }
      return [...byId.values()];
    },

    async updateRequest(id, patch) {
      const fields: Partial<Pick<RequestRecord, 'status' | 'admin_notes'>> = {};
      if (patch.status !== undefined) fields.status = patch.status;
      if (patch.admin_notes !== undefined) {
        if (patch.admin_notes && patch.admin_notes.length > LIMITS.adminNotes) throw new AdminError('validation');
        fields.admin_notes = patch.admin_notes;
      }
      if (Object.keys(fields).length === 0) return;
      const rows = await run<{ id: string }[]>(supabase.from('requests').update(fields).eq('id', id).select('id'));
      if (rows.length === 0) throw new AdminError('not_found');
    },

    async deleteRequest(id) {
      const row = await run<{ attachment_path: string | null } | null>(
        supabase.from('requests').select('attachment_path').eq('id', id).maybeSingle(),
      );
      if (!row) throw new AdminError('not_found');
      // The private attachment goes first: personal documents must never outlive their request.
      if (row.attachment_path) await run(supabase.storage.from(ATTACHMENTS_BUCKET).remove([row.attachment_path]));
      const deleted = await run<{ id: string }[]>(supabase.from('requests').delete().eq('id', id).select('id'));
      if (deleted.length === 0) throw new AdminError('not_found');
    },

    async getAttachmentUrl(path) {
      const data = await run(supabase.storage.from(ATTACHMENTS_BUCKET).createSignedUrl(path, SIGNED_URL_TTL_SECONDS));
      return data.signedUrl;
    },

    // Testimonials
    async listTestimonials() {
      return run<Testimonial[]>(
        supabase
          .from('testimonials')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: false }),
      );
    },

    async saveTestimonial(item) {
      const fields = testimonialFields(item);
      return run<Testimonial>(
        item.id
          ? supabase.from('testimonials').update(fields).eq('id', item.id).select().single()
          : supabase.from('testimonials').insert(fields).select().single(),
      );
    },

    async deleteTestimonial(id) {
      const rows = await run<{ id: string }[]>(supabase.from('testimonials').delete().eq('id', id).select('id'));
      if (rows.length === 0) throw new AdminError('not_found');
    },

    // Portfolio
    async listPortfolio() {
      return run<PortfolioItem[]>(
        supabase
          .from('portfolio_items')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: false }),
      );
    },

    async savePortfolioItem(item) {
      const fields = portfolioFields(item);
      if (!item.id) {
        return run<PortfolioItem>(supabase.from('portfolio_items').insert(fields).select().single());
      }
      const previous = await run<{ image_url: string | null } | null>(
        supabase.from('portfolio_items').select('image_url').eq('id', item.id).maybeSingle(),
      );
      if (!previous) throw new AdminError('not_found');
      const saved = await run<PortfolioItem>(
        supabase.from('portfolio_items').update(fields).eq('id', item.id).select().single(),
      );
      if (previous.image_url && previous.image_url !== saved.image_url) await removePortfolioImage(previous.image_url);
      return saved;
    },

    async deletePortfolioItem(id) {
      const rows = await run<{ image_url: string | null }[]>(
        supabase.from('portfolio_items').delete().eq('id', id).select('image_url'),
      );
      if (rows.length === 0) throw new AdminError('not_found');
      await removePortfolioImage(rows[0].image_url);
    },

    async uploadPortfolioImage(file) {
      if (!PORTFOLIO_IMAGE_TYPES.includes(file.type)) {
        throw new AdminError('file_type', 'Formats acceptés : JPG, PNG ou WebP.');
      }
      if (file.size > PORTFOLIO_IMAGE_MAX_BYTES) {
        throw new AdminError('file_too_large', 'Image trop volumineuse (5 Mo maximum).');
      }
      const path = `items/${crypto.randomUUID()}/${safeFileName(file.name)}`;
      await run(
        supabase.storage
          .from(PORTFOLIO_BUCKET)
          .upload(path, file, { contentType: file.type, cacheControl: '31536000', upsert: false }),
      );
      return supabase.storage.from(PORTFOLIO_BUCKET).getPublicUrl(path).data.publicUrl;
    },

    // FAQ
    async listFaqs() {
      return run<FaqRecord[]>(
        supabase.from('faqs').select('*').order('sort_order', { ascending: true }).order('id', { ascending: true }),
      );
    },

    async saveFaq(item) {
      const fields = faqFields(item);
      return run<FaqRecord>(
        item.id
          ? supabase.from('faqs').update(fields).eq('id', item.id).select().single()
          : supabase.from('faqs').insert(fields).select().single(),
      );
    },

    async deleteFaq(id) {
      const rows = await run<{ id: string }[]>(supabase.from('faqs').delete().eq('id', id).select('id'));
      if (rows.length === 0) throw new AdminError('not_found');
    },

    // Services
    async listServiceOverrides() {
      return run<ServiceOverride[]>(supabase.from('service_overrides').select('*'));
    },

    async saveServiceOverride(override) {
      const row: ServiceOverride = {
        service_id: override.service_id,
        hidden: override.hidden,
        featured: override.featured,
        price_type: override.price_type,
        price_amount: override.price_type === 'quote' ? null : override.price_amount,
      };
      await run(supabase.from('service_overrides').upsert(row, { onConflict: 'service_id' }));
    },

    // Settings
    async getSettings() {
      const row = await run<Partial<SiteSettings> | null>(
        supabase.from('site_settings').select('*').eq('id', 1).maybeSingle(),
      );
      return row ? settingsFields(row) : { ...EMPTY_SETTINGS };
    },

    async saveSettings(settings) {
      await run(supabase.from('site_settings').upsert({ id: 1, ...settingsFields(settings) }, { onConflict: 'id' }));
    },
  };
}
