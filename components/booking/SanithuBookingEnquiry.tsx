'use client';

import React, { useState } from 'react';
import { 
  Calendar, 
  Users, 
  Home, 
  Send, 
  Sparkles, 
  Check, 
  MessageCircle, 
  Clock, 
  ShieldCheck, 
  Coffee, 
  Waves, 
  MapPin, 
  Phone, 
  Mail, 
  CheckCircle2,
  Receipt,
  ArrowRight
} from 'lucide-react';
import { sanithuRooms, sanithuInfo } from '@/lib/sanithu-data';

interface SanithuBookingEnquiryProps {
  initialRoomId?: string;
  isCompact?: boolean;
}

export function SanithuBookingEnquiry({ initialRoomId = 'all', isCompact = false }: SanithuBookingEnquiryProps) {
  const [selectedRoom, setSelectedRoom] = useState(initialRoomId);
  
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
  const [guests, setGuests] = useState('2');
  
  // Guest contact info
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [quickRequests, setQuickRequests] = useState<string[]>([]);
  
  const [submitted, setSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  // Handle Check-In change with validation & auto check-out update
  const handleCheckInChange = (newCheckIn: string) => {
    setCheckIn(newCheckIn);
    setDateError(null);

    // If new check-in is past today
    if (newCheckIn < todayStr) {
      setDateError('Check-in date cannot be in the past.');
      return;
    }

    // If check-out is before or same as check-in, set check-out to check-in + 1 day
    if (!checkOut || checkOut <= newCheckIn) {
      setCheckOut(getFutureDateString(1, newCheckIn));
    }
  };

  // Handle Check-Out change with validation
  const handleCheckOutChange = (newCheckOut: string) => {
    setCheckOut(newCheckOut);
    setDateError(null);

    if (newCheckOut <= checkIn) {
      setDateError('Check-out date must be after your check-in date.');
    }
  };

  // Minimum allowed checkout is check-in + 1 day
  const minCheckOutStr = checkIn ? getFutureDateString(1, checkIn) : getFutureDateString(1);

  // Calculate nights
  const calculateNights = () => {
    if (!checkIn || !checkOut) return 1;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  };

  const nights = calculateNights();
  const currentRoomObj = sanithuRooms.find((r) => r.id === selectedRoom);
  const pricePerNight = currentRoomObj ? currentRoomObj.price : 45;
  const estimatedTotal = pricePerNight * nights;

  const toggleQuickRequest = (req: string) => {
    setQuickRequests((prev) => 
      prev.includes(req) ? prev.filter((r) => r !== req) : [...prev, req]
    );
  };

  const generateWhatsAppMessage = () => {
    const roomName = currentRoomObj ? currentRoomObj.name : 'All Rooms & Suites Enquiry';
    const notes = [
      message,
      quickRequests.length > 0 ? `Special Requests: ${quickRequests.join(', ')}` : ''
    ].filter(Boolean).join(' | ');

    const text = `*New Reservation Enquiry - Liora Homestay & Villa Galle*\n` +
      `👤 *Name:* ${name || 'Guest'}\n` +
      `📞 *Contact:* ${contact || 'Not provided'}\n` +
      `🏡 *Accommodation:* ${roomName}\n` +
      `📅 *Check-In:* ${checkIn}\n` +
      `📅 *Check-Out:* ${checkOut} (${nights} night${nights > 1 ? 's' : ''})\n` +
      `👥 *Guests:* ${guests}\n` +
      `💵 *Est. Total:* $${estimatedTotal} (Free Daily Breakfast Included)\n` +
      (notes ? `💬 *Notes:* ${notes}\n` : '');

    return `https://wa.me/${sanithuInfo.whatsapp.replace('+', '')}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (checkIn < todayStr) {
      setDateError('Check-in date cannot be in the past. Please select today or a future date.');
      return;
    }

    if (checkOut <= checkIn) {
      setDateError('Check-out date must be at least 1 day after check-in date.');
      return;
    }

    setDateError(null);
    const randomRef = `LIO-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingRef(randomRef);
    setSubmitted(true);
  };

  return (
    <div className="w-full bg-[#FAF6EE] border-2 border-[#E6DEC8] rounded-3xl p-5 sm:p-8 lg:p-10 shadow-xl backdrop-blur-md">
      
      {/* Top Direct Booking Privileges Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-[#E6DEC8]/80">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#0284C7] animate-pulse" />
          <span className="text-xs uppercase tracking-[0.22em] font-bold text-[#0E4D64]">
            Direct Booking Privileges &amp; Enquiry
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs text-[#8C4724] font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>★ Best Rate Guaranteed · Free Homemade Breakfast Included</span>
        </div>
      </div>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Section 1: Stay Details (Accommodation, Dates, Guests) */}
          <div className="bg-white/70 border border-[#E6DEC8] rounded-2xl p-4 sm:p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0E4D64] flex items-center gap-1.5">
                <Home className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>1. Select Dates &amp; Room Type</span>
              </span>
              <span className="text-xs font-semibold text-[#0369A1] bg-[#E0F2FE] px-2.5 py-0.5 rounded-full">
                {nights} {nights === 1 ? 'Night' : 'Nights'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5">
              
              {/* Room Selection */}
              <div className="lg:col-span-4 space-y-1.5">
                <label className="block text-[11px] uppercase tracking-wider text-[#0E4D64] font-bold">
                  Accommodation Type
                </label>
                <div className="relative">
                  <select
                    value={selectedRoom}
                    onChange={(e) => setSelectedRoom(e.target.value)}
                    className="w-full bg-white border border-[#E6DEC8] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1E3A45] font-medium focus:outline-none focus:ring-2 focus:ring-[#0284C7] appearance-none"
                  >
                    <option value="all">All Available Rooms &amp; Suites</option>
                    {sanithuRooms.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name} (${r.price}/night)
                      </option>
                    ))}
                  </select>
                  <Home className="w-4 h-4 text-[#C5A059] absolute right-3.5 top-3 pointer-events-none" />
                </div>
              </div>

              {/* Check-In Date */}
              <div className="lg:col-span-3 space-y-1.5">
                <label className="block text-[11px] uppercase tracking-wider text-[#0E4D64] font-bold">
                  Check-In Date
                </label>
                <div className="relative">
                  <input
                    type="date"
                    min={todayStr}
                    value={checkIn}
                    onChange={(e) => handleCheckInChange(e.target.value)}
                    className={`w-full bg-white border rounded-xl px-3 py-2.5 text-xs sm:text-sm text-[#1E3A45] font-medium focus:outline-none focus:ring-2 focus:ring-[#0284C7] ${
                      dateError ? 'border-red-400 bg-red-50/30' : 'border-[#E6DEC8]'
                    }`}
                    required
                  />
                </div>
              </div>

              {/* Check-Out Date */}
              <div className="lg:col-span-3 space-y-1.5">
                <label className="block text-[11px] uppercase tracking-wider text-[#0E4D64] font-bold">
                  Check-Out Date
                </label>
                <div className="relative">
                  <input
                    type="date"
                    min={minCheckOutStr}
                    value={checkOut}
                    onChange={(e) => handleCheckOutChange(e.target.value)}
                    className={`w-full bg-white border rounded-xl px-3 py-2.5 text-xs sm:text-sm text-[#1E3A45] font-medium focus:outline-none focus:ring-2 focus:ring-[#0284C7] ${
                      dateError ? 'border-red-400 bg-red-50/30' : 'border-[#E6DEC8]'
                    }`}
                    required
                  />
                </div>
              </div>

              {/* Guests */}
              <div className="lg:col-span-2 space-y-1.5">
                <label className="block text-[11px] uppercase tracking-wider text-[#0E4D64] font-bold">
                  Guests
                </label>
                <div className="relative">
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full bg-white border border-[#E6DEC8] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1E3A45] font-medium focus:outline-none focus:ring-2 focus:ring-[#0284C7] appearance-none"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5">5+ (Villa)</option>
                  </select>
                  <Users className="w-4 h-4 text-[#C5A059] absolute right-3 top-3 pointer-events-none" />
                </div>
              </div>

            </div>

            {/* Date Validation Alert Banner */}
            {dateError && (
              <div className="mt-3 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
                <span className="font-bold">⚠️ Notice:</span>
                <span>{dateError}</span>
              </div>
            )}

            {/* Estimated Price summary */}
            <div className="mt-3.5 pt-3 border-t border-[#E6DEC8]/60 flex flex-wrap items-center justify-between text-xs text-[#243E48]">
              <div className="flex items-center gap-2">
                <Coffee className="w-3.5 h-3.5 text-[#8C4724]" />
                <span className="font-medium text-[#0E4D64]">
                  {currentRoomObj ? currentRoomObj.name : 'Standard Room Rate'}:
                </span>
                <span className="font-bold text-[#8C4724]">
                  ${pricePerNight} / night × {nights} {nights === 1 ? 'night' : 'nights'}
                </span>
              </div>
              <div className="font-bold text-[#0E4D64] text-sm">
                Est. Total: <span className="text-[#8C4724] font-serif text-base">${estimatedTotal}</span>
                <span className="text-[11px] font-normal text-gray-500 ml-1">(Breakfast Included)</span>
              </div>
            </div>
          </div>

          {/* Section 2: Guest Information & Direct Message */}
          <div className="bg-white/70 border border-[#E6DEC8] rounded-2xl p-4 sm:p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0E4D64] flex items-center gap-1.5 mb-3">
              <Mail className="w-3.5 h-3.5 text-[#0284C7]" />
              <span>2. Your Contact Information &amp; Direct Message</span>
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-bold text-[#0E4D64] mb-1">
                  Your Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Linganarupan Ranjanaramya"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white border border-[#E6DEC8] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1E3A45] focus:ring-2 focus:ring-[#0284C7] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0E4D64] mb-1">
                  Email / Phone / WhatsApp <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. ramya760992@gmail.com or +94 77..."
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="w-full bg-white border border-[#E6DEC8] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1E3A45] focus:ring-2 focus:ring-[#0284C7] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0E4D64] mb-1">
                Your Message, Special Requests or Questions
              </label>
              <textarea
                rows={3}
                placeholder="Let us know your arrival time, airport transfer needs, dietary preferences, or any questions..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-white border border-[#E6DEC8] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1E3A45] focus:ring-2 focus:ring-[#0284C7] focus:outline-none"
              />
            </div>

            {/* Quick Request Tags */}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold text-[#0E4D64]">Quick Add:</span>
              {[
                'Airport Taxi Pickup (CMB)',
                'Vegetarian Breakfast',
                'Late / Early Check-In',
                'Sea Turtle Snorkel Info',
                'Galle Fort Tuk-Tuk',
              ].map((tag) => {
                const active = quickRequests.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleQuickRequest(tag)}
                    className={`text-[11px] px-2.5 py-1 rounded-full border transition-all ${
                      active
                        ? 'bg-[#0E4D64] text-white border-[#0E4D64]'
                        : 'bg-white text-[#243E48] border-[#E6DEC8] hover:border-[#0284C7]'
                    }`}
                  >
                    {active ? '✓ ' : '+ '} {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Buttons: Submit Direct Enquiry OR WhatsApp Instant Booking */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            
            {/* Direct Enquiry Submit */}
            <button
              type="submit"
              className="w-full py-3.5 px-6 bg-[#8C4724] hover:bg-[#73381B] text-white text-xs uppercase tracking-[0.16em] font-bold rounded-2xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Send Message &amp; Check Rates</span>
            </button>

            {/* Instant WhatsApp Direct Booking */}
            <a
              href={generateWhatsAppMessage()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-6 bg-[#0E4D64] hover:bg-[#0369A1] text-white text-xs uppercase tracking-[0.16em] font-bold rounded-2xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>Book Instantly via WhatsApp</span>
            </a>

          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-gray-500 text-center">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Zero Reservation Booking Fees</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#0284C7]" />
              <span>Host Replies Within 1 Hour</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Free Cancellation Available</span>
            </span>
          </div>

        </form>
      ) : (
        /* Confirmation Receipt Voucher */
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E6DEC8] space-y-6 text-center animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-xs">
            <Check className="w-8 h-8 stroke-[2.5]" />
          </div>

          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#0369A1] font-bold block mb-1">
              Reservation Enquiry Received
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0E4D64]">
              Thank You, {name || 'Valued Guest'}!
            </h3>
            <p className="text-sm text-[#243E48]/80 font-sans mt-2 max-w-lg mx-auto leading-relaxed">
              We have received your direct booking enquiry for <span className="font-semibold text-[#0E4D64]">Liora Homestay &amp; Villa Galle</span>. Our host is reviewing availability and will contact you at <span className="font-semibold text-[#0284C7]">{contact}</span> shortly.
            </p>
          </div>

          {/* Booking Summary Box */}
          <div className="bg-[#FAF6EE] border border-[#E6DEC8] rounded-2xl p-5 text-left max-w-xl mx-auto space-y-3 text-xs text-[#1E3A45]">
            <div className="flex items-center justify-between pb-2 border-b border-[#E6DEC8]">
              <span className="text-gray-500 font-semibold">Enquiry Reference:</span>
              <span className="font-mono font-bold text-[#0E4D64] bg-white px-2.5 py-0.5 rounded border border-[#E6DEC8]">{bookingRef}</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-gray-500 block">Dates:</span>
                <span className="font-bold text-[#0E4D64]">{checkIn} to {checkOut}</span>
              </div>
              <div>
                <span className="text-gray-500 block">Duration &amp; Guests:</span>
                <span className="font-bold text-[#0E4D64]">{nights} Nights · {guests} Guests</span>
              </div>
            </div>

            <div className="pt-2 border-t border-[#E6DEC8] flex items-center justify-between">
              <div>
                <span className="text-gray-500 block">Accommodation:</span>
                <span className="font-bold text-[#0E4D64]">
                  {currentRoomObj ? currentRoomObj.name : 'All Rooms & Suites'}
                </span>
              </div>
              <div className="text-right">
                <span className="text-gray-500 block">Est. Nightly Total:</span>
                <span className="font-serif font-bold text-[#8C4724] text-base">${estimatedTotal}</span>
              </div>
            </div>

            {quickRequests.length > 0 && (
              <div className="pt-2 border-t border-[#E6DEC8]">
                <span className="text-gray-500 block mb-1">Special Requests:</span>
                <div className="flex flex-wrap gap-1.5">
                  {quickRequests.map((r) => (
                    <span key={r} className="bg-white border border-[#E6DEC8] px-2 py-0.5 rounded-full text-[11px] text-[#0E4D64]">
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 max-w-md mx-auto">
            <a
              href={generateWhatsAppMessage()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3 bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Confirm on WhatsApp</span>
            </a>

            <button
              onClick={() => setSubmitted(false)}
              className="w-full sm:w-auto px-6 py-3 bg-white hover:bg-amber-50 text-[#0E4D64] border border-[#E6DEC8] text-xs font-semibold uppercase tracking-wider rounded-xl transition-all"
            >
              Submit Another Enquiry
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
