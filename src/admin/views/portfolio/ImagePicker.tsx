import { useRef, useState, type DragEvent } from 'react';
import { ImageOff, ImagePlus, RefreshCw, Trash2 } from 'lucide-react';
import { PORTFOLIO_IMAGE_ACCEPT, PORTFOLIO_IMAGE_MAX_BYTES, PORTFOLIO_IMAGE_TYPES } from '../../lib/constants';
import { formatBytes } from '../../lib/format';
import { Button } from '../../ui/Button';
import { cx } from '../../ui/cx';

export type ImageState =
  | { kind: 'none' }
  | { kind: 'existing'; url: string }
  | { kind: 'new'; file: File; preview: string };

/** Validates a picked file; returns an error message or null. */
export function imageFileError(file: File): string | null {
  if (!PORTFOLIO_IMAGE_TYPES.includes(file.type)) return 'Format non accepté : choisissez une image JPG, PNG ou WebP.';
  if (file.size > PORTFOLIO_IMAGE_MAX_BYTES) {
    return `Image trop volumineuse (${formatBytes(file.size)}) : 5 Mo maximum.`;
  }
  return null;
}

export function ImagePicker({
  value,
  onChange,
  error,
  onError,
}: {
  value: ImageState;
  onChange: (next: ImageState) => void;
  error?: string | null;
  onError: (message: string | null) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const preview = value.kind === 'existing' ? value.url : value.kind === 'new' ? value.preview : null;

  const pick = (file: File | undefined) => {
    if (!file) return;
    const problem = imageFileError(file);
    onError(problem);
    if (problem) return;
    onChange({ kind: 'new', file, preview: URL.createObjectURL(file) });
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    pick(event.dataTransfer.files[0]);
  };

  return (
    <div>
      <p className="mb-1.5 text-sm font-medium text-white">
        Image <span className="ml-1.5 text-xs font-normal text-muted">(recommandée)</span>
      </p>
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={cx(
          'overflow-hidden rounded-xl border bg-night-2/60 transition-colors',
          dragging ? 'border-brand-400 bg-brand-500/10' : error ? 'border-rose-400/60' : 'border-line-strong',
        )}
      >
        <div className="relative mx-auto flex aspect-[4/3] max-h-72 w-full items-center justify-center bg-night/60 sm:max-w-96">
          {preview ? (
            <img src={preview} alt="Aperçu de l'image" className="size-full object-cover" />
          ) : (
            <div className="flex flex-col items-center gap-2 px-6 text-center text-muted">
              <ImageOff className="size-6" aria-hidden="true" />
              <p className="text-sm">Aucune image</p>
              <p className="hidden text-xs sm:block">Glissez une image ici ou utilisez le bouton ci-dessous.</p>
            </div>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2 border-t border-line p-3">
          <Button
            variant="secondary"
            size="sm"
            icon={preview ? RefreshCw : ImagePlus}
            onClick={() => inputRef.current?.click()}
          >
            {preview ? "Remplacer l'image" : 'Choisir une image'}
          </Button>
          {preview && (
            <Button
              variant="ghost"
              size="sm"
              icon={Trash2}
              className="text-rose-300 hover:text-rose-200"
              onClick={() => {
                onError(null);
                onChange({ kind: 'none' });
              }}
            >
              Retirer
            </Button>
          )}
          <span className="ml-auto text-xs text-muted">
            {value.kind === 'new' ? `${value.file.name} · ${formatBytes(value.file.size)}` : 'JPG, PNG ou WebP · 5 Mo max.'}
          </span>
        </div>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept={PORTFOLIO_IMAGE_ACCEPT}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => {
          pick(event.target.files?.[0]);
          event.target.value = '';
        }}
      />
      {error ? (
        <p className="mt-1.5 text-xs text-rose-300" role="alert">
          {error}
        </p>
      ) : (
        <p className="mt-1.5 text-xs text-muted">
          Le site affiche l'image au format 4:3 (paysage), recadrée au centre. Évitez toute donnée personnelle visible.
        </p>
      )}
    </div>
  );
}
