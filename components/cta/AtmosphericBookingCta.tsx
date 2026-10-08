'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Calendar, Sparkles, Check, Users } from 'lucide-react';
import { KayaLogo, WaveDivider } from '../svg/CeylonDecorations';

export function AtmosphericBookingCta() {
  const [checkIn, setCheckIn] = useState(() => {
    const today = new Date();
    today.setDate(today.getDate() + 7);
    return today.toISOString().split('T')[0];
  });
  const [checkOut, setCheckOut] = useState(() => {
    const today = new Date();
    today.setDate(today.getDate() + 10);
    return today.toISOString().split('T')[0];
  });
  const [guests, setGuests] = useState('2');
  const [selectedSuite, setSelectedSuite] = useState('ocean-canopy-villa');

  return (
    <section id="booking" className="relative py-28 sm:py-40 bg-[#183A2E] text-white overflow-hidden">
      {/* Background Atmospheric High-Res Imagery */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=2200&q=85"
          alt="Kaya Ceylon peaceful twilight sanctuary"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#183A2E] via-[#183A2E]/60 to-[#183A2E]/80" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Logo Mark */}
        <KayaLogo className="w-10 h-10 text-[#B79B63] mb-6" />

        <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#E9DDC8] mb-3 block">
          RESERVATIONS &amp; ENQUIRIES
        </span>

        {/* Heading */}
        <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light text-white leading-tight tracking-tight max-w-2xl">
          &ldquo;Stay somewhere{' '}
          <span className="italic font-serif font-normal text-[#B79B63]">
            unforgettable.&rdquo;
          </span>
        </h2>

        <div className="my-6 w-32">
          <WaveDivider className="w-full h-2 text-[#B79B63]" />
        </div>

        <p className="text-sm sm:text-base text-gray-200 font-sans font-light max-w-lg leading-relaxed mb-10">
          Direct bookings receive guaranteed best rates, daily organic garden breakfast, and complimentary private airport transfer on 3+ night stays.
        </p>

        {/* Interactive Reservation Card */}
        <div className="w-full max-w-2xl bg-[#F7F3EA] text-[#183A2E] rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#E9DDC8]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = `/booking?room=${selectedSuite}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`;
            }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left"
          >
            {/* Check In */}
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1">
                Arrival
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full bg-white border border-[#E9DDC8] rounded-xl px-3 py-2.5 text-xs text-[#183A2E] focus:outline-none focus:ring-1 focus:ring-[#B79B63]"
                required
              />
            </div>

            {/* Check Out */}
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1">
                Departure
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full bg-white border border-[#E9DDC8] rounded-xl px-3 py-2.5 text-xs text-[#183A2E] focus:outline-none focus:ring-1 focus:ring-[#B79B63]"
                required
              />
            </div>

            {/* Guests */}
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1">
                Guests
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full bg-white border border-[#E9DDC8] rounded-xl px-3 py-2.5 text-xs text-[#183A2E] focus:outline-none focus:ring-1 focus:ring-[#B79B63]"
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
              </select>
            </div>

            {/* Submit CTA */}
            <div className="sm:col-span-3 mt-2">
              <button
                type="submit"
                className="w-full py-4 bg-[#183A2E] hover:bg-[#242522] text-[#F7F3EA] text-xs uppercase tracking-[0.24em] font-bold rounded-xl transition-all duration-300 shadow-md flex items-center justify-center gap-2"
              >
                <span>BOOK YOUR STAY</span>
                <ArrowRight className="w-4 h-4 text-[#B79B63]" />
              </button>
            </div>
          </form>
        </div>

      </div>
    </section>
  );
}
