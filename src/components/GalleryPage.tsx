import React, { useEffect, useMemo, useRef, useState } from 'react';
import { GalleryPhoto, HeroIntro } from '../data/portfolio';
import { GalleryHero } from './GalleryHero';
import { PhotoFrame } from './PhotoFrame';

interface GalleryPageProps {
  hero: HeroIntro;
  photos: GalleryPhoto[];
  onOpenLightbox: (photoIndex: number) => void;
}

function parseHeightRatio(aspectRatio: string): number {
  const parts = aspectRatio.split('/').map((part) => Number(part.trim()));
  if (parts.length === 2 && Number.isFinite(parts[0]) && Number.isFinite(parts[1]) && parts[0] > 0 && parts[1] > 0) {
    return parts[1] / parts[0];
  }
  return 4 / 3;
}

function getColumnCount(width: number): number {
  if (width >= 1024) return 3;
  if (width >= 640) return 2;
  return 1;
}

interface IndexedPhoto {
  photo: GalleryPhoto;
  index: number;
  heightRatio: number;
}

function distributeIntoBalancedColumns(photos: GalleryPhoto[], columnCount: number): IndexedPhoto[][] {
  if (columnCount <= 1 || photos.length === 0) {
    return [
      photos.map((photo, index) => ({
        photo,
        index,
        heightRatio: parseHeightRatio(photo.aspectRatio),
      })),
    ];
  }

  const gapUnit = 0.08;
  const items: IndexedPhoto[] = photos.map((photo, index) => ({
    photo,
    index,
    heightRatio: parseHeightRatio(photo.aspectRatio),
  }));

  const columns: IndexedPhoto[][] = Array.from({ length: columnCount }, () => []);
  const columnHeights = new Array<number>(columnCount).fill(0);

  // Optimize the final items across columns so the bottom edge ends harmoniously
  const tailCount = Math.min(7, items.length);
  const headEnd = items.length - tailCount;

  for (let i = 0; i < headEnd; i++) {
    let shortestCol = 0;
    for (let c = 1; c < columnCount; c++) {
      if (columnHeights[c] < columnHeights[shortestCol]) {
        shortestCol = c;
      }
    }
    columns[shortestCol].push(items[i]);
    columnHeights[shortestCol] += items[i].heightRatio + gapUnit;
  }

  const tail = items.slice(headEnd);
  if (tail.length > 0) {
    let bestDiff = Infinity;
    let bestAssignment = new Array<number>(tail.length).fill(0);
    const currentAssignment = new Array<number>(tail.length).fill(0);

    const search = (pos: number, heights: number[]) => {
      if (pos === tail.length) {
        const diff = Math.max(...heights) - Math.min(...heights);
        if (diff < bestDiff) {
          bestDiff = diff;
          bestAssignment = currentAssignment.slice();
        }
        return;
      }

      for (let c = 0; c < columnCount; c++) {
        currentAssignment[pos] = c;
        heights[c] += tail[pos].heightRatio + gapUnit;
        search(pos + 1, heights);
        heights[c] -= tail[pos].heightRatio + gapUnit;
      }
    };

    search(0, columnHeights.slice());

    bestAssignment.forEach((colIdx, tailPos) => {
      columns[colIdx].push(tail[tailPos]);
    });
  }

  return columns;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({
  hero,
  photos,
  onOpenLightbox,
}) => {
  const collectionRef = useRef<HTMLElement>(null);
  const [columnCount, setColumnCount] = useState<number>(() =>
    typeof window !== 'undefined' ? getColumnCount(window.innerWidth) : 3,
  );

  useEffect(() => {
    const handleResize = () => {
      setColumnCount(getColumnCount(window.innerWidth));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const balancedColumns = useMemo(
    () => distributeIntoBalancedColumns(photos, columnCount),
    [photos, columnCount],
  );

  const handleScrollToGallery = () => {
    collectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      {/* Soft Intro Banner */}
      <GalleryHero hero={hero} onScrollToGallery={handleScrollToGallery} />

      {/* Curated Gallery Collection */}
      <section
        ref={collectionRef}
        id="gallery-collection"
        aria-labelledby="gallery-heading"
        className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-20 scroll-mt-20"
      >
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2
            id="gallery-heading"
            className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-charcoal text-balance"
          >
            Gallery
          </h2>
          <p className="mt-2 text-sm tracking-[0.04em] text-taupe">
            A Collection of Moments
          </p>
          <div aria-hidden="true" className="w-10 h-px bg-charcoal/20 mx-auto mt-4" />
        </div>

        {/* Height-Balanced Aspect-Ratio-Preserving Masonry Grid */}
        {photos.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-serif text-2xl text-charcoal">No photographs yet.</p>
            <p className="mt-2 text-sm text-taupe">
              Add original works in the gallery collection.
            </p>
          </div>
        ) : (
          <div
            className={
              columnCount === 3
                ? 'grid grid-cols-3 gap-7 items-start'
                : columnCount === 2
                  ? 'grid grid-cols-2 gap-7 items-start'
                  : 'grid grid-cols-1 gap-7 items-start'
            }
          >
            {balancedColumns.map((column, colIdx) => (
              <div key={`col-${colIdx}`} className="flex flex-col gap-7">
                {column.map(({ photo, index }) => (
                  <figure key={photo.id}>
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(index)}
                      aria-label={`Open photograph ${index + 1} in lightbox`}
                      className="group relative block w-full text-left rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-charcoal focus-visible:ring-offset-4 focus-visible:ring-offset-ivory"
                    >
                      <PhotoFrame
                        src={photo.src}
                        alt={photo.alt}
                        aspectRatio={photo.aspectRatio}
                        title={photo.title}
                        surfaceTone={photo.surfaceTone}
                        variant="gallery"
                        className="w-full"
                      />
                    </button>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        )}

        {photos.some((photo) => !photo.src) && (
          <p className="mt-12 text-center text-xs text-taupe/80 tracking-wide">
            All frames currently display labeled placeholders awaiting the student&apos;s own edited photographs.
          </p>
        )}
      </section>
    </div>
  );
};
