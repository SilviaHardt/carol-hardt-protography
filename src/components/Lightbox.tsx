import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryPhoto } from '../data/portfolio';
import { PhotoFrame } from './PhotoFrame';

interface LightboxProps {
  photos: GalleryPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  photos,
  currentIndex,
  onClose,
  onNavigate,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const isOpen = currentIndex !== null && photos[currentIndex] !== undefined;
  const activePhoto = isOpen ? photos[currentIndex] : null;
  const total = photos.length;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + total) % total);
      } else if (event.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % total);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, total, onClose, onNavigate]);

  if (!isOpen || currentIndex === null || !activePhoto) {
    return null;
  }

  const handlePrevious = () => {
    onNavigate((currentIndex - 1 + total) % total);
  };

  const handleNext = () => {
    onNavigate((currentIndex + 1) % total);
  };

  // Compute responsive bounding style so placeholder plates preserve exact aspect ratio cleanly
  const isPortrait = activePhoto.orientation === 'Portrait';
  const isSquare = activePhoto.orientation === 'Square';
  const hasRealImage = Boolean(activePhoto.src && activePhoto.src.trim().length > 0);

  const stageStyle: React.CSSProperties = hasRealImage
    ? {}
    : isPortrait
      ? {
          height: 'min(58vh, 72vw)',
          width: 'auto',
          maxWidth: '80vw',
        }
      : isSquare
        ? {
            height: 'min(56vh, 74vw)',
            width: 'auto',
            maxWidth: '80vw',
          }
        : {
            width: 'min(76vw, 840px)',
            maxHeight: '58vh',
          };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photograph ${currentIndex + 1} of ${total}`}
      className="fixed inset-0 z-50 bg-obsidian/96 backdrop-blur-sm flex flex-col justify-between text-white"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      {/* Top Bar: Counter & Close Button */}
      <div className="flex items-center justify-between px-5 sm:px-8 pt-4 pb-2 shrink-0">
        <span className="text-xs sm:text-sm tracking-[0.12em] text-white/70 tabular-nums">
          {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="w-11 h-11 flex items-center justify-center text-white/75 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-xs"
        >
          <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      {/* Main Viewer Stage */}
      <div className="relative flex-1 flex items-center justify-center px-3 sm:px-14 min-h-0">
        {total > 1 && (
          <button
            type="button"
            onClick={handlePrevious}
            aria-label="Previous photograph"
            className="absolute left-2 sm:left-5 z-10 w-11 h-11 flex items-center justify-center text-white/65 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-xs"
          >
            <ChevronLeft className="w-6 h-6" strokeWidth={1.4} aria-hidden="true" />
          </button>
        )}

        <div className="flex flex-col items-center justify-center max-w-full">
          <PhotoFrame
            src={activePhoto.src}
            alt={activePhoto.alt}
            aspectRatio={activePhoto.aspectRatio}
            title={activePhoto.title}
            variant="lightbox"
            style={stageStyle}
          />
        </div>

        {total > 1 && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next photograph"
            className="absolute right-2 sm:right-5 z-10 w-11 h-11 flex items-center justify-center text-white/65 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-xs"
          >
            <ChevronRight className="w-6 h-6" strokeWidth={1.4} aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Bottom Thumbnail Strip */}
      {total > 1 && (
        <div className="px-5 sm:px-8 pb-5 pt-3 shrink-0">
          <div className="lightbox-thumbs flex items-center justify-start sm:justify-center gap-2.5 overflow-x-auto py-1">
            {photos.map((photo, index) => {
              const isSelected = index === currentIndex;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => onNavigate(index)}
                  aria-label={`Show photograph ${index + 1}`}
                  aria-current={isSelected ? 'true' : undefined}
                  className={`relative shrink-0 transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isSelected
                      ? 'opacity-100 ring-1 ring-white/90'
                      : 'opacity-45 hover:opacity-80'
                  }`}
                >
                  <PhotoFrame
                    src={photo.src}
                    alt={photo.alt}
                    aspectRatio="4 / 3"
                    title={photo.title}
                    variant="thumbnail"
                    className="w-16 h-12"
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
