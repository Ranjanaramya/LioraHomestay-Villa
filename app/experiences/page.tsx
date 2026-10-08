import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Clock, Users, Check, ArrowRight } from 'lucide-react';
import { getExperiences } from '@/lib/sanity';
import { WaveUnderline, SunAccent } from '@/components/svg';

export const metadata: Metadata = {
  title: 'Local Experiences & Bespoke Island Excursions | Aura Ceylon',
  description: 'Immerse yourself in authentic Sri Lanka: artisanal white tea harvest, Galle Fort heritage walks, clay pot cooking classes, and ethical whale safaris.',
};

export default async function ExperiencesPage() {
  const experiences = await getExperiences();

  return (
    <div className="pt-28 pb-24 bg-white min-h-screen">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <div className="inline-flex items-center gap-2 text-[#9A6045] mb-3">
          <SunAccent className="w-5 h-5 text-[#B9965A]" />
          <span className="text-xs uppercase tracking-[0.25em] font-semibold">Bespoke Island Discovery</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#0E4658] font-normal leading-tight">
          Experience More Than a{' '}
          <span className="relative inline-block text-[#0E4658]">
            Stay
            <WaveUnderline className="absolute -bottom-2 left-0 w-full h-3 text-[#B9965A]" />
          </span>
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#13262C]/75 font-light font-sans max-w-2xl mx-auto leading-relaxed">
          Curated excursions guided by local naturalists, historians, and artisans to connect you with the authentic culture and biodiversity of Sri Lanka.
        </p>
      </div>

      {/* Experiences Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="bg-white rounded-sm overflow-hidden border border-gray-200 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                <Image
                  src={exp.mainImage}
                  alt={exp.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-[#0E4658]/90 backdrop-blur-xs text-white px-3 py-1 rounded-sm text-[10px] uppercase tracking-[0.18em] font-medium">
                  {exp.category}
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center gap-3 text-[11px] text-[#9A6045] font-medium mb-2">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {exp.duration}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      <span>{exp.suitableFor.split(',')[0]}</span>
                    </span>
                  </div>

                  <h2 className="font-serif text-xl text-[#13262C] font-normal leading-snug mb-3">
                    {exp.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-[#13262C]/75 font-sans leading-relaxed mb-4">
                    {exp.description}
                  </p>

                  {/* Highlights list */}
                  <div className="space-y-1.5 pt-3 border-t border-gray-100">
                    {exp.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-[#13262C]/75">
                        <Check className="w-3.5 h-3.5 text-[#4D7057] flex-shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action */}
                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-[11px] text-[#13262C]/60">
                    Private concierge guidance
                  </span>
                  <Link
                    href={`/contact?subject=${encodeURIComponent(`Experience Enquiry: ${exp.title}`)}`}
                    className="px-4 py-2 bg-[#0E4658] hover:bg-[#083342] text-white text-xs uppercase tracking-[0.16em] font-medium rounded-sm transition-colors flex items-center gap-1 shadow-xs"
                  >
                    <span>Enquire</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
