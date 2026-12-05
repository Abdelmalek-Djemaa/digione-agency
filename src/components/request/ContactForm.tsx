import { useRef, useState, type FormEvent } from 'react';
import { CircleAlert, Copy, LoaderCircle, Mail, MessageCircle, Phone, RotateCcw, Send } from 'lucide-react';
import { Link } from 'react-router';
import { fmt, plural } from '../../i18n/format';
import { useI18n } from '../../i18n/I18nProvider';
import { ROUTES } from '../../i18n/paths';
import { submitRequest } from '../../lib/backend';
import { requestReference, type ContactMethod } from '../../lib/backend/types';
import { copyText, detailLines, isRateLimited, isValidEmail, submitMode, uuid } from '../../lib/forms';
import { isValidPhone } from '../../lib/phone';
import { useContactSettings } from '../../lib/public-content';
import { openWhatsApp, whatsappUrl } from '../../lib/whatsapp';
import { WhatsAppIcon } from '../icons/BrandIcons';
import { Button } from '../ui/Button';
import { Checkbox, Field, RadioCards, TextArea, TextInput } from '../ui/form';
import { useToast } from '../ui/Toast';

interface Values {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  contactMethod: ContactMethod;
  consent: boolean;
  website: string;
}

const EMPTY: Values = { name: '', phone: '', email: '', subject: '', message: '', contactMethod: 'whatsapp', consent: false, website: '' };
const ORDER: Array<keyof Values> = ['name', 'phone', 'email', 'subject', 'message', 'consent'];

/** General enquiries. Stored like service requests (source "contact_form") when a backend exists. */
export function ContactForm() {
  const { t, lang, path } = useI18n();
  const copy = t.contact.form;
  const req = t.request;
  const contact = useContactSettings(lang);
  const notify = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const mode = submitMode(contact.whatsappNumber);

  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<'generic' | 'rate' | null>(null);
  const [done, setDone] = useState<{ name: string; reference: string } | null>(null);

  const validate = (v: Values) => {
    const e: Partial<Record<keyof Values, string>> = {};
    if (v.name.trim().length < 2) e.name = req.errors.fullName;
    if (!isValidPhone(v.phone)) e.phone = req.errors.phone;
    if (v.email.trim() && !isValidEmail(v.email)) e.email = req.errors.email;
    else if (!v.email.trim() && v.contactMethod === 'email') e.email = req.errors.emailRequired;
    if (v.subject.trim().length < 2) e.subject = copy.errors.subject;
    if (v.message.trim().length < 10) e.message = copy.errors.message;
    if (!v.consent) e.consent = req.errors.consent;
    return e;
  };

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (submitted) setErrors(validate(next));
  };

  const buildMessage = (v: Values) =>
    `${copy.whatsappIntro}\n\n${v.subject.trim()}\n${v.message.trim()}\n\n${detailLines(lang, [
      [req.message.name, v.name],
      [req.message.phone, v.phone],
      [req.message.email, v.email],
      [req.message.contact, req.fields.contactMethod[v.contactMethod]],
    ])}`;

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    setSendError(null);
    const e = validate(values);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = ORDER.find((k) => e[k]);
      formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"] input, [data-field="${first}"] textarea`)?.focus();
      return;
    }

    if (mode === 'backend') {
      const id = uuid();
      if (!values.website) {
        setSending(true);
        try {
          await submitRequest({
            id,
            source: 'contact_form',
            full_name: values.name.trim(),
            phone: values.phone.trim(),
            email: values.email.trim() || null,
            wilaya: null,
            category: null,
            service: null,
            subject: values.subject.trim(),
            message: values.message.trim(),
            contact_method: values.contactMethod,
            lang,
            attachment_path: null,
            attachment_name: null,
          });
        } catch (error) {
          console.error('[DigiOne] Contact message failed', error);
          setSendError(isRateLimited(error) ? 'rate' : 'generic');
          setSending(false);
          return;
        }
        setSending(false);
      }
      setDone({ name: values.name.trim(), reference: requestReference(id) });
      requestAnimationFrame(() => doneRef.current?.focus());
      return;
    }

    const text = buildMessage(values);
    if (mode === 'whatsapp') {
      openWhatsApp(whatsappUrl(contact.whatsappNumber, text)!);
      return;
    }
    notify((await copyText(text)) ? t.common.copied : t.common.error);
  };

  if (done) {
    return (
      <div className="surface rounded-3xl p-8 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
          <Send className="h-6 w-6" aria-hidden />
        </span>
        <h2 ref={doneRef} tabIndex={-1} className="mt-5 text-2xl font-bold outline-none">
          {copy.successTitle}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-mist">{fmt(copy.successText, { name: done.name })}</p>
        <p className="mt-4 font-mono text-lg font-bold text-white" dir="ltr">
          {done.reference}
        </p>
        <Button
          variant="secondary"
          className="mt-6"
          icon={<RotateCcw className="h-4 w-4" aria-hidden />}
          onClick={() => {
            setValues(EMPTY);
            setErrors({});
            setSubmitted(false);
            setDone(null);
          }}
        >
          {copy.another}
        </Button>
      </div>
    );
  }

  const errorCount = Object.keys(errors).length;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="surface space-y-5 rounded-3xl p-6 sm:p-8">
      <div>
        <h2 className="text-2xl font-bold">{copy.title}</h2>
        <p className="mt-2 text-sm text-muted">
          {copy.text}{' '}
          <Link to={path(ROUTES.request)} className="font-semibold text-brand-300 hover:text-brand-200">
            {copy.requestLink}
          </Link>
        </p>
      </div>
      {submitted && errorCount > 0 && (
        <div role="alert" className="flex items-start gap-3 rounded-2xl border border-rose-400/40 bg-rose-500/10 p-4 text-sm text-rose-200">
          <CircleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          {plural(lang, req.errors.summary, errorCount)}
        </div>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={copy.name} required error={errors.name} className="sm:col-span-2">
          {(p) => (
            <div data-field="name">
              <TextInput {...p} value={values.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" maxLength={120} />
            </div>
          )}
        </Field>
        <Field label={copy.phone} required error={errors.phone}>
          {(p) => (
            <div data-field="phone">
              <TextInput {...p} type="tel" dir="ltr" inputMode="tel" value={values.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel" maxLength={30} className="rtl:text-right" />
            </div>
          )}
        </Field>
        <Field label={copy.email} optionalLabel={values.contactMethod === 'email' ? undefined : t.common.optional} required={values.contactMethod === 'email'} error={errors.email}>
          {(p) => (
            <div data-field="email">
              <TextInput {...p} type="email" dir="ltr" value={values.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" maxLength={160} className="rtl:text-right" />
            </div>
          )}
        </Field>
        <Field label={copy.subject} required error={errors.subject} className="sm:col-span-2">
          {(p) => (
            <div data-field="subject">
              <TextInput {...p} value={values.subject} onChange={(e) => set('subject', e.target.value)} placeholder={copy.subjectPlaceholder} maxLength={200} />
            </div>
          )}
        </Field>
        <Field label={copy.message} required error={errors.message} hint={req.fields.description.hint} className="sm:col-span-2">
          {(p) => (
            <div data-field="message">
              <TextArea {...p} value={values.message} onChange={(e) => set('message', e.target.value)} placeholder={copy.messagePlaceholder} maxLength={1500} rows={5} />
            </div>
          )}
        </Field>
        <div className="sm:col-span-2">
          <RadioCards<ContactMethod>
            name="contact-method"
            legend={req.fields.contactMethod.label}
            value={values.contactMethod}
            onChange={(value) => set('contactMethod', value)}
            options={[
              { value: 'whatsapp', label: req.fields.contactMethod.whatsapp, icon: <MessageCircle className="h-4 w-4 text-whatsapp" aria-hidden /> },
              { value: 'phone', label: req.fields.contactMethod.phone, icon: <Phone className="h-4 w-4 text-brand-300" aria-hidden /> },
              { value: 'email', label: req.fields.contactMethod.email, icon: <Mail className="h-4 w-4 text-brand-300" aria-hidden /> },
            ]}
          />
        </div>
      </div>
      <div data-field="consent">
        <Checkbox
          checked={values.consent}
          onChange={(e) => set('consent', e.target.checked)}
          error={errors.consent}
          label={
            <>
              {req.fields.consent.before}
              <Link to={path(ROUTES.privacy)} target="_blank" className="font-semibold text-brand-300 underline-offset-4 hover:underline">
                {req.fields.consent.link}
              </Link>
              {req.fields.consent.after}
            </>
          }
        />
      </div>
      <div className="pointer-events-none absolute h-0 w-0 overflow-hidden opacity-0" aria-hidden>
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => set('website', e.target.value)} />
        </label>
      </div>
      {sendError && (
        <p role="alert" className="flex items-start gap-3 rounded-2xl border border-rose-400/40 bg-rose-500/10 p-4 text-sm text-rose-200">
          <CircleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          {sendError === 'rate' ? req.errors.rateLimit : req.errors.submit}
        </p>
      )}
      {mode !== 'backend' && <p className="text-sm text-muted">{mode === 'whatsapp' ? req.whatsappModeNote : req.noChannelNote}</p>}
      <Button
        type="submit"
        size="lg"
        variant={mode === 'whatsapp' ? 'whatsapp' : 'primary'}
        disabled={sending}
        className="w-full sm:w-auto"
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
      >
        {sending ? req.submitting : mode === 'whatsapp' ? copy.submitWhatsApp : mode === 'copy' ? req.copyRequest : copy.submit}
      </Button>
    </form>
  );
}
