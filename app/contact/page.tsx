'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { submitContact } from '@/lib/api';
import { WaveUnderline, LeafAccent } from '@/components/svg';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Concierge Inquiry',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [successResponse, setSuccessResponse] = useState<{ message: string; ticketId: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in your name, email, and message.');
      return;
    }

    setLoading(true);
    try {
      const res = await submitContact(formData);
      setSuccessResponse(res);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'General Concierge Inquiry',
        message: '',
      });
    } catch (err: any) {
      setError(err.message || 'Unable to submit your message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-28 pb-24 bg-white min-h-screen">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <div className="inline-flex items-center gap-2 text-[#9A6045] mb-3">
          <LeafAccent className="w-4 h-4 text-[#4D7057]" />
          <span className="text-xs uppercase tracking-[0.25em] font-semibold">Guest Concierge</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#0E4658] font-normal leading-tight">
          Connect with{' '}
          <span className="relative inline-block text-[#0E4658]">
            Aura Ceylon
            <WaveUnderline className="absolute -bottom-2 left-0 w-full h-3 text-[#B9965A]" />
          </span>
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#13262C]/75 font-light font-sans max-w-2xl mx-auto leading-relaxed">
          Whether planning a private villa stay, reserving bespoke excursions, or requesting airport transfers, our team is at your service.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Details Column (Span 5) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-8 rounded-sm border border-gray-200 shadow-xs space-y-6">
              <h2 className="font-serif text-2xl text-[#0E4658] font-normal pb-4 border-b border-gray-100">
                Retreat Details
              </h2>

              <div className="space-y-4 text-xs sm:text-sm text-[#13262C]/80">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#9A6045] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-[#0E4658]">Destination Setting</span>
                    <span className="text-[#13262C]/70">South Coast & Countryside, Sri Lanka (Demo Location)</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#9A6045] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-[#0E4658]">Email Concierge</span>
                    <span className="text-[#13262C]/70">concierge@example-auraceylon.com</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#9A6045] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-[#0E4658]">Direct Line (Demo)</span>
                    <span className="text-[#13262C]/70">+94 77 000 0000</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#9A6045] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-[#0E4658]">Operating Hours</span>
                    <span className="text-[#13262C]/70">24/7 Guest Care & Concierge Assistance</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Disclaimer card */}
            <div className="p-6 bg-gray-50 rounded-sm border border-gray-200 text-xs text-[#13262C]/70 space-y-2">
              <span className="font-semibold text-[#0E4658] block uppercase tracking-wider text-[11px]">
                Portfolio / Demonstration Notice
              </span>
              <p>
                All contact channels and email addresses on this site are legally generic placeholders created for demonstration purposes.
              </p>
            </div>
          </div>

          {/* Contact Form Column (Span 7) */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-sm border border-gray-200 shadow-md">
            <h2 className="font-serif text-2xl text-[#0E4658] font-normal mb-2">
              Send a Message
            </h2>
            <p className="text-xs text-[#13262C]/70 mb-8">
              Fill in the form below and our team will respond to your enquiry within 6 hours.
            </p>

            {successResponse ? (
              <div className="p-6 bg-[#234C3B]/10 rounded-sm border border-[#4D7057]/30 text-[#234C3B] space-y-3 animate-fade-in">
                <div className="flex items-center gap-2 font-serif text-lg font-medium">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Message Sent Successfully</span>
                </div>
                <p className="text-xs leading-relaxed text-[#13262C]/80">
                  {successResponse.message}
                </p>
                <div className="text-[11px] font-mono text-[#0E4658]">
                  Reference ID: {successResponse.ticketId}
                </div>
                <button
                  onClick={() => setSuccessResponse(null)}
                  className="mt-3 text-xs uppercase tracking-wider font-semibold text-[#0E4658] underline hover:text-[#083342]"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="block text-xs uppercase tracking-wider text-[#13262C]/70 font-medium">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Kasun Fernando"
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
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. name@example.com"
                      className="w-full bg-gray-50 border border-gray-200 rounded-sm px-3.5 py-2.5 text-xs text-[#13262C] focus:outline-none focus:ring-1 focus:ring-[#0E4658] focus:border-[#0E4658]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="block text-xs uppercase tracking-wider text-[#13262C]/70 font-medium">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. +94 77 123 4567"
                      className="w-full bg-gray-50 border border-gray-200 rounded-sm px-3.5 py-2.5 text-xs text-[#13262C] focus:outline-none focus:ring-1 focus:ring-[#0E4658] focus:border-[#0E4658]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs uppercase tracking-wider text-[#13262C]/70 font-medium">
                      Subject
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-sm px-3.5 py-2.5 text-xs text-[#13262C] focus:outline-none focus:ring-1 focus:ring-[#0E4658] focus:border-[#0E4658]"
                    >
                      <option value="General Concierge Inquiry">General Concierge Inquiry</option>
                      <option value="Dining & Masterclass Booking">Dining & Masterclass Booking</option>
                      <option value="Private Excursions & Safari">Private Excursions & Safari</option>
                      <option value="Airport Transfer Request">Airport Transfer Request</option>
                      <option value="Special Celebration & Events">Special Celebration & Events</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs uppercase tracking-wider text-[#13262C]/70 font-medium">
                    Your Message / Inquiry *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your upcoming journey, dates, or special requests..."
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
                  className="w-full py-3.5 bg-[#0E4658] hover:bg-[#083342] text-white text-xs uppercase tracking-[0.18em] font-semibold rounded-sm transition-colors flex items-center justify-center gap-2 shadow-xs disabled:opacity-75"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-[#B9965A]" />
                      <span>Send Message to Concierge</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
