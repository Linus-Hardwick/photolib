/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, Sparkles, AlertCircle, ArrowDown, HelpCircle, 
  Linkedin, Globe, Instagram, Mail, ChevronRight 
} from 'lucide-react';

import { Category, Photo, BookmarkedPhoto } from './types';
import { PHOTOS_DATA, PHOTOGRAPHER_INFO } from './data/photos';

import Header from './components/Header';
import PhotoCard from './components/PhotoCard';
import Lightbox from './components/Lightbox';
import AboutContact from './components/AboutContact';

export default function App() {
  // Active viewing states
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [showBookmarkedOnly, setShowBookmarkedOnly] = useState<boolean>(false);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  
  // Slide drawers and dialogs
  const [isAboutOpen, setIsAboutOpen] = useState<boolean>(false);
  const [inquiringPhotoTitle, setInquiringPhotoTitle] = useState<string | null>(null);
  
  // Lightbox selection: index inside the CURRENTLY filtered list of displayed photos
  const [currentLightboxIndex, setCurrentLightboxIndex] = useState<number | null>(null);

  // Active micro-toast notifications state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Initialize bookmarks from browser localStorage on load
  useEffect(() => {
    const list = localStorage.getItem('linus_portfolio_bookmarks');
    if (list) {
      try {
        setBookmarkedIds(JSON.parse(list));
      } catch (err) {
        console.error('Failed to parse bookmarks from storage', err);
      }
    }
  }, []);

  // Show a gentle toast notification helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3000);
  };

  // Toggle bookmarking engine
  const handleToggleBookmark = (id: string, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation(); // prevent opening lightbox when clicking heart on card
    }

    let updated: string[];
    const isNowBookmarked = !bookmarkedIds.includes(id);

    if (isNowBookmarked) {
      updated = [...bookmarkedIds, id];
      const photoName = PHOTOS_DATA.find(p => p.id === id)?.title || 'Frame';
      showToast(`"${photoName}" added to Your Selection.`);
    } else {
      updated = bookmarkedIds.filter((bId) => bId !== id);
      const photoName = PHOTOS_DATA.find(p => p.id === id)?.title || 'Frame';
      showToast(`Removed "${photoName}" from Selection.`);
    }

    setBookmarkedIds(updated);
    localStorage.setItem('linus_portfolio_bookmarks', JSON.stringify(updated));
  };

  // Filter photos based on selection and category filters
  const getFilteredPhotos = (): Photo[] => {
    let result = PHOTOS_DATA;
    
    // 1. Filter by category
    if (activeCategory !== 'All') {
      result = result.filter(p => p.category === activeCategory);
    }

    // 2. Filter by bookmarks selection deck
    if (showBookmarkedOnly) {
      result = result.filter(p => bookmarkedIds.includes(p.id));
    }

    return result;
  };

  const filteredPhotos = getFilteredPhotos();

  // Find a beautiful master frame to display as "Featured Masterpiece" banner
  const featuredVideoMaster = PHOTOS_DATA.find(p => p.id === 'ae-ridge');

  // Trigger print inquiries: sets photo title, opens about drawer, triggers focus
  const handleTriggerPrintInquiry = (photoTitle: string) => {
    setInquiringPhotoTitle(photoTitle);
    setIsAboutOpen(true);
    // Close active lightbox so they can formulate the communication and view inbox
    setCurrentLightboxIndex(null);
    showToast(`Print Inquiry template pre-populated in Profile!`);
  };

  return (
    <div className="relative min-h-screen bg-white pb-24 text-zinc-900 font-sans selection:bg-zinc-900 selection:text-white">
      
      {/* Light, ultra-faint layout accents */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-zinc-50 rounded-full blur-[160px] pointer-events-none z-0 opacity-40" />

      {/* Main Core View Area */}
      <div className="relative z-10">
        
        {/* Navigation Editorial Header */}
        <Header
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          showBookmarkedOnly={showBookmarkedOnly}
          setShowBookmarkedOnly={setShowBookmarkedOnly}
          bookmarkedCount={bookmarkedIds.length}
          onOpenAbout={() => setIsAboutOpen(true)}
          totalPhotos={filteredPhotos.length}
        />

        <main className="mx-auto px-4 sm:px-6 md:px-8 max-w-7xl pt-8">
          
          {/* FEATURED PORTFOLIO ENTRY HERO
              Only display when we are on 'All' mode and NOT searching the Curated Selection */}
          {activeCategory === 'All' && !showBookmarkedOnly && featuredVideoMaster && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mb-14 group cursor-pointer relative w-full h-[320px] sm:h-[420px] md:h-[500px] rounded-sm overflow-hidden border border-zinc-100 hover:border-zinc-300 transition-all duration-400 shadow-[0_8px_30px_rgb(0,0,0,0.03)]"
              onClick={() => {
                // Open lightbox directly onto featured index
                const featuredIndex = filteredPhotos.findIndex(p => p.id === featuredVideoMaster.id);
                if (featuredIndex !== -1) {
                  setCurrentLightboxIndex(featuredIndex);
                }
              }}
            >
              {/* Background cover */}
              <img
                src={`${featuredVideoMaster.url}?auto=format&fit=crop&w=2000&q=95`}
                alt="Featured Masterwork"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-[50%_40%] transition-transform duration-[1.2s] ease-out group-hover:scale-[1.015]"
              />
              {/* Gradients */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />
              
              {/* Overlay Content */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 md:p-10 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
                <div className="max-w-xl">
                  <div className="flex items-center gap-2 mb-2 font-mono text-[9px] sm:text-[10px] text-zinc-400 uppercase tracking-[0.3em]">
                    <Sparkles size={11} className="text-zinc-300 animate-pulse" />
                    <span>Featured Masterpiece Exhibit</span>
                  </div>
                  
                  <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide mb-3 uppercase">
                    {featuredVideoMaster.title}
                  </h2>
                  
                  <p className="text-xs sm:text-sm font-light text-zinc-300 line-clamp-2 md:line-clamp-3 leading-relaxed mb-1 italic">
                    "{featuredVideoMaster.description}"
                  </p>
                </div>

                {/* Info block with arrow */}
                <div className="flex sm:flex-col items-start sm:items-end justify-between w-full sm:w-auto gap-4 sm:gap-2 pt-4 sm:pt-0 border-t sm:border-t-0 border-zinc-700/30 font-mono text-[10px] tracking-wider text-zinc-400 uppercase shrink-0">
                  <div className="text-left sm:text-right">
                    <span className="text-zinc-550 block text-[9px]">EXHIBITED EXIF</span>
                    <span className="text-zinc-300">{featuredVideoMaster.exif.camera.split(' ')[1]} {featuredVideoMaster.exif.camera.split(' ')[2] || ''} • {featuredVideoMaster.exif.lens.split(' ')[0]}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-zinc-200 group-hover:text-white transition-colors duration-200 mt-1">
                    <span>Enter Master Frame</span>
                    <ChevronRight size={13} className="transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </motion.section>
          )}

          {/* DYNAMIC PORTFOLIO PHOTO GRID */}
          <section className="relative min-h-[400px]">
            
            {/* Gallery Section Separator */}
            {activeCategory === 'All' && !showBookmarkedOnly && (
              <div className="flex items-center gap-4 mb-8">
                <span className="font-serif text-[15px] italic text-zinc-500 shrink-0">Complete Chronology</span>
                <div className="h-[1px] w-full bg-zinc-100" />
                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest shrink-0">Linus Hardwick Collection</span>
              </div>
            )}

            {/* Empty State when no photos match */}
            <AnimatePresence mode="wait">
              {filteredPhotos.length === 0 ? (
                <motion.div
                  key="empty-gallery-state"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex flex-col items-center justify-center py-24 text-center max-w-md mx-auto"
                >
                  <div className="p-4 rounded-full bg-zinc-50 border border-zinc-150 mb-5 text-zinc-400">
                    <AlertCircle size={24} />
                  </div>
                  
                  <h3 className="font-serif text-2xl font-light text-zinc-800 tracking-wide uppercase">
                    {showBookmarkedOnly ? 'Curated Deck is Empty' : 'Grid Segment Vacant'}
                  </h3>
                  
                  <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                    {showBookmarkedOnly 
                      ? 'You haven\'t selected any frames to your custom desk. Tap the heart icons on individual photograph cards or slides to curate your private collection here.'
                      : `No photograph frames are currently categorized under "${activeCategory}" in Linus's current release database.`
                    }
                  </p>

                  {showBookmarkedOnly && (
                    <button
                      id="reset-filter-empty-btn"
                      onClick={() => {
                        setShowBookmarkedOnly(false);
                        setActiveCategory('All');
                      }}
                      className="mt-6 px-6 py-2.5 bg-zinc-900 hover:bg-zinc-850 text-white font-sans font-medium text-xs tracking-wider rounded-sm transition-colors cursor-pointer shadow-sm"
                    >
                      Browse Complete Masterpieces
                    </button>
                  )}
                </motion.div>
              ) : (
                /* The CSS columns masonry grid */
                <motion.div
                  key="gallery-masonry-grid"
                  layout="position"
                  className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
                >
                  {filteredPhotos.map((photo, index) => {
                    const isBookmarked = bookmarkedIds.includes(photo.id);
                    return (
                      <PhotoCard
                        key={photo.id}
                        photo={photo}
                        isBookmarked={isBookmarked}
                        onBookmarkToggle={(e) => handleToggleBookmark(photo.id, e)}
                        onPhotoClick={() => setCurrentLightboxIndex(index)}
                      />
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>          </section>

        </main>

        {/* Footer info section */}
        <footer className="mt-24 border-t border-zinc-100 bg-zinc-50/50 py-12 mx-auto px-4 sm:px-6 md:px-8 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
            <div>
              <h4 className="font-serif text-lg tracking-[0.06em] text-zinc-800 uppercase font-light">
                {PHOTOGRAPHER_INFO.name}
              </h4>
              <p className="text-[11px] text-zinc-400 font-mono tracking-wide mt-1">
                {PHOTOGRAPHER_INFO.title} • {PHOTOGRAPHER_INFO.location.split('—')[0].trim()}
              </p>
            </div>

            {/* Quick Links and Social Vectors */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-zinc-400 text-xs tracking-widest font-mono uppercase">
              <button 
                id="footer-about-shortcut"
                onClick={() => setIsAboutOpen(true)}
                className="hover:text-zinc-900 transition-colors cursor-pointer text-left"
              >
                Profile bio & Hardware
              </button>
              <span className="text-zinc-200 hidden sm:inline">•</span>
              <a 
                href={`mailto:${PHOTOGRAPHER_INFO.email}`} 
                className="hover:text-zinc-900 transition-colors flex items-center gap-1.5"
              >
                <Mail size={12} />
                <span>Contact Inquiry</span>
              </a>
              <span className="text-zinc-200 hidden sm:inline">•</span>
              <div className="flex items-center gap-3">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-zinc-900 transition-colors p-1" title="Instagram Profile">
                  <Instagram size={14} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-zinc-900 transition-colors p-1" title="LinkedIn Business Profile">
                  <Linkedin size={14} />
                </a>
                <a href="https://google.com" target="_blank" rel="noreferrer" className="hover:text-zinc-900 transition-colors p-1" title="Artist Website">
                  <Globe size={14} />
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-8 pt-6 border-t border-zinc-100 font-mono text-[9px] text-zinc-400 tracking-wider">
            <span>© {new Date().getFullYear()} {PHOTOGRAPHER_INFO.name}. IMAGES RIGHTS UNIFIED UNDER DIGITAL LIBRARIES.</span>
            <span className="uppercase text-zinc-400">Designed in Clean Minimalism styling.</span>
          </div>
        </footer>

      </div>

      {/* FULL-SCREEN GALLERY LIGHTBOX TRIGGER */}
      <AnimatePresence>
        {currentLightboxIndex !== null && filteredPhotos[currentLightboxIndex] && (
          <Lightbox
            photo={filteredPhotos[currentLightboxIndex]}
            onClose={() => setCurrentLightboxIndex(null)}
            onPrev={() => {
              const prevIndex = (currentLightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
              setCurrentLightboxIndex(prevIndex);
            }}
            onNext={() => {
              const nextIndex = (currentLightboxIndex + 1) % filteredPhotos.length;
              setCurrentLightboxIndex(nextIndex);
            }}
            isBookmarked={bookmarkedIds.includes(filteredPhotos[currentLightboxIndex].id)}
            onBookmarkToggle={() => handleToggleBookmark(filteredPhotos[currentLightboxIndex].id)}
            onPrintInquiry={handleTriggerPrintInquiry}
          />
        )}
      </AnimatePresence>

      {/* ABOUT, GEAR AND CLIENT SUBMISSION CORRESPONDENCE DRAWER */}
      <AboutContact
        isOpen={isAboutOpen}
        onClose={() => {
          setIsAboutOpen(false);
          setInquiringPhotoTitle(null);
        }}
        inquiringPhotoTitle={inquiringPhotoTitle}
        resetInquiryTitle={() => setInquiringPhotoTitle(null)}
      />

      {/* GENTLE FLOATING MICRO-TOAST BARS */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-zinc-900 border border-zinc-800 text-zinc-100 text-[11px] font-mono tracking-widest uppercase px-5 py-3 rounded-sm shadow-2xl flex items-center gap-2.5 backdrop-blur-md"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
