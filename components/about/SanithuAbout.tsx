'use client';

import React from 'react';
import Image from 'next/image';
import { Trees, Coffee, Waves, Heart, ShieldCheck, MapPin, Sparkles } from 'lucide-react';

export function SanithuAbout() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#FAF6EE] text-[#1E3A45] border-b border-[#E6DEC8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Overlapping Photos (Span 6) */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-[#0E4D64] group">
              <Image
                src="https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=1200&q=85"
                alt="Pitiwella Beach and turquoise coastal reef located 700m from Liora Homestay"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover animate-moving-image group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Overlapping Inset Badge with Gentle Float */}
            <div className="absolute -bottom-6 -right-2 sm:right-6 bg-white border-2 border-[#E6DEC8] rounded-2xl p-4 sm:p-5 shadow-2xl max-w-xs hidden sm:flex items-center gap-3.5 animate-gentle-float">
              <div className="w-12 h-12 rounded-xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
                <Waves className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-[#8C4724] font-bold block">
                  Pitiwella Beach
                </span>
                <span className="text-sm font-serif font-bold text-[#0E4D64]">
                  700m Walk to Turtle Bay
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative (Span 6) */}
          <div className="lg:col-span-6 flex flex-col items-start">
            
            {/* Kicker */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E0F2FE] text-[#0369A1] text-xs uppercase tracking-wider font-bold mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
              <span>About Liora Homestay &amp; Villa</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0E4D64] leading-tight">
              A Warm Sri Lankan Family Stay,{' '}
              <span className="font-serif italic font-normal text-[#C5A059]">
                Minutes from the Sea
              </span>
            </h2>

            <p className="mt-5 text-base text-[#243E48]/85 font-sans leading-relaxed">
              Nestled in a tranquil neighborhood in Boossa, Galle, Liora Homestay &amp; Villa offers a peaceful escape where lush nature, cooling ocean breezes, and genuine southern Sri Lankan hospitality meet.
            </p>

            <p className="mt-3 text-sm text-[#243E48]/75 font-sans leading-relaxed">
              Whether you are relaxing beneath our flowering passion fruit garden pergola with a fresh king coconut, strolling 700 meters to swim with wild sea turtles at Pitiwella Beach, or taking a 10-minute tuk-tuk ride into historic UNESCO Galle Fort, our home is your comfortable tropical sanctuary.
            </p>

            {/* 3 Value Badges */}
            <div className="mt-8 grid grid-cols-3 gap-3.5 w-full pt-6 border-t border-[#E6DEC8]">
              <div className="p-3.5 rounded-2xl bg-white border border-[#E6DEC8] text-center shadow-2xs">
                <Trees className="w-5 h-5 text-[#0E4D64] mx-auto mb-1.5" />
                <span className="text-xs font-bold text-[#0E4D64] block">Lush Garden</span>
                <span className="text-[10px] text-gray-500 font-sans">Shaded Pergola</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-[#E6DEC8] text-center shadow-2xs">
                <Coffee className="w-5 h-5 text-[#8C4724] mx-auto mb-1.5" />
                <span className="text-xs font-bold text-[#0E4D64] block">Daily Breakfast</span>
                <span className="text-[10px] text-gray-500 font-sans">Fresh Hoppers &amp; Tea</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-[#E6DEC8] text-center shadow-2xs">
                <MapPin className="w-5 h-5 text-[#0284C7] mx-auto mb-1.5" />
                <span className="text-xs font-bold text-[#0E4D64] block">Prime Location</span>
                <span className="text-[10px] text-gray-500 font-sans">Galle &amp; Beach</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
