'use client';

import React from 'react';
import { Star, ShieldCheck, Award, Quote, Sparkles } from 'lucide-react';
import { guestReviews, sanithuInfo } from '@/lib/sanithu-data';

export function SanithuReviews() {
  return (
    <section className="py-20 sm:py-28 bg-[#F5EFE1] text-[#1E3A45] border-b border-[#E6DEC8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Rating Hero Badge */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E6DEC8] shadow-sm mb-4">
            <div className="flex items-center text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-xs font-bold text-[#0E4D64] uppercase tracking-wider">
              {sanithuInfo.rating} / 10 · {sanithuInfo.ratingText} ({sanithuInfo.reviewsCount} Reviews)
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0E4D64]">
            Loved by <span className="italic font-normal text-[#C5A059]">Travelers</span>
          </h2>
          <p className="mt-3 text-sm text-[#243E48]/80 font-sans">
            Read verified feedback from guests who experienced our garden sanctuary and Sri Lankan breakfast.
          </p>
        </div>

        {/* Reviews Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {guestReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#FAF6EE] rounded-3xl p-6 sm:p-7 border border-[#E6DEC8] shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs font-bold font-mono bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">
                    {rev.rating}/10
                  </span>
                </div>

                <h3 className="font-serif text-lg font-bold text-[#0E4D64] mb-2">
                  &ldquo;{rev.title}&rdquo;
                </h3>

                <p className="text-xs sm:text-sm text-[#243E48]/80 font-sans leading-relaxed">
                  {rev.text}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E6DEC8]/80 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-[#0E4D64] block">{rev.name}</span>
                  <span className="text-gray-500">{rev.country} · {rev.stayType}</span>
                </div>
                <span className="text-gray-400 text-[11px]">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
