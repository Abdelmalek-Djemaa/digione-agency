import type { CategoryId, ServiceIdIn } from './catalog';

export interface FaqItem {
  q: string;
  a: string;
}

export interface Step {
  title: string;
  text: string;
}

/** Texts of one service, in one language. */
export interface ServiceContent {
  /** Display name, e.g. "Préparation de dossier de visa". */
  title: string;
  /** One sentence used on cards and as the meta description (max ~155 characters). */
  summary: string;
  /** 1–3 short paragraphs describing the service. */
  description: string[];
  /** Who this service is for (3–5 items). */
  audience: string[];
  /** What DigiOne provides (4–6 items). */
  deliverables: string[];
  /** Documents or information to prepare (0–6 items; empty array when not applicable). */
  requirements: string[];
  /** How the service unfolds (4–5 steps). */
  process: Step[];
  /** DigiOne's own processing time: never a promised duration, only what it depends on and when it is confirmed. */
  timing: string;
  /** Optional service-specific limit or disclaimer. */
  notice?: string;
  /** 2–3 questions specific to this service. */
  faqs: FaqItem[];
  /** Extra search terms and synonyms (lowercase), including terms people commonly type. */
  keywords: string[];
}

/** Texts of one service category, in one language. */
export interface CategoryContent {
  /** e.g. "Démarches administratives". */
  title: string;
  /** Compact label for filters and chips, e.g. "Administratif". */
  shortTitle: string;
  /** One line for category cards (max ~110 characters). */
  tagline: string;
  /** 1–2 paragraphs introducing the category page. */
  intro: string[];
  /** Exactly 3 reasons to use DigiOne for this category. */
  highlights: Step[];
  /** Important limits for this category (e.g. "we are not an embassy"). */
  notice: { title: string; text: string };
  /** 3–4 category-level questions. */
  faqs: FaqItem[];
  seo: { title: string; description: string };
}

export interface CategoryLocale<C extends CategoryId> {
  category: CategoryContent;
  services: { [S in ServiceIdIn<C>]: ServiceContent };
}

/** Legal page content: paragraphs are strings, bullet lists are `{ list: [...] }`. */
export type LegalBlock = string | { list: string[] };

export interface LegalSection {
  id: string;
  title: string;
  body: LegalBlock[];
}

export interface LegalDoc {
  title: string;
  /** Meta description. */
  description: string;
  /** ISO date of the last update, e.g. "2026-11-26". */
  updated: string;
  intro: string[];
  sections: LegalSection[];
}

export interface LegalDocs {
  privacy: LegalDoc;
  terms: LegalDoc;
}
