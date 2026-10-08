'use client';

import React from 'react';
import Image from 'next/image';
import { BotanicalPalmLeaf, WaveDivider } from '../svg/CeylonDecorations';

export function TheTableDining() {
  return (
    <section id="dining" className="py-24 sm:py-36 bg-[#F7F3EA] text-[#183A2E] border-b border-[#E9DDC8]/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 flex flex-col items-center">
          <div className="flex items-center gap-2 mb-3">
            <BotanicalPalmLeaf className="w-4 h-4 text-[#B79B63]" />
            <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#73543C]">
              THE TABLE
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#183A2E] font-light tracking-tight">
            &ldquo;Flavours inspired by the island.&rdquo;
          </h2>

          <div className="my-5 w-28">
            <WaveDivider className="w-full h-2 text-[#B79B63]" />
          </div>

          <p className="text-xs sm:text-sm md:text-base text-[#242522]/75 font-sans font-light max-w-xl leading-relaxed">
            From sunrise lacy egg hoppers and artisanal white tea to open-fire clay pot curries simmered with garden spices and fresh coastal seafood.
          </p>
        </div>

        {/* Large Editorial Food Photography Triad */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Large Card (Span 7) */}
          <div className="md:col-span-7 flex flex-col justify-between">
            <div className="editorial-img-container relative aspect-[16/11] w-full rounded-3xl overflow-hidden shadow-xl border border-[#E9DDC8] bg-[#183A2E] group">
              <Image
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85"
                alt="Open-air Sri Lankan dining pavilion overlooking coastal greenery"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-[10px] uppercase tracking-[0.24em] font-medium text-[#E9DDC8] block mb-1">
                  Dinner by Coconut Embers
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-light text-white">
                  Clay Pot Curries &amp; Ocean Seafood Barbecue
                </h3>
              </div>
            </div>
          </div>

          {/* Secondary Stack (Span 5) */}
          <div className="md:col-span-5 flex flex-col gap-8">
            
            <div className="flex-1">
              <div className="editorial-img-container relative aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-md border border-[#E9DDC8] bg-[#183A2E] group">
                <Image
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=85"
                  alt="Traditional crispy egg hopper breakfast"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-[#E9DDC8] block">Morning Rituals</span>
                  <h4 className="font-serif text-lg font-light text-white">Crisp Hoppers &amp; White Tea</h4>
                </div>
              </div>
            </div>

            <div className="flex-1">
              <div className="editorial-img-container relative aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-md border border-[#E9DDC8] bg-[#183A2E] group">
                <Image
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=85"
                  alt="Sunset Botanical Arrack Lounge & Cocktails"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-[#E9DDC8] block">Sunset Cellar</span>
                  <h4 className="font-serif text-lg font-light text-white">Botanical Ceylon Arrack &amp; Tapas</h4>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
