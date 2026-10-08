'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, Sparkles } from 'lucide-react';
import { TaperedGoldUnderline, ThemaCollectionEmblem, EcoLeaf } from '../svg';

export function FinalCta() {
  return (
    <section className="py-20 sm:py-28 bg-[#163022] text-white overflow-hidden relative border-t border-[#C5A880]/30">
      {/* Subtle atmospheric glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C5A880]/15 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Narrative */}
          <div className="lg:col-span-6 flex flex-col items-start">
            {/* Label */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#C5A880]/40 mb-6">
              <ThemaCollectionEmblem className="w-4 h-4 text-[#C5A880]" />
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#E6D5B8] font-bold">
                Begin Your Journey
              </span>
            </div>

            {/* Heading */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-normal leading-tight">
              Your Sri Lankan Eco-Sanctuary{' '}
              <span className="relative inline-block text-thema-gold-gradient italic font-serif">
                Awaits You
              </span>
            </h2>

            {/* Underline */}
            <div className="w-full max-w-sm my-3">
              <TaperedGoldUnderline className="w-full h-3 text-[#C5A880]" />
            </div>

            {/* Supporting Text */}
            <p className="mt-4 text-sm sm:text-base text-gray-200 font-light font-sans leading-relaxed max-w-lg">
              Reserve your suite directly with Thema Collection for guaranteed best rates, complimentary daily breakfast, flexible cancellation, and bespoke concierge curations.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <Link
                href="/booking"
                className="px-8 py-4 bg-gradient-to-r from-[#C5A880] to-[#A8875A] hover:from-[#d4b483] hover:to-[#b89564] text-[#0F2318] text-xs uppercase tracking-[0.2em] font-bold rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <span>Book Direct &amp; Save</span>
                <ArrowRight className="w-4 h-4 text-[#0F2318]" />
              </Link>

              <Link
                href="/rooms"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-[#C5A880]/40 backdrop-blur-sm text-xs uppercase tracking-[0.2em] font-semibold rounded-full transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4 text-[#C5A880]" />
                <span>Explore All Properties</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Photography Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[16/11] rounded-3xl overflow-hidden bg-[#0F2318] shadow-2xl border-2 border-[#C5A880]/30">
              <Image
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85"
                alt="Wild Glamping Gal Oya luxury tented resort in Sri Lanka at dusk"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

              {/* Floating Pill on image */}
              <div className="absolute bottom-4 left-4 bg-[#163022]/90 backdrop-blur-md px-4 py-2 rounded-full border border-[#C5A880]/40 flex items-center gap-2 text-xs text-white shadow-md">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
                <span className="font-serif">Thema Collection · EarthCheck Gold Certified</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
