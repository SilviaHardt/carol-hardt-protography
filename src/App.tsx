/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import {
  GALLERY_PHOTOS,
  HERO_INTRO,
  PHOTOGRAPHER_PROFILE,
} from './data/portfolio';
import { Header, PageView } from './components/Header';
import { GalleryPage } from './components/GalleryPage';
import { AboutPage } from './components/AboutPage';
import { Lightbox } from './components/Lightbox';
import { Footer } from './components/Footer';

function getInitialPage(): PageView {
  if (typeof window !== 'undefined' && window.location.hash === '#about') {
    return 'about';
  }
  return 'gallery';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageView>(getInitialPage);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleNavigate = useCallback((page: PageView) => {
    setActivePage(page);
    setLightboxIndex(null);
    if (typeof window !== 'undefined') {
      const targetHash = page === 'about' ? '#about' : '#gallery';
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(getInitialPage());
      setLightboxIndex(null);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.title =
      activePage === 'about'
        ? `About – ${PHOTOGRAPHER_PROFILE.name} | Digital Photography Portfolio`
        : `${PHOTOGRAPHER_PROFILE.name} – Digital Photography Portfolio`;
  }, [activePage]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-charcoal focus:text-ivory focus:px-4 focus:py-2 focus:text-xs"
        >
          Skip to content
        </a>

        <Header
          photographerName={PHOTOGRAPHER_PROFILE.name}
          activePage={activePage}
          onNavigate={handleNavigate}
          variant="solid"
        />

        <main id="main-content" className="flex-1">
          <motion.div
            key={activePage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {activePage === 'gallery' ? (
              <GalleryPage
                hero={HERO_INTRO}
                photos={GALLERY_PHOTOS}
                onOpenLightbox={(index) => setLightboxIndex(index)}
              />
            ) : (
              <AboutPage
                profile={PHOTOGRAPHER_PROFILE}
                onBackToGallery={() => handleNavigate('gallery')}
              />
            )}
          </motion.div>
        </main>

        <Footer
          photographerName={PHOTOGRAPHER_PROFILE.name}
          onNavigate={handleNavigate}
        />

        <Lightbox
          photos={GALLERY_PHOTOS}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={(index) => setLightboxIndex(index)}
        />
      </div>
    </MotionConfig>
  );
}
