/**
 * Dynamic content published from the admin dashboard (contact settings,
 * service prices/visibility, testimonials, portfolio, FAQ). Loaded once in the
 * browser after hydration; prerendered pages use the static defaults, so the
 * server snapshot is always "idle".
 */
import { useEffect, useMemo, useSyncExternalStore } from 'react';
import { siteConfig } from '../config/site';
import { SERVICES, type ServiceDef } from '../data/catalog';
import type { FaqEntry } from '../locales/fr/ui';
import { fetchPublicContent } from './backend';
import type { PortfolioItem, PublicContent, Testimonial } from './backend/types';
import type { Lang } from '../i18n/types';

interface State {
  status: 'idle' | 'loading' | 'ready' | 'error';
  data: PublicContent | null;
}

const SERVER_STATE: State = { status: 'idle', data: null };
let state: State = SERVER_STATE;
const listeners = new Set<() => void>();

function setState(next: State) {
  state = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function ensureLoaded() {
  if (state.status !== 'idle') return;
  setState({ status: 'loading', data: null });
  fetchPublicContent()
    .then((data) => setState({ status: 'ready', data }))
    .catch((error: unknown) => {
      console.warn('[DigiOne] Dynamic content unavailable, using defaults.', error);
      setState({ status: 'error', data: null });
    });
}

export function usePublicContent(): State {
  useEffect(ensureLoaded, []);
  return useSyncExternalStore(subscribe, () => state, () => SERVER_STATE);
}

export interface ContactSettings {
  whatsappNumber: string;
  phone: string;
  email: string;
  instagram: string;
  facebook: string;
  tiktok: string;
  linkedin: string;
  location: string;
  hours: string;
}

const pick = (...values: Array<string | null | undefined>) => values.find((v) => v && v.trim())?.trim() ?? '';

/** Contact details: admin settings (when available) over `src/config/site.ts`. */
export function useContactSettings(lang: Lang): ContactSettings {
  const { data } = usePublicContent();
  const s = data?.settings ?? null;
  return useMemo(
    () => ({
      whatsappNumber: pick(s?.whatsapp_number, siteConfig.whatsappNumber).replace(/\D/g, ''),
      phone: pick(s?.phone, siteConfig.phone),
      email: pick(s?.email, siteConfig.email),
      instagram: pick(s?.instagram_url, siteConfig.social.instagram),
      facebook: pick(s?.facebook_url, siteConfig.social.facebook),
      tiktok: pick(s?.tiktok_url, siteConfig.social.tiktok),
      linkedin: pick(s?.linkedin_url, siteConfig.social.linkedin),
      location: pick(s?.location?.[lang], siteConfig.location[lang]),
      hours: pick(s?.hours?.[lang], siteConfig.hours[lang]),
    }),
    [s, lang],
  );
}

/** Catalogue with admin overrides applied (hidden services removed). */
export function useServices(): readonly ServiceDef[] {
  const { data } = usePublicContent();
  const overrides = data?.services;
  return useMemo(() => {
    if (!overrides?.length) return SERVICES;
    const byId = new Map(overrides.map((o) => [o.service_id, o]));
    return SERVICES.flatMap((service) => {
      const o = byId.get(service.id);
      if (!o) return [service];
      if (o.hidden) return [];
      const price =
        o.price_type !== 'quote' && o.price_amount != null && o.price_amount > 0
          ? { type: o.price_type, amount: o.price_amount }
          : service.price;
      return [{ ...service, featured: o.featured ?? service.featured, price }];
    });
  }, [overrides]);
}

/** FAQ entries: the admin-managed list when it exists, otherwise the built-in one. */
export function useFaqEntries(lang: Lang, builtIn: FaqEntry[]): FaqEntry[] {
  const { data } = usePublicContent();
  const records = data?.faqs;
  return useMemo(() => {
    if (!records?.length) return builtIn;
    return records
      .map((r) => ({
        id: r.id,
        group: r.faq_group,
        q: r.question[lang] || r.question.fr,
        a: r.answer[lang] || r.answer.fr,
      }))
      .filter((entry) => entry.q && entry.a);
  }, [records, lang, builtIn]);
}

export function useTestimonials(): Testimonial[] {
  return usePublicContent().data?.testimonials ?? [];
}

export function usePortfolio(): PortfolioItem[] {
  return usePublicContent().data?.portfolio ?? [];
}
