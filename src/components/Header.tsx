import React from 'react';

export type PageView = 'gallery' | 'about';

interface HeaderProps {
  photographerName: string;
  activePage: PageView;
  onNavigate: (page: PageView) => void;
  variant?: 'overlay' | 'solid';
}

export const Header: React.FC<HeaderProps> = ({
  photographerName,
  activePage,
  onNavigate,
  variant = 'solid',
}) => {
  const isOverlay = variant === 'overlay';

  return (
    <header
      className={
        isOverlay
          ? 'absolute top-0 left-0 right-0 z-30 bg-gradient-to-b from-black/40 via-black/15 to-transparent'
          : 'sticky top-0 z-30 bg-ivory/95 backdrop-blur-sm border-b border-stone-line/80'
      }
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onNavigate('gallery')}
          aria-label={`${photographerName} Photography — Go to Gallery`}
          className={`group inline-flex flex-col items-center whitespace-nowrap shrink-0 transition-opacity focus-visible:outline-none focus-visible:ring-2 rounded-xs py-1 ${
            isOverlay
              ? 'text-white hover:opacity-85 focus-visible:ring-white/60'
              : 'text-charcoal hover:opacity-80 focus-visible:ring-charcoal/40'
          }`}
        >
          <span className="font-signature text-[25px] sm:text-[29px] leading-[1.05] tracking-[0.01em] font-normal">
            {photographerName}
          </span>
          <span
            className={`mt-1 font-serif text-[8.5px] sm:text-[9.5px] font-medium uppercase tracking-[0.36em] leading-none pl-[0.36em] ${
              isOverlay ? 'text-white/80' : 'text-taupe'
            }`}
          >
            PHOTOGRAPHY
          </span>
        </button>

        <nav aria-label="Primary navigation" className="flex items-center gap-6 sm:gap-9 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('gallery')}
            aria-current={activePage === 'gallery' ? 'page' : undefined}
            className={`relative py-2 text-sm tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 rounded-xs ${
              isOverlay
                ? activePage === 'gallery'
                  ? 'text-white font-medium focus-visible:ring-white/60'
                  : 'text-white/80 hover:text-white focus-visible:ring-white/60'
                : activePage === 'gallery'
                  ? 'text-charcoal font-medium focus-visible:ring-charcoal/40'
                  : 'text-taupe hover:text-charcoal focus-visible:ring-charcoal/40'
            }`}
          >
            Gallery
            {activePage === 'gallery' && (
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 bottom-1 h-px ${
                  isOverlay ? 'bg-white/90' : 'bg-charcoal'
                }`}
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('about')}
            aria-current={activePage === 'about' ? 'page' : undefined}
            className={`relative py-2 text-sm tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 rounded-xs ${
              isOverlay
                ? activePage === 'about'
                  ? 'text-white font-medium focus-visible:ring-white/60'
                  : 'text-white/80 hover:text-white focus-visible:ring-white/60'
                : activePage === 'about'
                  ? 'text-charcoal font-medium focus-visible:ring-charcoal/40'
                  : 'text-taupe hover:text-charcoal focus-visible:ring-charcoal/40'
            }`}
          >
            About Me
            {activePage === 'about' && (
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 bottom-1 h-px ${
                  isOverlay ? 'bg-white/90' : 'bg-charcoal'
                }`}
              />
            )}
          </button>
        </nav>
      </div>
    </header>
  );
};
