'use client';

import React from 'react';
import Image from 'next/image';
import { BotanicalPalmLeaf, WaveDivider } from '../svg/CeylonDecorations';

export function SriLankanIdentityStory() {
  return (
    <section className="py-24 sm:py-36 bg-[#F7F3EA] text-[#183A2E] border-b border-[#E9DDC8]/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Overlapping Images & Organic Frame (Span 6) */}
          <div className="lg:col-span-6 relative">
            {/* Primary Large Image */}
            <div className="editorial-img-container relative aspect-[4/5] sm:aspect-[5/6] max-h-[580px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-[#E9DDC8] bg-[#183A2E]">
              <Image
                src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85"
                alt="Tropical Geoffrey Bawa open verandah in Sri Lanka"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Overlapping Floating Inset Image (Bottom Right) */}
            <div className="absolute -bottom-8 -right-4 sm:right-6 w-48 sm:w-64 aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-[#F7F3EA] bg-[#183A2E] hidden sm:block">
              <Image
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=85"
                alt="Ceylon cinnamon and traditional clay pot cooking"
                fill
                sizes="300px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right Column: Narrative (Span 6) */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            <div className="flex items-center gap-2 mb-4">
              <BotanicalPalmLeaf className="w-4 h-4 text-[#B79B63]" />
              <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#73543C]">
                IDENTITY &amp; CRAFTSMANSHIP
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl text-[#183A2E] font-light leading-[1.18] tracking-tight mb-4">
              Rooted in the Living Spirit of Ceylon
            </h2>

            <div className="w-24 mb-6">
              <WaveDivider className="w-full h-2 text-[#B79B63]" />
            </div>

            <div className="space-y-4 text-xs sm:text-sm md:text-base text-[#242522]/80 font-sans font-light leading-relaxed">
              <p>
                From hand-hewn native jackfruit timbers to terracotta clay vessels crafted by southern village potters, every tactile detail at Kaya Ceylon is an authentic expression of island culture.
              </p>
              <p>
                Our architectural ethos pays homage to Geoffrey Bawa&apos;s tropical modernism—embracing cross-ventilating sea breezes, open courtyard gardens, and the natural patina of Ceylon stone that grows more poetic with every monsoon.
              </p>
            </div>

            {/* 3 Story Pills */}
            <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-[#E9DDC8]">
              <div>
                <span className="font-serif text-2xl text-[#183A2E] font-medium block">100%</span>
                <span className="text-[10px] uppercase tracking-wider text-[#73543C] font-sans">Organic Wood &amp; Stone</span>
              </div>
              <div className="border-x border-[#E9DDC8] px-3">
                <span className="font-serif text-2xl text-[#183A2E] font-medium block">Zero</span>
                <span className="text-[10px] uppercase tracking-wider text-[#73543C] font-sans">Single-Use Plastics</span>
              </div>
              <div>
                <span className="font-serif text-2xl text-[#183A2E] font-medium block">40+</span>
                <span className="text-[10px] uppercase tracking-wider text-[#73543C] font-sans">Local Artisans Supported</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
