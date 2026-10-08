'use client';

import React from 'react';
import { Star, ShieldCheck, Quote, Award } from 'lucide-react';
import { CrestDivider, ThemaCollectionEmblem, EcoLeaf, GoldStarOrnament } from '../svg';

export function ReviewsSection() {
  const categoryScores = [
    { label: 'Staff & Genuine Hospitality', score: 9.9, width: '99%' },
    { label: 'Eco-Sustainability & Nature', score: 9.8, width: '98%' },
    { label: 'Scenic Locations & Views', score: 9.7, width: '97%' },
    { label: 'Suite Comfort & Serenity', score: 9.6, width: '96%' },
    { label: 'Organic Gastronomy & Tea', score: 9.5, width: '95%' },
    { label: 'Ayurveda & Wellness', score: 9.4, width: '94%' },
  ];

  const testimonials = [
    {
      name: 'Charlotte & Edward Vance',
      country: 'United Kingdom 🇬🇧',
      resort: 'Aliya Resort & Spa (Sigiriya)',
      stayDate: 'February 2026',
      rating: '10/10 Exceptional',
      title: 'Watching sunrise over Sigiriya Rock from the infinity pool',
      comment: 'From the private paddy chalets to the swimming pool looking out at Sigiriya Rock, Thema Collection delivered an authentic and deeply sustainable luxury stay. The authentic clay pot dining and herbal therapies were highlights.',
    },
    {
      name: 'Julian Sommer',
      country: 'Zurich, Switzerland 🇨🇭',
      resort: 'Wild Glamping Gal Oya',
      stayDate: 'January 2026',
      rating: '9.9/10 Superb',
      title: 'Swimming elephants and 100% solar off-grid luxury',
      comment: 'An awe-inspiring safari experience. We took the boat safari on Senanayake Samudraya and witnessed swimming wild elephants. The luxury tented lodges, candlelit forest dinners, and Vedda guides were exceptional.',
    },
    {
      name: 'Elena Rostova & David Chen',
      country: 'Melbourne, Australia 🇦🇺',
      resort: 'Mountbatten Bungalow (Kandy)',
      stayDate: 'March 2026',
      rating: '10/10 Exceptional',
      title: 'Colonial tea heritage with world-class butler service',
      comment: 'Stepping into Lord Mountbatten’s historic manor surrounded by mist-covered tea gardens was like traveling back in time with modern five-star comfort. Afternoon high tea on the garden lawn was pure bliss.',
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-white border-b border-[#C5A880]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#163022]/10 text-[#163022] mb-4 border border-[#C5A880]/30">
            <ThemaCollectionEmblem className="w-4 h-4 text-[#C5A880]" />
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-bold">
              Guest Testimonials &amp; Accolades
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#163022] font-normal tracking-tight">
            Loved By <span className="text-thema-gold-gradient italic font-serif font-medium">Discerning Travelers</span>
          </h2>

          <div className="my-4">
            <CrestDivider className="w-72 h-6 text-[#C5A880]" />
          </div>

          <p className="text-sm sm:text-base text-[#1A2E22]/80 font-sans font-light leading-relaxed">
            Rated 9.5 / 10 Superb across more than 1,200 verified guest reviews on TripAdvisor, Booking.com, and EarthCheck sustainability audits.
          </p>
        </div>

        {/* Rating Breakdown Bento Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#FBF9F5] rounded-3xl p-8 sm:p-10 border border-[#C5A880]/30 shadow-[0_4px_20px_rgba(22,48,34,0.04)] mb-14">
          
          {/* Overall Score Badge */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left justify-center lg:border-r lg:border-[#C5A880]/25 lg:pr-8">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-4xl sm:text-5xl font-serif font-bold text-[#163022] tracking-tight">9.5</span>
              <div className="flex flex-col text-left">
                <span className="text-sm uppercase tracking-wider font-bold text-[#163022]">Superb</span>
                <span className="text-xs text-gray-500 font-sans">Verified Direct Reviews</span>
              </div>
            </div>

            <div className="flex items-center gap-1 text-[#C5A880] my-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>

            <p className="text-xs text-[#1A2E22]/80 font-sans mt-1">
              Based on <strong className="font-bold text-[#163022]">1,240+ verified stays</strong> across Thema Collection properties.
            </p>

            <div className="mt-4 flex items-center gap-1.5 text-xs text-[#2D5A43] font-bold bg-[#EAF2EC] px-3.5 py-1.5 rounded-full border border-[#2D5A43]/30">
              <Award className="w-4 h-4 text-[#2D5A43]" />
              <span>TripAdvisor Travelers’ Choice Best of the Best 2026</span>
            </div>
          </div>

          {/* Detailed Category Bars */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
            {categoryScores.map((cat, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs font-sans font-semibold text-[#163022]">
                  <span>{cat.label}</span>
                  <span className="font-bold text-[#A8875A]">{cat.score}</span>
                </div>
                <div className="w-full h-2.5 bg-white rounded-full overflow-hidden border border-[#C5A880]/30">
                  <div
                    className="h-full bg-gradient-to-r from-[#163022] via-[#C5A880] to-[#E6D5B8] rounded-full"
                    style={{ width: cat.width }}
                  />
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-[#FBF9F5] rounded-3xl p-7 border border-[#C5A880]/30 shadow-[0_4px_16px_rgba(22,48,34,0.04)] hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-[#C5A880]">
                    <GoldStarOrnament className="w-3.5 h-3.5 text-[#C5A880]" />
                    <span className="text-xs font-bold text-[#163022]">{t.rating}</span>
                  </div>
                  <Quote className="w-6 h-6 text-[#C5A880]/40" />
                </div>

                <h3 className="font-serif text-base font-semibold text-[#163022] mb-2 leading-snug">
                  &ldquo;{t.title}&rdquo;
                </h3>

                <p className="text-xs sm:text-sm text-[#1A2E22]/80 font-sans leading-relaxed">
                  {t.comment}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-200/60 flex flex-col">
                <span className="font-serif text-sm font-bold text-[#163022]">{t.name}</span>
                <div className="flex items-center gap-1.5 text-[11px] text-gray-500 font-sans mt-0.5">
                  <span>{t.country}</span>
                  <span>·</span>
                  <span className="text-[#A8875A] font-semibold">{t.resort}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
