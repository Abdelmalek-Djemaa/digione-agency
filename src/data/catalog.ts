/**
 * Service catalogue structure (language-independent).
 *
 * Texts live in `src/locales/<lang>/services/<category>.ts`, keyed by the ids
 * below. To add a service: add an entry here, then add its content in the
 * three language files (TypeScript reports any missing translation).
 */
import type { LucideIcon } from 'lucide-react';
import {
  AppWindow, Award, BookImage, BookOpen, BrainCircuit, Briefcase, Calendar, CalendarCheck,
  ChartNoAxesCombined, ClipboardList, Compass, Database, Earth, FileCheck2, FileImage, FileOutput,
  FilePen, FilePenLine, FilePlus2, FileSpreadsheet, FileStack, FileText, FileType, FileUser, Files,
  FolderOpen, Frame, Globe, Handshake, Hotel, IdCard, Images, LayoutTemplate, Library, ListChecks,
  Mail, Megaphone, MessagesSquare, Microscope, MousePointerClick, NotebookPen, Palette, PenTool,
  Plane, Presentation, RefreshCw, Route, School, Send, Shapes, Share2, ShieldPlus, Sigma, Signature,
  Stamp, Table, TrendingUp, UserRound, WandSparkles,
} from 'lucide-react';

export const CATEGORY_IDS = ['administrative', 'visa', 'students', 'career', 'design', 'digital'] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];

export interface CategoryDef {
  id: CategoryId;
  /** URL segment: /services/<slug>/ */
  slug: string;
}

export const CATEGORIES: readonly CategoryDef[] = [
  { id: 'administrative', slug: 'demarches-administratives' },
  { id: 'visa', slug: 'visa-voyage' },
  { id: 'students', slug: 'etudiants' },
  { id: 'career', slug: 'carriere' },
  { id: 'design', slug: 'design-graphique' },
  { id: 'digital', slug: 'solutions-digitales' },
];

/**
 * Pricing shown on the website. Every service is "price upon request" until
 * the agency decides otherwise (amounts are in Algerian dinars, DA).
 */
export type PriceDef =
  | { type: 'quote' }
  | { type: 'from'; amount: number }
  | { type: 'fixed'; amount: number };

interface RawServiceDef {
  id: string;
  category: CategoryId;
  /** URL segment: /services/<category-slug>/<slug>/ */
  slug: string;
  icon: LucideIcon;
  /** Shown in the "Featured services" section of the homepage. */
  featured?: boolean;
  price?: PriceDef;
}

const SERVICE_DEFS = [
  // 1. Administrative services
  { id: 'admin-online-procedures', category: 'administrative', slug: 'demarches-en-ligne', icon: MousePointerClick, featured: true },
  { id: 'admin-online-registration', category: 'administrative', slug: 'inscriptions-en-ligne', icon: ClipboardList },
  { id: 'admin-appointment-booking', category: 'administrative', slug: 'prise-de-rendez-vous', icon: Calendar },
  { id: 'admin-online-forms', category: 'administrative', slug: 'formulaires-en-ligne', icon: FilePen },
  { id: 'admin-document-preparation', category: 'administrative', slug: 'preparation-documents-administratifs', icon: FileCheck2 },
  { id: 'admin-platform-navigation', category: 'administrative', slug: 'accompagnement-plateformes-en-ligne', icon: Compass },
  { id: 'admin-document-conversion', category: 'administrative', slug: 'conversion-mise-en-forme-documents', icon: FileType },

  // 2. Visa & travel assistance
  { id: 'visa-application-preparation', category: 'visa', slug: 'preparation-dossier-visa', icon: Stamp, featured: true },
  { id: 'visa-appointment-booking', category: 'visa', slug: 'rendez-vous-visa', icon: CalendarCheck },
  { id: 'visa-document-checklist', category: 'visa', slug: 'liste-documents-visa', icon: ListChecks },
  { id: 'visa-application-form', category: 'visa', slug: 'formulaire-visa', icon: NotebookPen },
  { id: 'travel-planning', category: 'visa', slug: 'organisation-voyage', icon: Route },
  { id: 'travel-flight-booking', category: 'visa', slug: 'reservation-billets-avion', icon: Plane },
  { id: 'travel-accommodation-booking', category: 'visa', slug: 'reservation-hebergement', icon: Hotel },
  { id: 'travel-insurance', category: 'visa', slug: 'assurance-voyage', icon: ShieldPlus },

  // 3. Student & academic services
  { id: 'student-university-application', category: 'students', slug: 'inscription-universitaire', icon: School, featured: true },
  { id: 'student-international-applications', category: 'students', slug: 'etudes-a-l-etranger', icon: Earth },
  { id: 'student-scholarships', category: 'students', slug: 'candidature-bourses', icon: Award },
  { id: 'student-documents', category: 'students', slug: 'documents-etudiants', icon: Files },
  { id: 'student-academic-cv', category: 'students', slug: 'cv-academique', icon: FileUser },
  { id: 'student-motivation-letter', category: 'students', slug: 'lettre-de-motivation-etudes', icon: Signature },
  { id: 'student-academic-formatting', category: 'students', slug: 'mise-en-forme-academique', icon: BookOpen },
  { id: 'student-latex', category: 'students', slug: 'mise-en-forme-latex', icon: Sigma },
  { id: 'student-word', category: 'students', slug: 'mise-en-forme-word', icon: FileText },
  { id: 'student-powerpoint', category: 'students', slug: 'presentations-powerpoint', icon: Presentation },
  { id: 'student-research-presentation', category: 'students', slug: 'presentation-travaux-recherche', icon: Microscope },
  { id: 'student-academic-admin', category: 'students', slug: 'demarches-universitaires', icon: Library },

  // 4. Career & professional services
  { id: 'career-cv-creation', category: 'career', slug: 'creation-cv', icon: FilePlus2, featured: true },
  { id: 'career-cv-redesign', category: 'career', slug: 'refonte-cv', icon: WandSparkles },
  { id: 'career-cover-letter', category: 'career', slug: 'lettre-motivation-emploi', icon: Mail },
  { id: 'career-motivation-letter', category: 'career', slug: 'lettre-motivation-stage-formation', icon: Send },
  { id: 'career-linkedin', category: 'career', slug: 'optimisation-profil-linkedin', icon: UserRound },
  { id: 'career-job-applications', category: 'career', slug: 'candidatures-emploi', icon: Briefcase },
  { id: 'career-professional-documents', category: 'career', slug: 'documents-professionnels', icon: FileStack },
  { id: 'career-interview-prep', category: 'career', slug: 'preparation-entretien', icon: MessagesSquare },
  { id: 'career-portfolio', category: 'career', slug: 'preparation-portfolio', icon: FolderOpen },

  // 5. Graphic design & branding
  { id: 'design-logo', category: 'design', slug: 'creation-logo', icon: PenTool, featured: true },
  { id: 'design-brand-identity', category: 'design', slug: 'identite-visuelle', icon: Palette },
  { id: 'design-business-cards', category: 'design', slug: 'cartes-de-visite', icon: IdCard },
  { id: 'design-flyers', category: 'design', slug: 'flyers', icon: FileImage },
  { id: 'design-posters', category: 'design', slug: 'affiches', icon: Frame },
  { id: 'design-brochures', category: 'design', slug: 'brochures', icon: BookImage },
  { id: 'design-social-media', category: 'design', slug: 'visuels-reseaux-sociaux', icon: Images },
  { id: 'design-presentations', category: 'design', slug: 'design-de-presentations', icon: LayoutTemplate },
  { id: 'design-promotional', category: 'design', slug: 'visuels-promotionnels', icon: Megaphone },
  { id: 'design-communication-materials', category: 'design', slug: 'supports-de-communication', icon: Shapes },

  // 6. Digital & business solutions
  { id: 'digital-website', category: 'digital', slug: 'creation-site-web', icon: Globe, featured: true },
  { id: 'digital-landing-page', category: 'digital', slug: 'creation-landing-page', icon: AppWindow },
  { id: 'digital-website-redesign', category: 'digital', slug: 'refonte-site-web', icon: RefreshCw },
  { id: 'digital-social-setup', category: 'digital', slug: 'creation-pages-reseaux-sociaux', icon: Share2 },
  { id: 'digital-marketing', category: 'digital', slug: 'marketing-digital', icon: TrendingUp },
  { id: 'digital-data-entry', category: 'digital', slug: 'saisie-de-donnees', icon: Table },
  { id: 'digital-data-processing', category: 'digital', slug: 'traitement-de-donnees', icon: Database },
  { id: 'digital-excel', category: 'digital', slug: 'services-excel', icon: FileSpreadsheet },
  { id: 'digital-pdf-conversion', category: 'digital', slug: 'conversion-pdf', icon: FileOutput },
  { id: 'digital-document-editing', category: 'digital', slug: 'edition-de-documents', icon: FilePenLine },
  { id: 'digital-ai-solutions', category: 'digital', slug: 'solutions-intelligence-artificielle', icon: BrainCircuit },
  { id: 'digital-business-assistance', category: 'digital', slug: 'accompagnement-digital-entreprises', icon: Handshake },
  { id: 'digital-business-presentations', category: 'digital', slug: 'presentations-entreprise', icon: ChartNoAxesCombined },
] as const satisfies readonly RawServiceDef[];

export type ServiceId = (typeof SERVICE_DEFS)[number]['id'];
/** Ids of the services that belong to category `C`. */
export type ServiceIdIn<C extends CategoryId> = Extract<(typeof SERVICE_DEFS)[number], { category: C }>['id'];

export interface ServiceDef {
  id: ServiceId;
  category: CategoryId;
  slug: string;
  icon: LucideIcon;
  featured: boolean;
  price: PriceDef;
}

export const SERVICES: readonly ServiceDef[] = SERVICE_DEFS.map((s: RawServiceDef & { id: ServiceId }) => ({
  id: s.id,
  category: s.category,
  slug: s.slug,
  icon: s.icon,
  featured: s.featured ?? false,
  price: s.price ?? { type: 'quote' },
}));

const serviceById = new Map(SERVICES.map((s) => [s.id, s]));
const categoryById = new Map(CATEGORIES.map((c) => [c.id, c]));

export function getService(id: string): ServiceDef | undefined {
  return serviceById.get(id as ServiceId);
}

export function getCategory(id: string): CategoryDef | undefined {
  return categoryById.get(id as CategoryId);
}

export function getCategoryBySlug(slug: string): CategoryDef | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getServiceBySlug(categorySlug: string, slug: string): ServiceDef | undefined {
  const category = getCategoryBySlug(categorySlug);
  return category ? SERVICES.find((s) => s.category === category.id && s.slug === slug) : undefined;
}

export function servicesIn(category: CategoryId): ServiceDef[] {
  return SERVICES.filter((s) => s.category === category);
}

export function isCategoryId(value: unknown): value is CategoryId {
  return typeof value === 'string' && (CATEGORY_IDS as readonly string[]).includes(value);
}
