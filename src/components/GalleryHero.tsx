import React, { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { HeroIntro } from '../data/portfolio';

interface GalleryHeroProps {
  hero: HeroIntro;
  onScrollToGallery: () => void;
}

export const GalleryHero: React.FC<GalleryHeroProps> = ({ hero, onScrollToGallery }) => {
  const [imageError, setImageError] = useState(false);
  const showPhoto = Boolean(hero.coverSrc && hero.coverSrc.trim().length > 0 && !imageError);

  return (
    <section
      aria-label="Featured introduction"
      className="relative w-full min-h-[70vh] sm:min-h-[78vh] flex items-center overflow-hidden bg-[#221D17]"
    >
      {/* Full-bleed background photograph */}
      {showPhoto && (
        <img
          src={hero.coverSrc}
          alt={hero.coverAlt}
          referrerPolicy="no-referrer"
          decoding="async"
          onError={() => setImageError(true)}
          className="absolute inset-0 w-full h-full object-cover object-[35%_58%] sm:object-[center_58%]"
        />
      )}

      {/* Subtle directional gradient scrim for text legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/35 to-transparent"
      />

      {/* Left-aligned introductory typography directly over the photograph */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 py-16">
        <div>
          <h1 className="max-w-xl font-script text-5xl sm:text-7xl lg:text-[78px] font-normal leading-[1.15] text-white text-balance drop-shadow-[0_2px_10px_rgba(0,0,0,0.22)]">
            {hero.headline}
          </h1>

          <div aria-hidden="true" className="w-12 h-px bg-white/75 mt-6" />

          <p className="mt-5 text-[13px] sm:text-base text-white/90 font-normal leading-relaxed sm:whitespace-nowrap">
            {hero.subtitle}
          </p>
        </div>
      </div>

      {/* Subtle scroll-down indicator near the bottom */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-10">
        <button
          type="button"
          onClick={onScrollToGallery}
          aria-label="Scroll to photography gallery"
          className="w-8 h-12 rounded-full border border-white/65 text-white/90 hover:border-white hover:bg-white/10 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
        >
          <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
