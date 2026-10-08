'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles, Sun, Compass, ShieldCheck, Award } from 'lucide-react';
import { ThemaCollectionEmblem, TaperedGoldUnderline, EcoLeaf, CrestDivider } from '../svg';

export function WelcomeSection() {
  return (
    <section className="py-20 sm:py-28 bg-white overflow-hidden border-b border-[#C5A880]/20 relative">
      {/* Background Soft Glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#E6D5B8]/20 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#163022]/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Editorial Imagery with Luminous Accents */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 overflow-hidden rounded-3xl shadow-2xl aspect-[4/5] sm:aspect-[5/6] max-h-[580px] w-full border-4 border-[#F4EFE6]">
              <Image
                src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85"
                alt="Aliya Resort Sigiriya infinity pool overlooking ancient rock fortress"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2318]/50 via-transparent to-transparent" />
            </div>

            {/* Overlapping Floating Inset Card */}
            <div className="absolute -bottom-6 -left-4 sm:left-6 z-20 bg-white/98 backdrop-blur-xl p-5 sm:p-6 rounded-3xl shadow-xl border border-[#C5A880]/30 max-w-xs">
              <div className="flex items-center gap-2 text-[#163022] mb-1.5">
                <ThemaCollectionEmblem className="w-5 h-5 text-[#C5A880]" />
                <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#163022]">Eco-Luxury Ethos</span>
              </div>
              <p className="text-xs text-[#163022]/85 font-sans leading-relaxed font-normal">
                &ldquo;Where sustainable living harmonizes with authentic Sri Lankan heritage and timeless hospitality.&rdquo;
              </p>
            </div>
          </div>

          {/* Right Column: Narrative Storytelling */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            {/* Section Label */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#163022]/10 text-[#163022] mb-4 border border-[#C5A880]/30 self-start">
              <EcoLeaf className="w-4 h-4 text-[#2D5A43]" />
              <span className="text-[11px] uppercase tracking-[0.25em] font-bold">
                The Thema Philosophy
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#163022] font-normal leading-[1.18] tracking-tight">
              A Collection of Souls,{' '}
              <span className="relative inline-block text-thema-gold-gradient italic font-serif font-medium">
                Rooted in Sri Lanka
              </span>
            </h2>

            {/* Tapered Underline */}
            <div className="w-full max-w-sm my-3">
              <TaperedGoldUnderline className="w-full h-3.5 text-[#C5A880]" />
            </div>

            {/* Story Paragraphs */}
            <div className="mt-4 space-y-4 text-sm sm:text-base text-[#1A2E22]/85 font-sans font-light leading-relaxed">
              <p>
                Thema Collection is an ode to the resplendent biodiversity, ancient culture, and soulful warmth of Sri Lanka. Each of our hand-curated properties is uniquely conceived around a distinct thematic concept—from the ancient elephant corridors of Sigiriya to the untamed wilderness of Gal Oya and the calm azure bays of Passekudah.
              </p>
              <p>
                We pioneer regenerative eco-hospitality: zero single-use plastics, 100% solar-assisted energy, organic farm-to-table culinary sanctuaries, and the preservation of indigenous Vedda heritage. Here, luxury is defined by peace, connection, and uncompromised authenticity.
              </p>
            </div>

            {/* Core Values Bullet Grid */}
            <div className="mt-8 grid grid-cols-2 gap-4 pt-6 border-t border-[#C5A880]/25">
              <div className="p-4 bg-[#FBF9F5] rounded-2xl border border-[#C5A880]/30 shadow-xs">
                <div className="flex items-center gap-2 mb-1">
                  <ShieldCheck className="w-4 h-4 text-[#2D5A43]" />
                  <h3 className="font-serif text-base text-[#163022] font-semibold">
                    Regenerative Eco
                  </h3>
                </div>
                <p className="text-xs text-[#163022]/75 font-sans">
                  Solar energy, organic paddy farming, and wildlife corridor conservation.
                </p>
              </div>

              <div className="p-4 bg-[#FBF9F5] rounded-2xl border border-[#C5A880]/30 shadow-xs">
                <div className="flex items-center gap-2 mb-1">
                  <Award className="w-4 h-4 text-[#C5A880]" />
                  <h3 className="font-serif text-base text-[#163022] font-semibold">
                    Indigenous Heritage
                  </h3>
                </div>
                <p className="text-xs text-[#163022]/75 font-sans">
                  Authentic architecture celebrating traditional Sri Lankan craftsmanship.
                </p>
              </div>
            </div>

            {/* Button CTA */}
            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#163022] hover:bg-[#0F2318] text-[#E6D5B8] text-xs uppercase tracking-[0.2em] font-bold rounded-full transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5 group"
              >
                <span>Explore Our Eco Story</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#C5A880]" />
              </Link>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
