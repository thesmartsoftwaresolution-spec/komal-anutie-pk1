import { useState } from 'react';
import { Heart } from 'lucide-react';
import type { GalleryPhoto } from '../config/siteConfig';
import {
  FILTER_OPTIONS,
  filterPhotos,
  type FilterOption,
} from '../utils/galleryLogic';
import { SafeImage } from './SafeImage';

interface GallerySectionProps {
  photos: GalleryPhoto[];
  onSelectPhoto: (photo: GalleryPhoto) => void;
  onToggleLike: (photoId: string) => void;
}

export function GallerySection({
  photos,
  onSelectPhoto,
  onToggleLike,
}: GallerySectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [animatingId, setAnimatingId] = useState<string | null>(null);

  const visiblePhotos = filterPhotos(photos, activeFilter);

  const handleLikeClick = (photoId: string) => {
    setAnimatingId(photoId);
    onToggleLike(photoId);
    window.setTimeout(() => {
      setAnimatingId((current) => (current === photoId ? null : current));
    }, 340);
  };

  return (
    <section
      id="gallery"
      className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="max-w-xl">
        <p className="text-sm font-semibold text-[#0f7a3e]">Photo gallery</p>
        <h2 className="text-balance mt-2 text-2xl font-bold leading-tight tracking-tight text-[#111b21] sm:text-3xl">
          Komal Auntie photo gallery
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-[#4a5e53] sm:text-base">
          Tap any portrait to open the full viewer.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Filter photos by category"
        className="mt-7 inline-flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-xl border border-[#d7e8dc] bg-white p-1.5"
      >
        {FILTER_OPTIONS.map((option) => {
          const active = activeFilter === option;
          return (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveFilter(option)}
              className={`whitespace-nowrap shrink-0 min-h-[38px] rounded-lg px-4 text-sm font-semibold transition-all duration-150 ${
                active
                  ? 'bg-[#0f7a3e] text-white shadow-xs'
                  : 'text-[#4a5e53] hover:bg-[#eaf6ee] hover:text-[#0f7a3e]'
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      <div
        data-testid="gallery-grid"
        className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visiblePhotos.map((photo, index) => {
          const isWide = activeFilter === 'All' && index === 0;
          return (
            <article
              key={photo.id}
              data-testid="gallery-card"
              className={`group flex flex-col overflow-hidden rounded-2xl border border-[#d7e8dc] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#0f7a3e]/50 hover:shadow-[0_14px_30px_-20px_rgba(15,122,62,0.3)] ${
                isWide ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => onSelectPhoto(photo)}
                aria-label={`View photo: ${photo.title}`}
                className={`relative block w-full overflow-hidden bg-[#eaf6ee] text-left ${
                  isWide ? 'aspect-[16/10]' : 'aspect-[4/3]'
                }`}
              >
                <SafeImage
                  src={photo.imageUrl}
                  alt={photo.title}
                  fallbackTitle={photo.title}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-xs font-medium text-[#4a5e53]">
                    {photo.category} · {photo.dateLabel}
                  </p>

                  <h3 className="mt-2 text-lg font-bold text-[#111b21]">
                    <button
                      type="button"
                      onClick={() => onSelectPhoto(photo)}
                      className="text-left transition-colors hover:text-[#0f7a3e]"
                    >
                      {photo.title}
                    </button>
                  </h3>

                  {photo.caption && (
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4a5e53]">
                      {photo.caption}
                    </p>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#eaf6ee] pt-3">
                  <button
                    type="button"
                    onClick={() => handleLikeClick(photo.id)}
                    aria-label={
                      photo.likedByMe
                        ? `Unlike ${photo.title}`
                        : `Like ${photo.title}`
                    }
                    aria-pressed={Boolean(photo.likedByMe)}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3 text-sm font-semibold transition-colors ${
                      photo.likedByMe
                        ? 'bg-[#eaf6ee] text-[#0f7a3e]'
                        : 'text-[#4a5e53] hover:bg-[#eaf6ee] hover:text-[#0f7a3e]'
                    }`}
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        photo.likedByMe ? 'fill-[#0f7a3e] text-[#0f7a3e]' : ''
                      } ${animatingId === photo.id ? 'animate-heart-pop' : ''}`}
                      aria-hidden="true"
                    />
                    <span className="tabular-nums">{photo.likes}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectPhoto(photo)}
                    className="whitespace-nowrap text-xs font-semibold text-[#0f7a3e] underline decoration-[#b8d8c2] underline-offset-4 transition-colors hover:decoration-[#0f7a3e]"
                  >
                    Open full view
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
