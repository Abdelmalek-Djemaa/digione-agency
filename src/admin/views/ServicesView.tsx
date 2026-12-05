import { useCallback, useDeferredValue, useEffect, useId, useMemo, useState } from 'react';
import { Check, Layers, Search, SearchX, Undo2, X } from 'lucide-react';
import { CATEGORIES, SERVICES, servicesIn, type ServiceDef } from '../../data/catalog';
import type { PriceType, ServiceOverride } from '../../lib/backend/types';
import { LIMITS } from '../lib/constants';
import { errorMessage, reportError } from '../lib/errors';
import { formatAmount, formatNumber } from '../lib/format';
import { PRICE_TYPE_LABEL } from '../lib/labels';
import { normalizeText } from '../lib/request-filter';
import { useResource } from '../lib/useResource';
import { useLabels } from '../state/labels';
import { useSession } from '../state/session';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { cx } from '../ui/cx';
import { Callout, Input, Select } from '../ui/form';
import { EmptyState, ErrorState, PageHeader, Panel, PanelHeader, SkeletonList } from '../ui/layout';
import { Switch } from '../ui/Switch';
import { useToast } from '../ui/Toast';

type FeaturedOption = 'default' | 'yes' | 'no';

const toFeaturedOption = (value: boolean | null): FeaturedOption => (value === null ? 'default' : value ? 'yes' : 'no');
const fromFeaturedOption = (option: FeaturedOption): boolean | null => (option === 'default' ? null : option === 'yes');
const isPriceType = (value: string): value is PriceType => value === 'quote' || value === 'from' || value === 'fixed';

/** Settings of a service without a saved override: the catalogue defaults. */
function defaultOverride(service: ServiceDef): ServiceOverride {
  return {
    service_id: service.id,
    hidden: false,
    featured: null,
    price_type: service.price.type,
    price_amount: service.price.type === 'quote' ? null : service.price.amount,
  };
}

/** "2 500" → 2500; null when not a whole number of dinars in range. */
function parseAmount(value: string): number | null {
  const digits = value.replace(/[\s  .]/g, '');
  if (!/^\d+$/.test(digits)) return null;
  const amount = Number(digits);
  return amount >= 1 && amount <= LIMITS.priceAmount ? amount : null;
}

function ServiceRow({
  service,
  title,
  saved,
  onSave,
}: {
  service: ServiceDef;
  title: string;
  saved: ServiceOverride;
  onSave: (override: ServiceOverride) => Promise<void>;
}) {
  const toast = useToast();
  const idBase = useId();
  const [hidden, setHidden] = useState(saved.hidden);
  const [featured, setFeatured] = useState<FeaturedOption>(toFeaturedOption(saved.featured));
  const [priceType, setPriceType] = useState<PriceType>(saved.price_type);
  const [amount, setAmount] = useState(saved.price_amount ? String(saved.price_amount) : '');
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [amountError, setAmountError] = useState<string | null>(null);

  const needsAmount = priceType !== 'quote';
  const parsedAmount = needsAmount ? parseAmount(amount) : null;
  const savedAmount = saved.price_amount ? String(saved.price_amount) : '';
  const dirty =
    hidden !== saved.hidden ||
    fromFeaturedOption(featured) !== saved.featured ||
    priceType !== saved.price_type ||
    (needsAmount && (parsedAmount === null ? amount.trim() : String(parsedAmount)) !== savedAmount);

  useEffect(() => {
    if (status !== 'saved') return;
    const timer = setTimeout(() => setStatus('idle'), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  const reset = () => {
    setHidden(saved.hidden);
    setFeatured(toFeaturedOption(saved.featured));
    setPriceType(saved.price_type);
    setAmount(savedAmount);
    setAmountError(null);
  };

  const save = async () => {
    if (needsAmount && parsedAmount === null) {
      setAmountError(`Indiquez un montant entier en dinars (1 à ${formatNumber(LIMITS.priceAmount)}).`);
      return;
    }
    setAmountError(null);
    setStatus('saving');
    try {
      await onSave({
        service_id: service.id,
        hidden,
        featured: fromFeaturedOption(featured),
        price_type: priceType,
        price_amount: parsedAmount,
      });
      if (parsedAmount !== null) setAmount(String(parsedAmount));
      setStatus('saved');
    } catch (error) {
      reportError(error);
      setStatus('idle');
      toast.error(`${title} : ${errorMessage(error)}`);
    }
  };

  const shownPrice =
    priceType === 'quote'
      ? 'Sur devis'
      : parsedAmount !== null
        ? `${PRICE_TYPE_LABEL[priceType]} ${formatAmount(parsedAmount)}`
        : `${PRICE_TYPE_LABEL[priceType]} … DA`;

  return (
    <li
      className={cx(
        'grid gap-4 px-4 py-4 sm:px-5 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,2.3fr)_auto] xl:items-center',
        saved.hidden && 'bg-white/[0.015]',
      )}
    >
      <div className="min-w-0">
        <p className={cx('font-medium', saved.hidden ? 'text-muted line-through decoration-white/30' : 'text-white')}>
          {title}
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-[0.7rem] text-muted">{service.id}</span>
          {saved.hidden && <Badge tone="muted">Masqué</Badge>}
          {(saved.featured ?? service.featured) && !saved.hidden && <Badge tone="brand">Mis en avant</Badge>}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-[auto_minmax(0,1fr)_minmax(0,1.4fr)] sm:items-start">
        <div className="min-w-0">
          <p className="mb-1.5 text-xs font-medium text-muted">Sur le site</p>
          <Switch checked={!hidden} onChange={(visible) => setHidden(!visible)} label="Visible" disabled={status === 'saving'} />
        </div>
        <div className="min-w-0">
          <label htmlFor={`${idBase}-featured`} className="mb-1.5 block text-xs font-medium text-muted">
            Mise en avant
          </label>
          <Select
            id={`${idBase}-featured`}
            value={featured}
            disabled={status === 'saving'}
            onChange={(event) => {
              const value = event.target.value;
              if (value === 'default' || value === 'yes' || value === 'no') setFeatured(value);
            }}
            className="py-2"
          >
            <option value="default">Par défaut ({service.featured ? 'oui' : 'non'})</option>
            <option value="yes">Oui</option>
            <option value="no">Non</option>
          </Select>
        </div>
        <div className="min-w-0">
          <label htmlFor={`${idBase}-price`} className="mb-1.5 block text-xs font-medium text-muted">
            Tarif
          </label>
          <div className="flex gap-2">
            <Select
              id={`${idBase}-price`}
              value={priceType}
              disabled={status === 'saving'}
              onChange={(event) => {
                if (isPriceType(event.target.value)) setPriceType(event.target.value);
                setAmountError(null);
              }}
              wrapperClassName="flex-1"
              className="py-2"
            >
              {(['quote', 'from', 'fixed'] as const).map((type) => (
                <option key={type} value={type}>
                  {PRICE_TYPE_LABEL[type]}
                </option>
              ))}
            </Select>
            {needsAmount && (
              <div className="relative w-32 shrink-0">
                <Input
                  aria-label="Montant en dinars (DA)"
                  aria-invalid={amountError ? true : undefined}
                  aria-describedby={`${idBase}-price-note`}
                  inputMode="numeric"
                  placeholder="2500"
                  value={amount}
                  disabled={status === 'saving'}
                  onChange={(event) => {
                    setAmount(event.target.value);
                    setAmountError(null);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') void save();
                  }}
                  className="py-2 pr-10"
                />
                <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-xs text-muted">
                  DA
                </span>
              </div>
            )}
          </div>
          <p
            id={`${idBase}-price-note`}
            className={cx('mt-1.5 text-xs', amountError ? 'text-rose-300' : 'text-muted')}
            role={amountError ? 'alert' : undefined}
          >
            {amountError ?? `Affiché : ${shownPrice}`}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2">
        {dirty && status !== 'saving' && (
          <Button variant="ghost" size="sm" icon={Undo2} onClick={reset}>
            Annuler
          </Button>
        )}
        <Button
          size="sm"
          variant={status === 'saved' && !dirty ? 'secondary' : 'primary'}
          icon={status === 'saved' && !dirty ? Check : undefined}
          loading={status === 'saving'}
          disabled={!dirty && status !== 'saving'}
          onClick={() => void save()}
          className="min-w-28"
        >
          {status === 'saved' && !dirty ? 'Enregistré' : 'Enregistrer'}
        </Button>
      </div>
    </li>
  );
}

export function ServicesView() {
  const { backend } = useSession();
  const labels = useLabels();
  const searchId = useId();
  const fetcher = useCallback(() => backend.listServiceOverrides(), [backend]);
  const { data, error, loading, reload, setData } = useResource(fetcher);
  const [search, setSearch] = useState('');
  const query = normalizeText(useDeferredValue(search).trim());

  const saved = useMemo(() => {
    const map = new Map<string, ServiceOverride>();
    for (const override of data ?? []) map.set(override.service_id, override);
    return map;
  }, [data]);

  const overrideFor = useCallback(
    (service: ServiceDef) => saved.get(service.id) ?? defaultOverride(service),
    [saved],
  );

  const onSave = useCallback(
    async (override: ServiceOverride) => {
      await backend.saveServiceOverride(override);
      setData((previous) => {
        const list = previous ?? [];
        return list.some((item) => item.service_id === override.service_id)
          ? list.map((item) => (item.service_id === override.service_id ? override : item))
          : [...list, override];
      });
    },
    [backend, setData],
  );

  const sections = useMemo(
    () =>
      CATEGORIES.map((category) => ({
        category,
        services: servicesIn(category.id).filter(
          (service) => !query || normalizeText(labels.service(service.id)).includes(query) || service.id.includes(query),
        ),
      })).filter((section) => section.services.length > 0),
    [labels, query],
  );

  const summary = useMemo(() => {
    let hidden = 0;
    let featured = 0;
    let priced = 0;
    for (const service of SERVICES) {
      const override = overrideFor(service);
      if (override.hidden) hidden += 1;
      else if (override.featured ?? service.featured) featured += 1;
      if (override.price_type !== 'quote') priced += 1;
    }
    return { hidden, featured, priced };
  }, [overrideFor]);

  return (
    <>
      <PageHeader
        title="Services"
        description="Visibilité, mise en avant sur la page d'accueil et tarif affiché de chaque service du catalogue. Chaque ligne s'enregistre séparément."
      />

      <Callout className="mb-5">
        Sans réglage enregistré, un service garde les valeurs du catalogue : visible, mise en avant par défaut et tarif « Sur
        devis ». Les textes des services se modifient dans le code du site (src/locales).
      </Callout>

      {!data ? (
        error && !loading ? (
          <ErrorState error={error} onRetry={() => void reload()} />
        ) : (
          <SkeletonList rows={5} />
        )
      ) : (
        <>
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted">
              {formatNumber(SERVICES.length)} services · {summary.hidden} masqué{summary.hidden > 1 ? 's' : ''} ·{' '}
              {summary.featured} mis en avant · {summary.priced} avec un prix affiché
            </p>
            <div className="relative sm:w-80">
              <label htmlFor={searchId} className="sr-only">
                Rechercher un service
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <Input
                id={searchId}
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Rechercher un service…"
                autoComplete="off"
                className="pr-10 pl-10 [&::-webkit-search-cancel-button]:appearance-none"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="absolute top-1/2 right-2 flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted hover:bg-white/[0.06] hover:text-white"
                  aria-label="Effacer la recherche"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {sections.length === 0 ? (
            <div className="rounded-2xl border border-line bg-panel">
              <EmptyState icon={SearchX} title="Aucun service ne correspond" description="Essayez un autre mot-clé." />
            </div>
          ) : (
            <div className="space-y-5">
              {sections.map(({ category, services }) => (
                <Panel key={category.id}>
                  <PanelHeader
                    title={
                      <span className="inline-flex items-center gap-2">
                        <Layers className="size-4 text-brand-300" aria-hidden="true" />
                        {labels.category(category.id)}
                      </span>
                    }
                    description={`${services.length} service${services.length > 1 ? 's' : ''}`}
                  />
                  <ul className="divide-y divide-line">
                    {services.map((service) => (
                      <ServiceRow
                        key={service.id}
                        service={service}
                        title={labels.service(service.id)}
                        saved={overrideFor(service)}
                        onSave={onSave}
                      />
                    ))}
                  </ul>
                </Panel>
              ))}
            </div>
          )}
        </>
      )}
    </>
  );
}
