'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Compass, MapPin, Car, Plane } from 'lucide-react';
import { CrestDivider, ThemaCollectionEmblem, EcoLeaf } from '../svg';

export function ExploreSriLankaSection() {
  const regions = [
    {
      title: 'Cultural Triangle & Sigiriya',
      tag: 'Aliya Resort & Spa',
      description: 'Ancient 5th-century Rock Fortress, elephant gathering corridors, and UNESCO Dambulla cave temples.',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=85',
    },
    {
      title: 'Untamed Gal Oya National Park',
      tag: 'Wild Glamping',
      description: 'Boat safaris with swimming wild elephants, pristine lakes, and sacred Vedda indigenous medicine trails.',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=85',
    },
    {
      title: 'Passekudah Bay Coral Reefs',
      tag: 'Maalu Maalu Resort',
      description: 'Calm turquoise barrier reef waters, traditional catamaran sailing, and fresh seafood barbecue under the stars.',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=85',
    },
    {
      title: 'Kandy & Highland Tea Country',
      tag: 'Mountbatten Manor',
      description: 'Mist-veiled colonial tea plantations, Temple of the Tooth, and royal botanical spice sanctuaries.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=85',
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-white overflow-hidden border-b border-[#C5A880]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#163022]/10 text-[#163022] mb-4 border border-[#C5A880]/30">
            <ThemaCollectionEmblem className="w-4 h-4 text-[#C5A880]" />
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-bold">
              Island-Wide Destinations
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#163022] font-normal tracking-tight">
            Explore the Diverse Soul of <span className="text-thema-gold-gradient italic font-serif font-medium">Sri Lanka</span>
          </h2>

          <div className="my-4">
            <CrestDivider className="w-72 h-6 text-[#C5A880]" />
          </div>

          <p className="text-sm sm:text-base text-[#1A2E22]/80 font-sans font-light leading-relaxed">
            From the misty central highlands and ancient royal kingdoms to untamed national parks and serene coastal bays across Sri Lanka.
          </p>
        </div>

        {/* Region Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {regions.map((region, idx) => (
            <div
              key={idx}
              className="group bg-[#FBF9F5] rounded-3xl overflow-hidden border border-[#C5A880]/30 shadow-[0_4px_16px_rgba(22,48,34,0.04)] hover:shadow-2xl transition-all duration-500 flex flex-col justify-between hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#163022]">
                <Image
                  src={region.image}
                  alt={region.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2318]/70 via-transparent to-transparent" />
                
                {/* Tag Badge */}
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold text-[#163022] border border-[#C5A880]/40">
                  {region.tag}
                </div>

                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white text-xs font-medium">
                  <MapPin className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>Sri Lanka Sanctuary</span>
                </div>
              </div>

              <div className="p-5 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="font-serif text-lg text-[#163022] font-semibold mb-1.5 group-hover:text-[#A8875A] transition-colors">
                    {region.title}
                  </h3>
                  <p className="text-xs text-[#1A2E22]/75 font-sans leading-relaxed">
                    {region.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-200/60 flex items-center justify-between">
                  <Link
                    href="/experiences"
                    className="text-xs uppercase tracking-[0.16em] text-[#163022] hover:text-[#A8875A] font-bold flex items-center gap-1.5 group/link"
                  >
                    <span>View Sanctuaries</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform text-[#C5A880]" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Travel Concierge Card */}
        <div className="mt-12 bg-[#FBF9F5] rounded-3xl p-6 sm:p-8 border border-[#C5A880]/30 shadow-xs grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white border border-[#C5A880]/30 text-[#163022] flex items-center justify-center shrink-0">
              <Car className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-base text-[#163022] font-semibold">Chauffeur Guided Fleet</h4>
              <p className="text-xs text-gray-500 font-sans">Private air-conditioned SUVs &amp; naturalists</p>
            </div>
          </div>

          <div className="flex items-center gap-3 border-y md:border-y-0 md:border-x border-[#C5A880]/20 py-4 md:py-0 md:px-6">
            <div className="w-12 h-12 rounded-2xl bg-white border border-[#C5A880]/30 text-[#2D5A43] flex items-center justify-center shrink-0">
              <Plane className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-base text-[#163022] font-semibold">Scenic Floatplane &amp; Helipad</h4>
              <p className="text-xs text-gray-500 font-sans">Fast connections across all eco-resorts</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white border border-[#C5A880]/30 text-[#A8875A] flex items-center justify-center shrink-0">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-base text-[#163022] font-semibold">Bespoke Multi-Resort Itineraries</h4>
              <p className="text-xs text-gray-500 font-sans">Seamless round-island circuits coordinated</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
