'use client';

import React from 'react';
import Image from 'next/image';
import { MapPin, Navigation, Car, Waves, Sparkles, Clock } from 'lucide-react';
import { sanithuAttractions } from '@/lib/sanithu-data';

export function SanithuExploreGalle() {
  return (
    <section id="explore" className="py-20 sm:py-28 bg-[#FAF6EE] text-[#1E3A45] border-b border-[#E6DEC8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E0F2FE] text-[#0369A1] text-xs uppercase tracking-wider font-bold mb-3">
              <Navigation className="w-3.5 h-3.5 text-[#0284C7]" />
              <span>Location &amp; Surroundings</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0E4D64]">
              Explore <span className="italic font-normal text-[#C5A059]">Galle Coastline</span>
            </h2>
          </div>

          <div className="mt-4 md:mt-0 max-w-md">
            <p className="text-xs sm:text-sm text-[#243E48]/80 font-sans leading-relaxed">
              Situated in Boossa, Galle, you are perfectly placed between peaceful secluded beaches and historic UNESCO world heritage sights.
            </p>
          </div>
        </div>

        {/* Attractions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sanithuAttractions.map((att, idx) => (
            <div
              key={att.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#E6DEC8] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-[4/3] w-full bg-[#0E4D64] overflow-hidden">
                  <Image
                    src={att.image}
                    alt={att.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className={`object-cover ${
                      idx % 2 === 0 ? 'animate-moving-image' : 'animate-moving-image-alt'
                    } group-hover:scale-110 transition-transform duration-700`}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 animate-gentle-float">
                    <span className="px-3 py-1 rounded-full bg-white/95 text-[#0E4D64] text-[10px] font-bold uppercase tracking-wider shadow-xs">
                      {att.category}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-1.5 text-xs text-[#8C4724] font-bold mb-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{att.distance}</span>
                    <span className="text-gray-300">·</span>
                    <Clock className="w-3 h-3 text-gray-500" />
                    <span className="text-gray-500 text-[11px]">{att.driveTime}</span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-[#0E4D64] leading-snug">
                    {att.name}
                  </h3>

                  <p className="mt-2 text-xs text-[#243E48]/80 font-sans leading-relaxed">
                    {att.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
