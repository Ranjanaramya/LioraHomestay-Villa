'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Utensils, Coffee, Wine, Sun } from 'lucide-react';
import { CrestDivider, ThemaCollectionEmblem, EcoLeaf } from '../svg';

export function DiningSection() {
  return (
    <section className="py-20 sm:py-28 bg-white overflow-hidden border-b border-[#C5A880]/20" id="dining">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#163022]/10 text-[#163022] mb-4 border border-[#C5A880]/30">
            <EcoLeaf className="w-4 h-4 text-[#2D5A43]" />
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-bold">
              Organic Farm-to-Table Gastronomy
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#163022] font-normal tracking-tight">
            The Culinary Soul of <span className="text-thema-gold-gradient italic font-serif font-medium">Sri Lanka</span>
          </h2>

          <div className="my-4">
            <CrestDivider className="w-72 h-6 text-[#C5A880]" />
          </div>

          <p className="text-sm sm:text-base text-[#1A2E22]/80 font-sans font-light leading-relaxed">
            From paddy-field harvested heirloom red rice and morning hopper masterclasses to open-fire clay pot curries and botanical arrack infusions.
          </p>
        </div>

        {/* Editorial Feature Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Feature Dining Card (Span 7) */}
          <div className="lg:col-span-7 bg-[#FBF9F5] rounded-3xl overflow-hidden border border-[#C5A880]/30 shadow-[0_4px_20px_rgba(22,48,34,0.04)] hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
            <div className="relative aspect-[16/10] overflow-hidden bg-[#163022]">
              <Image
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85"
                alt="Ahaara Organic Dining Pavilion overlooking Sri Lankan greenery"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-[#163022]/95 backdrop-blur-md text-[#E6D5B8] px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.18em] font-bold shadow-md border border-[#C5A880]/40">
                Ahaara Organic Dining Pavilion
              </div>
            </div>
            <div className="p-6 sm:p-8 flex flex-col justify-between flex-1">
              <div>
                <h3 className="font-serif text-2xl text-[#163022] font-semibold mb-2">
                  Earthen Clay Pot Curries &amp; Wild Coast Catch
                </h3>
                <p className="text-xs sm:text-sm text-[#1A2E22]/80 font-sans leading-relaxed">
                  Cooked over coconut embers inside traditional pottery, our recipes preserve ancient spice blends: freshly toasted wild cinnamon, roasted cumin, and handpicked curry leaves from our on-site organic gardens.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#C5A880]/20 flex items-center justify-between">
                <span className="text-xs text-[#163022] font-bold tracking-wide">
                  Dinner: 6:30 PM – 10:30 PM
                </span>
                <Link
                  href="/dining"
                  className="text-xs uppercase tracking-[0.18em] text-[#163022] hover:text-[#A8875A] font-bold flex items-center gap-1 group"
                >
                  <span>Explore Menus</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-[#C5A880]" />
                </Link>
              </div>
            </div>
          </div>

          {/* Secondary Stack (Span 5) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Card 1: Sunset Verandah */}
            <div className="bg-[#FBF9F5] rounded-3xl overflow-hidden border border-[#C5A880]/30 shadow-[0_4px_16px_rgba(22,48,34,0.04)] hover:shadow-lg transition-all duration-300 flex flex-col sm:flex-row h-full">
              <div className="relative sm:w-2/5 aspect-[4/3] sm:aspect-auto bg-[#163022]">
                <Image
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=85"
                  alt="Sunset Botanical Arrack Lounge"
                  fill
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-5 sm:w-3/5 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#A8875A] font-bold block mb-1">
                    Sunset Lounge
                  </span>
                  <h4 className="font-serif text-lg text-[#163022] font-semibold mb-1">
                    Single-Estate Arrack &amp; Tapas
                  </h4>
                  <p className="text-xs text-[#1A2E22]/75 line-clamp-2 font-sans">
                    Handcrafted botanical elixirs infused with wild cardamom, tamarind, and aged Ceylon coconut spirits.
                  </p>
                </div>
                <Link
                  href="/dining"
                  className="mt-3 text-[11px] uppercase tracking-[0.16em] text-[#163022] font-bold flex items-center gap-1 hover:text-[#A8875A]"
                >
                  <span>Botanical Bar</span>
                  <ArrowRight className="w-3 h-3 text-[#C5A880]" />
                </Link>
              </div>
            </div>

            {/* Card 2: Morning Breakfast Ritual */}
            <div className="bg-[#FBF9F5] rounded-3xl overflow-hidden border border-[#C5A880]/30 shadow-[0_4px_16px_rgba(22,48,34,0.04)] hover:shadow-lg transition-all duration-300 flex flex-col sm:flex-row h-full">
              <div className="relative sm:w-2/5 aspect-[4/3] sm:aspect-auto bg-[#163022]">
                <Image
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=85"
                  alt="Traditional Sri Lankan Hopper Breakfast"
                  fill
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-5 sm:w-3/5 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#2D5A43] font-bold block mb-1">
                    Morning Rituals
                  </span>
                  <h4 className="font-serif text-lg text-[#163022] font-semibold mb-1">
                    Crisp Hoppers &amp; Silver Tips Tea
                  </h4>
                  <p className="text-xs text-[#1A2E22]/75 line-clamp-2 font-sans">
                    Lacy egg hoppers, spicy onion seeni sambol, and hand-plucked virgin white tea overlooking the mist.
                  </p>
                </div>
                <Link
                  href="/dining"
                  className="mt-3 text-[11px] uppercase tracking-[0.16em] text-[#163022] font-bold flex items-center gap-1 hover:text-[#A8875A]"
                >
                  <span>Breakfast Rituals</span>
                  <ArrowRight className="w-3 h-3 text-[#C5A880]" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Explore Dining CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/dining"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#163022] hover:bg-[#0F2318] text-[#E6D5B8] text-xs uppercase tracking-[0.2em] font-bold rounded-full transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5"
          >
            <span>Explore All Gastronomy Concepts</span>
            <ArrowRight className="w-4 h-4 text-[#C5A880]" />
          </Link>
        </div>

      </div>
    </section>
  );
}
