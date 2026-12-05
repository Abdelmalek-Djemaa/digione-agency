import type { Lang } from '../../i18n/types';
import type { ContactMethod, FaqGroup, PriceType, RequestSource, RequestStatus } from '../../lib/backend/types';

export const STATUS_LABEL: Record<RequestStatus, string> = {
  new: 'Nouvelle',
  contacted: 'Contacté',
  in_progress: 'En cours',
  waiting_customer: 'En attente du client',
  completed: 'Terminée',
  cancelled: 'Annulée',
};

/** Full class strings (Tailwind only generates classes it can find verbatim). */
export const STATUS_STYLE: Record<RequestStatus, { badge: string; dot: string; card: string }> = {
  new: {
    badge: 'bg-brand-500/15 text-brand-200 ring-brand-400/30',
    dot: 'bg-brand-400',
    card: 'hover:border-brand-400/40',
  },
  contacted: {
    badge: 'bg-sky-500/15 text-sky-200 ring-sky-400/30',
    dot: 'bg-sky-400',
    card: 'hover:border-sky-400/40',
  },
  in_progress: {
    badge: 'bg-amber-500/15 text-amber-200 ring-amber-400/30',
    dot: 'bg-amber-400',
    card: 'hover:border-amber-400/40',
  },
  waiting_customer: {
    badge: 'bg-violet-500/15 text-violet-200 ring-violet-400/30',
    dot: 'bg-violet-400',
    card: 'hover:border-violet-400/40',
  },
  completed: {
    badge: 'bg-emerald-500/15 text-emerald-200 ring-emerald-400/30',
    dot: 'bg-emerald-400',
    card: 'hover:border-emerald-400/40',
  },
  cancelled: {
    badge: 'bg-slate-500/20 text-slate-300 ring-slate-400/30',
    dot: 'bg-slate-400',
    card: 'hover:border-slate-400/40',
  },
};

export const SOURCE_LABEL: Record<RequestSource, string> = {
  request_form: 'Demande de service',
  contact_form: 'Formulaire de contact',
};

export const CONTACT_METHOD_LABEL: Record<ContactMethod, string> = {
  whatsapp: 'WhatsApp',
  phone: 'Appel téléphonique',
  email: 'E-mail',
};

export const LANG_NAME: Record<Lang, string> = { fr: 'Français', ar: 'Arabe', en: 'Anglais' };

/** Language names written in their own script (for language tabs). */
export const LANG_NATIVE: Record<Lang, string> = { fr: 'Français', ar: 'العربية', en: 'English' };

export const FAQ_GROUP_LABEL: Record<FaqGroup, string> = {
  general: 'Général',
  requests: 'Demandes',
  pricing: 'Tarifs et délais',
  privacy: 'Confidentialité',
  guarantees: 'Garanties et limites',
};

export const PRICE_TYPE_LABEL: Record<PriceType, string> = {
  quote: 'Sur devis',
  from: 'À partir de',
  fixed: 'Prix fixe',
};
