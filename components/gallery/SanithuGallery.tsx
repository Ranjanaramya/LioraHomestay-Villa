'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Maximize2, X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export function SanithuGallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImageIdx, setSelectedImageIdx] = useState<number | null>(null);

  const galleryImages = [
    {
      id: 1,
      title: 'Lush Garden & Shaded Passion Fruit Pergola',
      category: 'Garden',
      image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=85',
    },
    {
      id: 2,
      title: 'Fresh Daily Sri Lankan Breakfast with Hoppers & Tea',
      category: 'Breakfast',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=85',
    },
    {
      id: 3,
      title: 'Peaceful Courtyard Illuminated by Evening Lights',
      category: 'Evening',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85',
    },
    {
      id: 4,
      title: 'Deluxe King Garden Room with Private Verandah',
      category: 'Rooms',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    },
    {
      id: 5,
      title: 'Pitiwella Beach (700m Walk) & Turtle Reef',
      category: 'Beach',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85',
    },
    {
      id: 6,
      title: 'Historic UNESCO Galle Fort Ramparts & Lighthouse',
      category: 'Explore',
      image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1200&q=85',
    },
  ];

  const categories = ['All', 'Garden', 'Rooms', 'Breakfast', 'Evening', 'Beach', 'Explore'];

  const filtered = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory);

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#F5EFE1] text-[#1E3A45] border-b border-[#E6DEC8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E0F2FE] text-[#0369A1] text-xs uppercase tracking-wider font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
            <span>Visual Glimpses</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0E4D64]">
            Moments at <span className="italic font-normal text-[#C5A059]">Liora Villa</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#243E48]/80 font-sans">
            Explore the sunlit garden, cozy bedrooms, morning breakfast feasts, and nearby coastal landscapes.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs uppercase tracking-wider font-bold transition-all ${
                activeCategory === cat
                  ? 'bg-[#0E4D64] text-white shadow-sm'
                  : 'bg-white text-[#0E4D64] border border-[#E6DEC8] hover:bg-amber-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setSelectedImageIdx(index)}
              className="group relative aspect-[4/3] rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer bg-[#0E4D64] border-2 border-white"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className={`object-cover ${
                  index % 2 === 0 ? 'animate-moving-image' : 'animate-moving-image-alt'
                } group-hover:scale-110 transition-transform duration-700`}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end text-white">
                <span className="text-[10px] uppercase tracking-wider font-bold text-[#EFE7D8] mb-1">
                  {item.category}
                </span>
                <h4 className="font-serif text-lg font-bold text-white leading-snug">
                  {item.title}
                </h4>
                <div className="mt-2 flex items-center gap-1.5 text-xs text-amber-200">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Click to view full size</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImageIdx !== null && filtered[selectedImageIdx] && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in">
          <button
            onClick={() => setSelectedImageIdx(null)}
            className="absolute top-6 right-6 text-white/80 hover:text-white p-2.5 rounded-full bg-white/10"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={() => setSelectedImageIdx((prev) => (prev! > 0 ? prev! - 1 : filtered.length - 1))}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-white/10"
            aria-label="Previous"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={() => setSelectedImageIdx((prev) => (prev! < filtered.length - 1 ? prev! + 1 : 0))}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-white/10"
            aria-label="Next"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="relative max-w-4xl w-full max-h-[85vh] flex flex-col items-center">
            <div className="relative w-full h-[60vh] sm:h-[70vh] rounded-2xl overflow-hidden border border-white/20">
              <Image
                src={filtered[selectedImageIdx].image}
                alt={filtered[selectedImageIdx].title}
                fill
                className="object-contain"
                referrerPolicy="no-referrer"
                priority
              />
            </div>
            <div className="mt-4 text-center text-white">
              <span className="text-xs uppercase tracking-wider text-amber-300 font-bold">
                {filtered[selectedImageIdx].category} · {selectedImageIdx + 1} of {filtered.length}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold mt-1">
                {filtered[selectedImageIdx].title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
