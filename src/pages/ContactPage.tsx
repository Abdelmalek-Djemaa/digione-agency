import type { ReactNode } from 'react';
import { Clock3, Mail, MapPin, Phone } from 'lucide-react';
import { FacebookIcon, InstagramIcon, LinkedInIcon, TikTokIcon, WhatsAppIcon } from '../components/icons/BrandIcons';
import { ContactForm } from '../components/request/ContactForm';
import { PageHero } from '../components/shared/blocks';
import { WhatsAppButton } from '../components/shared/WhatsAppButton';
import { AnchorButton } from '../components/ui/Button';
import { Container, IconTile } from '../components/ui/layout';
import { useI18n } from '../i18n/I18nProvider';
import { ROUTES } from '../i18n/paths';
import { cn } from '../lib/cn';
import { telHref } from '../lib/phone';
import { useContactSettings } from '../lib/public-content';
import { Seo } from '../lib/seo';
import { breadcrumbSchema, organizationSchema, withoutNulls } from '../lib/structured-data';

function Channel({ icon, title, children, muted }: { icon: ReactNode; title: string; children: ReactNode; muted?: boolean }) {
  return (
    <div className={cn('surface flex items-start gap-4 rounded-2xl p-5', muted && 'opacity-80')}>
      <IconTile size="sm">{icon}</IconTile>
      <div className="min-w-0">
        <h3 className="font-bold text-white">{title}</h3>
        <div className="mt-1 text-sm text-muted">{children}</div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  const { t, lang } = useI18n();
  const copy = t.contact;
  const contact = useContactSettings(lang);
  const soon = <span className="text-muted/80">{t.common.comingSoon}</span>;

  const socials = [
    { key: 'instagram', label: copy.social.instagram, href: contact.instagram, Icon: InstagramIcon },
    { key: 'facebook', label: copy.social.facebook, href: contact.facebook, Icon: FacebookIcon },
    { key: 'tiktok', label: copy.social.tiktok, href: contact.tiktok, Icon: TikTokIcon },
    { key: 'linkedin', label: copy.social.linkedin, href: contact.linkedin, Icon: LinkedInIcon },
  ];

  return (
    <>
      <Seo
        title={copy.seo.title}
        description={copy.seo.description}
        path={ROUTES.contact}
        jsonLd={withoutNulls([organizationSchema(t), breadcrumbSchema(lang, [{ name: t.nav.home, path: ROUTES.home }, { name: t.nav.contact, path: ROUTES.contact }])])}
      />
      <PageHero eyebrow={copy.eyebrow} title={copy.title} text={copy.text} crumbs={[{ name: t.nav.home, path: ROUTES.home }, { name: t.nav.contact }]} className="pb-8 lg:pb-12" />

      <Container className="pb-24">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-3xl border border-whatsapp/30 bg-[linear-gradient(140deg,rgb(37_211_102/0.14),rgb(17_28_48/0.8)_60%)] p-7 sm:p-8">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-whatsapp text-white shadow-[0_12px_30px_-10px_rgb(37_211_102/0.7)]">
                  <WhatsAppIcon className="h-7 w-7" />
                </span>
                <div>
                  <h2 className="text-xl font-bold">{copy.whatsapp.title}</h2>
                  <p className="text-sm text-mist">{copy.whatsapp.text}</p>
                </div>
              </div>
              <WhatsAppButton size="lg" className="mt-6 w-full sm:w-auto">
                {copy.whatsapp.cta}
              </WhatsAppButton>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Channel icon={<Phone aria-hidden />} title={copy.phone.title} muted={!contact.phone}>
                {contact.phone ? (
                  <a href={telHref(contact.phone)} dir="ltr" className="font-semibold text-brand-300 hover:text-brand-200">
                    {contact.phone}
                  </a>
                ) : (
                  soon
                )}
              </Channel>
              <Channel icon={<Mail aria-hidden />} title={copy.email.title} muted={!contact.email}>
                {contact.email ? (
                  <a href={`mailto:${contact.email}`} className="break-all font-semibold text-brand-300 hover:text-brand-200">
                    {contact.email}
                  </a>
                ) : (
                  soon
                )}
              </Channel>
              <Channel icon={<MapPin aria-hidden />} title={copy.area.title}>
                {contact.location || copy.area.fallback}
              </Channel>
              <Channel icon={<Clock3 aria-hidden />} title={copy.hours.title} muted={!contact.hours}>
                {contact.hours || soon}
              </Channel>
            </div>

            <div className="surface rounded-2xl p-5">
              <h3 className="font-bold text-white">{copy.social.title}</h3>
              <ul className="mt-4 grid grid-cols-2 gap-2">
                {socials.map(({ key, label, href, Icon }) => (
                  <li key={key}>
                    {href ? (
                      <AnchorButton href={href} target="_blank" rel="noopener noreferrer" variant="secondary" size="sm" className="w-full justify-start" icon={<Icon className="h-4 w-4" />}>
                        {label}
                      </AnchorButton>
                    ) : (
                      <span className="flex h-9 items-center gap-2 rounded-xl border border-dashed border-line px-3.5 text-sm text-muted/70">
                        <Icon className="h-4 w-4" />
                        {label}
                        <span className="ms-auto text-[0.7rem]">{t.common.comingSoon}</span>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ContactForm />
        </div>
      </Container>
    </>
  );
}
