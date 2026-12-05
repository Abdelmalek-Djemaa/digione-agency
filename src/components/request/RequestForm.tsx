import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { CircleAlert, Copy, LoaderCircle, Mail, MessageCircle, Phone, RotateCcw, Send } from 'lucide-react';
import { Link, useSearchParams } from 'react-router';
import { CATEGORIES, getService, isCategoryId, type CategoryId, type ServiceId } from '../../data/catalog';
import { ABROAD, WILAYAS, wilayaName } from '../../data/wilayas';
import { categoryContent, serviceContent } from '../../i18n/content';
import { fmt, plural } from '../../i18n/format';
import { useI18n } from '../../i18n/I18nProvider';
import { ROUTES } from '../../i18n/paths';
import { submitRequest } from '../../lib/backend';
import { ATTACHMENT_ACCEPT, requestReference, type ContactMethod } from '../../lib/backend/types';
import { copyText, DESCRIPTION_MAX, detailLines, fileProblem, isRateLimited, isValidEmail, submitMode, uuid } from '../../lib/forms';
import { isValidPhone } from '../../lib/phone';
import { useContactSettings, useServices } from '../../lib/public-content';
import { openWhatsApp, whatsappUrl } from '../../lib/whatsapp';
import { WhatsAppIcon } from '../icons/BrandIcons';
import { Button, LinkButton } from '../ui/Button';
import { Checkbox, Field, FileDrop, RadioCards, SelectInput, TextArea, TextInput } from '../ui/form';
import { useToast } from '../ui/Toast';

interface Values {
  fullName: string;
  phone: string;
  email: string;
  wilaya: string;
  category: CategoryId | 'other' | '';
  service: ServiceId | 'other' | '';
  description: string;
  contactMethod: ContactMethod;
  consent: boolean;
  file: File | null;
  /** Honeypot: hidden from people, filled by naive bots. */
  website: string;
}

type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = {
  fullName: '',
  phone: '',
  email: '',
  wilaya: '',
  category: '',
  service: '',
  description: '',
  contactMethod: 'whatsapp',
  consent: false,
  file: null,
  website: '',
};

/** Order in which fields are checked and focused. */
const FIELD_ORDER: Array<keyof Values> = ['fullName', 'phone', 'email', 'wilaya', 'category', 'service', 'description', 'file', 'consent'];

type Outcome = { kind: 'stored'; reference: string; name: string; whatsappText: string } | { kind: 'whatsapp'; url: string; text: string };

export function RequestForm() {
  const { t, lang, locale, path } = useI18n();
  const copy = t.request;
  const services = useServices();
  const contact = useContactSettings(lang);
  const notify = useToast();
  const [params] = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);

  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<'generic' | 'rate' | null>(null);
  const [outcome, setOutcome] = useState<Outcome | null>(null);

  const mode = submitMode(contact.whatsappNumber);

  // Preselect from links such as /demande/?service=visa-application-preparation
  useEffect(() => {
    const serviceParam = params.get('service');
    const categoryParam = params.get('category');
    if (serviceParam === 'other') {
      setValues((v) => ({ ...v, category: 'other', service: 'other' }));
    } else if (serviceParam && getService(serviceParam)) {
      const def = getService(serviceParam)!;
      setValues((v) => ({ ...v, category: def.category, service: def.id }));
    } else if (categoryParam && isCategoryId(categoryParam)) {
      setValues((v) => ({ ...v, category: categoryParam, service: '' }));
    }
  }, [params]);

  const serviceOptions = useMemo(
    () => (values.category && values.category !== 'other' ? services.filter((s) => s.category === values.category) : []),
    [services, values.category],
  );

  const validate = (v: Values): Errors => {
    const e: Errors = {};
    if (v.fullName.trim().length < 2 || v.fullName.trim().length > 120) e.fullName = copy.errors.fullName;
    if (!isValidPhone(v.phone)) e.phone = copy.errors.phone;
    if (v.email.trim() && !isValidEmail(v.email)) e.email = copy.errors.email;
    else if (!v.email.trim() && v.contactMethod === 'email') e.email = copy.errors.emailRequired;
    if (!v.wilaya) e.wilaya = copy.errors.wilaya;
    if (!v.category) e.category = copy.errors.category;
    else if (!v.service) e.service = copy.errors.service;
    if (v.description.trim().length < 10) e.description = copy.errors.description;
    if (v.file && mode === 'backend') {
      const problem = fileProblem(v.file);
      if (problem) e.file = problem === 'size' ? copy.errors.fileSize : copy.errors.fileType;
    }
    if (!v.consent) e.consent = copy.errors.consent;
    return e;
  };

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    const next = { ...values, [key]: value };
    if (key === 'category') next.service = value === 'other' ? 'other' : '';
    setValues(next);
    if (submitted) setErrors(validate(next));
  };

  const serviceLabel = (v: Values) => (v.service && v.service !== 'other' ? serviceContent(locale, v.service).title : copy.fields.service.other);
  const categoryLabel = (v: Values) => (v.category && v.category !== 'other' ? categoryContent(locale, v.category).title : copy.fields.category.other);
  const wilayaLabel = (v: Values) => (v.wilaya === ABROAD ? copy.fields.wilaya.abroad : wilayaName(v.wilaya, lang));

  const buildMessage = (v: Values, reference?: string) => {
    const intro = v.service && v.service !== 'other' ? fmt(copy.message.intro, { service: serviceLabel(v) }) : copy.message.introOther;
    const details = detailLines(lang, [
      [copy.message.reference, reference],
      [copy.message.name, v.fullName],
      [copy.message.phone, v.phone],
      [copy.message.email, v.email],
      [copy.message.wilaya, wilayaLabel(v)],
      [copy.message.category, categoryLabel(v)],
      [copy.message.contact, copy.fields.contactMethod[v.contactMethod]],
    ]);
    return `${intro}\n\n${copy.message.details}\n${v.description.trim()}\n\n${details}`;
  };

  const focusFirstError = (e: Errors) => {
    const first = FIELD_ORDER.find((key) => e[key]);
    if (!first) return;
    const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"] input, [data-field="${first}"] select, [data-field="${first}"] textarea`);
    el?.focus();
  };

  const showResult = (next: Outcome) => {
    setOutcome(next);
    requestAnimationFrame(() => {
      resultRef.current?.focus();
      resultRef.current?.scrollIntoView({ block: 'center' });
    });
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    setSendError(null);
    const e = validate(values);
    setErrors(e);
    if (Object.keys(e).length) {
      focusFirstError(e);
      return;
    }

    if (mode === 'backend') {
      const id = uuid();
      const reference = requestReference(id);
      if (values.website) {
        // Bot: pretend success without storing anything.
        showResult({ kind: 'stored', reference, name: values.fullName.trim(), whatsappText: '' });
        return;
      }
      setSending(true);
      try {
        await submitRequest(
          {
            id,
            source: 'request_form',
            full_name: values.fullName.trim(),
            phone: values.phone.trim(),
            email: values.email.trim() || null,
            wilaya: values.wilaya,
            category: values.category || null,
            service: values.service || null,
            subject: null,
            message: values.description.trim(),
            contact_method: values.contactMethod,
            lang,
            attachment_path: null,
            attachment_name: null,
          },
          values.file,
        );
        showResult({ kind: 'stored', reference, name: values.fullName.trim(), whatsappText: fmt(t.whatsapp.followUp, { reference }) });
      } catch (error) {
        console.error('[DigiOne] Request submission failed', error);
        setSendError(isRateLimited(error) ? 'rate' : 'generic');
      } finally {
        setSending(false);
      }
      return;
    }

    const text = buildMessage(values);
    if (mode === 'whatsapp') {
      const url = whatsappUrl(contact.whatsappNumber, text)!;
      openWhatsApp(url);
      showResult({ kind: 'whatsapp', url, text });
      return;
    }
    const ok = await copyText(text);
    notify(ok ? t.common.copied : t.common.error);
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setSubmitted(false);
    setOutcome(null);
  };

  // ───────────── Result screens ─────────────
  if (outcome?.kind === 'stored') {
    const followUrl = whatsappUrl(contact.whatsappNumber, outcome.whatsappText);
    return (
      <div className="surface rounded-3xl p-7 text-center sm:p-10">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
          <Send className="h-7 w-7" aria-hidden />
        </span>
        <h2 ref={resultRef} tabIndex={-1} className="mt-6 text-2xl font-bold outline-none sm:text-3xl">
          {copy.success.title}
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-mist">{fmt(copy.success.text, { name: outcome.name })}</p>
        <div className="mx-auto mt-7 max-w-sm rounded-2xl border border-brand-400/30 bg-brand-500/10 p-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-300">{copy.success.reference}</p>
          <p className="mt-2 font-mono text-2xl font-bold tracking-wider text-white" dir="ltr">
            {outcome.reference}
          </p>
          <p className="mt-2 text-xs text-muted">{copy.success.referenceHint}</p>
        </div>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          {followUrl && (
            <Button variant="whatsapp" icon={<WhatsAppIcon className="h-5 w-5" />} onClick={() => openWhatsApp(followUrl)}>
              {copy.success.whatsappFollow}
            </Button>
          )}
          <Button variant="secondary" icon={<RotateCcw className="h-4 w-4" aria-hidden />} onClick={reset}>
            {copy.success.another}
          </Button>
          <LinkButton to={path(ROUTES.home)} variant="ghost">
            {copy.success.home}
          </LinkButton>
        </div>
      </div>
    );
  }

  if (outcome?.kind === 'whatsapp') {
    return (
      <div className="surface rounded-3xl p-7 text-center sm:p-10">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-whatsapp/15 text-whatsapp">
          <WhatsAppIcon className="h-8 w-8" />
        </span>
        <h2 ref={resultRef} tabIndex={-1} className="mt-6 text-2xl font-bold outline-none sm:text-3xl">
          {copy.whatsappReady.title}
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-mist">{copy.whatsappReady.text}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button variant="whatsapp" icon={<WhatsAppIcon className="h-5 w-5" />} onClick={() => openWhatsApp(outcome.url)}>
            {copy.whatsappReady.reopen}
          </Button>
          <Button
            variant="secondary"
            icon={<Copy className="h-4 w-4" aria-hidden />}
            onClick={async () => notify((await copyText(outcome.text)) ? t.common.copied : t.common.error)}
          >
            {copy.copyRequest}
          </Button>
          <Button variant="ghost" icon={<RotateCcw className="h-4 w-4" aria-hidden />} onClick={() => setOutcome(null)}>
            {copy.whatsappReady.edit}
          </Button>
        </div>
      </div>
    );
  }

  // ───────────── Form ─────────────
  const errorCount = Object.keys(errors).length;
  const sectionTitle = 'flex items-center gap-3 text-lg font-bold text-white';
  const stepBadge = 'flex h-7 w-7 items-center justify-center rounded-full bg-brand-500/20 text-sm font-bold text-brand-200';

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="surface space-y-10 rounded-3xl p-6 sm:p-9">
      {submitted && errorCount > 0 && (
        <div role="alert" className="flex items-start gap-3 rounded-2xl border border-rose-400/40 bg-rose-500/10 p-4 text-sm text-rose-200">
          <CircleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          {plural(lang, copy.errors.summary, errorCount)}
        </div>
      )}

      <fieldset className="space-y-5">
        <legend className={sectionTitle}>
          <span className={stepBadge}>1</span>
          {copy.sections.contact}
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label={copy.fields.fullName.label} required error={errors.fullName} className="sm:col-span-2">
            {(p) => (
              <div data-field="fullName">
                <TextInput {...p} value={values.fullName} onChange={(e) => set('fullName', e.target.value)} placeholder={copy.fields.fullName.placeholder} autoComplete="name" maxLength={120} />
              </div>
            )}
          </Field>
          <Field label={copy.fields.phone.label} required hint={copy.fields.phone.hint} error={errors.phone}>
            {(p) => (
              <div data-field="phone">
                <TextInput
                  {...p}
                  type="tel"
                  dir="ltr"
                  inputMode="tel"
                  value={values.phone}
                  onChange={(e) => set('phone', e.target.value)}
                  placeholder={copy.fields.phone.placeholder}
                  autoComplete="tel"
                  maxLength={30}
                  className="rtl:text-right"
                />
              </div>
            )}
          </Field>
          <Field label={copy.fields.email.label} optionalLabel={values.contactMethod === 'email' ? undefined : t.common.optional} required={values.contactMethod === 'email'} error={errors.email}>
            {(p) => (
              <div data-field="email">
                <TextInput
                  {...p}
                  type="email"
                  dir="ltr"
                  value={values.email}
                  onChange={(e) => set('email', e.target.value)}
                  placeholder={copy.fields.email.placeholder}
                  autoComplete="email"
                  maxLength={160}
                  className="rtl:text-right"
                />
              </div>
            )}
          </Field>
          <Field label={copy.fields.wilaya.label} required error={errors.wilaya} className="sm:col-span-2">
            {(p) => (
              <div data-field="wilaya">
                <SelectInput {...p} value={values.wilaya} onChange={(e) => set('wilaya', e.target.value)} autoComplete="address-level1">
                  <option value="" disabled>
                    {copy.fields.wilaya.placeholder}
                  </option>
                  {WILAYAS.map((w) => (
                    <option key={w.code} value={w.code}>
                      {w.code} — {lang === 'ar' ? w.ar : w.fr}
                    </option>
                  ))}
                  <option value={ABROAD}>{copy.fields.wilaya.abroad}</option>
                </SelectInput>
              </div>
            )}
          </Field>
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className={sectionTitle}>
          <span className={stepBadge}>2</span>
          {copy.sections.request}
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label={copy.fields.category.label} required error={errors.category}>
            {(p) => (
              <div data-field="category">
                <SelectInput {...p} value={values.category} onChange={(e) => set('category', e.target.value as Values['category'])}>
                  <option value="" disabled>
                    {copy.fields.category.placeholder}
                  </option>
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {categoryContent(locale, c.id).title}
                    </option>
                  ))}
                  <option value="other">{copy.fields.category.other}</option>
                </SelectInput>
              </div>
            )}
          </Field>
          <Field label={copy.fields.service.label} required error={errors.service}>
            {(p) => (
              <div data-field="service">
                <SelectInput
                  {...p}
                  value={values.service}
                  onChange={(e) => set('service', e.target.value as Values['service'])}
                  disabled={!values.category || values.category === 'other'}
                >
                  <option value="" disabled>
                    {values.category ? copy.fields.service.placeholder : copy.fields.service.pickCategoryFirst}
                  </option>
                  {serviceOptions.map((s) => (
                    <option key={s.id} value={s.id}>
                      {serviceContent(locale, s.id).title}
                    </option>
                  ))}
                  <option value="other">{copy.fields.service.other}</option>
                </SelectInput>
              </div>
            )}
          </Field>
          <Field
            label={copy.fields.description.label}
            required
            error={errors.description}
            hint={
              <span className="flex justify-between gap-4">
                <span>{copy.fields.description.hint}</span>
                <span className="shrink-0 tabular-nums" dir="ltr">
                  {values.description.length} / {DESCRIPTION_MAX}
                </span>
              </span>
            }
            className="sm:col-span-2"
          >
            {(p) => (
              <div data-field="description">
                <TextArea {...p} value={values.description} onChange={(e) => set('description', e.target.value)} placeholder={copy.fields.description.placeholder} maxLength={DESCRIPTION_MAX} rows={6} />
              </div>
            )}
          </Field>
          <div className="sm:col-span-2">
            <RadioCards<ContactMethod>
              name="contactMethod"
              legend={copy.fields.contactMethod.label}
              value={values.contactMethod}
              onChange={(value) => set('contactMethod', value)}
              options={[
                { value: 'whatsapp', label: copy.fields.contactMethod.whatsapp, icon: <MessageCircle className="h-4 w-4 text-whatsapp" aria-hidden /> },
                { value: 'phone', label: copy.fields.contactMethod.phone, icon: <Phone className="h-4 w-4 text-brand-300" aria-hidden /> },
                { value: 'email', label: copy.fields.contactMethod.email, icon: <Mail className="h-4 w-4 text-brand-300" aria-hidden /> },
              ]}
            />
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className={sectionTitle}>
          <span className={stepBadge}>3</span>
          {copy.sections.finalize}
        </legend>
        {mode === 'backend' ? (
          <div data-field="file">
            <FileDrop
              label={copy.fields.attachment.label}
              optionalLabel={t.common.optional}
              hint={copy.fields.attachment.hint}
              chooseLabel={copy.fields.attachment.choose}
              dropLabel={copy.fields.attachment.drop}
              removeLabel={copy.fields.attachment.remove}
              accept={ATTACHMENT_ACCEPT}
              file={values.file}
              error={errors.file}
              onChange={(file) => set('file', file)}
            />
          </div>
        ) : (
          <p className="rounded-2xl border border-line bg-night-2/60 p-4 text-sm leading-relaxed text-muted">{copy.fields.attachment.unavailable}</p>
        )}
        <div data-field="consent">
          <Checkbox
            checked={values.consent}
            onChange={(e) => set('consent', e.target.checked)}
            error={errors.consent}
            label={
              <>
                {copy.fields.consent.before}
                <Link to={path(ROUTES.privacy)} target="_blank" className="font-semibold text-brand-300 underline-offset-4 hover:underline">
                  {copy.fields.consent.link}
                </Link>
                {copy.fields.consent.after}
              </>
            }
          />
        </div>
        {/* Honeypot */}
        <div className="pointer-events-none absolute h-0 w-0 overflow-hidden opacity-0" aria-hidden>
          <label>
            Website
            <input tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => set('website', e.target.value)} />
          </label>
        </div>
      </fieldset>

      {sendError && (
        <div role="alert" className="flex flex-col gap-3 rounded-2xl border border-rose-400/40 bg-rose-500/10 p-4 text-sm text-rose-200 sm:flex-row sm:items-center sm:justify-between">
          <span className="flex items-start gap-3">
            <CircleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
            {sendError === 'rate' ? copy.errors.rateLimit : copy.errors.submit}
          </span>
          {contact.whatsappNumber && (
            <Button variant="whatsapp" size="sm" icon={<WhatsAppIcon className="h-4 w-4" />} onClick={() => openWhatsApp(whatsappUrl(contact.whatsappNumber, buildMessage(values))!)}>
              {t.common.whatsapp}
            </Button>
          )}
        </div>
      )}

      <div className="flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-sm text-muted">{mode === 'whatsapp' ? copy.whatsappModeNote : mode === 'copy' ? copy.noChannelNote : null}</p>
        <Button
          type="submit"
          size="lg"
          variant={mode === 'whatsapp' ? 'whatsapp' : 'primary'}
          disabled={sending}
          icon={
            sending ? (
              <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden />
            ) : mode === 'whatsapp' ? (
              <WhatsAppIcon className="h-5 w-5" />
            ) : mode === 'copy' ? (
              <Copy className="h-5 w-5" aria-hidden />
            ) : (
              <Send className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
            )
          }
          className="shrink-0"
        >
          {sending ? copy.submitting : mode === 'whatsapp' ? copy.submitWhatsApp : mode === 'copy' ? copy.copyRequest : copy.submit}
        </Button>
      </div>
    </form>
  );
}
