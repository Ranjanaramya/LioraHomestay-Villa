'use client';

import React from 'react';
import { Waves, Sparkles, Utensils, HeartHandshake, Sun, Check, Trees } from 'lucide-react';
import { CrestDivider, ThemaCollectionEmblem, EcoLeaf, AyurvedaLotus } from '../svg';

export function AmenitiesBento() {
  const amenities = [
    {
      title: 'Iconic Sigiriya View Rim-Flow Pool',
      subtitle: 'Aliya Resort & Spa',
      description: 'Zero-edge 30m freshwater pool overlooking the ancient Sigiriya Rock Fortress with poolside tea service and fresh king coconut bar.',
      icon: Waves,
      bgColor: 'bg-white',
      borderColor: 'border-[#C5A880]/30',
      iconBg: 'bg-[#EBF5FB]',
      iconColor: 'text-[#1B4F72]',
      features: ['Sigiriya Rock panorama', 'Handwoven daybeds', 'Sunset mocktail lounge'],
      span: 'lg:col-span-8',
    },
    {
      title: 'Ayurvie Traditional Ayurveda',
      subtitle: 'Weligama & Sigiriya',
      description: 'Holistic healing using organic Ceylon herbal oils, customized dosha consultations, and authentic Panchakarma rejuvenation.',
      icon: AyurvedaLotus,
      bgColor: 'bg-[#FBF9F5]',
      borderColor: 'border-[#C5A880]/30',
      iconBg: 'bg-[#EAF2EC]',
      iconColor: 'text-[#163022]',
      features: ['Resident Ayurvedic physicians', 'Herbal steam therapy', 'Panchakarma detox'],
      span: 'lg:col-span-4',
    },
    {
      title: 'Organic Farm-to-Table Ahaara',
      subtitle: 'Paddy & Spice Gardens',
      description: 'Open-air village dining celebrating organic rice paddy harvests, clay pot curries, and live hopper cooking demonstrations.',
      icon: Utensils,
      bgColor: 'bg-[#FBF9F5]',
      borderColor: 'border-[#C5A880]/30',
      iconBg: 'bg-[#FEF9E7]',
      iconColor: 'text-[#7D6608]',
      features: ['Organic paddy rice harvest', 'Native spice masterclass', 'Beachfront seafood grill'],
      span: 'lg:col-span-4',
    },
    {
      title: 'Off-Grid Eco Glamping Sanctuary',
      subtitle: 'Wild Glamping Gal Oya',
      description: '100% solar-powered luxury safari tents nestled in untouched wilderness with starlit campfire dining and wildlife naturalists.',
      icon: Trees,
      bgColor: 'bg-white',
      borderColor: 'border-[#C5A880]/30',
      iconBg: 'bg-[#EAF2EC]',
      iconColor: 'text-[#2D5A43]',
      features: ['100% solar powered', 'Elephant boat safari', 'Vedda forest heritage trail'],
      span: 'lg:col-span-4',
    },
    {
      title: 'Sunrise Yoga & Sound Meditation',
      subtitle: 'Ocean & Garden Shalas',
      description: 'Open-sided teak pavilions surrounded by tropical greenery for morning Hatha yoga, mindfulness breathwork, and evening sound baths.',
      icon: Sun,
      bgColor: 'bg-[#FBF9F5]',
      borderColor: 'border-[#C5A880]/30',
      iconBg: 'bg-[#FEF9E7]',
      iconColor: 'text-[#C5A880]',
      features: ['Daily complimentary yoga', 'Tibetan singing bowl sessions', 'Organic herbal infusions'],
      span: 'lg:col-span-4',
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-white border-b border-[#C5A880]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#163022]/10 text-[#163022] mb-4 border border-[#C5A880]/30">
            <EcoLeaf className="w-4 h-4 text-[#2D5A43]" />
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-bold">
              Sustainable Luxury Amenities
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#163022] font-normal tracking-tight">
            Curated Living <span className="text-thema-gold-gradient italic font-serif font-medium">&amp; Holistic Wellness</span>
          </h2>

          <div className="my-4">
            <CrestDivider className="w-72 h-6 text-[#C5A880]" />
          </div>

          <p className="text-sm sm:text-base text-[#1A2E22]/80 font-sans font-light leading-relaxed">
            Every detail across Thema Collection is designed to nurture wellbeing, honoring ancient Sri Lankan traditions and regenerative eco-practices.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {amenities.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className={`${item.span} ${item.bgColor} ${item.borderColor} border rounded-3xl p-7 sm:p-8 flex flex-col justify-between shadow-[0_4px_20px_rgba(22,48,34,0.04)] hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className={`w-12 h-12 rounded-2xl ${item.iconBg} ${item.iconColor} flex items-center justify-center shadow-xs border border-[#C5A880]/20`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#163022] bg-white/90 px-3.5 py-1 rounded-full border border-[#C5A880]/30 shadow-xs">
                      {item.subtitle}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl text-[#163022] font-semibold mb-2.5">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#1A2E22]/80 font-sans leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-gray-100 flex flex-wrap gap-x-4 gap-y-2">
                  {item.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-1.5 text-xs text-[#163022] font-semibold">
                      <Check className="w-3.5 h-3.5 text-[#2D5A43] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
