import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Leaf, Shield, Heart } from 'lucide-react';
import { WaveUnderline, LeafAccent } from '@/components/svg';

export const metadata: Metadata = {
  title: 'Our Story & Architectural Ethos | Aura Ceylon',
  description: 'Learn about Aura Ceylon’s commitment to authentic Sri Lankan hospitality, tropical modernism architecture, and sustainable community living.',
};

export default function AboutPage() {
  return (
    <div className="pt-28 pb-24 bg-white min-h-screen">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <div className="inline-flex items-center gap-2 text-[#9A6045] mb-3">
          <LeafAccent className="w-4 h-4 text-[#4D7057]" />
          <span className="text-xs uppercase tracking-[0.25em] font-semibold">Our Story</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#0E4658] font-normal leading-tight">
          A Sanctuary Made for{' '}
          <span className="relative inline-block text-[#0E4658]">
            Slow Living
            <WaveUnderline className="absolute -bottom-2 left-0 w-full h-3 text-[#B9965A]" />
          </span>
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#13262C]/75 font-light font-sans max-w-2xl mx-auto leading-relaxed">
          Rooted in the lush natural landscapes of Sri Lanka, Aura Ceylon was created as a peaceful haven where architectural elegance harmonizes with the island&apos;s botanical bounty.
        </p>
      </div>

      {/* Main Story Two Column */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative aspect-[4/3] rounded-sm overflow-hidden bg-gray-100 shadow-xl border-4 border-gray-50">
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
              alt="Aura Ceylon tropical courtyard"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-3xl text-[#0E4658] font-normal">
              The Philosophy of Ayubowan
            </h2>
            <div className="space-y-4 text-xs sm:text-sm text-[#13262C]/80 font-sans leading-relaxed">
              <p>
                In the traditional Sinhala greeting &ldquo;Ayubowan&rdquo;, one wishes another long life, health, and profound peace. At Aura Ceylon, this philosophy forms the bedrock of our hospitality.
              </p>
              <p>
                Every element of the retreat is deliberate—from the natural cross-ventilation designed to minimize mechanical cooling, to the restoration of native flora that welcomes birdlife and butterflies into every courtyard.
              </p>
              <p>
                Whether you are a resident looking for a weekend escape from Colombo or an international traveller journeying across Sri Lanka, you will find an unhurried, heartfelt sanctuary here.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sustainability & Community Pillars */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl text-[#0E4658] font-normal">
            Our Core Commitments
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 bg-gray-50/70 rounded-sm border border-gray-200 shadow-xs">
            <Leaf className="w-8 h-8 text-[#4D7057] mb-4 stroke-[1.5]" />
            <h3 className="font-serif text-xl text-[#0E4658] font-medium mb-2">
              Ecological Stewardship
            </h3>
            <p className="text-xs text-[#13262C]/75 leading-relaxed">
              Rainwater harvesting, solar water heating, zero single-use plastics, and organic waste composting that nourishes our kitchen vegetable gardens.
            </p>
          </div>

          <div className="p-8 bg-gray-50/70 rounded-sm border border-gray-200 shadow-xs">
            <Heart className="w-8 h-8 text-[#9A6045] mb-4 stroke-[1.5]" />
            <h3 className="font-serif text-xl text-[#0E4658] font-medium mb-2">
              Local Artisans & Crafts
            </h3>
            <p className="text-xs text-[#13262C]/75 leading-relaxed">
              All furniture, ceramics, and textiles are commissioned from multi-generational Sri Lankan craftsmen, preserving indigenous carpentry and handloom traditions.
            </p>
          </div>

          <div className="p-8 bg-gray-50/70 rounded-sm border border-gray-200 shadow-xs">
            <Shield className="w-8 h-8 text-[#0E4658] mb-4 stroke-[1.5]" />
            <h3 className="font-serif text-xl text-[#0E4658] font-medium mb-2">
              Generous Hospitality
            </h3>
            <p className="text-xs text-[#13262C]/75 leading-relaxed">
              A 100% locally recruited and nurtured team ensuring authentic cultural guidance and discrete, attentive personal service.
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="p-8 bg-[#0E4658] text-white rounded-sm shadow-xl border border-white/10">
          <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal mb-2">
            Plan Your Stay with Us
          </h3>
          <p className="text-xs sm:text-sm text-gray-200 max-w-lg mx-auto mb-6">
            We invite you to experience the warmth of Sri Lankan coastal living.
          </p>
          <Link
            href="/rooms"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#0E4658] hover:bg-gray-100 text-xs uppercase tracking-[0.18em] font-medium rounded-sm transition-colors shadow-xs"
          >
            <span>Explore Suites & Villas</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
