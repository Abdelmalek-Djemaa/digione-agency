import { useRef, useState } from 'react';
import { CATEGORIES, isCategoryId } from '../../../data/catalog';
import { LANGS, isLang, type Lang } from '../../../i18n/types';
import type { Draft, Testimonial } from '../../../lib/backend/types';
import { LIMITS } from '../../lib/constants';
import { errorMessage, reportError } from '../../lib/errors';
import { LANG_NAME } from '../../lib/labels';
import { parseSortOrder, SORT_ORDER_ERROR, tooLong } from '../../lib/validation';
import { useLabels } from '../../state/labels';
import { useSession } from '../../state/session';
import { Callout, Field, Input, Select, Textarea } from '../../ui/form';
import { focusFirstInvalid, FormDialog } from '../../ui/FormDialog';
import { langInputProps } from '../../ui/LangTabs';
import { Switch } from '../../ui/Switch';
import { useToast } from '../../ui/Toast';

interface FormState {
  author_name: string;
  author_context: string;
  quote: string;
  lang: Lang;
  rating: string;
  category: string;
  published: boolean;
  sort_order: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

function toForm(item: Testimonial | null, sortOrder: number): FormState {
  return {
    author_name: item?.author_name ?? '',
    author_context: item?.author_context ?? '',
    quote: item?.quote ?? '',
    lang: item?.lang ?? 'fr',
    rating: item?.rating ? String(item.rating) : '',
    category: item?.category ?? '',
    published: item?.published ?? false,
    sort_order: String(item?.sort_order ?? sortOrder),
  };
}

function validate(form: FormState): { errors: Errors; draft: Omit<Draft<Testimonial>, 'id'> | null } {
  const errors: Errors = {};
  const name = form.author_name.trim();
  const quote = form.quote.trim();
  if (name.length < 2) errors.author_name = 'Indiquez le nom (ou le prénom) du client.';
  else errors.author_name = tooLong(name, LIMITS.authorName) ?? undefined;
  errors.author_context = tooLong(form.author_context.trim(), LIMITS.authorContext) ?? undefined;
  if (!quote) errors.quote = "Recopiez l'avis du client.";
  else errors.quote = tooLong(quote, LIMITS.quote) ?? undefined;
  const sortOrder = parseSortOrder(form.sort_order);
  if (sortOrder === null) errors.sort_order = SORT_ORDER_ERROR;

  const hasErrors = Object.values(errors).some(Boolean);
  if (hasErrors || sortOrder === null) return { errors, draft: null };
  const rating = Number(form.rating);
  return {
    errors,
    draft: {
      author_name: name,
      author_context: form.author_context.trim() || null,
      quote,
      lang: form.lang,
      rating: rating >= 1 && rating <= 5 ? rating : null,
      category: isCategoryId(form.category) ? form.category : null,
      published: form.published,
      sort_order: sortOrder,
    },
  };
}

export function TestimonialForm({
  item,
  defaultSortOrder,
  onClose,
  onSaved,
}: {
  item: Testimonial | null;
  defaultSortOrder: number;
  onClose: () => void;
  onSaved: (saved: Testimonial, created: boolean) => void;
}) {
  const { backend } = useSession();
  const labels = useLabels();
  const toast = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [initial] = useState(() => toForm(item, defaultSortOrder));
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);
  const dirty = JSON.stringify(form) !== JSON.stringify(initial);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    if (errors[key]) setErrors((previous) => ({ ...previous, [key]: undefined }));
  };

  const submit = async () => {
    const result = validate(form);
    setErrors(result.errors);
    if (!result.draft) {
      focusFirstInvalid(formRef.current);
      return;
    }
    setSaving(true);
    try {
      const saved = await backend.saveTestimonial(item ? { ...result.draft, id: item.id } : result.draft);
      onSaved(saved, !item);
    } catch (error) {
      reportError(error);
      toast.error(errorMessage(error));
      setSaving(false);
    }
  };

  return (
    <FormDialog
      title={item ? 'Modifier le témoignage' : 'Nouveau témoignage'}
      dirty={dirty}
      saving={saving}
      formRef={formRef}
      onSubmit={() => void submit()}
      onClose={onClose}
    >
      <Callout tone="warning" title="Publiez uniquement de vrais avis, avec l'accord du client.">
        Recopiez l'avis tel qu'il a été donné, sans l'inventer ni l'embellir, et n'indiquez une note que si le client
        en a réellement donné une.
      </Callout>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nom du client" required error={errors.author_name} hint="Le prénom et l'initiale suffisent (ex. : Amina B.).">
          {(control) => (
            <Input
              {...control}
              value={form.author_name}
              onChange={(event) => set('author_name', event.target.value)}
              maxLength={LIMITS.authorName + 20}
              dir="auto"
              data-autofocus
            />
          )}
        </Field>
        <Field label="Contexte" optional error={errors.author_context} hint="Ex. : Étudiante, Béjaïa.">
          {(control) => (
            <Input
              {...control}
              value={form.author_context}
              onChange={(event) => set('author_context', event.target.value)}
              maxLength={LIMITS.authorContext + 20}
              dir="auto"
            />
          )}
        </Field>
      </div>

      <Field
        label="Avis du client"
        required
        error={errors.quote}
        counter={{ value: form.quote.length, max: LIMITS.quote }}
        hint="Dans la langue et avec les mots du client."
      >
        {(control) => (
          <Textarea
            {...control}
            {...langInputProps(form.lang)}
            rows={5}
            value={form.quote}
            onChange={(event) => set('quote', event.target.value)}
          />
        )}
      </Field>

      <div className="grid gap-5 sm:grid-cols-3">
        <Field label="Langue de l'avis">
          {(control) => (
            <Select
              {...control}
              value={form.lang}
              onChange={(event) => {
                if (isLang(event.target.value)) set('lang', event.target.value);
              }}
            >
              {LANGS.map((lang) => (
                <option key={lang} value={lang}>
                  {LANG_NAME[lang]}
                </option>
              ))}
            </Select>
          )}
        </Field>
        <Field label="Note" hint="Seulement si le client l'a donnée.">
          {(control) => (
            <Select {...control} value={form.rating} onChange={(event) => set('rating', event.target.value)}>
              <option value="">Aucune note</option>
              {[5, 4, 3, 2, 1].map((value) => (
                <option key={value} value={String(value)}>
                  {'★'.repeat(value)} ({value}/5)
                </option>
              ))}
            </Select>
          )}
        </Field>
        <Field label="Domaine" optional>
          {(control) => (
            <Select {...control} value={form.category} onChange={(event) => set('category', event.target.value)}>
              <option value="">Aucun</option>
              {CATEGORIES.map((category) => (
                <option key={category.id} value={category.id}>
                  {labels.category(category.id)}
                </option>
              ))}
            </Select>
          )}
        </Field>
      </div>

      <div className="grid items-start gap-5 sm:grid-cols-2">
        <Field label="Ordre d'affichage" error={errors.sort_order} hint="Les plus petits numéros s'affichent en premier.">
          {(control) => (
            <Input
              {...control}
              type="number"
              inputMode="numeric"
              step={1}
              value={form.sort_order}
              onChange={(event) => set('sort_order', event.target.value)}
            />
          )}
        </Field>
        <div className="sm:pt-7">
          <Switch
            checked={form.published}
            onChange={(value) => set('published', value)}
            label="Publié sur le site"
            description={form.published ? 'Visible par les visiteurs.' : 'Brouillon : visible ici uniquement.'}
          />
        </div>
      </div>
    </FormDialog>
  );
}
