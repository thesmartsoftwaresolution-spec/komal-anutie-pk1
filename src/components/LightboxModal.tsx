import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Heart, X } from 'lucide-react';
import type { GalleryPhoto } from '../config/siteConfig';
import { SafeImage } from './SafeImage';

interface LightboxModalProps {
  photo: GalleryPhoto | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleLike: (photoId: string) => void;
  hasMultiple: boolean;
}

export function LightboxModal({
  photo,
  onClose,
  onPrev,
  onNext,
  onToggleLike,
  hasMultiple,
}: LightboxModalProps) {
  useEffect(() => {
    if (!photo) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft' && hasMultiple) onPrev();
      if (event.key === 'ArrowRight' && hasMultiple) onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [photo, onClose, onPrev, onNext, hasMultiple]);

  if (!photo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111b21]/88 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative flex max-h-[68vh] min-h-[260px] items-center justify-center bg-[#0d1418]">
          <SafeImage
            src={photo.imageUrl}
            alt={photo.title}
            fallbackTitle={photo.title}
            className="max-h-[68vh] w-full object-contain"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close full view"
            className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#111b21] shadow-sm transition-colors hover:bg-white"
          >
            <X className="h-5 w-5" />
          </button>

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#111b21] shadow-sm transition-colors hover:bg-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#111b21] shadow-sm transition-colors hover:bg-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="text-xs font-medium text-[#4a5e53]">
              {photo.category} · {photo.dateLabel}
            </p>
            <h3 className="mt-1 text-xl font-bold text-[#111b21]">{photo.title}</h3>
            {photo.caption && (
              <p className="mt-1 max-w-xl text-sm text-[#4a5e53]">{photo.caption}</p>
            )}
          </div>

          <button
            type="button"
            onClick={() => onToggleLike(photo.id)}
            aria-label={photo.likedByMe ? `Unlike ${photo.title}` : `Like ${photo.title}`}
            aria-pressed={Boolean(photo.likedByMe)}
            className={`inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-colors ${
              photo.likedByMe
                ? 'bg-[#eaf6ee] text-[#0f7a3e]'
                : 'border border-[#d7e8dc] bg-white text-[#111b21] hover:border-[#0f7a3e]'
            }`}
          >
            <Heart
              className={`h-4 w-4 ${
                photo.likedByMe ? 'fill-[#0f7a3e] text-[#0f7a3e]' : ''
              }`}
              aria-hidden="true"
            />
            <span className="tabular-nums">{photo.likes}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
