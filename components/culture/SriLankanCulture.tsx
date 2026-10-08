'use client';

import React from 'react';
import Image from 'next/image';
import { BotanicalPalmLeaf, WaveDivider, CeylonCrest } from '../svg/CeylonDecorations';

export function SriLankanCulture() {
  const culturalItems = [
    {
      title: 'Ceylon Cinnamon & Spice Craft',
      desc: 'Wild cinnamon bark hand-peeled on generational family estates using ancient brass quills.',
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=85',
      category: 'BOTANICAL HERITAGE',
    },
    {
      title: 'Traditional Stilt Fishing & Marine Rhythms',
      desc: 'Generations of fishermen perched above the breaking southern surf at dawn and dusk.',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=85',
      category: 'COASTAL CULTURE',
    },
    {
      title: 'Terracotta & Jackfruit Wood Joinery',
      desc: 'Architectural joinery without nails, cooled by natural terracotta floor tiles dried under the Ceylon sun.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=85',
      category: 'INDIGENOUS ARCHITECTURE',
    },
  ];

  return (
    <section className="py-24 sm:py-36 bg-[#F7F3EA] text-[#183A2E] border-b border-[#E9DDC8]/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 flex flex-col items-center">
          <div className="flex items-center gap-2 mb-3">
            <BotanicalPalmLeaf className="w-4 h-4 text-[#B79B63]" />
            <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#73543C]">
              CULTURAL SOUL
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#183A2E] font-light tracking-tight">
            Crafted by the Living Spirit of Ceylon
          </h2>

          <div className="my-5 w-28">
            <WaveDivider className="w-full h-2 text-[#B79B63]" />
          </div>

          <p className="text-xs sm:text-sm md:text-base text-[#242522]/75 font-sans font-light max-w-xl leading-relaxed">
            Every ritual, scent, timber, and ingredient at Kaya Ceylon connects directly to centuries of Sri Lankan craftsmanship.
          </p>
        </div>

        {/* 3 Editorial Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {culturalItems.map((item, idx) => (
            <div key={idx} className="group flex flex-col justify-between">
              <div>
                <div className="editorial-img-container relative aspect-[4/3] sm:aspect-[16/11] w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-md border border-[#E9DDC8] bg-[#183A2E] mb-6">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/15 group-hover:bg-black/25 transition-colors duration-500" />
                </div>

                <span className="text-[10px] uppercase tracking-[0.24em] text-[#B79B63] font-semibold mb-2 block font-sans">
                  {item.category}
                </span>

                <h3 className="font-serif text-xl sm:text-2xl text-[#183A2E] font-light leading-snug group-hover:text-[#B79B63] transition-colors mb-2">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#242522]/75 font-sans font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
