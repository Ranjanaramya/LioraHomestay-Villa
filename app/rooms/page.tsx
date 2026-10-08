import React from 'react';
import type { Metadata } from 'next';
import { getRooms } from '@/lib/sanity';
import { RoomCard } from '@/components/rooms/RoomCard';
import { WaveUnderline, LeafAccent } from '@/components/svg';
import { BookingBar } from '@/components/booking/BookingBar';

export const metadata: Metadata = {
  title: 'Suites & Villas | Luxury Rooms in Sri Lanka',
  description: 'Explore our collection of five bespoke suites and private pool villas, designed with tropical modernist architecture and ocean views.',
};

export default async function RoomsPage() {
  const rooms = await getRooms();

  return (
    <div className="pt-28 pb-20 bg-white min-h-screen">
      {/* Hero Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <div className="inline-flex items-center gap-2 text-[#9A6045] mb-3">
          <LeafAccent className="w-4 h-4 text-[#4D7057]" />
          <span className="text-xs uppercase tracking-[0.25em] font-semibold">Accommodations</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#0E4658] font-normal leading-tight">
          Suites &{' '}
          <span className="relative inline-block text-[#0E4658]">
            Private Villas
            <WaveUnderline className="absolute -bottom-2 left-0 w-full h-3 text-[#B9965A]" />
          </span>
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#13262C]/75 font-light font-sans max-w-2xl mx-auto leading-relaxed">
          Each residence at Aura Ceylon is framed by tropical greenery, designed for natural cross-ventilation, and appointed with handcrafted teak furniture and artisan Ceylon amenities.
        </p>
      </div>

      {/* Booking Quick Bar */}
      <div className="mb-16">
        <BookingBar />
      </div>

      {/* Rooms Catalog */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <RoomCard key={room.slug} room={room} />
          ))}
        </div>
      </div>
    </div>
  );
}
