'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import {
  Calendar,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Printer,
} from 'lucide-react';
import { submitEnquiry, EnquiryPayload } from '@/lib/api';
import { sampleRooms } from '@/lib/sample-data';

function BookingForm() {
  const searchParams = useSearchParams();

  const today = new Date();
  const defaultCheckInDate = new Date(today);
  defaultCheckInDate.setDate(today.getDate() + 7);
  const defaultCheckOutDate = new Date(today);
  defaultCheckOutDate.setDate(today.getDate() + 10);
  const formatDate = (d: Date) => d.toISOString().split('T')[0];

  const paramCheckIn = searchParams.get('checkIn') || formatDate(defaultCheckInDate);
  const paramCheckOut = searchParams.get('checkOut') || formatDate(defaultCheckOutDate);
  const paramGuests = searchParams.get('guests') || '2';
  const paramRoom = searchParams.get('room') || 'the-ocean-pavilion';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    checkIn: paramCheckIn,
    checkOut: paramCheckOut,
    guests: paramGuests,
    roomSlug: paramRoom,
    travellerType: 'international',
    specialRequests: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    message: string;
    enquiryDetails: {
      name: string;
      email: string;
      roomName: string;
      dates: string;
      guests: number;
    };
  } | null>(null);

  const selectedRoom = sampleRooms.find((r) => r.slug === formData.roomSlug) || sampleRooms[0];

  // Calculate nights
  const checkInDate = new Date(formData.checkIn);
  const checkOutDate = new Date(formData.checkOut);
  const diffTime = checkOutDate.getTime() - checkInDate.getTime();
  const nights = !isNaN(diffTime) && diffTime > 0 ? Math.ceil(diffTime / (1000 * 60 * 60 * 24)) : 3;
  const estimatedTotal = selectedRoom.basePriceNight * nights;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.name || !formData.email || !formData.checkIn || !formData.checkOut) {
      setError('Please fill in your name, email, and travel dates.');
      return;
    }

    if (new Date(formData.checkOut) <= new Date(formData.checkIn)) {
      setError('Check-out date must follow your check-in date.');
      return;
    }

    setLoading(true);
    try {
      const payload: EnquiryPayload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        checkIn: formData.checkIn,
        checkOut: formData.checkOut,
        guests: parseInt(formData.guests, 10),
        roomSlug: formData.roomSlug,
        roomName: selectedRoom.name,
        specialRequests: formData.specialRequests,
        travellerType: formData.travellerType,
      };
      const res = await submitEnquiry(payload);
      setConfirmation(res);
    } catch (err: any) {
      setError(err.message || 'Unable to submit reservation enquiry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      {/* Form Column (Span 7) */}
      <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-sm border border-gray-200 shadow-md">
        {confirmation ? (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-3 p-4 bg-[#234C3B]/10 rounded-sm border border-[#4D7057]/30 text-[#234C3B]">
              <CheckCircle2 className="w-6 h-6 flex-shrink-0" />
              <div>
                <h3 className="font-serif text-lg font-medium">Enquiry Received</h3>
                <p className="text-xs text-[#13262C]/80">
                  Reference: <strong className="font-mono text-[#0E4658]">{confirmation.referenceId}</strong>
                </p>
              </div>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-[#13262C]/80">
              <p className="leading-relaxed">
                {confirmation.message}
              </p>

              <div className="p-4 bg-gray-50 rounded-sm border border-gray-200 space-y-2">
                <div className="font-serif text-sm text-[#0E4658] font-medium border-b border-gray-200 pb-2">
                  Enquiry Summary Voucher
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div><strong>Guest Name:</strong> {confirmation.enquiryDetails.name}</div>
                  <div><strong>Email:</strong> {confirmation.enquiryDetails.email}</div>
                  <div><strong>Suite:</strong> {confirmation.enquiryDetails.roomName}</div>
                  <div><strong>Stay Dates:</strong> {confirmation.enquiryDetails.dates}</div>
                  <div><strong>Guests:</strong> {confirmation.enquiryDetails.guests} Guest(s)</div>
                  <div><strong>Inclusions:</strong> Ceylon Breakfast, Tea Service</div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-gray-200 text-xs uppercase tracking-wider text-[#13262C] rounded-sm hover:bg-gray-50"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Voucher</span>
              </button>

              <button
                onClick={() => setConfirmation(null)}
                className="px-5 py-2 bg-[#0E4658] text-white text-xs uppercase tracking-wider rounded-sm hover:bg-[#083342] shadow-xs"
              >
                Make Another Enquiry
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="pb-4 border-b border-gray-100">
              <h2 className="font-serif text-2xl text-[#0E4658] font-normal">
                Reservation Enquiry Form
              </h2>
              <p className="mt-1 text-xs text-[#13262C]/70">
                Please complete your stay preferences. No deposit is charged at this time.
              </p>
            </div>

            {/* Travel Dates */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs uppercase tracking-wider text-[#13262C]/70 font-medium">
                  Check-In Date *
                </label>
                <input
                  type="date"
                  required
                  value={formData.checkIn}
                  min={formatDate(today)}
                  onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-sm px-3.5 py-2.5 text-xs text-[#13262C] focus:outline-none focus:ring-1 focus:ring-[#0E4658] focus:border-[#0E4658]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs uppercase tracking-wider text-[#13262C]/70 font-medium">
                  Check-Out Date *
                </label>
                <input
                  type="date"
                  required
                  value={formData.checkOut}
                  min={formData.checkIn || formatDate(today)}
                  onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-sm px-3.5 py-2.5 text-xs text-[#13262C] focus:outline-none focus:ring-1 focus:ring-[#0E4658] focus:border-[#0E4658]"
                />
              </div>
            </div>

            {/* Guests & Room */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs uppercase tracking-wider text-[#13262C]/70 font-medium">
                  Number of Guests
                </label>
                <select
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-sm px-3.5 py-2.5 text-xs text-[#13262C] focus:outline-none focus:ring-1 focus:ring-[#0E4658] focus:border-[#0E4658]"
                >
                  <option value="1">1 Guest (Solo Traveller)</option>
                  <option value="2">2 Guests (Couple / Pair)</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests (Family / Friends)</option>
                  <option value="5">5+ Guests (Private Villa Stay)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs uppercase tracking-wider text-[#13262C]/70 font-medium">
                  Suite / Villa Selection
                </label>
                <select
                  value={formData.roomSlug}
                  onChange={(e) => setFormData({ ...formData, roomSlug: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-sm px-3.5 py-2.5 text-xs text-[#13262C] focus:outline-none focus:ring-1 focus:ring-[#0E4658] focus:border-[#0E4658]"
                >
                  {sampleRooms.map((r) => (
                    <option key={r.slug} value={r.slug}>
                      {r.name} (${r.basePriceNight}/night)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Guest Personal Information */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="space-y-1.5">
                <label className="block text-xs uppercase tracking-wider text-[#13262C]/70 font-medium">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ruwan de Silva"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-sm px-3.5 py-2.5 text-xs text-[#13262C] focus:outline-none focus:ring-1 focus:ring-[#0E4658] focus:border-[#0E4658]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs uppercase tracking-wider text-[#13262C]/70 font-medium">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. ruwan@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-sm px-3.5 py-2.5 text-xs text-[#13262C] focus:outline-none focus:ring-1 focus:ring-[#0E4658] focus:border-[#0E4658]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs uppercase tracking-wider text-[#13262C]/70 font-medium">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="e.g. +94 77 000 0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-sm px-3.5 py-2.5 text-xs text-[#13262C] focus:outline-none focus:ring-1 focus:ring-[#0E4658] focus:border-[#0E4658]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs uppercase tracking-wider text-[#13262C]/70 font-medium">
                  Traveller Category
                </label>
                <select
                  value={formData.travellerType}
                  onChange={(e) => setFormData({ ...formData, travellerType: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-sm px-3.5 py-2.5 text-xs text-[#13262C] focus:outline-none focus:ring-1 focus:ring-[#0E4658] focus:border-[#0E4658]"
                >
                  <option value="international">International Tourist / Holidaymaker</option>
                  <option value="local">Sri Lankan Resident / Weekend Escape</option>
                  <option value="couple">Honeymoon / Couple Retreat</option>
                  <option value="family">Family Holiday</option>
                  <option value="solo">Solo Explorer & Wellness</option>
                </select>
              </div>
            </div>

            {/* Special Requests */}
            <div className="space-y-1.5">
              <label className="block text-xs uppercase tracking-wider text-[#13262C]/70 font-medium">
                Special Requests / Dietary Needs (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="e.g. Airport pick-up from Colombo, vegetarian meal options, early check-in request..."
                value={formData.specialRequests}
                onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-sm p-3.5 text-xs text-[#13262C] focus:outline-none focus:ring-1 focus:ring-[#0E4658] focus:border-[#0E4658]"
              />
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2 rounded-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-[#0E4658] hover:bg-[#083342] text-white text-xs uppercase tracking-[0.2em] font-semibold rounded-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-md disabled:opacity-75"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting Enquiry...</span>
                </>
              ) : (
                <>
                  <Calendar className="w-4 h-4 text-[#B9965A]" />
                  <span>Submit Reservation Enquiry</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>

      {/* Selected Suite Preview Column (Span 5) */}
      <div className="lg:col-span-5 sticky top-28 space-y-6">
        <div className="bg-white rounded-sm border border-gray-200 overflow-hidden shadow-lg p-6">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#9A6045] font-semibold block mb-3">
            Selected Accommodation
          </span>

          <div className="relative aspect-[16/10] rounded-sm overflow-hidden bg-gray-100 mb-4 border border-gray-200">
            <Image
              src={selectedRoom.mainImage}
              alt={selectedRoom.name}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <h3 className="font-serif text-xl sm:text-2xl text-[#0E4658] font-normal mb-1">
            {selectedRoom.name}
          </h3>
          <p className="text-xs text-[#13262C]/70 mb-4 line-clamp-2">
            {selectedRoom.tagline}
          </p>

          {/* Pricing breakdown */}
          <div className="p-4 bg-gray-50 rounded-sm border border-gray-200 space-y-2 text-xs text-[#13262C]/80">
            <div className="flex justify-between">
              <span>Rate per night:</span>
              <span className="font-medium">${selectedRoom.basePriceNight} USD</span>
            </div>
            <div className="flex justify-between">
              <span>Duration:</span>
              <span className="font-medium">{nights} Night{nights > 1 ? 's' : ''}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-gray-200 font-serif text-base text-[#0E4658] font-bold">
              <span>Estimated Stay Total:</span>
              <span>${estimatedTotal} USD</span>
            </div>
          </div>

          <div className="mt-4 text-[11px] text-[#13262C]/60 italic">
            *Includes artisanal daily Ceylon breakfast, tea rituals, and all applicable taxes.
          </div>
        </div>

        {/* Reassurance pill */}
        <div className="p-5 bg-gray-50 rounded-sm border border-gray-200 flex items-center gap-3 text-xs text-[#13262C]/80 shadow-2xs">
          <ShieldCheck className="w-5 h-5 text-[#234C3B] flex-shrink-0" />
          <span>Complimentary flexible booking changes up to 7 days prior to arrival.</span>
        </div>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <div className="pt-28 pb-24 bg-white min-h-screen">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14 text-center">
        <div className="inline-flex items-center gap-2 text-[#9A6045] mb-3">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#9A6045]">Reservations</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#0E4658] font-normal leading-tight">
          Book Your Stay
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#13262C]/75 font-light font-sans max-w-2xl mx-auto leading-relaxed">
          Begin planning your Sri Lankan coastal escape. Our hospitality team will verify availability and send a customized itinerary confirmation.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Suspense fallback={<div className="text-center py-12 text-sm text-[#0E4658]">Loading reservation system...</div>}>
          <BookingForm />
        </Suspense>
      </div>
    </div>
  );
}
