'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Users, Sparkles, Check, ArrowRight } from 'lucide-react';
import { staysData } from '@/lib/resort-data';
import { KayaLogo } from '../svg/CeylonDecorations';

interface BookingPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultRoomId?: string;
}

export function BookingPanelModal({ isOpen, onClose, defaultRoomId }: BookingPanelModalProps) {
  const [selectedRoom, setSelectedRoom] = useState(defaultRoomId || 'ocean-villa');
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
  const [promoCode, setPromoCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const currentStay = staysData.find((s) => s.id === selectedRoom) || staysData[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 900);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl bg-[#F7F3EA] text-[#183A2E] rounded-3xl shadow-2xl border border-[#E9DDC8] overflow-hidden flex flex-col max-h-[92vh]"
          >
            {/* Header */}
            <div className="p-6 sm:p-8 bg-[#183A2E] text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <KayaLogo className="w-8 h-8 text-[#B79B63]" />
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-light text-white">
                    Reserve Your Sanctuary
                  </h3>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[#E9DDC8]/80 font-sans block mt-0.5">
                    Kaya Ceylon · Direct Booking Inclusions
                  </span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 text-white/80 hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-all"
                aria-label="Close booking modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 overflow-y-auto flex-1">
              {isSuccess ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#183A2E] text-[#B79B63] flex items-center justify-center mx-auto shadow-md">
                    <Check className="w-8 h-8" />
                  </div>
                  <h4 className="font-serif text-2xl sm:text-3xl font-light text-[#183A2E]">
                    Reservation Inquiry Confirmed
                  </h4>
                  <p className="text-xs sm:text-sm text-[#242522]/80 font-sans max-w-md mx-auto leading-relaxed">
                    Ayubowan! Our reservations concierge will review your stay dates ({checkIn} to {checkOut}) for {currentStay.name} and send your direct confirmation &amp; itinerary within 2 hours.
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-6 px-8 py-3 bg-[#183A2E] text-[#F7F3EA] text-xs uppercase tracking-widest font-semibold rounded-full shadow-md hover:bg-[#242522]"
                  >
                    Close Window
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Property / Stay selection */}
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-[#73543C] font-semibold mb-2 font-sans">
                      Select Sanctuary / Villa
                    </label>
                    <select
                      value={selectedRoom}
                      onChange={(e) => setSelectedRoom(e.target.value)}
                      className="w-full p-3.5 bg-white border border-[#E9DDC8] rounded-xl text-xs sm:text-sm text-[#183A2E] font-medium focus:outline-none focus:ring-1 focus:ring-[#B79B63]"
                    >
                      {staysData.map((stay) => (
                        <option key={stay.id} value={stay.id}>
                          {stay.name} — ${stay.price} / night ({stay.category})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Dates Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.2em] text-[#73543C] font-semibold mb-2 font-sans">
                        Arrival Date
                      </label>
                      <input
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full p-3 bg-white border border-[#E9DDC8] rounded-xl text-xs text-[#183A2E] focus:outline-none focus:ring-1 focus:ring-[#B79B63]"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.2em] text-[#73543C] font-semibold mb-2 font-sans">
                        Departure Date
                      </label>
                      <input
                        type="date"
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full p-3 bg-white border border-[#E9DDC8] rounded-xl text-xs text-[#183A2E] focus:outline-none focus:ring-1 focus:ring-[#B79B63]"
                        required
                      />
                    </div>
                  </div>

                  {/* Guests & Promo code */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.2em] text-[#73543C] font-semibold mb-2 font-sans">
                        Guests
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full p-3 bg-white border border-[#E9DDC8] rounded-xl text-xs text-[#183A2E] focus:outline-none focus:ring-1 focus:ring-[#B79B63]"
                      >
                        <option value="1">1 Guest</option>
                        <option value="2">2 Guests</option>
                        <option value="3">3 Guests</option>
                        <option value="4">4 Guests</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.2em] text-[#73543C] font-semibold mb-2 font-sans">
                        Promo Code (Optional)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. CEYLON2026"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="w-full p-3 bg-white border border-[#E9DDC8] rounded-xl text-xs text-[#183A2E] focus:outline-none focus:ring-1 focus:ring-[#B79B63]"
                      />
                    </div>
                  </div>

                  {/* Inclusions summary */}
                  <div className="p-4 bg-white/80 rounded-2xl border border-[#E9DDC8] space-y-2">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-[#73543C] block">
                      Direct Sanctuary Inclusions:
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 text-xs text-[#183A2E]/85">
                      <div className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-[#B79B63]" />
                        <span>Daily Organic Breakfast</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-[#B79B63]" />
                        <span>Complimentary High Tea</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-[#B79B63]" />
                        <span>Flexible Cancellation</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-[#B79B63]" />
                        <span>Airport Meet &amp; Greet (3+ nts)</span>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-[#183A2E] hover:bg-[#242522] text-[#F7F3EA] text-xs uppercase tracking-[0.24em] font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Processing Inquiry...</span>
                    ) : (
                      <>
                        <span>Confirm Direct Reservation</span>
                        <ArrowRight className="w-4 h-4 text-[#B79B63]" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
