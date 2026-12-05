import { useI18n } from '../../i18n/I18nProvider';
import { WhatsAppIcon } from '../icons/BrandIcons';
import { useWhatsAppLink, useWhatsAppUnavailable } from '../shared/WhatsAppButton';

const classes =
  'group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] end-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_12px_32px_-8px_rgb(37_211_102/0.65)] transition hover:scale-105 hover:brightness-110 sm:end-6';

/** Floating WhatsApp shortcut, present on every page. */
export function WhatsAppFloat() {
  const { t } = useI18n();
  const url = useWhatsAppLink();
  const unavailable = useWhatsAppUnavailable();

  const content = (
    <>
      <span className="absolute inset-0 rounded-full bg-whatsapp/50 motion-safe:animate-beacon" aria-hidden />
      <WhatsAppIcon className="relative h-7 w-7" />
      <span className="pointer-events-none absolute end-full me-3 hidden whitespace-nowrap rounded-xl border border-line-strong bg-panel-2 px-3 py-2 text-sm font-medium text-white opacity-0 shadow-xl transition group-hover:opacity-100 sm:block">
        {t.whatsapp.floatLabel}
      </span>
    </>
  );

  return url ? (
    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${t.a11y.whatsappFloat} ${t.a11y.newTab}`} className={classes}>
      {content}
    </a>
  ) : (
    <button type="button" onClick={unavailable} aria-label={t.a11y.whatsappFloat} className={classes}>
      {content}
    </button>
  );
}
