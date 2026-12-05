import { useId, useRef, useState } from 'react';
import { LANGS, type Lang } from '../../../i18n/types';
import { FAQ_GROUPS, type FaqGroup, type FaqRecord, type Localized } from '../../../lib/backend/types';
import { LIMITS } from '../../lib/constants';
import { errorMessage, reportError } from '../../lib/errors';
import { FAQ_GROUP_LABEL, LANG_NAME } from '../../lib/labels';
import { parseSortOrder, SORT_ORDER_ERROR, tooLong } from '../../lib/validation';
import { useSession } from '../../state/session';
import { Field, Input, Select, Textarea } from '../../ui/form';
import { focusFirstInvalid, FormDialog } from '../../ui/FormDialog';
import { LangPanel, LangTabs, langInputProps, translationHint } from '../../ui/LangTabs';
import { Switch } from '../../ui/Switch';
import { useToast } from '../../ui/Toast';

interface FormState {
  faq_group: FaqGroup;
  question: Localized;
  answer: Localized;
  published: boolean;
  sort_order: string;
}

type ErrorKey = `question.${Lang}` | `answer.${Lang}` | 'sort_order';
type Errors = Partial<Record<ErrorKey, string>>;

const EMPTY: Localized = { fr: '', ar: '', en: '' };
const isFaqGroup = (value: string): value is FaqGroup => (FAQ_GROUPS as readonly string[]).includes(value);
const trimLocalized = (value: Localized): Localized => ({ fr: value.fr.trim(), ar: value.ar.trim(), en: value.en.trim() });

function validate(form: FormState): Errors {
  const errors: Errors = {};
  const question = trimLocalized(form.question);
  const answer = trimLocalized(form.answer);
  for (const lang of LANGS) {
    errors[`question.${lang}`] = tooLong(question[lang], LIMITS.faqQuestion) ?? undefined;
    errors[`answer.${lang}`] = tooLong(answer[lang], LIMITS.faqAnswer) ?? undefined;
    // A half translation would mix two languages on the site (each empty part falls back to French).
    if (lang !== 'fr' && Boolean(question[lang]) !== Boolean(answer[lang])) {
      const key = question[lang] ? (`answer.${lang}` as const) : (`question.${lang}` as const);
      errors[key] ??= 'Complétez la traduction (question et réponse), ou laissez les deux champs vides.';
    }
  }
  // French is required; the site shows it wherever a translation is left empty.
  if (!question.fr) errors['question.fr'] = 'Question en français requise.';
  if (!answer.fr) errors['answer.fr'] = 'Réponse en français requise.';
  if (parseSortOrder(form.sort_order) === null) errors.sort_order = SORT_ORDER_ERROR;
  return errors;
}

export function FaqForm({
  item,
  defaultGroup,
  defaultSortOrder,
  onClose,
  onSaved,
}: {
  item: FaqRecord | null;
  defaultGroup: FaqGroup;
  defaultSortOrder: number;
  onClose: () => void;
  onSaved: (saved: FaqRecord, created: boolean) => void;
}) {
  const { backend } = useSession();
  const toast = useToast();
  const tabsId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [initial] = useState<FormState>(() => ({
    faq_group: item?.faq_group ?? defaultGroup,
    question: { ...EMPTY, ...item?.question },
    answer: { ...EMPTY, ...item?.answer },
    published: item?.published ?? true,
    sort_order: String(item?.sort_order ?? defaultSortOrder),
  }));
  const [form, setForm] = useState(initial);
  const [lang, setLang] = useState<Lang>('fr');
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);
  const dirty = JSON.stringify(form) !== JSON.stringify(initial);

  const setLocalized = (field: 'question' | 'answer', language: Lang, value: string) => {
    setForm((previous) => ({ ...previous, [field]: { ...previous[field], [language]: value } }));
    const key: ErrorKey = `${field}.${language}`;
    if (errors[key]) setErrors((previous) => ({ ...previous, [key]: undefined }));
  };

  const invalidLangs = Object.fromEntries(
    LANGS.map((language) => [language, Boolean(errors[`question.${language}`] || errors[`answer.${language}`])]),
  ) as Record<Lang, boolean>;
  const missingLangs = Object.fromEntries(
    LANGS.map((language) => [
      language,
      language !== 'fr' && !form.question[language].trim() && !form.answer[language].trim(),
    ]),
  ) as Record<Lang, boolean>;

  const submit = async () => {
    const found = validate(form);
    setErrors(found);
    if (Object.values(found).some(Boolean)) {
      const firstLang = LANGS.find((language) => found[`question.${language}`] || found[`answer.${language}`]);
      if (firstLang) setLang(firstLang);
      focusFirstInvalid(formRef.current);
      return;
    }
    setSaving(true);
    try {
      const draft = {
        faq_group: form.faq_group,
        question: trimLocalized(form.question),
        answer: trimLocalized(form.answer),
        published: form.published,
        sort_order: parseSortOrder(form.sort_order) ?? 0,
      };
      const saved = await backend.saveFaq(item ? { ...draft, id: item.id } : draft);
      onSaved(saved, !item);
    } catch (error) {
      reportError(error);
      toast.error(errorMessage(error));
      setSaving(false);
    }
  };

  return (
    <FormDialog
      title={item ? 'Modifier la question' : 'Nouvelle question'}
      description="Question et réponse en français, puis leurs traductions arabe et anglaise."
      dirty={dirty}
      saving={saving}
      formRef={formRef}
      onSubmit={() => void submit()}
      onClose={onClose}
    >
      <Field label="Rubrique">
        {(control) => (
          <Select
            {...control}
            value={form.faq_group}
            onChange={(event) => {
              const value = event.target.value;
              if (isFaqGroup(value)) setForm((previous) => ({ ...previous, faq_group: value }));
            }}
          >
            {FAQ_GROUPS.map((group) => (
              <option key={group} value={group}>
                {FAQ_GROUP_LABEL[group]}
              </option>
            ))}
          </Select>
        )}
      </Field>

      <div className="space-y-4">
        <LangTabs idBase={tabsId} active={lang} onChange={setLang} invalid={invalidLangs} missing={missingLangs} />
        {LANGS.map((language) => (
          <LangPanel key={language} idBase={tabsId} lang={language} active={lang}>
            <Field
              label={`Question (${LANG_NAME[language].toLowerCase()})`}
              required={language === 'fr'}
              optional={language !== 'fr'}
              error={errors[`question.${language}`]}
              hint={translationHint(language)}
              counter={{ value: form.question[language].length, max: LIMITS.faqQuestion }}
            >
              {(control) => (
                <Input
                  {...control}
                  {...langInputProps(language)}
                  value={form.question[language]}
                  onChange={(event) => setLocalized('question', language, event.target.value)}
                  data-autofocus={language === 'fr' ? true : undefined}
                />
              )}
            </Field>
            <Field
              label={`Réponse (${LANG_NAME[language].toLowerCase()})`}
              required={language === 'fr'}
              optional={language !== 'fr'}
              error={errors[`answer.${language}`]}
              counter={{ value: form.answer[language].length, max: LIMITS.faqAnswer }}
            >
              {(control) => (
                <Textarea
                  {...control}
                  {...langInputProps(language)}
                  rows={6}
                  value={form.answer[language]}
                  onChange={(event) => setLocalized('answer', language, event.target.value)}
                />
              )}
            </Field>
          </LangPanel>
        ))}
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
                if (errors.sort_order) setErrors((previous) => ({ ...previous, sort_order: undefined }));
              }}
            />
          )}
        </Field>
        <div className="sm:pt-7">
          <Switch
            checked={form.published}
            onChange={(value) => setForm((previous) => ({ ...previous, published: value }))}
            label="Publiée sur le site"
            description={form.published ? 'Visible dans la FAQ.' : 'Masquée : visible ici uniquement.'}
          />
        </div>
      </div>
    </FormDialog>
  );
}
