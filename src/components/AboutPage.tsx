import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PhotographerProfile } from '../data/portfolio';
import { PhotoFrame } from './PhotoFrame';

interface AboutPageProps {
  profile: PhotographerProfile;
  onBackToGallery: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ profile, onBackToGallery }) => {
  return (
    <section
      aria-labelledby="about-heading"
      className="relative overflow-hidden max-w-5xl mx-auto px-5 sm:px-8 pt-10 sm:pt-16 pb-20"
    >
      {/* Subtle right-margin floral accent mirroring light botanical theme */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 260"
        className="pointer-events-none hidden xl:block absolute -right-4 bottom-8 w-40 h-auto opacity-45"
        fill="none"
      >
        <path
          d="M150 250 C138 205, 134 155, 118 96"
          stroke="#ACA08E"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M138 190 C118 175, 108 158, 96 142"
          stroke="#ACA08E"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <circle cx="116" cy="92" r="5" fill="#E8CFA0" fillOpacity="0.65" stroke="#B5A692" strokeWidth="0.8" />
        <ellipse cx="109" cy="85" rx="3.5" ry="7" transform="rotate(-35 109 85)" fill="#FAF7F0" stroke="#BDB1A0" strokeWidth="0.8" />
        <ellipse cx="118" cy="82" rx="3.5" ry="7" transform="rotate(8 118 82)" fill="#FAF7F0" stroke="#BDB1A0" strokeWidth="0.8" />
        <ellipse cx="126" cy="87" rx="3.5" ry="7" transform="rotate(48 126 87)" fill="#FAF7F0" stroke="#BDB1A0" strokeWidth="0.8" />
        <circle cx="94" cy="139" r="3.8" fill="#EFE7D8" stroke="#B5A692" strokeWidth="0.8" />
      </svg>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Large Professional Portrait Placeholder */}
        <div className="lg:col-span-5">
          <PhotoFrame
            src={profile.portraitSrc}
            alt={profile.portraitAlt}
            aspectRatio={profile.portraitAspectRatio}
            title={profile.name}
            subtitle="Professional Portrait (4:5)"
            surfaceTone="#ECE7DE"
            variant="portrait"
            className="w-full"
          />
          <p className="mt-3 text-xs text-taupe tracking-wide">
            {profile.name} · {profile.location}
          </p>
        </div>

        {/* Biography & Artistic Approach */}
        <div className="lg:col-span-7 flex flex-col">
          <p className="text-sm tracking-[0.04em] text-taupe">
            {profile.discipline}
          </p>
          <h1
            id="about-heading"
            className="mt-2 font-serif text-4xl sm:text-5xl font-normal tracking-tight text-charcoal text-balance"
          >
            About Me
          </h1>
          <p className="mt-2 font-serif text-xl text-taupe">{profile.name}</p>

          <div aria-hidden="true" className="w-12 h-px bg-charcoal/20 my-7" />

          <div className="text-[15px] sm:text-base leading-[1.8] text-charcoal/90 max-w-[62ch]">
            <p className="text-justify">{profile.shortBio}</p>
          </div>

          <div className="mt-10 pt-7 border-t border-stone-line/70 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="font-serif italic text-xl text-charcoal/85">
                {profile.closingNote}
              </p>
            </div>

            <button
              type="button"
              onClick={onBackToGallery}
              className="inline-flex items-center gap-2 self-start sm:self-auto py-2.5 px-5 rounded-full border border-charcoal/25 text-xs font-medium tracking-[0.04em] text-charcoal hover:bg-charcoal hover:text-ivory transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-charcoal"
            >
              <span>View Gallery</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
