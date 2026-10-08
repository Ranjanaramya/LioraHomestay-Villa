'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';
import { GalleryItem } from '@/lib/sample-data';
import { CrestDivider, CartoucheBadge, BotanicalOliveBranch } from '../svg';

interface GallerySectionProps {
  images: GalleryItem[];
}

export function GallerySection({ images }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const categories = ['All', 'Rooms', 'Dining', 'Pool', 'Garden', 'Architecture', 'Experiences'];

  const filteredImages = activeCategory === 'All'
    ? images
    : images.filter((img) => img.category === activeCategory);

  const handleOpen = (index: number) => {
    setSelectedIdx(index);
  };

  const handleClose = () => {
    setSelectedIdx(null);
  };

  const handlePrev = useCallback(() => {
    if (selectedIdx === null) return;
    setSelectedIdx((prev) => (prev! > 0 ? prev! - 1 : filteredImages.length - 1));
  }, [selectedIdx, filteredImages.length]);

  const handleNext = useCallback(() => {
    if (selectedIdx === null) return;
    setSelectedIdx((prev) => (prev! < filteredImages.length - 1 ? prev! + 1 : 0));
  }, [selectedIdx, filteredImages.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIdx === null) return;
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIdx, handlePrev, handleNext]);

  return (
    <section className="py-20 sm:py-28 bg-gradient-to-b from-[#FFFDF9] via-[#F8FBFC] to-[#FFFDF9] border-b border-amber-200/50 relative" id="gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12">
          <CartoucheBadge className="mb-4">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#0C4A60] font-bold flex items-center gap-2">
              <BotanicalOliveBranch className="w-4 h-4 text-[#2D6A4F]" />
              Visual Gallery
            </span>
          </CartoucheBadge>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#072D3B] font-normal tracking-tight">
            Moments in <span className="text-gold-gradient italic font-serif font-medium">Serenity</span>
          </h2>

          <div className="my-4">
            <CrestDivider className="w-72 h-6 text-[#D4AF37]" />
          </div>

          <p className="text-sm sm:text-base text-[#0A2E3B]/80 font-sans font-light max-w-xl mx-auto leading-relaxed">
            Glimpses of architecture, ocean breezes, tropical gardens, and quiet corners at Aura Ceylon.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setSelectedIdx(null);
              }}
              className={`px-5 py-2 text-xs uppercase tracking-[0.16em] font-bold rounded-full transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-[#0C627D] to-[#0C4A60] text-white shadow-md'
                  : 'bg-white text-[#0A2E3B]/75 hover:bg-amber-50 hover:text-[#0C4A60] border border-amber-200 shadow-xs'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((item, index) => (
            <div
              key={item.id}
              onClick={() => handleOpen(index)}
              className="group relative cursor-pointer overflow-hidden rounded-3xl bg-white border border-amber-200 shadow-[0_6px_20px_rgba(12,74,96,0.05)] hover:shadow-xl transition-all duration-300 aspect-[4/3] hover:-translate-y-1"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay with Caption */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end text-white">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#F3E5AB] font-bold mb-1">
                  {item.category}
                </span>
                <h3 className="font-serif text-lg text-white font-medium">
                  {item.title}
                </h3>
                <div className="mt-2 flex items-center gap-1.5 text-xs text-white/85">
                  <Maximize2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Click to expand</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedIdx !== null && filteredImages[selectedIdx] && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fade-in">
          <button
            onClick={handleClose}
            className="absolute top-6 right-6 z-50 text-white/80 hover:text-white p-2.5 rounded-full bg-white/10 backdrop-blur-xs transition-colors"
            aria-label="Close fullscreen gallery"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={handlePrev}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-50 text-white/80 hover:text-white p-3.5 rounded-full bg-white/10 backdrop-blur-xs transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-50 text-white/80 hover:text-white p-3.5 rounded-full bg-white/10 backdrop-blur-xs transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center">
            <div className="relative w-full h-[65vh] sm:h-[72vh] rounded-2xl overflow-hidden border border-white/20">
              <Image
                src={filteredImages[selectedIdx].image}
                alt={filteredImages[selectedIdx].alt}
                fill
                sizes="100vw"
                className="object-contain"
                referrerPolicy="no-referrer"
                priority
              />
            </div>

            <div className="mt-4 text-center text-white max-w-xl">
              <div className="text-xs uppercase tracking-[0.2em] text-[#F3E5AB] font-bold">
                {filteredImages[selectedIdx].category} • {selectedIdx + 1} of {filteredImages.length}
              </div>
              <h4 className="font-serif text-xl sm:text-2xl mt-1 font-normal">
                {filteredImages[selectedIdx].title}
              </h4>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
