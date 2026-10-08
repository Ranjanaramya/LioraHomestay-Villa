'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Users, Maximize2, Bed, Check, Calendar, Sparkles, X, ArrowRight, Eye, Phone } from 'lucide-react';
import { sanithuRooms, SanithuRoom } from '@/lib/sanithu-data';

export function SanithuRooms() {
  const [selectedRoom, setSelectedRoom] = useState<SanithuRoom | null>(null);
  const [bookingRoom, setBookingRoom] = useState<SanithuRoom | null>(null);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  
  // Format today's date YYYY-MM-DD
  const getTodayString = () => {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const getFutureDateString = (daysAhead: number, baseDateStr?: string) => {
    const d = baseDateStr ? new Date(baseDateStr) : new Date();
    d.setDate(d.getDate() + daysAhead);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const todayStr = getTodayString();
  const [checkIn, setCheckIn] = useState(() => getFutureDateString(3));
  const [checkOut, setCheckOut] = useState(() => getFutureDateString(6));
  const [dateError, setDateError] = useState<string | null>(null);
  const [isBookedSuccess, setIsBookedSuccess] = useState(false);

  const handleCheckInChange = (newCheckIn: string) => {
    setCheckIn(newCheckIn);
    setDateError(null);
    if (newCheckIn < todayStr) {
      setDateError('Check-in cannot be in the past.');
      return;
    }
    if (!checkOut || checkOut <= newCheckIn) {
      setCheckOut(getFutureDateString(1, newCheckIn));
    }
  };

  const handleCheckOutChange = (newCheckOut: string) => {
    setCheckOut(newCheckOut);
    setDateError(null);
    if (newCheckOut <= checkIn) {
      setDateError('Check-out must be after check-in.');
    }
  };

  const minCheckOutStr = checkIn ? getFutureDateString(1, checkIn) : getFutureDateString(1);

  const handleOpenBooking = (room: SanithuRoom) => {
    setBookingRoom(room);
    setIsBookedSuccess(false);
    setDateError(null);
  };

  const handleConfirmReservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkIn < todayStr) {
      setDateError('Check-in date cannot be in the past.');
      return;
    }
    if (checkOut <= checkIn) {
      setDateError('Check-out date must be after check-in date.');
      return;
    }
    setIsBookedSuccess(true);
  };

  return (
    <section id="rooms" className="py-20 sm:py-28 bg-[#F5EFE1] text-[#1E3A45] border-b border-[#E6DEC8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E0F2FE] text-[#0369A1] text-xs uppercase tracking-wider font-bold mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
              <span>Liora Accommodations</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0E4D64] tracking-tight">
              Our Rooms &amp; <span className="italic font-normal text-[#C5A059]">Private Villa</span>
            </h2>
          </div>

          <div className="mt-4 md:mt-0 max-w-md">
            <p className="text-xs sm:text-sm text-[#243E48]/80 font-sans leading-relaxed">
              Air-conditioned comfort, garden vistas, plush beds, and fresh daily homemade Sri Lankan breakfast included in every stay.
            </p>
          </div>
        </div>

        {/* Rooms Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sanithuRooms.map((room) => (
            <div
              key={room.id}
              className="group bg-[#FAF6EE] rounded-3xl overflow-hidden border border-[#E6DEC8] shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Room Image */}
                <div
                  onClick={() => setSelectedRoom(room)}
                  className="relative aspect-[16/10] w-full overflow-hidden cursor-pointer bg-[#0E4D64]"
                >
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3.5 py-1 rounded-full bg-white/95 text-[#0E4D64] text-xs font-bold shadow-sm">
                      {room.category}
                    </span>
                  </div>

                  {/* Quick View Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedRoom(room);
                    }}
                    className="absolute bottom-4 right-4 px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-md text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 border border-white/20"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Photos</span>
                  </button>
                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-7">
                  
                  {/* Specs Pill row */}
                  <div className="flex items-center gap-4 text-xs text-[#0E4D64] font-semibold mb-2">
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#C5A059]" />
                      <span>{room.capacity}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Bed className="w-3.5 h-3.5 text-[#C5A059]" />
                      <span>{room.bed}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Maximize2 className="w-3.5 h-3.5 text-[#C5A059]" />
                      <span>{room.size}</span>
                    </div>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-[#0E4D64] leading-snug">
                    {room.name}
                  </h3>

                  <p className="mt-1 font-serif italic text-sm text-[#8C4724]">
                    &ldquo;{room.tagline}&rdquo;
                  </p>

                  <p className="mt-3 text-xs sm:text-sm text-[#243E48]/80 font-sans leading-relaxed line-clamp-2">
                    {room.description}
                  </p>

                  {/* Amenities List */}
                  <div className="mt-5 grid grid-cols-2 gap-2 pt-4 border-t border-[#E6DEC8]/80 text-xs text-[#243E48]">
                    {room.amenities.slice(0, 4).map((a, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                        <span className="truncate">{a}</span>
                      </div>
                    ))}
                  </div>

                </div>
              </div>

              {/* Bottom Action Footer */}
              <div className="p-6 sm:p-7 pt-0 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-gray-500 block font-sans">
                    Nightly Rate
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="font-serif text-2xl font-bold text-[#0E4D64]">${room.price}</span>
                    <span className="text-xs text-gray-500 font-sans"> / night + bfast</span>
                  </div>
                </div>

                <button
                  onClick={() => handleOpenBooking(room)}
                  className="px-6 py-2.5 bg-[#8C4724] hover:bg-[#73381B] text-white text-xs uppercase tracking-wider font-bold rounded-full transition-all duration-300 shadow-sm hover:shadow-md flex items-center gap-1.5"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book This Room</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Room Details Modal */}
      {selectedRoom && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in">
          <div className="relative max-w-3xl w-full bg-[#FAF6EE] rounded-3xl overflow-hidden shadow-2xl border border-[#E6DEC8] flex flex-col max-h-[90vh]">
            
            <div className="relative aspect-[16/9] w-full bg-black">
              <Image
                src={selectedRoom.image}
                alt={selectedRoom.name}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setSelectedRoom(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 text-white hover:bg-black/70 flex items-center justify-center backdrop-blur-xs transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="text-xs uppercase tracking-wider font-bold text-[#EFE7D8] bg-[#0E4D64]/90 px-3 py-1 rounded-full">
                  {selectedRoom.category}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                  {selectedRoom.name}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-5">
              <p className="text-sm text-[#243E48] font-sans leading-relaxed">
                {selectedRoom.description}
              </p>

              <div>
                <h4 className="text-xs uppercase tracking-wider font-bold text-[#0E4D64] mb-2.5">
                  Room Amenities &amp; Privileges
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {selectedRoom.amenities.map((a, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-[#243E48] bg-white p-2.5 rounded-xl border border-[#E6DEC8]">
                      <Check className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                      <span>{a}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6 bg-white border-t border-[#E6DEC8] flex items-center justify-between gap-4">
              <div>
                <span className="text-xs text-gray-500 block">Direct Rate with Breakfast</span>
                <span className="font-serif text-2xl font-bold text-[#0E4D64]">${selectedRoom.price}</span>
                <span className="text-xs text-gray-500"> / night</span>
              </div>

              <button
                onClick={() => {
                  const room = selectedRoom;
                  setSelectedRoom(null);
                  handleOpenBooking(room);
                }}
                className="px-7 py-3 bg-[#8C4724] hover:bg-[#73381B] text-white text-xs uppercase tracking-wider font-bold rounded-full shadow-md"
              >
                Reserve Now
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Instant Reservation Modal */}
      {bookingRoom && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in">
          <div className="relative max-w-lg w-full bg-[#FAF6EE] rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#E6DEC8]">
            <button
              onClick={() => setBookingRoom(null)}
              className="absolute top-5 right-5 text-gray-500 hover:text-[#0E4D64]"
              aria-label="Close booking form"
            >
              <X className="w-5 h-5" />
            </button>

            {!isBookedSuccess ? (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0284C7] bg-[#E0F2FE] px-3 py-0.5 rounded-full">
                    Direct Booking Enquiry
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#0E4D64]">
                  Reserve {bookingRoom.name}
                </h3>
                <p className="text-xs text-gray-600 font-sans mt-1 mb-6">
                  ${bookingRoom.price}/night · Includes daily fresh Ceylon breakfast &amp; WiFi
                </p>

                <form onSubmit={handleConfirmReservation} className="space-y-3.5 text-left">
                  <div>
                    <label className="block text-xs font-bold text-[#0E4D64] mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="w-full bg-white border border-[#E6DEC8] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1E3A45] focus:ring-2 focus:ring-[#0284C7] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0E4D64] mb-1">Email / WhatsApp Number</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. sarah@example.com / +44 7911 123456"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      className="w-full bg-white border border-[#E6DEC8] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1E3A45] focus:ring-2 focus:ring-[#0284C7] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#0E4D64] mb-1">Check-In</label>
                      <input
                        type="date"
                        min={todayStr}
                        required
                        value={checkIn}
                        onChange={(e) => handleCheckInChange(e.target.value)}
                        className={`w-full bg-white border rounded-xl px-3 py-2 text-xs text-[#1E3A45] focus:ring-2 focus:ring-[#0284C7] focus:outline-none ${
                          dateError ? 'border-red-400 bg-red-50/30' : 'border-[#E6DEC8]'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0E4D64] mb-1">Check-Out</label>
                      <input
                        type="date"
                        min={minCheckOutStr}
                        required
                        value={checkOut}
                        onChange={(e) => handleCheckOutChange(e.target.value)}
                        className={`w-full bg-white border rounded-xl px-3 py-2 text-xs text-[#1E3A45] focus:ring-2 focus:ring-[#0284C7] focus:outline-none ${
                          dateError ? 'border-red-400 bg-red-50/30' : 'border-[#E6DEC8]'
                        }`}
                      />
                    </div>
                  </div>

                  {dateError && (
                    <div className="p-2.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl">
                      ⚠️ {dateError}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full mt-4 py-3.5 bg-[#8C4724] hover:bg-[#73381B] text-white text-xs uppercase tracking-wider font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <span>Confirm Direct Booking Request</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                  <Check className="w-8 h-8 stroke-[2.5]" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#0E4D64]">
                  Booking Request Received!
                </h3>
                <p className="text-sm text-[#243E48] font-sans">
                  Thank you, {guestName}! Our host family will confirm your stay for <strong>{bookingRoom.name}</strong> via WhatsApp / Email within 1 hour.
                </p>
                <div className="pt-3">
                  <a
                    href="https://wa.me/94771234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider rounded-full shadow-md"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Chat on WhatsApp Now</span>
                  </a>
                </div>
              </div>
            )}

          </div>
        </div>
      )}
    </section>
  );
}
