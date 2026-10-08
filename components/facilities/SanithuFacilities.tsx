'use client';

import React from 'react';
import { Trees, Wifi, Coffee, Droplets, Sun, Car, Waves, ShieldCheck, Sparkles } from 'lucide-react';

export function SanithuFacilities() {
  const facilities = [
    {
      title: 'Tropical Garden & Shaded Pergola',
      desc: 'Flowering passion fruit vine canopy with comfortable seating, perfect for morning tea or evening relaxation.',
      icon: Trees,
      color: 'text-emerald-700 bg-emerald-50',
    },
    {
      title: 'Fresh Daily Ceylon Breakfast',
      desc: 'Authentic hoppers, string hoppers, coconut sambol, fresh seasonal tropical fruits, and highland Ceylon tea.',
      icon: Coffee,
      color: 'text-amber-700 bg-amber-50',
    },
    {
      title: 'Free High-Speed WiFi',
      desc: 'Seamless coverage throughout the villa rooms, verandahs, and garden for work or holiday sharing.',
      icon: Wifi,
      color: 'text-sky-700 bg-sky-50',
    },
    {
      title: 'Air-Conditioned Suites',
      desc: 'Whisper-quiet air conditioning with additional ceiling fans and en-suite hot water rainfall showers.',
      icon: Droplets,
      color: 'text-blue-700 bg-blue-50',
    },
    {
      title: '700m Walk to Pitiwella Beach',
      desc: 'Easy stroll to the golden sand beach and natural reef pool where you can watch wild sea turtles.',
      icon: Waves,
      color: 'text-teal-700 bg-teal-50',
    },
    {
      title: 'Tuk-Tuk & Tour Assistance',
      desc: 'Local transport arrangements to Galle Fort, Hikkaduwa surf spots, and airport transfers at honest local rates.',
      icon: Car,
      color: 'text-[#8C4724] bg-orange-50',
    },
  ];

  return (
    <section id="facilities" className="py-20 sm:py-28 bg-[#FAF6EE] text-[#1E3A45] border-b border-[#E6DEC8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E0F2FE] text-[#0369A1] text-xs uppercase tracking-wider font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
            <span>Comfort &amp; Hospitality</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0E4D64]">
            Villa Facilities &amp; <span className="italic font-normal text-[#C5A059]">Amenities</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#243E48]/80 font-sans max-w-xl mx-auto">
            Everything you need for a restful tropical holiday in Galle, combining home comforts with peaceful surroundings.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((fac, idx) => {
            const Icon = fac.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E6DEC8] shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-2xl ${fac.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#0E4D64] mb-2">
                    {fac.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#243E48]/80 font-sans leading-relaxed">
                    {fac.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
