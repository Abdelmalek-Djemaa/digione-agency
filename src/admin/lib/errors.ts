/**
 * Errors thrown by both admin backends (Supabase and demo), normalised so the
 * dashboard can show a clear French message whatever the implementation.
 */
export type AdminErrorCode =
  | 'invalid_credentials'
  | 'email_not_confirmed'
  | 'rate_limited'
  | 'network'
  | 'session_expired'
  | 'forbidden'
  | 'not_found'
  | 'validation'
  | 'conflict'
  | 'file_too_large'
  | 'file_type'
  | 'storage_full'
  | 'unknown';

const MESSAGES: Record<AdminErrorCode, string> = {
  invalid_credentials: 'E-mail ou mot de passe incorrect.',
  email_not_confirmed: "Cette adresse e-mail n'a pas encore été confirmée.",
  rate_limited: 'Trop de tentatives. Patientez quelques minutes puis réessayez.',
  network: 'Connexion au serveur impossible. Vérifiez votre connexion internet puis réessayez.',
  session_expired: 'Votre session a expiré. Reconnectez-vous.',
  forbidden: "Action refusée : votre compte n'a pas les droits nécessaires.",
  not_found: 'Élément introuvable : il a peut-être déjà été supprimé.',
  validation: 'Certaines données sont invalides ou trop longues.',
  conflict: 'Cet élément existe déjà.',
  file_too_large: 'Fichier trop volumineux.',
  file_type: 'Type de fichier non accepté.',
  storage_full: 'Le stockage du navigateur est plein (mode démo). Supprimez des éléments ou utilisez un fichier plus léger.',
  unknown: 'Une erreur inattendue est survenue. Réessayez.',
};

export class AdminError extends Error {
  readonly code: AdminErrorCode;

  constructor(code: AdminErrorCode, message?: string, options?: { cause?: unknown }) {
    super(message ?? MESSAGES[code], options);
    this.name = 'AdminError';
    this.code = code;
  }
}

export function isAdminError(error: unknown, code?: AdminErrorCode): error is AdminError {
  return error instanceof AdminError && (code === undefined || error.code === code);
}

/** French message to show to the user for any thrown value. */
export function errorMessage(error: unknown): string {
  if (error instanceof AdminError) return error.message;
  if (error instanceof TypeError && /fetch|network|load failed/i.test(error.message)) return MESSAGES.network;
  return MESSAGES.unknown;
}

/** Logs unexpected errors during development only (never personal data in production logs). */
export function reportError(error: unknown): void {
  if (import.meta.env.DEV) console.error('[admin]', error);
}
