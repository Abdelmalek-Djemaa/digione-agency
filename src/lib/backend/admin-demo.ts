/**
 * Development-only admin backend: everything lives in this browser's
 * localStorage (see ./demo-store.ts). Loaded by `loadAdminBackend()` only when
 * `import.meta.env.DEV` and VITE_DEMO_BACKEND=true, so it never ships in a
 * production build.
 *
 * Sign in with any e-mail address and the password `demo1234`.
 * An address starting with "noadmin" (e.g. noadmin@test.dz) signs in without
 * admin rights, to preview the "Accès refusé" screen.
 */
import { PORTFOLIO_IMAGE_MAX_BYTES, PORTFOLIO_IMAGE_TYPES, LIMITS } from '../../admin/lib/constants';
import { AdminError } from '../../admin/lib/errors';
import { byCreatedAtDesc, matchesRequestFilter } from '../../admin/lib/request-filter';
import {
  demoDelay, fileToDataUrl, readAttachment, readCollection, readSettings, writeAttachment, writeCollection, writeSettings,
  type DemoCollections,
} from './demo-store';
import {
  REQUEST_STATUSES,
  type AdminBackend, type AdminUser, type FaqRecord, type PortfolioItem, type RequestRecord, type ServiceOverride,
  type SiteSettings, type Testimonial,
} from './types';

const DEMO_PASSWORD = 'demo1234';
const SESSION_KEY = 'digione-demo:admin-session';
const SEEDED_KEY = 'digione-demo:admin-seeded';
/** Same prefix as demo-store.ts uses for attachments. */
const ATTACHMENT_KEY_PREFIX = 'digione-demo:file:';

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

const bySortOrder = <T extends { sort_order: number }>(a: T, b: T) => a.sort_order - b.sort_order;

// ───────────────────────── Storage helpers ─────────────────────────

function persist(action: () => void): void {
  try {
    action();
  } catch (error) {
    if (error instanceof DOMException && (error.name === 'QuotaExceededError' || error.name === 'NS_ERROR_DOM_QUOTA_REACHED')) {
      throw new AdminError('storage_full');
    }
    throw new AdminError('unknown', undefined, { cause: error });
  }
}

function save<K extends keyof DemoCollections>(name: K, items: DemoCollections[K][]): void {
  persist(() => writeCollection(name, items));
}

function readSession(): AdminUser | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as Partial<AdminUser>;
    return typeof value.id === 'string' ? { id: value.id, email: typeof value.email === 'string' ? value.email : null } : null;
  } catch {
    return null;
  }
}

function requireSession(): AdminUser {
  const user = readSession();
  if (!user) throw new AdminError('session_expired');
  return user;
}

const isDeniedEmail = (email: string | null) => (email ?? '').toLowerCase().startsWith('noadmin');

// ───────────────────────── Sample data ─────────────────────────

/** A small PNG generated on the fly, used as the attachment of one sample request. */
function sampleAttachment(): string | null {
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 360;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.fillStyle = '#101828';
    ctx.fillRect(0, 0, 640, 360);
    ctx.fillStyle = '#246bfe';
    ctx.fillRect(0, 0, 640, 8);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 30px system-ui, sans-serif';
    ctx.fillText('Pièce jointe d’exemple', 40, 160);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '20px system-ui, sans-serif';
    ctx.fillText('Mode démo DigiOne — aucune donnée réelle', 40, 205);
    return canvas.toDataURL('image/png');
  } catch {
    return null;
  }
}

function buildSampleRequests(): RequestRecord[] {
  const now = Date.now();
  const at = (hoursAgo: number) => new Date(now - hoursAgo * 3_600_000).toISOString();
  const note = 'Exemple généré automatiquement par le mode démo.';
  const base = {
    email: null,
    wilaya: null,
    category: null,
    service: null,
    subject: null,
    attachment_path: null,
    attachment_name: null,
    admin_notes: note,
  } satisfies Partial<RequestRecord>;

  const withAttachmentId = crypto.randomUUID();
  const attachment = sampleAttachment();
  let attachmentPath: string | null = null;
  if (attachment) {
    attachmentPath = `requests/${withAttachmentId}/exemple-document.png`;
    try {
      writeAttachment(attachmentPath, attachment);
    } catch {
      attachmentPath = null;
    }
  }

  const records: Array<Omit<RequestRecord, 'updated_at'>> = [
    {
      ...base,
      id: crypto.randomUUID(),
      source: 'request_form',
      full_name: 'Amina Benali',
      phone: '0555 01 23 45',
      email: 'amina.exemple@example.com',
      wilaya: '06',
      category: 'visa',
      service: 'visa-application-preparation',
      message: "Bonjour,\nJe prépare une demande de visa étudiant et j'aimerais de l'aide pour constituer mon dossier.\nMerci d'avance !",
      contact_method: 'whatsapp',
      lang: 'fr',
      status: 'new',
      created_at: at(1.5),
    },
    {
      ...base,
      id: crypto.randomUUID(),
      source: 'request_form',
      full_name: 'يوسف مرابط',
      phone: '0661 12 34 56',
      wilaya: '16',
      category: 'career',
      service: 'career-cv-creation',
      message: 'السلام عليكم،\nأحتاج إلى سيرة ذاتية احترافية باللغة الفرنسية من أجل التقدم لوظيفة.',
      contact_method: 'phone',
      lang: 'ar',
      status: 'new',
      created_at: at(5),
    },
    {
      ...base,
      id: withAttachmentId,
      source: 'request_form',
      full_name: 'Lina Haddad',
      phone: '0770 98 76 54',
      email: 'lina.exemple@example.com',
      wilaya: '19',
      category: 'students',
      service: 'student-latex',
      message: 'Bonjour, je dois mettre en forme mon mémoire de master en LaTeX (environ 60 pages). Je joins un extrait.',
      contact_method: 'email',
      lang: 'fr',
      attachment_path: attachmentPath,
      attachment_name: attachmentPath ? 'extrait-memoire.png' : null,
      status: 'in_progress',
      created_at: at(28),
    },
    {
      ...base,
      id: crypto.randomUUID(),
      source: 'request_form',
      full_name: 'Karim Mansouri',
      phone: '+33 6 12 34 56 78',
      email: 'karim.exemple@example.com',
      wilaya: 'abroad',
      category: 'digital',
      service: 'digital-website',
      message: 'Hello, I would like a simple website for my family business in Algeria. Could you send me a quote?',
      contact_method: 'email',
      lang: 'en',
      status: 'contacted',
      created_at: at(50),
    },
    {
      ...base,
      id: crypto.randomUUID(),
      source: 'contact_form',
      full_name: 'Sarah Meziane',
      phone: '0550 44 55 66',
      email: 'sarah.exemple@example.com',
      subject: 'Question sur le paiement',
      message: 'Bonjour, est-il possible de payer en deux fois pour une identité visuelle complète ?',
      contact_method: 'email',
      lang: 'fr',
      status: 'waiting_customer',
      created_at: at(75),
    },
    {
      ...base,
      id: crypto.randomUUID(),
      source: 'request_form',
      full_name: 'Nadir Ouali',
      phone: '0698 76 54 32',
      wilaya: '31',
      category: 'design',
      service: 'design-logo',
      message: 'Logo pour une pâtisserie artisanale, couleurs chaudes, style moderne.',
      contact_method: 'whatsapp',
      lang: 'fr',
      status: 'completed',
      created_at: at(160),
    },
    {
      ...base,
      id: crypto.randomUUID(),
      source: 'request_form',
      full_name: 'Meriem Saadi',
      phone: '0540 22 33 44',
      wilaya: '25',
      category: 'other',
      service: 'other',
      message: "Je cherche quelqu'un pour traduire un document, je ne sais pas si vous le proposez.",
      contact_method: 'whatsapp',
      lang: 'fr',
      status: 'cancelled',
      created_at: at(240),
    },
  ];
  return records.map((record) => ({ ...record, updated_at: record.created_at }));
}

/** Adds a few clearly-labelled sample requests the first time the demo admin opens (if none exist yet). */
function seedSampleRequestsOnce(): void {
  try {
    if (localStorage.getItem(SEEDED_KEY)) return;
    localStorage.setItem(SEEDED_KEY, new Date().toISOString());
  } catch {
    return;
  }
  if (readCollection('requests').length > 0) return;
  try {
    writeCollection('requests', buildSampleRequests());
  } catch {
    // Storage unavailable: start empty.
  }
}

// ───────────────────────── Images ─────────────────────────

/** Downscales an image so it fits comfortably in localStorage. */
async function imageToDataUrl(file: File): Promise<string> {
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1280 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas unavailable');
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    return canvas.toDataURL('image/webp', 0.82);
  } catch {
    if (file.size > 1_500_000) {
      throw new AdminError('file_too_large', 'Image trop lourde pour le mode démo (1,5 Mo maximum).');
    }
    return fileToDataUrl(file);
  }
}

// ───────────────────────── Backend ─────────────────────────

export function createDemoAdminBackend(): AdminBackend {
  const listeners = new Set<(user: AdminUser | null) => void>();
  const emit = (user: AdminUser | null) => listeners.forEach((listener) => listener(user));

  return {
    kind: 'demo',

    // Authentication
    async getUser() {
      return readSession();
    },

    async signIn(email, password) {
      await demoDelay(600);
      const normalized = email.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized) || password !== DEMO_PASSWORD) {
        throw new AdminError('invalid_credentials');
      }
      const user: AdminUser = { id: `demo:${normalized}`, email: normalized };
      persist(() => localStorage.setItem(SESSION_KEY, JSON.stringify(user)));
      emit(user);
      return user;
    },

    async signOut() {
      await demoDelay(200);
      try {
        localStorage.removeItem(SESSION_KEY);
      } catch {
        // Nothing to remove.
      }
      emit(null);
    },

    onAuthChange(callback) {
      listeners.add(callback);
      // Keep several tabs in sync, like Supabase does.
      const onStorage = (event: StorageEvent) => {
        if (event.key === SESSION_KEY || event.key === null) callback(readSession());
      };
      window.addEventListener('storage', onStorage);
      return () => {
        listeners.delete(callback);
        window.removeEventListener('storage', onStorage);
      };
    },

    async isAdmin() {
      await demoDelay(200);
      const user = readSession();
      return user !== null && !isDeniedEmail(user.email);
    },

    // Requests
    async listRequests(filter) {
      await demoDelay();
      requireSession();
      seedSampleRequestsOnce();
      return readCollection('requests')
        .filter((record) => matchesRequestFilter(record, filter))
        .sort(byCreatedAtDesc);
    },

    async updateRequest(id, patch) {
      await demoDelay();
      requireSession();
      if (patch.status !== undefined && !REQUEST_STATUSES.includes(patch.status)) throw new AdminError('validation');
      if (patch.admin_notes && patch.admin_notes.length > LIMITS.adminNotes) throw new AdminError('validation');
      const items = readCollection('requests');
      const index = items.findIndex((r) => r.id === id);
      if (index < 0) throw new AdminError('not_found');
      const next: RequestRecord = { ...items[index], updated_at: new Date().toISOString() };
      if (patch.status !== undefined) next.status = patch.status;
      if (patch.admin_notes !== undefined) next.admin_notes = patch.admin_notes;
      items[index] = next;
      save('requests', items);
    },

    async deleteRequest(id) {
      await demoDelay();
      requireSession();
      const items = readCollection('requests');
      const record = items.find((r) => r.id === id);
      if (!record) throw new AdminError('not_found');
      if (record.attachment_path) {
        try {
          localStorage.removeItem(ATTACHMENT_KEY_PREFIX + record.attachment_path);
        } catch {
          // Ignore: the file may never have been stored.
        }
      }
      save('requests', items.filter((r) => r.id !== id));
    },

    async getAttachmentUrl(path) {
      await demoDelay(200);
      requireSession();
      const dataUrl = readAttachment(path);
      if (!dataUrl) {
        throw new AdminError(
          'not_found',
          "Fichier indisponible en mode démo : seuls les fichiers de moins de 1,5 Mo sont conservés dans le navigateur.",
        );
      }
      const blob = await (await fetch(dataUrl)).blob();
      return URL.createObjectURL(blob);
    },

    // Testimonials
    async listTestimonials() {
      await demoDelay();
      return readCollection('testimonials').sort((a, b) => bySortOrder(a, b) || byCreatedAtDesc(a, b));
    },

    async saveTestimonial(item) {
      await demoDelay();
      requireSession();
      const items = readCollection('testimonials');
      const fields = {
        author_name: item.author_name,
        author_context: item.author_context,
        quote: item.quote,
        lang: item.lang,
        rating: item.rating,
        category: item.category,
        published: item.published,
        sort_order: item.sort_order,
      };
      if (item.id) {
        const index = items.findIndex((t) => t.id === item.id);
        if (index < 0) throw new AdminError('not_found');
        const updated: Testimonial = { ...items[index], ...fields };
        items[index] = updated;
        save('testimonials', items);
        return updated;
      }
      const created: Testimonial = { ...fields, id: crypto.randomUUID(), created_at: new Date().toISOString() };
      save('testimonials', [created, ...items]);
      return created;
    },

    async deleteTestimonial(id) {
      await demoDelay();
      requireSession();
      const items = readCollection('testimonials');
      if (!items.some((t) => t.id === id)) throw new AdminError('not_found');
      save('testimonials', items.filter((t) => t.id !== id));
    },

    // Portfolio
    async listPortfolio() {
      await demoDelay();
      return readCollection('portfolio').sort((a, b) => bySortOrder(a, b) || byCreatedAtDesc(a, b));
    },

    async savePortfolioItem(item) {
      await demoDelay();
      requireSession();
      const items = readCollection('portfolio');
      const fields = {
        title: { ...item.title },
        description: { ...item.description },
        category: item.category,
        image_url: item.image_url,
        project_url: item.project_url,
        published: item.published,
        sort_order: item.sort_order,
      };
      if (item.id) {
        const index = items.findIndex((p) => p.id === item.id);
        if (index < 0) throw new AdminError('not_found');
        const updated: PortfolioItem = { ...items[index], ...fields };
        items[index] = updated;
        save('portfolio', items);
        return updated;
      }
      const created: PortfolioItem = { ...fields, id: crypto.randomUUID(), created_at: new Date().toISOString() };
      save('portfolio', [created, ...items]);
      return created;
    },

    async deletePortfolioItem(id) {
      await demoDelay();
      requireSession();
      const items = readCollection('portfolio');
      if (!items.some((p) => p.id === id)) throw new AdminError('not_found');
      save('portfolio', items.filter((p) => p.id !== id));
    },

    async uploadPortfolioImage(file) {
      await demoDelay(500);
      requireSession();
      if (!PORTFOLIO_IMAGE_TYPES.includes(file.type)) {
        throw new AdminError('file_type', 'Formats acceptés : JPG, PNG ou WebP.');
      }
      if (file.size > PORTFOLIO_IMAGE_MAX_BYTES) {
        throw new AdminError('file_too_large', 'Image trop volumineuse (5 Mo maximum).');
      }
      // The data URL is stored with the item itself when it is saved.
      return imageToDataUrl(file);
    },

    // FAQ
    async listFaqs() {
      await demoDelay();
      return readCollection('faqs').sort(bySortOrder);
    },

    async saveFaq(item) {
      await demoDelay(item.id ? 350 : 120);
      requireSession();
      const items = readCollection('faqs');
      const fields = {
        faq_group: item.faq_group,
        question: { ...item.question },
        answer: { ...item.answer },
        published: item.published,
        sort_order: item.sort_order,
      };
      if (item.id) {
        const index = items.findIndex((f) => f.id === item.id);
        if (index < 0) throw new AdminError('not_found');
        const updated: FaqRecord = { ...items[index], ...fields };
        items[index] = updated;
        save('faqs', items);
        return updated;
      }
      const created: FaqRecord = { ...fields, id: crypto.randomUUID() };
      save('faqs', [...items, created]);
      return created;
    },

    async deleteFaq(id) {
      await demoDelay();
      requireSession();
      const items = readCollection('faqs');
      if (!items.some((f) => f.id === id)) throw new AdminError('not_found');
      save('faqs', items.filter((f) => f.id !== id));
    },

    // Services
    async listServiceOverrides() {
      await demoDelay();
      return readCollection('services');
    },

    async saveServiceOverride(override) {
      await demoDelay();
      requireSession();
      const next: ServiceOverride = {
        service_id: override.service_id,
        hidden: override.hidden,
        featured: override.featured,
        price_type: override.price_type,
        price_amount: override.price_type === 'quote' ? null : override.price_amount,
      };
      const items = readCollection('services');
      const index = items.findIndex((s) => s.service_id === next.service_id);
      if (index >= 0) items[index] = next;
      else items.push(next);
      save('services', items);
    },

    // Settings
    async getSettings() {
      await demoDelay();
      return { ...EMPTY_SETTINGS, ...readSettings() };
    },

    async saveSettings(settings) {
      await demoDelay();
      requireSession();
      persist(() => writeSettings({ ...EMPTY_SETTINGS, ...settings }));
    },
  };
}
