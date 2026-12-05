/**
 * DigiOne — site configuration.
 *
 * This is the single place to set the agency's public details. Leave a value
 * empty ('') until it is real: the site then hides that channel or marks it as
 * "coming soon" instead of displaying an invented value.
 *
 * When the optional Supabase backend is enabled, the contact values below can
 * also be edited from the admin dashboard (Settings); values saved there take
 * precedence in the browser once loaded.
 */

type Localized = { fr: string; ar: string; en: string };

export interface SiteConfig {
  brand: string;
  legalName: string;
  /**
   * Public URL of the deployed website, without trailing slash,
   * e.g. 'https://www.digione-agency.com'. Required for canonical URLs,
   * hreflang links, the sitemap and social sharing previews.
   */
  siteUrl: string;
  /**
   * WhatsApp number in international format, digits only, no '+' or spaces.
   * Algeria: 213 followed by the number without its leading 0,
   * e.g. 0550 12 34 56 → '213550123456'.
   */
  whatsappNumber: string;
  /** Phone number for calls, written as it should be displayed, e.g. '+213 550 12 34 56'. */
  phone: string;
  email: string;
  /** Full profile URLs, e.g. 'https://www.instagram.com/your-account'. */
  social: { instagram: string; facebook: string; tiktok: string; linkedin: string };
  /** Agency location or service area, shown on the contact page, e.g. 'Béjaïa, Algérie'. */
  location: Localized;
  /** Optional availability / opening hours text. */
  hours: Localized;
  /** Optional structured address for local SEO (schema.org). Leave `locality` empty to omit it. */
  address: { locality: string; region: string; country: string };
}

export const siteConfig: SiteConfig = {
  brand: 'DigiOne',
  legalName: 'DigiOne Agency',

  siteUrl: '',

  whatsappNumber: '',
  phone: '',
  email: '',

  social: {
    instagram: '',
    facebook: '',
    tiktok: '',
    linkedin: '',
  },

  location: { fr: '', ar: '', en: '' },
  hours: { fr: '', ar: '', en: '' },
  address: { locality: '', region: '', country: 'DZ' },
};
