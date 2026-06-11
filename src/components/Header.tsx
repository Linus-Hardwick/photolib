/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Camera, Heart, User, MapPin } from 'lucide-react';
import { Category, Photo } from '../types';
import { PHOTOGRAPHER_INFO } from '../data/photos';

interface HeaderProps {
  activeCategory: Category;
  setActiveCategory: (category: Category) => void;
  showBookmarkedOnly: boolean;
  setShowBookmarkedOnly: (show: boolean) => void;
  bookmarkedCount: number;
  onOpenAbout: () => void;
  totalPhotos: number;
}

export default function Header({
  activeCategory,
  setActiveCategory,
  showBookmarkedOnly,
  setShowBookmarkedOnly,
  bookmarkedCount,
  onOpenAbout,
  totalPhotos
}: HeaderProps) {
  const categories: Category[] = ['All', 'Landscape', 'Portrait', 'Street', 'Architecture'];

  return (
    <header className="relative z-30 pt-12 pb-8 border-b border-zinc-100 mx-auto px-4 sm:px-6 md:px-8 max-w-7xl">
      {/* Branding Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10">
        <div className="text-center md:text-left">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center md:justify-start gap-2 text-zinc-400 text-xs tracking-[0.3em] uppercase mb-1.5 font-medium"
          >
            <Camera size={14} className="stroke-[1.5]" />
            <span>Editorial Gallery</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-[0.08em] text-zinc-900 uppercase"
          >
            {PHOTOGRAPHER_INFO.name}
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-zinc-400 text-xs tracking-[0.25em] font-light mt-2 uppercase flex items-center justify-center md:justify-start gap-2"
          >
            <span className="text-zinc-500 font-medium">{PHOTOGRAPHER_INFO.title}</span>
            <span className="text-zinc-300 block sm:inline">•</span>
            <span className="text-zinc-400 font-mono text-[10px] lowercase flex items-center gap-1">
              <MapPin size={10} className="text-zinc-300" /> {PHOTOGRAPHER_INFO.location.split('—')[0].trim()}
            </span>
          </motion.p>
        </div>

        {/* Quick actions: Collection toggle and profile button */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3"
        >
          {/* Curation Deck Switcher */}
          <button
            id="toggle-bookmarks-btn"
            onClick={() => {
              setShowBookmarkedOnly(!showBookmarkedOnly);
              if (!showBookmarkedOnly) {
                // If turning bookmarks on, reset category to All so favorites from all genres can show
                setActiveCategory('All');
              }
            }}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full border text-xs tracking-wider transition-all duration-300 font-medium cursor-pointer ${
              showBookmarkedOnly
                ? 'bg-zinc-900 border-zinc-900 text-white shadow-md'
                : 'bg-white border-zinc-200 text-zinc-650 hover:text-zinc-900 hover:border-zinc-400'
            }`}
          >
            <Heart 
              size={13} 
              className={`transition-colors ${showBookmarkedOnly ? 'fill-red-500 stroke-red-500' : 'text-zinc-400'}`} 
            />
            <span>My Selection</span>
            <span className={`flex items-center justify-center font-mono text-[10px] px-1.5 py-0.5 rounded-full ${
              showBookmarkedOnly ? 'bg-zinc-800 text-white border border-zinc-700' : 'bg-zinc-100 text-zinc-500'
            }`}>
              {bookmarkedCount}
            </span>
          </button>

          {/* About / Gear Drawer Button */}
          <button
            id="open-about-btn"
            onClick={onOpenAbout}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-zinc-200 bg-white hover:bg-zinc-50 hover:border-zinc-450 text-zinc-650 hover:text-zinc-900 text-xs tracking-wider transition-all duration-300 font-medium cursor-pointer"
          >
            <User size={13} className="text-zinc-400" />
            <span>Profile & Gear</span>
          </button>
        </motion.div>
      </div>

      {/* Filter Navigation */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-4">
        <nav className="flex items-center gap-1 sm:gap-2 overflow-x-auto max-w-full no-scrollbar pb-1">
          {categories.map((category) => {
            const isActive = activeCategory === category && !showBookmarkedOnly;
            return (
              <button
                key={category}
                id={`filter-${category.toLowerCase()}-btn`}
                onClick={() => {
                  setActiveCategory(category);
                  setShowBookmarkedOnly(false); // turn off bookmark filter if clicked a main category
                }}
                className={`relative px-4 py-2 text-xs tracking-widest uppercase transition-colors duration-300 font-light rounded-sm shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-zinc-900 font-medium'
                    : 'text-zinc-400 hover:text-zinc-900'
                }`}
              >
                <span className="relative z-10">{category}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeFilterIndicator"
                    className="absolute inset-0 bg-zinc-50 border border-zinc-100 rounded-sm"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Gallery metadata count ticker */}
        <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest hidden sm:block">
          {showBookmarkedOnly ? (
            <span>Displaying Selection ({bookmarkedCount})</span>
          ) : (
            <span>Category: {activeCategory} ({totalPhotos} Frames)</span>
          )}
        </div>
      </div>
    </header>
  );
}
