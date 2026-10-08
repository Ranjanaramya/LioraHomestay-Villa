'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { MapPin, Sparkles, Compass, Eye, X, ArrowRight } from 'lucide-react';
import { ThemaCollectionEmblem, TaperedGoldUnderline } from '../svg';

export function DualEditorialImages() {
  const [activeModal, setActiveModal] = useState<number | null>(null);

  const images = [
    {
      id: 1,
      title: 'Gal Oya Wilderness & The Swimming Elephants',
      subtitle: 'Wild Glamping · Gal Oya National Park',
      tag: 'Untamed Safari Sanctuary',
      coordinates: '07°14\'30"N 81°31\'15"E',
      description:
        'Witness the rare spectacle of Asian elephants swimming between islands in Sri Lanka’s deepest freshwater reservoir, guided by native Vedda trackers.',
      image: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1400&q=85',
      heightClass: 'aspect-[4/3] sm:aspect-[16/11]',
    },
    {
      id: 2,
      title: 'Maalu Maalu Coral Bay & Authentic Fishermen Dhows',
      subtitle: 'Maalu Maalu Resort & Spa · Passekudah Bay',
      tag: 'Pristine Eastern Shore',
      coordinates: '07°55\'40"N 81°33\'45"E',
      description:
        'Wake to crystal-clear waters where traditional fishing boats dot the horizon and coral barriers create natural swimming lagoons stretching hundreds of meters.',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=85',
      heightClass: 'aspect-[4/3] sm:aspect-[16/11]',
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#FBF9F5] border-b border-[#C5A880]/20 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-64 bg-amber-100/30 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Kicker */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#163022]/10 border border-[#C5A880]/30 text-[#163022] mb-4">
            <ThemaCollectionEmblem className="w-3.5 h-3.5 text-[#A8875A]" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] font-bold">
              Visual Perspectives
            </span>
          </div>
          <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#163022] font-normal tracking-tight">
            Vivid Echoes of <span className="text-thema-gold-gradient italic font-serif">Wild Ceylon</span>
          </h3>
          <div className="w-48 mx-auto my-3">
            <TaperedGoldUnderline className="w-full h-2.5 text-[#C5A880]" />
          </div>
        </div>

        {/* 2-Column Side-by-Side Dual Image Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
          {images.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className="group relative rounded-3xl sm:rounded-[32px] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 bg-[#0F2318] border-2 border-[#E6D5B8]/60 flex flex-col justify-end"
            >
              {/* Image Container */}
              <div className={`relative w-full ${item.heightClass} overflow-hidden cursor-pointer`} onClick={() => setActiveModal(item.id)}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />

                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20 group-hover:via-black/25 transition-colors duration-500" />

                {/* Top Pill Badges */}
                <div className="absolute top-5 left-5 right-5 flex items-center justify-between z-10">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/20 text-white text-[10px] sm:text-xs uppercase tracking-[0.2em] font-semibold text-[#E6D5B8]">
                    <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
                    <span>{item.tag}</span>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/20 text-[#E6D5B8]/80 text-[10px] font-mono">
                    <MapPin className="w-3 h-3 text-[#C5A880]" />
                    <span className="hidden sm:inline">{item.coordinates}</span>
                  </div>
                </div>

                {/* Bottom Content within Image */}
                <div className="absolute bottom-6 left-6 right-6 z-10 text-white">
                  <span className="text-[11px] uppercase tracking-[0.24em] text-[#C5A880] font-bold block mb-1">
                    {item.subtitle}
                  </span>
                  <h4 className="font-serif text-xl sm:text-2xl lg:text-3xl font-normal leading-snug text-white drop-shadow-md">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-gray-200 font-sans font-light line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between pt-3 border-t border-white/15">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveModal(item.id);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs text-[#E6D5B8] hover:text-white font-medium transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#C5A880]" />
                      <span>Expand Image &amp; Details</span>
                    </button>

                    <a
                      href="#rooms"
                      className="inline-flex items-center gap-1 text-xs text-[#C5A880] hover:text-[#e0c58a] font-semibold transition-colors"
                    >
                      <span>Explore Stay</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox / Detail Modal */}
      {activeModal !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in">
          <button
            onClick={() => setActiveModal(null)}
            className="absolute top-6 right-6 z-50 text-white/80 hover:text-white p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>

          {(() => {
            const currentItem = images.find((img) => img.id === activeModal);
            if (!currentItem) return null;
            return (
              <div className="relative max-w-4xl w-full bg-[#0F2318] border border-[#C5A880]/40 rounded-3xl overflow-hidden shadow-2xl">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={currentItem.image}
                    alt={currentItem.title}
                    fill
                    sizes="100vw"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2318] via-transparent to-transparent" />
                </div>
                <div className="p-6 sm:p-8 text-white space-y-3">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className="text-xs uppercase tracking-[0.25em] text-[#C5A880] font-bold">
                      {currentItem.subtitle}
                    </span>
                    <span className="text-xs font-mono text-[#E6D5B8]/70">
                      {currentItem.coordinates}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white">
                    {currentItem.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-300 font-sans font-light leading-relaxed">
                    {currentItem.description}
                  </p>
                  <div className="pt-4 flex justify-end">
                    <a
                      href="#rooms"
                      onClick={() => setActiveModal(null)}
                      className="px-6 py-3 bg-[#C5A880] hover:bg-[#d4b483] text-[#0F2318] text-xs uppercase tracking-[0.2em] font-bold rounded-full transition-all"
                    >
                      Book Sanctuary Stay
                    </a>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </section>
  );
}
