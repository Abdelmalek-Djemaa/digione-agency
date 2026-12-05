import type { ReactNode } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router';
import { CATEGORIES } from '../../data/catalog';
import { categoryContent } from '../../i18n/content';
import { fmt } from '../../i18n/format';
import { useI18n } from '../../i18n/I18nProvider';
import { categoryPath, ROUTES } from '../../i18n/paths';
import { cn } from '../../lib/cn';
import { telHref } from '../../lib/phone';
import { useContactSettings } from '../../lib/public-content';
import { Logo } from '../brand/Logo';
import { FacebookIcon, InstagramIcon, LinkedInIcon, TikTokIcon, WhatsAppIcon } from '../icons/BrandIcons';
import { useWhatsAppLink, useWhatsAppUnavailable } from '../shared/WhatsAppButton';
import { Container } from '../ui/layout';
import { LanguageLinks } from './LanguageSwitcher';

function FooterHeading({ children }: { children: ReactNode }) {
  return <h2 className="text-sm font-bold text-white">{children}</h2>;
}

const linkClass = 'text-sm text-muted transition-colors hover:text-white';

export function Footer() {
  const { t, lang, locale, path } = useI18n();
  const contact = useContactSettings(lang);
  const whatsapp = useWhatsAppLink();
  const whatsappUnavailable = useWhatsAppUnavailable();

  const socials = [
    { key: 'instagram', href: contact.instagram, label: t.contact.social.instagram, Icon: InstagramIcon },
    { key: 'facebook', href: contact.facebook, label: t.contact.social.facebook, Icon: FacebookIcon },
    { key: 'tiktok', href: contact.tiktok, label: t.contact.social.tiktok, Icon: TikTokIcon },
    { key: 'linkedin', href: contact.linkedin, label: t.contact.social.linkedin, Icon: LinkedInIcon },
  ];

  const pageLinks = [
    { to: ROUTES.about, label: t.nav.about },
    { to: ROUTES.how, label: t.nav.how },
    { to: ROUTES.services, label: t.nav.services },
    { to: ROUTES.faq, label: t.nav.faq },
    { to: ROUTES.contact, label: t.nav.contact },
    { to: ROUTES.request, label: t.nav.request },
  ];

  return (
    <footer className="relative mt-auto border-t border-line bg-night-2/40">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" aria-hidden />
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link to={path(ROUTES.home)} aria-label={t.a11y.homeLink} className="inline-block">
              <Logo showAgency markClassName="h-11 w-11" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">{t.footer.description}</p>
            <p className="mt-4 text-sm font-semibold text-accent-400">{t.footer.tagline}</p>
            <ul className="mt-6 flex gap-2">
              {socials.map(({ key, href, label, Icon }) => (
                <li key={key}>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${label} ${t.a11y.newTab}`}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-line-strong text-mist transition hover:border-brand-400/50 hover:text-white"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </a>
                  ) : (
                    <span
                      title={`${label} — ${t.common.comingSoon}`}
                      aria-label={`${label} — ${t.common.comingSoon}`}
                      role="img"
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-dashed border-line text-muted/40"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label={t.footer.servicesTitle}>
            <FooterHeading>{t.footer.servicesTitle}</FooterHeading>
            <ul className="mt-4 space-y-3">
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link to={path(categoryPath(category))} className={linkClass}>
                    {categoryContent(locale, category.id).title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t.a11y.footerNav}>
            <FooterHeading>{t.footer.agencyTitle}</FooterHeading>
            <ul className="mt-4 space-y-3">
              {pageLinks.map((link) => (
                <li key={link.to}>
                  <Link to={path(link.to)} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <FooterHeading>{t.footer.contactTitle}</FooterHeading>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li>
                {whatsapp ? (
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={cn(linkClass, 'inline-flex items-center gap-2.5')}>
                    <WhatsAppIcon className="h-4 w-4 text-whatsapp" />
                    {t.common.whatsapp}
                  </a>
                ) : (
                  <button type="button" onClick={whatsappUnavailable} className={cn(linkClass, 'inline-flex items-center gap-2.5')}>
                    <WhatsAppIcon className="h-4 w-4 text-whatsapp/60" />
                    {t.common.whatsapp} · <span className="text-muted/70">{t.common.comingSoon}</span>
                  </button>
                )}
              </li>
              <li className="flex items-center gap-2.5 text-muted">
                <Phone className="h-4 w-4 shrink-0" aria-hidden />
                {contact.phone ? (
                  <a href={telHref(contact.phone)} dir="ltr" className={linkClass}>
                    {contact.phone}
                  </a>
                ) : (
                  <span className="text-muted/70">
                    {t.contact.phone.title} · {t.common.comingSoon}
                  </span>
                )}
              </li>
              <li className="flex items-center gap-2.5 text-muted">
                <Mail className="h-4 w-4 shrink-0" aria-hidden />
                {contact.email ? (
                  <a href={`mailto:${contact.email}`} className={cn(linkClass, 'break-all')}>
                    {contact.email}
                  </a>
                ) : (
                  <span className="text-muted/70">
                    {t.contact.email.title} · {t.common.comingSoon}
                  </span>
                )}
              </li>
              <li className="flex items-start gap-2.5 text-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <span>{contact.location || t.contact.area.fallback}</span>
              </li>
            </ul>
            <div className="mt-6">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-muted">{t.footer.languagesTitle}</p>
              <LanguageLinks />
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-line pt-8 text-xs text-muted lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-2xl leading-relaxed">{t.footer.independent}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to={path(ROUTES.privacy)} className="transition-colors hover:text-white">
              {t.legal.privacy}
            </Link>
            <Link to={path(ROUTES.terms)} className="transition-colors hover:text-white">
              {t.legal.terms}
            </Link>
            <span suppressHydrationWarning>{fmt(t.footer.rights, { year: new Date().getFullYear() })}</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
