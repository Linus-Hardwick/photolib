/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, ChevronLeft, ChevronRight, Calendar, MapPin, 
  Cpu, Disc, Aperture, Sliders, Hash, Compass, Heart, Download, Mail
} from 'lucide-react';
import { Photo } from '../types';

interface LightboxProps {
  photo: Photo;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  isBookmarked: boolean;
  onBookmarkToggle: () => void;
  onPrintInquiry: (photoTitle: string) => void;
}

export default function Lightbox({
  photo,
  onClose,
  onPrev,
  onNext,
  isBookmarked,
  onBookmarkToggle,
  onPrintInquiry
}: LightboxProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  // Set loading state of high-res image to false on photo changes
  useEffect(() => {
    setIsLoaded(false);
  }, [photo]);

  // Handle keyboard events (Left/Right to navigate, Esc to Close)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    // Secure background scrolling body lock
    document.body.style.overflow = 'hidden';
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose, onPrev, onNext]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col md:flex-row bg-zinc-50 text-zinc-900">
      
      {/* LEFT: Cinematic High-Res Viewport */}
      <div className="relative flex-1 flex items-center justify-center p-4 md:p-8 border-b md:border-b-0 md:border-r border-zinc-100 bg-zinc-100/40 group select-none">
        
        {/* Ambient Blurred Background Glow */}
        <div 
          className="absolute inset-0 bg-cover bg-center filter blur-3xl opacity-10 transition-all duration-1000 -z-10"
          style={{ backgroundImage: `url(${photo.url})` }}
        />

        {/* Top Control Bar inside Viewport */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
          <div className="bg-white/90 border border-zinc-200/80 backdrop-blur-md px-3 py-1.5 rounded text-[10px] font-mono tracking-widest text-zinc-500 font-medium">
            FRAME / {photo.id.toUpperCase()}
          </div>
          
          <button 
            id="lightbox-close-btn"
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/90 border border-zinc-250 text-zinc-400 hover:text-zinc-900 hover:scale-105 hover:border-zinc-400 transition-all duration-200 cursor-pointer shadow-sm flex items-center justify-center"
            title="Close Gallery (Esc)"
          >
            <X size={18} />
          </button>
        </div>

        {/* Prev Navigation Button */}
        <button
          id="lightbox-prev-btn"
          onClick={onPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-white/95 border border-zinc-200 text-zinc-400 hover:text-zinc-900 hover:border-zinc-400 hover:scale-105 active:scale-95 transition-all duration-200 z-10 cursor-pointer shadow-sm"
          title="Previous Photo (Left Arrow)"
        >
          <ChevronLeft size={22} />
        </button>

        {/* High-Res Framed Image */}
        <div className="relative max-w-full max-h-[70vh] md:max-h-[85vh] shadow-[0_20px_50px_rgba(0,0,0,0.06)] border-[12px] md:border-[16px] border-white overflow-hidden bg-zinc-50">
          {!isLoaded && (
            <div className="absolute inset-0 flex items-center justify-center bg-zinc-50">
              <span className="font-mono text-xs text-zinc-405 tracking-widest animate-pulse uppercase">
                transmitting digital master...
              </span>
            </div>
          )}
          
          <img
            src={`${photo.url}?auto=format&fit=crop&w=1800&q=95`}
            alt={photo.title}
            referrerPolicy="no-referrer"
            onLoad={() => setIsLoaded(true)}
            className={`max-w-full max-h-[66vh] md:max-h-[80vh] object-contain transition-all duration-500 origin-center ${
              isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          />
        </div>

        {/* Next Navigation Button */}
        <button
          id="lightbox-next-btn"
          onClick={onNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-white/95 border border-zinc-200 text-zinc-400 hover:text-zinc-900 hover:border-zinc-400 hover:scale-105 active:scale-95 transition-all duration-200 z-10 cursor-pointer shadow-sm"
          title="Next Photo (Right Arrow)"
        >
          <ChevronRight size={22} />
        </button>

        {/* Minimal indicator bottom bar */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-white/90 border border-zinc-200 text-[10px] font-mono text-zinc-400 tracking-widest uppercase shadow-sm">
          Use ← and → Keys to Navigate
        </div>
      </div>

      {/* RIGHT: Curatorial / Technical Sidebar */}
      <div className="w-full md:w-[420px] lg:w-[460px] flex flex-col h-full overflow-y-auto bg-white p-6 md:p-8 border-t md:border-t-0 border-zinc-100 select-text">
        
        {/* Back navigation helpful for mobile */}
        <button
          onClick={onClose}
          className="md:hidden flex items-center gap-2 text-zinc-500 hover:text-zinc-900 text-xs tracking-wider uppercase mb-6 cursor-pointer"
        >
          <ChevronLeft size={16} />
          <span>Back to Gallery</span>
        </button>

        {/* Section Header */}
        <div className="pb-6 border-b border-zinc-100">
          <span className="text-[10px] font-mono tracking-[0.25em] text-zinc-400 uppercase block mb-1">
            Placard No. {photo.id.toUpperCase()}
          </span>
          <h2 className="font-serif text-3xl font-light text-zinc-900 tracking-wide leading-tight uppercase">
            {photo.title}
          </h2>
          
          <div className="flex flex-wrap gap-x-4 gap-y-2 mt-3 font-mono text-[11px] text-zinc-500 text-left">
            <span className="flex items-center gap-1.5">
              <MapPin size={12} className="text-zinc-300" />
              <span>{photo.location}</span>
            </span>
            <span className="text-zinc-200">•</span>
            <span className="flex items-center gap-1.5">
              <Calendar size={11} className="text-zinc-400" />
              <span>{photo.date}</span>
            </span>
          </div>
        </div>

        {/* Curator Narrative */}
        <div className="py-6 border-b border-zinc-100">
          <h4 className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase mb-2.5">
            The Journal Entry
          </h4>
          <p className="font-sans text-sm font-light text-zinc-600 leading-relaxed italic">
            "{photo.description}"
          </p>
        </div>

        {/* Technical EXIF Parameters */}
        <div className="py-6 border-b border-zinc-100">
          <h4 className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase mb-4">
            Camera EXIF Data
          </h4>
          
          <div className="grid grid-cols-2 gap-y-4 gap-x-6">
            
            {/* Camera */}
            <div className="flex items-start gap-2.5">
              <div className="p-1 px-1.5 rounded bg-zinc-50 border border-zinc-150 text-zinc-400 mt-0.5">
                <Cpu size={12} />
              </div>
              <div>
                <span className="text-[10px] font-mono text-zinc-400 uppercase block">Body</span>
                <span className="text-xs font-mono font-medium text-zinc-800">{photo.exif.camera}</span>
              </div>
            </div>

            {/* Lens */}
            <div className="flex items-start gap-2.5">
              <div className="p-1 px-1.5 rounded bg-zinc-50 border border-zinc-150 text-zinc-400 mt-0.5">
                <Disc size={12} />
              </div>
              <div>
                <span className="text-[10px] font-mono text-zinc-400 uppercase block">Optic</span>
                <span className="text-xs font-mono font-medium text-zinc-800">{photo.exif.lens}</span>
              </div>
            </div>

            {/* Aperture */}
            <div className="flex items-start gap-2.5">
              <div className="p-1 px-1.5 rounded bg-zinc-50 border border-zinc-150 text-zinc-400 mt-0.5">
                <Aperture size={12} />
              </div>
              <div>
                <span className="text-[10px] font-mono text-zinc-400 uppercase block">Aperture</span>
                <span className="text-xs font-mono font-medium text-zinc-800">{photo.exif.aperture}</span>
              </div>
            </div>

            {/* Shutter Speed */}
            <div className="flex items-start gap-2.5">
              <div className="p-1 px-1.5 rounded bg-zinc-50 border border-zinc-150 text-zinc-400 mt-0.5">
                <Sliders size={12} />
              </div>
              <div>
                <span className="text-[10px] font-mono text-zinc-400 uppercase block">Exposure</span>
                <span className="text-xs font-mono font-medium text-zinc-800">{photo.exif.shutterSpeed}</span>
              </div>
            </div>

            {/* ISO */}
            <div className="flex items-start gap-2.5">
              <div className="p-1 px-1.5 rounded bg-zinc-50 border border-zinc-150 text-zinc-400 mt-0.5">
                <Hash size={12} />
              </div>
              <div>
                <span className="text-[10px] font-mono text-zinc-400 uppercase block">Gain (ISO)</span>
                <span className="text-xs font-mono font-medium text-zinc-800">ISO {photo.exif.iso}</span>
              </div>
            </div>

            {/* Focal Length */}
            <div className="flex items-start gap-2.5">
              <div className="p-1 px-1.5 rounded bg-zinc-50 border border-zinc-150 text-zinc-400 mt-0.5">
                <Compass size={12} />
              </div>
              <div>
                <span className="text-[10px] font-mono text-zinc-400 uppercase block">Focal Length</span>
                <span className="text-xs font-mono font-medium text-zinc-800">{photo.exif.focalLength}</span>
              </div>
            </div>

          </div>
        </div>

        {/* Frame Action Controls */}
        <div className="pt-6 mt-auto flex flex-col gap-3">
          
          {/* Print order/Inquiry */}
          <button
            id="print-inquiry-btn"
            onClick={() => onPrintInquiry(photo.title)}
            className="flex items-center justify-center gap-2.5 w-full py-3.5 bg-zinc-900 hover:bg-zinc-850 text-white font-sans font-medium text-sm rounded-sm transition-all duration-200 shadow-sm cursor-pointer"
          >
            <Mail size={15} />
            <span>Inquire About Fine Art Print</span>
          </button>

          <div className="grid grid-cols-2 gap-3">
            
            {/* Quick Bookmark toggler */}
            <button
              id={`lightbox-bookmark-btn-${photo.id}`}
              onClick={onBookmarkToggle}
              className={`flex items-center justify-center gap-2 py-3 rounded-sm border text-xs tracking-wider transition-all duration-200 cursor-pointer ${
                isBookmarked 
                  ? 'bg-zinc-50 border-zinc-200 text-red-500' 
                  : 'bg-white border-zinc-200 text-zinc-500 hover:text-zinc-900 hover:border-zinc-400 font-medium'
              }`}
            >
              <Heart size={13} className={isBookmarked ? 'fill-red-500 stroke-red-500' : ''} />
              <span>{isBookmarked ? 'In Selection' : 'Bookmark'}</span>
            </button>

            {/* Frame saver / download */}
            <a
              href={`${photo.url}?dl=${photo.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 rounded-sm border border-zinc-200 bg-white hover:text-zinc-900 hover:border-zinc-400 text-zinc-500 text-xs tracking-wider transition-all duration-200 font-medium"
            >
              <Download size={13} />
              <span>HQ Master</span>
            </a>

          </div>

          <div className="text-center mt-3">
            <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest block">
              © {new Date().getFullYear()} {photo.exif.camera.toUpperCase().includes('LEICA') ? 'LEICA' : photo.exif.camera.toUpperCase().includes('HASSELBLAD') ? 'HASSELBLAD' : 'MEDIUM'} CAPTURED FRAME. ALL RIGHTS RESERVED.
            </span>
          </div>

        </div>

      </div>
      
    </div>
  );
}
