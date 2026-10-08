'use client';

import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Heart, Sparkles, ShieldCheck } from 'lucide-react';
import { sanithuInfo } from '@/lib/sanithu-data';
import { SanithuBookingEnquiry } from '@/components/booking/SanithuBookingEnquiry';

export function SanithuContact() {
  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#FAF6EE] text-[#1E3A45] border-t border-[#E6DEC8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E0F2FE] text-[#0369A1] text-xs uppercase tracking-wider font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
            <span>Direct Reservations &amp; Host Inquiries</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0E4D64]">
            Book Your Stay &amp; <span className="italic font-normal text-[#C5A059]">Send Direct Enquiry</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#243E48]/80 font-sans">
            Guaranteed best nightly rates, complimentary daily Sri Lankan breakfast, and dedicated host assistance for airport transfers and tours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left: Contact Info & Host Details (Span 4) */}
          <div className="lg:col-span-4 space-y-6">
            
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E6DEC8] shadow-sm space-y-5">
              <h3 className="font-serif text-xl font-bold text-[#0E4D64] pb-2 border-b border-[#E6DEC8]">
                Host Contact &amp; Location
              </h3>

              <div className="space-y-4 text-xs text-[#1E3A45]">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-[#0E4D64] block">Liora Homestay &amp; Villa</span>
                    <span className="text-gray-600">{sanithuInfo.address}</span>
                    <span className="text-[11px] text-[#0284C7] block mt-0.5 font-medium">700m from Pitiwella Beach</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-amber-50 text-[#8C4724] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-[#0E4D64] block">Call or SMS Host</span>
                    <a href={`tel:${sanithuInfo.phone}`} className="text-gray-700 hover:text-[#0E4D64] font-medium">
                      {sanithuInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-[#0E4D64] block">Email Inquiries</span>
                    <span className="text-gray-700">{sanithuInfo.email}</span>
                  </div>
                </div>
              </div>

              {/* WhatsApp Quick Chat */}
              <div className="pt-2 border-t border-[#E6DEC8]">
                <a
                  href={`https://wa.me/${sanithuInfo.whatsapp.replace('+', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold uppercase tracking-wider rounded-2xl transition-all flex items-center justify-center gap-2 shadow-xs"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Direct Privilege Perks */}
            <div className="bg-[#0E4D64] text-white rounded-3xl p-6 border border-[#0E4D64] shadow-md space-y-3.5">
              <h4 className="font-serif text-lg font-bold text-[#EFE7D8] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#C5A059]" />
                <span>Why Book Direct With Us?</span>
              </h4>
              <ul className="space-y-2.5 text-xs text-[#E0F2FE]/90 font-sans">
                <li className="flex items-start gap-2">
                  <span className="text-[#C5A059] font-bold">✓</span>
                  <span><strong>Best Price Guarantee:</strong> No OTA commissions or hidden booking fees.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C5A059] font-bold">✓</span>
                  <span><strong>Free Homemade Breakfast:</strong> Fresh egg hoppers, tropical fruits &amp; Ceylon tea daily.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C5A059] font-bold">✓</span>
                  <span><strong>Host Travel Advice:</strong> Free assistance organizing tuk-tuks, Galle Fort guides &amp; airport cabs.</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Right: Combined Direct Booking & Enquiry Module (Span 8) */}
          <div className="lg:col-span-8">
            <SanithuBookingEnquiry />
          </div>

        </div>

      </div>
    </section>
  );
}
