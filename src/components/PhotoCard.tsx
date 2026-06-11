/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Eye, MapPin } from 'lucide-react';
import { Photo } from '../types';

interface PhotoCardProps {
  key?: string;
  photo: Photo;
  isBookmarked: boolean;
  onBookmarkToggle: (e: React.MouseEvent) => void;
  onPhotoClick: () => void;
}

export default function PhotoCard({
  photo,
  isBookmarked,
  onBookmarkToggle,
  onPhotoClick
}: PhotoCardProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  // Derive height and aspect ratio modifiers based on metadata aspects
  const getAspectClass = () => {
    switch (photo.aspect) {
      case 'portrait':
        return 'aspect-[3/4]';
      case 'landscape':
        return 'aspect-[4/3]';
      case 'square':
      default:
        return 'aspect-square';
    }
  };

  return (
    <motion.div
      id={`photo-card-${photo.id}`}
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
      className="break-inside-avoid mb-6 group relative overflow-hidden bg-white border border-zinc-100 rounded-sm cursor-pointer shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] transition-all duration-300 hover:border-zinc-350 hover:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.08)]"
      onClick={onPhotoClick}
    >
      {/* Aspect Ratio Sized Image Container */}
      <div className={`relative w-full overflow-hidden ${getAspectClass()} bg-zinc-50`}>
        {/* Skeleton Shimmer */}
        {!isLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-100 via-zinc-50 to-zinc-100 animate-pulse flex items-center justify-center">
            <span className="font-serif italic text-xs text-zinc-400 tracking-widest font-light">
              rendering frame...
            </span>
          </div>
        )}

        {/* The Image Asset */}
        <img
          src={`${photo.url}?auto=format&fit=crop&w=1000&q=80`}
          alt={photo.title}
          referrerPolicy="no-referrer"
          onLoad={() => setIsLoaded(true)}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Full Interactive Custom Overlay with readable details */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none pb-4 px-4 sm:pb-5 sm:px-5 flex flex-col justify-between photo-card-overlay">
          {/* Top Row: Quick Bookmark Trigger Area (requires pointer events enabled) */}
          <div className="flex justify-end pt-3 sm:pt-4 pointer-events-auto">
            <motion.button
              id={`bookmark-btn-${photo.id}`}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              onClick={onBookmarkToggle}
              className={`p-2 rounded-full border shadow-sm backdrop-blur-md transition-all duration-300 ${
                isBookmarked
                  ? 'bg-white border-zinc-200 text-red-500'
                  : 'bg-black/30 border-zinc-600/80 text-zinc-300 hover:text-white hover:border-zinc-450'
              }`}
              title={isBookmarked ? 'Remove from Selection' : 'Add to Selection'}
            >
              <Heart size={14} className={isBookmarked ? 'fill-red-500 stroke-red-500' : ''} />
            </motion.button>
          </div>

          {/* Bottom Row: Metadata reveal */}
          <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 flex flex-col gap-1.5">
            {/* Location context */}
            <span className="text-[10px] font-mono tracking-widest text-zinc-300 flex items-center gap-1">
              <MapPin size={9} className="text-zinc-400" />
              <span>{photo.location}</span>
            </span>

            {/* Title / Expand trigger */}
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-serif text-lg sm:text-xl font-light text-white tracking-wide">
                {photo.title}
              </h3>
              <div className="text-zinc-350 p-1 rounded-full bg-black/40 border border-zinc-800/80">
                <Eye size={12} />
              </div>
            </div>

            {/* Quick EXIF parameter list */}
            <div className="flex items-center gap-2 pt-1 border-t border-zinc-700/40 mt-1 font-mono text-[9px] tracking-wider text-zinc-400">
              <span className="text-zinc-300">{photo.exif.camera.split(' ')[0]}</span>
              <span>•</span>
              <span>{photo.exif.focalLength}</span>
              <span>•</span>
              <span>{photo.exif.aperture}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
