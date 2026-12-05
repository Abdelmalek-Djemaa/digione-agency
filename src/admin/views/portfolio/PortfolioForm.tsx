import { useEffect, useId, useRef, useState } from 'react';
import { CATEGORIES, isCategoryId } from '../../../data/catalog';
import { LANGS, type Lang } from '../../../i18n/types';
import type { Draft, Localized, PortfolioItem } from '../../../lib/backend/types';
import { LIMITS } from '../../lib/constants';
import { errorMessage, reportError } from '../../lib/errors';
import { LANG_NAME } from '../../lib/labels';
import { parseSortOrder, SORT_ORDER_ERROR, tooLong, urlError } from '../../lib/validation';
import { useLabels } from '../../state/labels';
import { useSession } from '../../state/session';
import { Field, Input, Select, Textarea } from '../../ui/form';
import { focusFirstInvalid, FormDialog } from '../../ui/FormDialog';
import { LangPanel, LangTabs, langInputProps, translationHint } from '../../ui/LangTabs';
import { Switch } from '../../ui/Switch';
import { useToast } from '../../ui/Toast';
import { ImagePicker, type ImageState } from './ImagePicker';

interface FormState {
  title: Localized;
  description: Localized;
  category: string;
  project_url: string;
  published: boolean;
  sort_order: string;
}

type ErrorKey = `title.${Lang}` | `description.${Lang}` | 'category' | 'project_url' | 'sort_order' | 'image';
type Errors = Partial<Record<ErrorKey, string>>;

const EMPTY: Localized = { fr: '', ar: '', en: '' };

function toForm(item: PortfolioItem | null, sortOrder: number): FormState {
  return {
    title: { ...EMPTY, ...item?.title },
    description: { ...EMPTY, ...item?.description },
    category: item?.category ?? '',
    project_url: item?.project_url ?? '',
    published: item?.published ?? false,
    sort_order: String(item?.sort_order ?? sortOrder),
  };
}

const trimLocalized = (value: Localized): Localized => ({ fr: value.fr.trim(), ar: value.ar.trim(), en: value.en.trim() });

function validate(form: FormState): Errors {
  const errors: Errors = {};
  const title = trimLocalized(form.title);
  const description = trimLocalized(form.description);
  // French is required; the site shows it wherever a translation is left empty.
  if (!title.fr) errors['title.fr'] = 'Titre en français requis.';
  for (const lang of LANGS) {
    const longTitle = tooLong(title[lang], LIMITS.portfolioTitle);
    if (longTitle) errors[`title.${lang}`] = longTitle;
    const longDescription = tooLong(description[lang], LIMITS.portfolioDescription);
    if (longDescription) errors[`description.${lang}`] = longDescription;
  }
  if (!isCategoryId(form.category)) errors.category = 'Choisissez un domaine.';
  const url = form.project_url.trim();
  if (url) {
    const problem = urlError(url);
    if (problem) errors.project_url = problem;
  }
  if (parseSortOrder(form.sort_order) === null) errors.sort_order = SORT_ORDER_ERROR;
  return errors;
}

export function PortfolioForm({
  item,
  defaultSortOrder,
  onClose,
  onSaved,
}: {
  item: PortfolioItem | null;
  defaultSortOrder: number;
  onClose: () => void;
  onSaved: (saved: PortfolioItem, created: boolean) => void;
}) {
  const { backend } = useSession();
  const labels = useLabels();
  const toast = useToast();
  const tabsId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [initial] = useState(() => toForm(item, defaultSortOrder));
  const [form, setForm] = useState(initial);
  const [image, setImage] = useState<ImageState>(() =>
    item?.image_url ? { kind: 'existing', url: item.image_url } : { kind: 'none' },
  );
  const [lang, setLang] = useState<Lang>('fr');
  const [errors, setErrors] = useState<Errors>({});
  const [phase, setPhase] = useState<'idle' | 'uploading' | 'saving'>('idle');
  const saving = phase !== 'idle';
  const imageChanged = image.kind === 'new' || (image.kind === 'none' ? Boolean(item?.image_url) : image.url !== item?.image_url);
  const dirty = imageChanged || JSON.stringify(form) !== JSON.stringify(initial);

  // Releases the local preview of a picked file.
  useEffect(() => {
    if (image.kind !== 'new') return;
    const { preview } = image;
    return () => URL.revokeObjectURL(preview);
  }, [image]);

  const clearError = (key: ErrorKey) => {
    if (errors[key]) setErrors((previous) => ({ ...previous, [key]: undefined }));
  };

  const setLocalized = (field: 'title' | 'description', language: Lang, value: string) => {
    setForm((previous) => ({ ...previous, [field]: { ...previous[field], [language]: value } }));
    clearError(`${field}.${language}`);
  };

  const invalidLangs = Object.fromEntries(
    LANGS.map((language) => [language, Boolean(errors[`title.${language}`] || errors[`description.${language}`])]),
  ) as Record<Lang, boolean>;
  const missingLangs = Object.fromEntries(
    LANGS.map((language) => [
      language,
      language !== 'fr' &&
        ((!form.title[language].trim() && Boolean(form.title.fr.trim())) ||
          (!form.description[language].trim() && Boolean(form.description.fr.trim()))),
    ]),
  ) as Record<Lang, boolean>;

  const submit = async () => {
    const found = validate(form);
    setErrors(found);
    if (Object.values(found).some(Boolean)) {
      const firstLang = LANGS.find((language) => found[`title.${language}`] || found[`description.${language}`]);
      if (firstLang) setLang(firstLang);
      focusFirstInvalid(formRef.current);
      return;
    }
    const sortOrder = parseSortOrder(form.sort_order) ?? 0;
    try {
      let imageUrl: string | null = image.kind === 'existing' ? image.url : null;
      if (image.kind === 'new') {
        setPhase('uploading');
        imageUrl = await backend.uploadPortfolioImage(image.file);
        // A retry after a failed save must not upload the file twice.
        setImage({ kind: 'existing', url: imageUrl });
      }
      setPhase('saving');
      const draft: Draft<PortfolioItem> = {
        title: trimLocalized(form.title),
        description: trimLocalized(form.description),
        category: isCategoryId(form.category) ? form.category : CATEGORIES[0].id,
        image_url: imageUrl,
        project_url: form.project_url.trim() || null,
        published: form.published,
        sort_order: sortOrder,
      };
      const saved = await backend.savePortfolioItem(item ? { ...draft, id: item.id } : draft);
      onSaved(saved, !item);
    } catch (error) {
      reportError(error);
      toast.error(errorMessage(error));
      setPhase('idle');
    }
  };

  return (
    <FormDialog
      title={item ? 'Modifier la réalisation' : 'Nouvelle réalisation'}
      description="Titre et description en français, puis leurs traductions arabe et anglaise."
      dirty={dirty}
      saving={saving}
      submitLabel={phase === 'uploading' ? "Envoi de l'image…" : phase === 'saving' ? 'Enregistrement…' : 'Enregistrer'}
      formRef={formRef}
      onSubmit={() => void submit()}
      onClose={onClose}
    >
      <div className="space-y-4">
        <LangTabs idBase={tabsId} active={lang} onChange={setLang} invalid={invalidLangs} missing={missingLangs} />
        {LANGS.map((language) => (
          <LangPanel key={language} idBase={tabsId} lang={language} active={lang}>
            <Field
              label={`Titre (${LANG_NAME[language].toLowerCase()})`}
              required={language === 'fr'}
              optional={language !== 'fr'}
              error={errors[`title.${language}`]}
              hint={translationHint(language)}
              counter={{ value: form.title[language].length, max: LIMITS.portfolioTitle }}
            >
              {(control) => (
                <Input
                  {...control}
                  {...langInputProps(language)}
                  value={form.title[language]}
                  onChange={(event) => setLocalized('title', language, event.target.value)}
                  data-autofocus={language === 'fr' ? true : undefined}
                />
              )}
            </Field>
            <Field
              label={`Description (${LANG_NAME[language].toLowerCase()})`}
              optional
              error={errors[`description.${language}`]}
              counter={{ value: form.description[language].length, max: LIMITS.portfolioDescription }}
            >
              {(control) => (
                <Textarea
                  {...control}
                  {...langInputProps(language)}
                  rows={4}
                  value={form.description[language]}
                  onChange={(event) => setLocalized('description', language, event.target.value)}
                />
              )}
            </Field>
          </LangPanel>
        ))}
      </div>

      <ImagePicker
        value={image}
        onChange={setImage}
        error={errors.image}
        onError={(message) => setErrors((previous) => ({ ...previous, image: message ?? undefined }))}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Domaine" required error={errors.category}>
          {(control) => (
            <Select
              {...control}
              value={form.category}
              onChange={(event) => {
                setForm((previous) => ({ ...previous, category: event.target.value }));
                clearError('category');
              }}
            >
              <option value="" disabled>
                Choisir un domaine…
              </option>
              {CATEGORIES.map((category) => (
                <option key={category.id} value={category.id}>
                  {labels.category(category.id)}
                </option>
              ))}
            </Select>
          )}
        </Field>
        <Field label="Lien du projet" optional error={errors.project_url} hint="Site, page ou document publié (https://…).">
          {(control) => (
            <Input
              {...control}
              type="url"
              inputMode="url"
              placeholder="https://"
              value={form.project_url}
              onChange={(event) => {
                setForm((previous) => ({ ...previous, project_url: event.target.value }));
                clearError('project_url');
              }}
            />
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
              onChange={(event) => {
                setForm((previous) => ({ ...previous, sort_order: event.target.value }));
                clearError('sort_order');
              }}
            />
          )}
        </Field>
        <div className="sm:pt-7">
          <Switch
            checked={form.published}
            onChange={(value) => setForm((previous) => ({ ...previous, published: value }))}
            label="Publié sur le site"
            description={form.published ? 'Visible par les visiteurs.' : 'Brouillon : visible ici uniquement.'}
          />
        </div>
      </div>
    </FormDialog>
  );
}
