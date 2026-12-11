import React from 'react';
import { PageView } from './Header';

interface FooterProps {
  photographerName: string;
  onNavigate: (page: PageView) => void;
}

export const Footer: React.FC<FooterProps> = ({ photographerName, onNavigate }) => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-line/80 bg-ivory">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-taupe">
        <p className="tabular-nums">
          © {year} {photographerName}
          <span aria-hidden="true"> · </span>
          Digital Photography Portfolio
        </p>

        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigate('gallery')}
            className="hover:text-charcoal transition-colors whitespace-nowrap py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-charcoal/40 rounded-xs"
          >
            Gallery
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="hover:text-charcoal transition-colors whitespace-nowrap py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-charcoal/40 rounded-xs"
          >
            About Me
          </button>
        </div>
      </div>
    </footer>
  );
};
