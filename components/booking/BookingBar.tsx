'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Users, Home, Search, Loader2, CheckCircle2, AlertCircle, X, ArrowRight, Calendar, Sparkles } from 'lucide-react';
import { checkAvailability, AvailabilityResponse } from '@/lib/api';
import { GoldStarOrnament, BotanicalOliveBranch } from '../svg';

export function BookingBar() {
  const router = useRouter();

  const today = new Date();
  const defaultCheckInDate = new Date(today);
  defaultCheckInDate.setDate(today.getDate() + 7);
  const defaultCheckOutDate = new Date(today);
  defaultCheckOutDate.setDate(today.getDate() + 10);

  const formatDate = (d: Date) => d.toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(formatDate(defaultCheckInDate));
  const [checkOut, setCheckOut] = useState(formatDate(defaultCheckOutDate));
  const [guests, setGuests] = useState('2');
  const [roomSlug, setRoomSlug] = useState('all');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AvailabilityResponse | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!checkIn || !checkOut) {
      setError('Please select both check-in and check-out dates.');
      return;
    }

    if (new Date(checkOut) <= new Date(checkIn)) {
      setError('Check-out date must be after check-in date.');
      return;
    }

    setLoading(true);
    try {
      const data = await checkAvailability({
        checkIn,
        checkOut,
        guests: parseInt(guests, 10),
        roomSlug: roomSlug === 'all' ? undefined : roomSlug,
      });
      setResult(data);
      setModalOpen(true);
    } catch (err: any) {
      setError(err.message || 'Unable to check availability right now.');
    } finally {
      setLoading(false);
    }
  };

  const handleProceedToBooking = (selectedRoomSlug?: string) => {
    const slug = selectedRoomSlug || (roomSlug !== 'all' ? roomSlug : 'the-ocean-pavilion');
    router.push(`/booking?checkIn=${encodeURIComponent(checkIn)}&checkOut=${encodeURIComponent(checkOut)}&guests=${guests}&room=${slug}`);
  };

  return (
    <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-14">
      {/* Floating Card with Bright Sunlit Glass Styling */}
      <div className="bg-white/95 backdrop-blur-2xl rounded-3xl p-5 sm:p-7 shadow-[0_15px_35px_rgba(12,74,96,0.12)] border border-amber-300/80">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-amber-100 hidden sm:flex">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-bold text-[#0C4A60]">
            <BotanicalOliveBranch className="w-4 h-4 text-[#2D6A4F]" />
            <span>Direct Luxury Reservation</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-[#D4AF37]">
            <GoldStarOrnament className="w-3.5 h-3.5" />
            <span className="font-sans font-semibold text-[#0A2E3B]">Guaranteed Inclusions: Ceylon Champagne Breakfast &amp; Spa Welcome Gift</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 items-end">
          {/* Check-In */}
          <div className="space-y-1.5">
            <label className="block text-[11px] uppercase tracking-[0.16em] text-[#0A2E3B] font-bold">
              Check-In Date
            </label>
            <div className="relative">
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                min={formatDate(today)}
                className="w-full bg-[#FFFDF9] border border-amber-200/90 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#0A2E3B] font-medium focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#0C4A60]"
                required
              />
            </div>
          </div>

          {/* Check-Out */}
          <div className="space-y-1.5">
            <label className="block text-[11px] uppercase tracking-[0.16em] text-[#0A2E3B] font-bold">
              Check-Out Date
            </label>
            <div className="relative">
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                min={checkIn || formatDate(today)}
                className="w-full bg-[#FFFDF9] border border-amber-200/90 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#0A2E3B] font-medium focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#0C4A60]"
                required
              />
            </div>
          </div>

          {/* Guests */}
          <div className="space-y-1.5">
            <label className="block text-[11px] uppercase tracking-[0.16em] text-[#0A2E3B] font-bold">
              Guests
            </label>
            <div className="relative">
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full bg-[#FFFDF9] border border-amber-200/90 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#0A2E3B] font-medium focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#0C4A60] appearance-none"
              >
                <option value="1">1 Guest (Solo Traveler)</option>
                <option value="2">2 Guests (Couple / Pair)</option>
                <option value="3">3 Guests (Suite)</option>
                <option value="4">4 Guests (Family / Group)</option>
                <option value="5">5+ Guests (Private Villa)</option>
              </select>
              <Users className="w-4 h-4 text-amber-500/70 absolute right-3 top-3 pointer-events-none" />
            </div>
          </div>

          {/* Room Selection */}
          <div className="space-y-1.5">
            <label className="block text-[11px] uppercase tracking-[0.16em] text-[#0A2E3B] font-bold">
              Suite / Villa
            </label>
            <div className="relative">
              <select
                value={roomSlug}
                onChange={(e) => setRoomSlug(e.target.value)}
                className="w-full bg-[#FFFDF9] border border-amber-200/90 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#0A2E3B] font-medium focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#0C4A60] appearance-none truncate pr-8"
              >
                <option value="all">All Available Suites</option>
                <option value="the-ocean-pavilion">The Ocean Pavilion</option>
                <option value="garden-courtyard-suite">Garden Courtyard Suite</option>
                <option value="cinnamon-valley-villa">Cinnamon Valley Villa</option>
                <option value="palm-canopy-penthouse">Palm Canopy Penthouse</option>
                <option value="heritage-verandah-suite">Heritage Verandah Suite</option>
              </select>
              <Home className="w-4 h-4 text-amber-500/70 absolute right-3 top-3 pointer-events-none" />
            </div>
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-gradient-to-r from-[#0C627D] to-[#0C4A60] hover:from-[#09475B] hover:to-[#073645] text-white text-xs uppercase tracking-[0.18em] font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(12,74,96,0.3)] hover:shadow-lg disabled:opacity-75 h-[44px]"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#F3E5AB]" />
                  <span>Checking...</span>
                </>
              ) : (
                <>
                  <Calendar className="w-4 h-4 text-[#F3E5AB]" />
                  <span>Check Availability</span>
                </>
              )}
            </button>
          </div>
        </form>

        {error && (
          <div className="mt-3 text-xs text-red-600 flex items-center gap-1.5 font-medium">
            <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Availability Result Modal */}
      {modalOpen && result && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-amber-300 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 p-1.5 rounded-full hover:bg-amber-50"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3 pb-4 border-b border-amber-100">
              <div className="w-11 h-11 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center text-[#2D6A4F]">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#2D6A4F] font-bold">
                  {result.status}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-[#0C4A60] font-normal">
                  Suites Available for Your Dates
                </h3>
              </div>
            </div>

            {/* Summary */}
            <div className="py-4 space-y-3">
              <div className="bg-gradient-to-r from-amber-50/70 to-sky-50/70 p-4 rounded-2xl border border-amber-200/80 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <span className="text-gray-500 block uppercase text-[10px] tracking-wider font-semibold">Dates</span>
                  <span className="font-bold text-[#0A2E3B]">{result.checkIn} to {result.checkOut}</span>
                </div>
                <div>
                  <span className="text-gray-500 block uppercase text-[10px] tracking-wider font-semibold">Duration</span>
                  <span className="font-bold text-[#0A2E3B]">{result.nights} Night{result.nights > 1 ? 's' : ''}</span>
                </div>
                <div>
                  <span className="text-gray-500 block uppercase text-[10px] tracking-wider font-semibold">Guests</span>
                  <span className="font-bold text-[#0A2E3B]">{guests} Guest{parseInt(guests, 10) > 1 ? 's' : ''}</span>
                </div>
              </div>

              <p className="text-xs text-[#0A2E3B]/85 leading-relaxed font-sans">
                {result.message}
              </p>

              {/* Available Rooms List */}
              <div className="mt-4 space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0C4A60] block">
                  Available Suites &amp; Villas:
                </span>
                <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                  {result.availableRooms.map((room) => (
                    <div
                      key={room.slug}
                      className="p-3.5 bg-[#FFFDF9] rounded-2xl border border-amber-200 flex items-center justify-between hover:border-[#0C4A60] transition-colors shadow-xs"
                    >
                      <div>
                        <div className="font-serif text-base text-[#0C4A60] font-semibold">{room.name}</div>
                        <div className="text-[11px] text-gray-600 font-sans">
                          From ${room.pricePerNight} USD / night · Organic Breakfast Included
                        </div>
                      </div>
                      <button
                        onClick={() => handleProceedToBooking(room.slug)}
                        className="px-4 py-2 bg-[#0C4A60] text-white text-xs uppercase tracking-wider font-semibold rounded-full hover:bg-[#072D3B] flex items-center gap-1.5 shadow-xs"
                      >
                        <span>Reserve</span>
                        <ArrowRight className="w-3 h-3 text-[#F3E5AB]" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-amber-100 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-[11px] text-gray-500 italic">
                *Direct reservation request · Best available rates guaranteed
              </span>
              <button
                onClick={() => handleProceedToBooking()}
                className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-[#0C627D] to-[#0C4A60] hover:from-[#09475B] hover:to-[#073645] text-white text-xs uppercase tracking-[0.18em] font-bold rounded-full transition-colors flex items-center justify-center gap-2 shadow-md"
              >
                <span>Complete Reservation Request</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#F3E5AB]" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
