'use client';

import React from 'react';
import Image from 'next/image';
import { MapPin, Car, Plane, Compass } from 'lucide-react';
import { BotanicalPalmLeaf, WaveDivider } from '../svg/CeylonDecorations';

export function DestinationSection() {
  const travelHighlights = [
    { name: 'Bonavista Beach & Secret Reef Cove', dist: '5 Mins', detail: 'Protected turquoise bay with marine turtles' },
    { name: 'UNESCO Galle Fort Ramparts', dist: '12 Mins', detail: '400 years of Dutch & Portuguese colonial heritage' },
    { name: 'Handunugoda Virgin White Tea Estate', dist: '20 Mins', detail: 'Antioxidant single-estate tea plantations' },
    { name: 'Mirissa Deep-Sea Whale Harbor', dist: '25 Mins', detail: 'Private catamaran charters for blue whale sightings' },
    { name: 'Colombo Bandaranaike Airport (CMB)', dist: '2 Hours', detail: 'Direct southern expressway or 25-min helicopter flight' },
  ];

  return (
    <section id="destination" className="py-24 sm:py-36 bg-[#F7F3EA] text-[#183A2E] border-b border-[#E9DDC8]/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <BotanicalPalmLeaf className="w-4 h-4 text-[#B79B63]" />
              <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#73543C]">
                ISLAND GEOGRAPHY
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#183A2E] font-light tracking-tight">
              The Southern Sanctuary
            </h2>
          </div>

          <div className="mt-4 md:mt-0 text-xs sm:text-sm text-[#242522]/70 font-sans font-light max-w-sm">
            Tucked along the pristine southern coastline, surrounded by coconut groves and breaking ocean surf.
          </div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Large Landscape Image (Span 7) */}
          <div className="lg:col-span-7">
            <div className="editorial-img-container relative aspect-[16/10] w-full rounded-3xl overflow-hidden shadow-xl border-2 border-[#E9DDC8] bg-[#183A2E]">
              <Image
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=85"
                alt="Southern Sri Lanka coastal sanctuary and calm ocean waters"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-6 left-6 z-10 text-white flex items-center gap-2 text-xs font-mono bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                <MapPin className="w-3.5 h-3.5 text-[#B79B63]" />
                <span>06°01&apos;49&quot;N 80°14&apos;26&quot;E · Southern Province, Sri Lanka</span>
              </div>
            </div>
          </div>

          {/* Distances and Travel Guide (Span 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#183A2E] font-light mb-6">
              Distances &amp; Island Connections
            </h3>

            <div className="space-y-3.5">
              {travelHighlights.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3.5 bg-white/80 rounded-2xl border border-[#E9DDC8] text-xs hover:border-[#B79B63]/60 transition-colors"
                >
                  <div>
                    <span className="font-medium text-[#183A2E] block">{item.name}</span>
                    <span className="text-[10px] text-gray-500 font-sans">{item.detail}</span>
                  </div>
                  <span className="font-serif text-sm font-semibold text-[#B79B63] shrink-0 ml-3">{item.dist}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#E9DDC8] flex items-center gap-3.5 text-xs text-[#242522]/80 font-sans">
              <Car className="w-4 h-4 text-[#B79B63] shrink-0" />
              <span>Chauffeur transfers in air-conditioned Mercedes or 4WD vehicles arranged by concierge.</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
