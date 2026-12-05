import type { ReactNode } from 'react';
import { useI18n } from '../../i18n/I18nProvider';
import { ROUTES } from '../../i18n/paths';
import { cn } from '../../lib/cn';
import { useContactSettings } from '../../lib/public-content';
import { whatsappUrl } from '../../lib/whatsapp';
import { WhatsAppIcon } from '../icons/BrandIcons';
import { AnchorButton, Button } from '../ui/Button';
import { useToast } from '../ui/Toast';

/** WhatsApp link for the configured number and a prefilled message, or null. */
export function useWhatsAppLink(message?: string): string | null {
  const { t, lang } = useI18n();
  const { whatsappNumber } = useContactSettings(lang);
  return whatsappUrl(whatsappNumber, message ?? t.whatsapp.general);
}

/** Without a configured number: an honest notice pointing to the request form. */
export function useWhatsAppUnavailable() {
  const { t, path } = useI18n();
  const notify = useToast();
  return () => notify(t.whatsapp.unavailable, { label: t.nav.request, to: path(ROUTES.request) });
}

interface WhatsAppButtonProps {
  message?: string;
  children?: ReactNode;
  variant?: 'whatsapp' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  /** Accessible name when the button only shows the icon. */
  iconOnlyLabel?: string;
}

export function WhatsAppButton({ message, children, variant = 'whatsapp', size = 'md', className, iconOnlyLabel }: WhatsAppButtonProps) {
  const { t } = useI18n();
  const url = useWhatsAppLink(message);
  const unavailable = useWhatsAppUnavailable();
  const icon = <WhatsAppIcon className={cn('h-[1.15em] w-[1.15em] shrink-0', variant !== 'whatsapp' && 'text-whatsapp')} />;
  const label = iconOnlyLabel ? null : (children ?? t.common.writeWhatsApp);
  const iconOnly = iconOnlyLabel ? 'aspect-square px-0' : undefined;

  if (url) {
    return (
      <AnchorButton
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        variant={variant}
        size={size}
        icon={icon}
        className={cn(iconOnly, className)}
        aria-label={iconOnlyLabel ? `${iconOnlyLabel} ${t.a11y.newTab}` : undefined}
      >
        {label}
      </AnchorButton>
    );
  }
  return (
    <Button variant={variant} size={size} icon={icon} onClick={unavailable} className={cn(iconOnly, className)} aria-label={iconOnlyLabel}>
      {label}
    </Button>
  );
}
