'use client';

import React from 'react';
import Image from 'next/image';
import { MapPin, Car, Plane, Compass } from 'lucide-react';
import { BotanicalPalmLeaf, WaveDivider } from '../svg/CeylonDecorations';

export function ArtisticLocation() {
  const distances = [
    { destination: 'Bonavista Beach & Coral Cove', time: '5 Mins', mode: 'Bicycle / Walk' },
    { destination: 'UNESCO Historic Galle Fort', time: '12 Mins', mode: 'Private Tuk-Tuk / Car' },
    { destination: 'Handunugoda Virgin White Tea Estate', time: '20 Mins', mode: 'Chauffeur SUV' },
    { destination: 'Mirissa Blue Whale Harbor', time: '25 Mins', mode: 'Private Transfer' },
    { destination: 'Colombo Airport (CMB)', time: '2 Hours', mode: 'Southern Expressway / Helipad' },
  ];

  return (
    <section id="location" className="py-24 sm:py-36 bg-[#F7F3EA] text-[#183A2E] border-b border-[#E9DDC8]/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <BotanicalPalmLeaf className="w-4 h-4 text-[#B79B63]" />
              <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#73543C]">
                DESTINATION
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#183A2E] font-light tracking-tight">
              The Southern Coast
            </h2>
          </div>

          <div className="mt-4 md:mt-0 text-xs sm:text-sm text-[#242522]/70 font-sans font-light max-w-sm">
            Tucked into private coastal groves, easily accessible yet feeling a world away.
          </div>
        </div>

        {/* Artistic Location Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Coastline Editorial Visual (Span 7) */}
          <div className="lg:col-span-7">
            <div className="editorial-img-container relative aspect-[16/10] w-full rounded-3xl overflow-hidden shadow-xl border-2 border-[#E9DDC8] bg-[#183A2E]">
              <Image
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=85"
                alt="Southern coast of Sri Lanka with palm trees and ocean"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

              {/* Coordinates Pill */}
              <div className="absolute bottom-6 left-6 z-10 text-white flex items-center gap-2 text-xs font-mono bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                <MapPin className="w-3.5 h-3.5 text-[#B79B63]" />
                <span>06°01&apos;49&quot;N 80°14&apos;26&quot;E · Southern Province, Sri Lanka</span>
              </div>
            </div>
          </div>

          {/* Distances & Concierge Access (Span 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#183A2E] font-light mb-6">
              Distances &amp; Island Transit
            </h3>

            <div className="space-y-4">
              {distances.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3.5 bg-white/80 rounded-2xl border border-[#E9DDC8] text-xs"
                >
                  <div>
                    <span className="font-medium text-[#183A2E] block">{item.destination}</span>
                    <span className="text-[10px] text-gray-500">{item.mode}</span>
                  </div>
                  <span className="font-serif text-sm font-semibold text-[#B79B63]">{item.time}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#E9DDC8] flex items-center gap-4 text-xs text-[#242522]/80">
              <Car className="w-4 h-4 text-[#B79B63] shrink-0" />
              <span>Complimentary private airport meet &amp; greet arranged upon request.</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
