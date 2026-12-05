/**
 * Limits shared by the dashboard forms and both backends.
 * Keep them in sync with the CHECK constraints in
 * supabase/migrations/20261126000000_init.sql.
 */
export const PORTFOLIO_IMAGE_TYPES: readonly string[] = ['image/jpeg', 'image/png', 'image/webp'];
export const PORTFOLIO_IMAGE_ACCEPT = '.jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp';
export const PORTFOLIO_IMAGE_MAX_BYTES = 5 * 1024 * 1024;

export const LIMITS = {
  adminNotes: 4000,
  authorName: 120,
  authorContext: 160,
  quote: 1500,
  portfolioTitle: 200,
  portfolioDescription: 2000,
  url: 300,
  faqQuestion: 300,
  faqAnswer: 4000,
  phone: 40,
  email: 160,
  location: 200,
  hours: 300,
  sortOrder: 100_000,
  priceAmount: 100_000_000,
} as const;
