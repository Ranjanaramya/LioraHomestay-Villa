'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Check, Eye, X, Calendar, Sparkles } from 'lucide-react';
import { staysData, StayItem } from '@/lib/resort-data';
import { BotanicalPalmLeaf, WaveDivider } from '../svg/CeylonDecorations';

interface EditorialStaysProps {
  onOpenBookingForRoom?: (roomId: string) => void;
}

export function EditorialStays({ onOpenBookingForRoom }: EditorialStaysProps) {
  const [selectedVilla, setSelectedVilla] = useState<StayItem | null>(null);

  const handleBookStay = (roomId: string) => {
    setSelectedVilla(null);
    if (onOpenBookingForRoom) {
      onOpenBookingForRoom(roomId);
    } else {
      const target = document.getElementById('booking');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="stays" className="py-24 sm:py-36 bg-[#F7F3EA] text-[#183A2E] border-b border-[#E9DDC8]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-24">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <BotanicalPalmLeaf className="w-4 h-4 text-[#B79B63]" />
              <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#73543C]">
                ACCOMMODATION
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#183A2E] font-light tracking-tight">
              Stay With Us
            </h2>
          </div>

          <div className="mt-4 md:mt-0">
            <p className="text-xs sm:text-sm text-[#242522]/70 font-sans font-light max-w-sm">
              Each sanctuary is an intimate dialogue between indoor refinement and the living tropical landscape.
            </p>
          </div>
        </div>

        {/* Asymmetric Editorial Compositions */}
        <div className="space-y-20 sm:space-y-28">
          {staysData.map((stay, idx) => {
            const isLeftImage = stay.layout === 'left-image';

            return (
              <div
                key={stay.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center ${
                  isLeftImage ? '' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Image Side */}
                <div
                  className={`lg:col-span-7 ${
                    isLeftImage ? 'order-1' : 'order-1 lg:order-2'
                  }`}
                >
                  <div
                    onClick={() => setSelectedVilla(stay)}
                    className="editorial-img-container cursor-pointer relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-[#E9DDC8] bg-[#183A2E] group"
                  >
                    <Image
                      src={stay.image}
                      alt={stay.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-cover object-center"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-colors duration-500" />

                    {/* Tag badge on image */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3.5 py-1 rounded-full bg-[#183A2E]/90 text-[#F7F3EA] text-[10px] uppercase tracking-[0.2em] font-medium backdrop-blur-md border border-white/20">
                        {stay.category}
                      </span>
                    </div>

                    {/* Quick view button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedVilla(stay);
                      }}
                      className="absolute bottom-4 right-4 px-4 py-2 rounded-full bg-white/95 backdrop-blur-md text-[#183A2E] text-xs uppercase tracking-wider font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md flex items-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#B79B63]" />
                      <span>Quick View</span>
                    </button>
                  </div>
                </div>

                {/* Narrative Side */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-center ${
                    isLeftImage ? 'order-2' : 'order-2 lg:order-1'
                  }`}
                >
                  <span className="text-[10px] sm:text-xs uppercase tracking-[0.26em] text-[#B79B63] font-semibold mb-2 block">
                    {stay.size} · {stay.capacity}
                  </span>

                  <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#183A2E] font-light leading-tight mb-2">
                    {stay.name}
                  </h3>

                  <p className="font-serif italic text-base sm:text-lg text-[#73543C] font-normal mb-3">
                    &ldquo;{stay.tagline}&rdquo;
                  </p>

                  <p className="text-xs sm:text-sm text-[#242522]/80 font-sans font-light leading-relaxed mb-6">
                    {stay.description}
                  </p>

                  {/* Key Highlights */}
                  <div className="grid grid-cols-2 gap-2 mb-7 border-y border-[#E9DDC8]/80 py-4 text-xs text-[#183A2E]/85">
                    {stay.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-[#B79B63] shrink-0" />
                        <span className="truncate">{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* Actions & Pricing */}
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-gray-500 block font-sans">From</span>
                      <span className="font-serif text-2xl sm:text-3xl text-[#183A2E] font-medium">${stay.price}</span>
                      <span className="text-xs text-gray-500 font-sans"> / night</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setSelectedVilla(stay)}
                        className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-bold text-[#183A2E] hover:text-[#B79B63] transition-colors py-2"
                      >
                        <span>DISCOVER</span>
                        <ArrowRight className="w-4 h-4 text-[#B79B63] group-hover:translate-x-2 transition-transform duration-300" />
                      </button>

                      <button
                        onClick={() => handleBookStay(stay.id)}
                        className="px-6 py-3 bg-[#183A2E] hover:bg-[#242522] text-[#F7F3EA] text-xs uppercase tracking-[0.18em] font-medium rounded-full transition-all shadow-xs"
                      >
                        Reserve
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Villa Quick View Modal */}
      {selectedVilla && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm">
          <div className="relative w-full max-w-3xl bg-[#F7F3EA] rounded-3xl shadow-2xl border border-[#E9DDC8] overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Image */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#183A2E]">
              <Image
                src={selectedVilla.image}
                alt={selectedVilla.name}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              
              <button
                onClick={() => setSelectedVilla(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-[#183A2E] hover:bg-white flex items-center justify-center shadow-lg transition-transform hover:scale-105"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#E9DDC8] block mb-1">
                  {selectedVilla.category}
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-light">{selectedVilla.name}</h3>
                <p className="text-xs sm:text-sm text-[#E9DDC8]/90 italic font-serif mt-0.5">{selectedVilla.tagline}</p>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
              <div>
                <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-[#73543C] mb-2">The Sanctuary Space</h4>
                <p className="text-sm text-[#242522]/85 font-sans leading-relaxed">{selectedVilla.description}</p>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-3 gap-3 p-4 bg-white/80 border border-[#E9DDC8] rounded-2xl text-center">
                <div>
                  <span className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold block">Size</span>
                  <span className="font-serif text-base font-semibold text-[#183A2E]">{selectedVilla.size}</span>
                </div>
                <div className="border-x border-[#E9DDC8]">
                  <span className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold block">Capacity</span>
                  <span className="font-serif text-base font-semibold text-[#183A2E]">{selectedVilla.capacity}</span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold block">Bedding</span>
                  <span className="font-serif text-base font-semibold text-[#183A2E] truncate block">{selectedVilla.bed}</span>
                </div>
              </div>

              {/* Inclusions */}
              <div>
                <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-[#73543C] mb-3">Included Privileges</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedVilla.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-[#183A2E] font-medium">
                      <Check className="w-3.5 h-3.5 text-[#B79B63]" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-5 sm:p-6 bg-white border-t border-[#E9DDC8] flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] text-gray-500 uppercase block font-sans">Nightly Direct Rate</span>
                <span className="text-2xl font-serif font-semibold text-[#183A2E]">${selectedVilla.price}</span>
                <span className="text-xs text-gray-500"> / night + breakfast</span>
              </div>

              <button
                onClick={() => handleBookStay(selectedVilla.id)}
                className="px-7 py-3 bg-[#183A2E] hover:bg-[#242522] text-[#F7F3EA] text-xs uppercase tracking-wider font-medium rounded-full shadow-md flex items-center gap-2"
              >
                <Calendar className="w-3.5 h-3.5 text-[#B79B63]" />
                <span>Reserve This Sanctuary</span>
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
