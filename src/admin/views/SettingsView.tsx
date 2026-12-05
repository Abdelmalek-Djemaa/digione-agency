import { useCallback, useRef, useState, type ReactNode } from 'react';
import { Save, Undo2 } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { LANGS, type Lang } from '../../i18n/types';
import type { Localized, SiteSettings } from '../../lib/backend/types';
import { isValidPhone, toInternationalDigits } from '../../lib/phone';
import { LIMITS } from '../lib/constants';
import { errorMessage, reportError } from '../lib/errors';
import { LANG_NAME } from '../lib/labels';
import { useResource } from '../lib/useResource';
import { isEmail, tooLong, urlError } from '../lib/validation';
import { useSession } from '../state/session';
import { Button } from '../ui/Button';
import { Callout, Field, Input } from '../ui/form';
import { focusFirstInvalid } from '../ui/FormDialog';
import { langInputProps } from '../ui/LangTabs';
import { ErrorState, PageHeader, Panel, PanelHeader, SkeletonList } from '../ui/layout';
import { useToast } from '../ui/Toast';

type TextKey = 'whatsapp_number' | 'phone' | 'email' | 'instagram_url' | 'facebook_url' | 'tiktok_url' | 'linkedin_url';
type LocalizedKey = 'location' | 'hours';

type FormState = Record<TextKey, string> & Record<LocalizedKey, Localized>;
type ErrorKey = TextKey | `${LocalizedKey}.${Lang}`;
type Errors = Partial<Record<ErrorKey, string>>;

const SOCIAL: ReadonlyArray<{ key: TextKey; label: string; domains: readonly string[]; example: string; fallback: string }> = [
  { key: 'instagram_url', label: 'Instagram', domains: ['instagram.com', 'instagr.am'], example: 'https://www.instagram.com/votre-compte', fallback: siteConfig.social.instagram },
  { key: 'facebook_url', label: 'Facebook', domains: ['facebook.com', 'fb.com', 'fb.me'], example: 'https://www.facebook.com/votre-page', fallback: siteConfig.social.facebook },
  { key: 'tiktok_url', label: 'TikTok', domains: ['tiktok.com'], example: 'https://www.tiktok.com/@votre-compte', fallback: siteConfig.social.tiktok },
  { key: 'linkedin_url', label: 'LinkedIn', domains: ['linkedin.com', 'lnkd.in'], example: 'https://www.linkedin.com/company/votre-page', fallback: siteConfig.social.linkedin },
];

const EMPTY: Localized = { fr: '', ar: '', en: '' };

function toForm(settings: SiteSettings): FormState {
  return {
    whatsapp_number: settings.whatsapp_number ?? '',
    phone: settings.phone ?? '',
    email: settings.email ?? '',
    instagram_url: settings.instagram_url ?? '',
    facebook_url: settings.facebook_url ?? '',
    tiktok_url: settings.tiktok_url ?? '',
    linkedin_url: settings.linkedin_url ?? '',
    location: { ...EMPTY, ...settings.location },
    hours: { ...EMPTY, ...settings.hours },
  };
}

/** Accepts "+213 550 12 34 56" and keeps digits only. */
const cleanWhatsapp = (value: string) => value.replace(/[\s().-]/g, '').replace(/^\+/, '');

function localizedOrNull(value: Localized): Localized | null {
  const trimmed = { fr: value.fr.trim(), ar: value.ar.trim(), en: value.en.trim() };
  return trimmed.fr || trimmed.ar || trimmed.en ? trimmed : null;
}

function validate(form: FormState): { errors: Errors; value: SiteSettings | null } {
  const errors: Errors = {};

  const whatsapp = cleanWhatsapp(form.whatsapp_number.trim());
  if (whatsapp) {
    if (!/^\d+$/.test(whatsapp)) errors.whatsapp_number = 'Chiffres uniquement, au format international (ex. 213550123456).';
    else if (whatsapp.startsWith('0')) {
      errors.whatsapp_number = `Format international sans 0 initial ni « 00 » : ${toInternationalDigits(form.whatsapp_number)}`;
    } else if (whatsapp.length < 8 || whatsapp.length > 15) {
      errors.whatsapp_number = 'Numéro incomplet ou trop long (8 à 15 chiffres, indicatif compris).';
    }
  }

  const phone = form.phone.trim();
  if (phone) {
    if (!isValidPhone(phone)) errors.phone = 'Numéro invalide. Exemple : +213 550 12 34 56';
    else errors.phone = tooLong(phone, LIMITS.phone) ?? undefined;
  }

  const email = form.email.trim();
  if (email) {
    if (!isEmail(email)) errors.email = 'Adresse e-mail invalide.';
    else errors.email = tooLong(email, LIMITS.email) ?? undefined;
  }

  for (const social of SOCIAL) {
    const url = form[social.key].trim();
    if (url) errors[social.key] = urlError(url, social.domains) ?? undefined;
  }

  for (const lang of LANGS) {
    errors[`location.${lang}`] = tooLong(form.location[lang].trim(), LIMITS.location) ?? undefined;
    errors[`hours.${lang}`] = tooLong(form.hours[lang].trim(), LIMITS.hours) ?? undefined;
  }

  if (Object.values(errors).some(Boolean)) return { errors, value: null };
  return {
    errors,
    value: {
      whatsapp_number: whatsapp || null,
      phone: phone || null,
      email: email || null,
      instagram_url: form.instagram_url.trim() || null,
      facebook_url: form.facebook_url.trim() || null,
      tiktok_url: form.tiktok_url.trim() || null,
      linkedin_url: form.linkedin_url.trim() || null,
      location: localizedOrNull(form.location),
      hours: localizedOrNull(form.hours),
    },
  };
}

/** "Par défaut : …" hint showing the value from src/config/site.ts used when the field is empty. */
function fallbackHint(value: string, extra?: ReactNode): ReactNode {
  return (
    <>
      {extra}
      {extra ? ' ' : ''}
      {value ? (
        <>
          Laissé vide : <span className="text-mist">{value}</span> (site.ts).
        </>
      ) : (
        'Laissé vide : non affiché sur le site.'
      )}
    </>
  );
}

function SettingsForm({ initial, onSaved }: { initial: SiteSettings; onSaved: (settings: SiteSettings) => void }) {
  const { backend } = useSession();
  const toast = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [baseline] = useState(() => toForm(initial));
  const [form, setForm] = useState(baseline);
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);
  const dirty = JSON.stringify(form) !== JSON.stringify(baseline);

  const setText = (key: TextKey, value: string) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    if (errors[key]) setErrors((previous) => ({ ...previous, [key]: undefined }));
  };

  const setLocalized = (key: LocalizedKey, lang: Lang, value: string) => {
    setForm((previous) => ({ ...previous, [key]: { ...previous[key], [lang]: value } }));
    const errorKey: ErrorKey = `${key}.${lang}`;
    if (errors[errorKey]) setErrors((previous) => ({ ...previous, [errorKey]: undefined }));
  };

  const submit = async () => {
    const result = validate(form);
    setErrors(result.errors);
    if (!result.value) {
      focusFirstInvalid(formRef.current);
      toast.error('Corrigez les champs signalés avant d’enregistrer.');
      return;
    }
    setSaving(true);
    try {
      await backend.saveSettings(result.value);
      toast.success('Paramètres enregistrés. Ils s’appliquent au site dès le prochain chargement des pages.');
      onSaved(result.value);
    } catch (error) {
      reportError(error);
      toast.error(errorMessage(error));
      setSaving(false);
    }
  };

  const partial = (key: LocalizedKey) => {
    const filled = LANGS.filter((lang) => form[key][lang].trim()).length;
    return filled > 0 && filled < LANGS.length;
  };

  const localizedFields = (key: LocalizedKey, label: string, placeholder: Localized, fallback: Localized) => (
    <div className="space-y-4 p-4 sm:p-5">
      {LANGS.map((lang) => (
        <Field
          key={lang}
          label={`${label} (${LANG_NAME[lang].toLowerCase()})`}
          optional
          error={errors[`${key}.${lang}`]}
          hint={fallback[lang] ? fallbackHint(fallback[lang]) : undefined}
        >
          {(control) => (
            <Input
              {...control}
              {...langInputProps(lang)}
              value={form[key][lang]}
              placeholder={placeholder[lang]}
              onChange={(event) => setLocalized(key, lang, event.target.value)}
            />
          )}
        </Field>
      ))}
      {partial(key) && (
        <Callout tone="warning">
          Pensez à renseigner les trois langues : une langue laissée vide reprend la valeur de site.ts (ou n'affiche rien).
        </Callout>
      )}
    </div>
  );

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        if (!saving) void submit();
      }}
      className="space-y-5"
    >
      <Panel>
        <PanelHeader title="Contact" description="Utilisé par les boutons WhatsApp, appel et e-mail du site." />
        <div className="grid gap-5 p-4 sm:grid-cols-2 sm:p-5">
          <Field
            label="Numéro WhatsApp"
            error={errors.whatsapp_number}
            hint={fallbackHint(
              siteConfig.whatsappNumber,
              'Chiffres uniquement, au format international : 213 suivi du numéro sans le 0 (0550 12 34 56 → 213550123456).',
            )}
            className="sm:col-span-2"
          >
            {(control) => (
              <Input
                {...control}
                inputMode="numeric"
                autoComplete="off"
                placeholder="213…"
                value={form.whatsapp_number}
                onChange={(event) => setText('whatsapp_number', event.target.value)}
                onBlur={() => {
                  const cleaned = cleanWhatsapp(form.whatsapp_number.trim());
                  if (/^\d*$/.test(cleaned) && cleaned !== form.whatsapp_number) setText('whatsapp_number', cleaned);
                }}
                className="sm:max-w-sm"
              />
            )}
          </Field>
          <Field label="Téléphone (appels)" error={errors.phone} hint={fallbackHint(siteConfig.phone, 'Tel qu’il doit s’afficher.')}>
            {(control) => (
              <Input
                {...control}
                type="tel"
                inputMode="tel"
                placeholder="+213 550 12 34 56"
                value={form.phone}
                onChange={(event) => setText('phone', event.target.value)}
                dir="ltr"
              />
            )}
          </Field>
          <Field label="E-mail" error={errors.email} hint={fallbackHint(siteConfig.email)}>
            {(control) => (
              <Input
                {...control}
                type="email"
                inputMode="email"
                autoCapitalize="none"
                spellCheck={false}
                placeholder="contact@…"
                value={form.email}
                onChange={(event) => setText('email', event.target.value)}
              />
            )}
          </Field>
        </div>
      </Panel>

      <Panel>
        <PanelHeader title="Réseaux sociaux" description="Liens complets vers vos pages (https://…)." />
        <div className="grid gap-5 p-4 sm:grid-cols-2 sm:p-5">
          {SOCIAL.map((social) => (
            <Field key={social.key} label={social.label} error={errors[social.key]} hint={fallbackHint(social.fallback)}>
              {(control) => (
                <Input
                  {...control}
                  type="url"
                  inputMode="url"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder={social.example}
                  value={form[social.key]}
                  onChange={(event) => setText(social.key, event.target.value)}
                />
              )}
            </Field>
          ))}
        </div>
      </Panel>

      <div className="grid gap-5 xl:grid-cols-2">
        <Panel>
          <PanelHeader title="Localisation" description="Ville ou zone desservie, affichée sur la page contact." />
          {localizedFields(
            'location',
            'Localisation',
            { fr: 'Béjaïa, Algérie', ar: 'بجاية، الجزائر', en: 'Béjaïa, Algeria' },
            siteConfig.location,
          )}
        </Panel>
        <Panel>
          <PanelHeader title="Horaires" description="Disponibilités de l'équipe (facultatif)." />
          {localizedFields(
            'hours',
            'Horaires',
            { fr: 'Du dimanche au jeudi, 9 h – 17 h', ar: 'من الأحد إلى الخميس، 9:00 – 17:00', en: 'Sunday to Thursday, 9 am – 5 pm' },
            siteConfig.hours,
          )}
        </Panel>
      </div>

      <div className="sticky bottom-0 z-10 -mx-4 border-t border-line bg-night/90 px-4 py-3 backdrop-blur-md sm:mx-0 sm:rounded-2xl sm:border sm:px-5">
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted" aria-live="polite">
            {dirty ? 'Modifications non enregistrées.' : 'Aucune modification en attente.'}
          </p>
          <div className="flex gap-2">
            {dirty && (
              <Button
                variant="ghost"
                icon={Undo2}
                disabled={saving}
                onClick={() => {
                  setForm(baseline);
                  setErrors({});
                }}
              >
                Annuler
              </Button>
            )}
            <Button type="submit" icon={Save} loading={saving} disabled={!dirty} className="flex-1 sm:flex-none">
              Enregistrer
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}

export function SettingsView() {
  const { backend } = useSession();
  const fetcher = useCallback(() => backend.getSettings(), [backend]);
  const { data, error, loading, reload, setData } = useResource(fetcher);
  const [version, setVersion] = useState(0);

  return (
    <>
      <PageHeader
        title="Paramètres"
        description="Coordonnées et liens affichés sur le site (boutons WhatsApp, page contact, pied de page)."
      />
      <Callout className="mb-5">
        Les champs laissés vides reprennent les valeurs définies dans <span className="font-mono">src/config/site.ts</span>{' '}
        (ou ne sont pas affichés si elles sont vides elles aussi).
      </Callout>
      {!data ? (
        error && !loading ? (
          <ErrorState error={error} onRetry={() => void reload()} />
        ) : (
          <SkeletonList rows={3} />
        )
      ) : (
        <SettingsForm
          key={version}
          initial={data}
          onSaved={(saved) => {
            setData(saved);
            setVersion((value) => value + 1);
          }}
        />
      )}
    </>
  );
}
