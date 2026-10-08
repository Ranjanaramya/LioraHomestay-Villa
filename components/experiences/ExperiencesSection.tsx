'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock, Sparkles } from 'lucide-react';
import { ExperienceItem } from '@/lib/sample-data';
import { CrestDivider, ThemaCollectionEmblem, EcoLeaf } from '../svg';

interface ExperiencesSectionProps {
  experiences: ExperienceItem[];
}

export function ExperiencesSection({ experiences }: ExperiencesSectionProps) {
  return (
    <section className="py-20 sm:py-28 bg-white border-b border-[#C5A880]/20" id="experiences">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#163022]/10 text-[#163022] mb-3 border border-[#C5A880]/30">
              <ThemaCollectionEmblem className="w-4 h-4 text-[#C5A880]" />
              <span className="text-[11px] uppercase tracking-[0.25em] font-bold">Thematic Curations</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#163022] font-normal leading-tight">
              Curated Sri Lankan{' '}
              <span className="text-thema-gold-gradient italic font-serif font-medium">
                Adventures
              </span>
            </h2>
          </div>

          <div className="mt-6 md:mt-0">
            <Link
              href="/experiences"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#FBF9F5] hover:bg-[#F4EFE6] text-[#163022] border border-[#C5A880]/40 rounded-full text-xs uppercase tracking-[0.18em] font-bold transition-all shadow-xs group"
            >
              <span>Explore All Curations</span>
              <ArrowRight className="w-4 h-4 text-[#C5A880] group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Experiences Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.slice(0, 3).map((exp) => (
            <div
              key={exp.id}
              className="group bg-[#FBF9F5] rounded-3xl overflow-hidden border border-[#C5A880]/30 shadow-[0_4px_20px_rgba(22,48,34,0.04)] hover:shadow-2xl transition-all duration-500 flex flex-col justify-between hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#163022]">
                <Image
                  src={exp.mainImage}
                  alt={exp.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3.5 left-3.5 bg-[#163022]/90 backdrop-blur-md text-[#E6D5B8] px-3.5 py-1 rounded-full text-[10px] uppercase tracking-[0.18em] font-bold border border-[#C5A880]/40 shadow-sm">
                  {exp.category}
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#A8875A] font-medium mb-2 font-sans">
                    <Clock className="w-3.5 h-3.5 text-[#C5A880]" />
                    <span>{exp.duration}</span>
                  </div>

                  <h3 className="font-serif text-2xl text-[#163022] font-semibold leading-snug group-hover:text-[#A8875A] transition-colors">
                    {exp.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm text-[#1A2E22]/75 font-sans leading-relaxed line-clamp-3">
                    {exp.description}
                  </p>
                </div>

                {/* Footer Action */}
                <div className="mt-6 pt-4 border-t border-gray-200/60 flex items-center justify-between">
                  <span className="text-[11px] text-[#163022]/60 font-sans font-medium">
                    {exp.suitableFor}
                  </span>
                  <Link
                    href="/experiences"
                    className="text-xs uppercase tracking-[0.16em] text-[#163022] hover:text-[#A8875A] font-bold flex items-center gap-1 group/btn"
                  >
                    <span>Discover</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform text-[#C5A880]" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
