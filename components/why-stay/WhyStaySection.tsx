'use client';

import React from 'react';
import { BedDouble, HeartHandshake, Compass, UtensilsCrossed, Trees, ShieldCheck, Sun, Sparkles } from 'lucide-react';
import { CrestDivider, ThemaCollectionEmblem, EcoLeaf, AyurvedaLotus } from '../svg';

export function WhyStaySection() {
  const features = [
    {
      icon: EcoLeaf,
      title: 'EarthCheck Certified Eco-Hospitality',
      description: 'Pioneering zero-plastic operations, 100% solar-assisted energy, rainwater harvesting, and organic compost cycles across all our properties.',
    },
    {
      icon: HeartHandshake,
      title: 'Authentic Sri Lankan Living',
      description: 'The genuine, heartfelt warmth of native hospitality where each guest is embraced into the soul and traditions of Sri Lanka.',
    },
    {
      icon: Compass,
      title: 'Thematic Architectural Storytelling',
      description: 'Every resort is custom-designed around a singular cultural theme: ancient elephant corridors, colonial tea heritage, or traditional fishing wadiyas.',
    },
    {
      icon: UtensilsCrossed,
      title: 'Ahaara Farm-to-Table Dining',
      description: 'Organic heirloom rice, clay pot woodfire cooking, fresh ocean catch, and herbs gathered straight from our on-property botanical gardens.',
    },
    {
      icon: AyurvedaLotus,
      title: 'Ayurveda & Holistic Well-Being',
      description: 'Resident Ayurvedic physicians, customized herbal remedies, sunrise yoga shalas, and therapeutic sound baths for complete rejuvenation.',
    },
    {
      icon: ShieldCheck,
      title: 'Community Empowerment & Wildlife Care',
      description: 'Direct employment for local artisans, preservation of indigenous Vedda trails, and active wildlife conservation across Sri Lanka.',
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-white border-b border-[#C5A880]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#163022]/10 text-[#163022] mb-4 border border-[#C5A880]/30">
            <ThemaCollectionEmblem className="w-4 h-4 text-[#C5A880]" />
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-bold">
              The Thema Commitment
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#163022] font-normal tracking-tight">
            Why Choose <span className="text-thema-gold-gradient italic font-serif font-medium">Thema Collection</span>
          </h2>

          <div className="my-4">
            <CrestDivider className="w-72 h-6 text-[#C5A880]" />
          </div>

          <p className="text-sm sm:text-base text-[#1A2E22]/80 font-sans font-light max-w-xl mx-auto leading-relaxed">
            A celebrated collection of eco-luxury resorts and heritage bungalows that celebrate the soul, ecology, and heritage of Sri Lanka.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-8 bg-[#FBF9F5] rounded-3xl border border-[#C5A880]/30 shadow-[0_4px_16px_rgba(22,48,34,0.04)] hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white border border-[#C5A880]/30 flex items-center justify-center text-[#163022] mb-6 shadow-xs">
                    <Icon className="w-6 h-6 text-[#2D5A43]" />
                  </div>
                  <h3 className="font-serif text-xl text-[#163022] font-semibold mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#1A2E22]/80 font-sans leading-relaxed">
                    {item.description}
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
