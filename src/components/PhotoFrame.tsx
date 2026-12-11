import React, { useState } from 'react';
import { Camera } from 'lucide-react';

interface PhotoFrameProps {
  src?: string;
  alt: string;
  aspectRatio: string;
  title: string;
  subtitle?: string;
  surfaceTone?: string;
  variant?: 'gallery' | 'portrait' | 'lightbox' | 'thumbnail';
  className?: string;
  style?: React.CSSProperties;
}

export const PhotoFrame: React.FC<PhotoFrameProps> = ({
  src,
  alt,
  aspectRatio,
  title,
  subtitle,
  surfaceTone = '#EFECE6',
  variant = 'gallery',
  className = '',
  style,
}) => {
  const [hasError, setHasError] = useState(false);
  const showImage = Boolean(src && src.trim().length > 0 && !hasError);

  const radiusClass =
    variant === 'portrait'
      ? 'rounded-xl'
      : variant === 'thumbnail'
        ? 'rounded-sm'
        : variant === 'lightbox'
          ? 'rounded-md'
          : 'rounded-lg';

  if (showImage) {
    return (
      <div
        className={`relative overflow-hidden bg-paper ${radiusClass} ${className}`}
        style={
          variant === 'lightbox'
            ? style
            : variant === 'thumbnail' || variant === 'gallery' || variant === 'portrait'
              ? { aspectRatio, ...style }
              : style
        }
      >
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={variant === 'lightbox' ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setHasError(true)}
          className={
            variant === 'lightbox'
              ? 'max-h-[72vh] max-w-full w-auto h-auto object-contain block mx-auto'
              : variant === 'thumbnail'
                ? 'w-full h-full object-cover block'
                : variant === 'portrait'
                  ? 'w-full h-auto block'
                  : 'w-full h-auto block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]'
          }
        />
      </div>
    );
  }

  const isDark = variant === 'lightbox' || variant === 'thumbnail';
  const isCompact = variant === 'thumbnail';

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative overflow-hidden select-none flex flex-col items-center justify-center text-center transition-all duration-300 ${radiusClass} ${
        isDark
          ? 'bg-[#1F1D1A] border border-white/15 text-white/80'
          : 'border border-stone-line/80 text-charcoal'
      } ${className}`}
      style={{
        aspectRatio,
        backgroundColor: isDark ? undefined : surfaceTone,
        ...style,
      }}
    >
      {/* Gentle soft-focus paper mat border */}
      {!isCompact && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-3.5 rounded-md border ${
            isDark ? 'border-white/10' : 'border-charcoal/8'
          }`}
        />
      )}

      {isCompact ? (
        <div className="flex items-center justify-center p-1">
          <Camera className="w-3.5 h-3.5 opacity-60" strokeWidth={1.3} aria-hidden="true" />
        </div>
      ) : (
        <div className="px-6 py-4 max-w-[90%] flex flex-col items-center gap-2">
          <Camera
            className={`w-5 h-5 ${isDark ? 'text-white/45' : 'text-taupe/65'}`}
            strokeWidth={1.2}
            aria-hidden="true"
          />
          <p
            className={`font-serif text-lg sm:text-xl leading-snug ${
              isDark ? 'text-white/90' : 'text-charcoal'
            }`}
          >
            {title}
          </p>
          <p
            className={`text-xs tracking-[0.04em] ${
              isDark ? 'text-white/55' : 'text-taupe'
            }`}
          >
            {variant === 'portrait'
              ? 'Portrait Placeholder'
              : 'Original Photograph Placeholder'}
          </p>
          {subtitle && (
            <p
              className={`text-xs leading-relaxed ${
                isDark ? 'text-white/55' : 'text-taupe/85'
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
