'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight, Compass, Sparkles, Filter } from 'lucide-react';
import { RoomItem } from '@/lib/sample-data';
import { RoomCard } from './RoomCard';
import { CrestDivider, ThemaCollectionEmblem } from '../svg';

interface TheVillaRoomsProps {
  rooms: RoomItem[];
}

export function TheVillaRooms({ rooms }: TheVillaRoomsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = useMemo(() => {
    return [
      { id: 'all', label: 'All Sanctuary Suites' },
      { id: 'canopy', label: 'Four-Poster Canopy' },
      { id: 'garden', label: 'Garden & Pool Suites' },
      { id: 'oceanfront', label: 'Oceanfront Pavilions' },
      { id: 'heritage', label: 'Heritage Manor Chalets' },
    ];
  }, []);

  const filteredRooms = useMemo(() => {
    if (selectedCategory === 'all') return rooms;
    if (selectedCategory === 'canopy') {
      return rooms.filter((r) => r.category.toLowerCase().includes('canopy') || r.name.toLowerCase().includes('canopy'));
    }
    if (selectedCategory === 'garden') {
      return rooms.filter((r) => r.category.toLowerCase().includes('garden') || r.category.toLowerCase().includes('pool') || r.category.toLowerCase().includes('courtyard'));
    }
    if (selectedCategory === 'oceanfront') {
      return rooms.filter((r) => r.category.toLowerCase().includes('ocean') || r.category.toLowerCase().includes('pavilion'));
    }
    if (selectedCategory === 'heritage') {
      return rooms.filter((r) => r.category.toLowerCase().includes('heritage') || r.category.toLowerCase().includes('chalet') || r.category.toLowerCase().includes('manor') || r.category.toLowerCase().includes('villa'));
    }
    return rooms;
  }, [rooms, selectedCategory]);

  return (
    <section id="rooms" className="py-20 sm:py-28 bg-white border-b border-[#C5A880]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#163022]/10 text-[#163022] mb-4 border border-[#C5A880]/30">
            <ThemaCollectionEmblem className="w-4 h-4 text-[#C5A880]" />
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-bold">
              The Villa &amp; Sanctuary Suites
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#163022] font-normal tracking-tight">
            Curated Living Spaces <span className="text-thema-gold-gradient italic font-serif font-medium">&amp; Private Chalets</span>
          </h2>

          <div className="my-4">
            <CrestDivider className="w-72 h-6 text-[#C5A880]" />
          </div>

          <p className="text-sm sm:text-base text-[#1A2E22]/80 font-sans font-light leading-relaxed">
            Every suite is crafted with native Ceylon teak, soaring wood ceilings, open garden verandahs, and handcrafted four-poster canopy beds draped in natural linen.
          </p>

          {/* Category Filter Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 p-1.5 bg-[#FBF9F5] rounded-full border border-[#C5A880]/30 shadow-xs">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs uppercase tracking-[0.14em] font-bold transition-all duration-300 ${
                  selectedCategory === cat.id
                    ? 'bg-[#163022] text-[#E6D5B8] shadow-md'
                    : 'text-[#163022]/75 hover:text-[#163022] hover:bg-[#F4EFE6]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/rooms"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#FBF9F5] hover:bg-[#F4EFE6] text-[#163022] border border-[#C5A880]/50 text-xs uppercase tracking-[0.18em] font-bold rounded-full transition-all duration-200 shadow-xs hover:shadow-md"
          >
            <span>View All {rooms.length} Suites &amp; Floor Plans</span>
            <ArrowRight className="w-4 h-4 text-[#C5A880]" />
          </Link>

          <Link
            href="/booking"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#163022] hover:bg-[#0F2318] text-[#E6D5B8] text-xs uppercase tracking-[0.18em] font-bold rounded-full shadow-md hover:shadow-lg transition-all duration-200"
          >
            <Compass className="w-4 h-4 text-[#C5A880]" />
            <span>Check Real-Time Availability</span>
          </Link>
        </div>

      </div>
    </section>
  );
}
