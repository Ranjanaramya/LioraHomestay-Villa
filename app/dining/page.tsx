import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock, Check } from 'lucide-react';
import { getDining } from '@/lib/sanity';
import { WaveUnderline, LeafAccent } from '@/components/svg';

export const metadata: Metadata = {
  title: 'Dining & Native Cuisine | Ceylon Flavours & Clay Pots',
  description: 'Experience authentic Sri Lankan gastronomy at Aura Ceylon: clay pot seafood curries, morning hoppers, artisanal Ceylon teas, and sunset arrack mixology.',
};

export default async function DiningPage() {
  const diningVenues = await getDining();

  return (
    <div className="pt-28 pb-24 bg-white min-h-screen">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <div className="inline-flex items-center gap-2 text-[#9A6045] mb-3">
          <LeafAccent className="w-4 h-4 text-[#4D7057]" />
          <span className="text-xs uppercase tracking-[0.25em] font-semibold">Culinary Ethos</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#0E4658] font-normal leading-tight">
          Taste{' '}
          <span className="relative inline-block text-[#0E4658]">
            Sri Lanka
            <WaveUnderline className="absolute -bottom-2 left-0 w-full h-3 text-[#B9965A]" />
          </span>
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#13262C]/75 font-light font-sans max-w-2xl mx-auto leading-relaxed">
          From unhurried mornings with crisp egg hoppers to evening woodfired clay pot curries, our cuisine honors the island’s spice-trading heritage and coastal bounty.
        </p>
      </div>

      {/* Culinary Philosophy Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="bg-[#083342] text-white rounded-sm p-8 sm:p-12 relative overflow-hidden shadow-xl border border-white/10">
          <div className="relative z-10 max-w-3xl">
            <span className="text-xs uppercase tracking-[0.2em] text-[#B9965A] font-semibold block mb-2">
              Farm-to-Table & Traditional Clay Cookware
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-white font-normal mb-4 leading-snug">
              &ldquo;When spices are ground on granite and simmered in unglazed clay pots, the food carries the true soul of the island.&rdquo;
            </h2>
            <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-sans font-light">
              We source yellowfin tuna directly from local artisanal fishermen, pick wild curry leaves and lemongrass from our own botanical gardens, and use authentic small-grower Ceylon cinnamon.
            </p>
          </div>
        </div>
      </div>

      {/* Dining Venues Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {diningVenues.map((venue, idx) => {
          const isEven = idx % 2 === 1;
          return (
            <div
              key={venue.id}
              className={`bg-white rounded-sm border border-gray-200 shadow-xs overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center`}
            >
              {/* Image Col */}
              <div className={`lg:col-span-6 relative aspect-[16/11] ${isEven ? 'lg:order-2' : ''}`}>
                <Image
                  src={venue.mainImage}
                  alt={venue.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Text Col */}
              <div className={`lg:col-span-6 p-8 sm:p-10 lg:p-12 ${isEven ? 'lg:order-1' : ''}`}>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#9A6045] font-semibold block mb-1">
                  {venue.cuisineType}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#0E4658] font-normal mb-3">
                  {venue.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#13262C]/75 font-sans leading-relaxed mb-6">
                  {venue.description}
                </p>

                {/* Operating details */}
                <div className="p-4 bg-gray-50 rounded-sm text-xs text-[#13262C]/80 space-y-2 mb-6 border border-gray-200">
                  <div className="flex items-center gap-2 text-[#0E4658] font-medium">
                    <Clock className="w-4 h-4 text-[#9A6045]" />
                    <span>{venue.hours}</span>
                  </div>
                  <div className="text-[11px] text-[#13262C]/60">
                    Setting: {venue.atmosphere}
                  </div>
                </div>

                {/* Signature Dishes */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#0E4658] mb-2.5">
                    Signature Culinary Highlights:
                  </h4>
                  <div className="space-y-1.5">
                    {venue.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#13262C]/75">
                        <Check className="w-3.5 h-3.5 text-[#4D7057] flex-shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dining Inquiries CTA */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 text-center">
        <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
          <h3 className="font-serif text-2xl text-[#0E4658] font-normal mb-2">
            Private Beach Dinners & Cooking Masterclasses
          </h3>
          <p className="text-xs sm:text-sm text-[#13262C]/75 max-w-xl mx-auto mb-6">
            We curate intimate candlelit dining on the beach, private hopper breakfasts in your villa garden, and clay pot cooking classes with our executive chef.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#0E4658] hover:bg-[#083342] text-white text-xs uppercase tracking-[0.18em] font-medium rounded-sm transition-colors shadow-xs"
          >
            <span>Inquire for Dining Experience</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#B9965A]" />
          </Link>
        </div>
      </div>
    </div>
  );
}
