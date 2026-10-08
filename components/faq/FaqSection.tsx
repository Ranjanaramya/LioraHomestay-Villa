'use client';

import React, { useState } from 'react';
import { ChevronDown, MessageSquare, Sun } from 'lucide-react';
import Link from 'next/link';
import { FaqItem } from '@/lib/sample-data';
import { CrestDivider, CartoucheBadge, BotanicalOliveBranch } from '../svg';

interface FaqSectionProps {
  faqs: FaqItem[];
}

export function FaqSection({ faqs }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id || null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-20 sm:py-28 bg-gradient-to-b from-[#FFFDF9] via-[#F8FBFC] to-[#FFFDF9] border-b border-amber-200/50 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-14">
          <CartoucheBadge className="mb-4">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#0C4A60] font-bold flex items-center gap-2">
              <BotanicalOliveBranch className="w-4 h-4 text-[#2D6A4F]" />
              Guest Inquiries
            </span>
          </CartoucheBadge>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#072D3B] font-normal tracking-tight">
            Frequently Asked <span className="text-gold-gradient italic font-serif font-medium">Questions</span>
          </h2>

          <div className="my-4">
            <CrestDivider className="w-72 h-6 text-[#D4AF37]" />
          </div>

          <p className="text-sm sm:text-base text-[#0A2E3B]/80 font-sans font-light max-w-xl mx-auto leading-relaxed">
            Everything you need to know about staying, dining, and traveling with Aura Ceylon.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-amber-200 shadow-xs overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggle(faq.id)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-base sm:text-lg text-[#072D3B] font-semibold leading-snug">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center shrink-0 text-[#0C4A60] border border-amber-200 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-[#0C4A60] text-white' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-[#0A2E3B]/85 font-sans leading-relaxed border-t border-amber-100 bg-[#FFFDF9]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions Box */}
        <div className="mt-12 p-6 sm:p-8 bg-white rounded-3xl border border-amber-300 shadow-[0_10px_30px_rgba(12,74,96,0.06)] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-100 to-sky-100 border border-amber-300 flex items-center justify-center text-[#0C4A60] shrink-0">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-base sm:text-lg text-[#072D3B] font-semibold">
                Have a specific question or request?
              </h4>
              <p className="text-xs text-[#0A2E3B]/75 font-sans">
                Our guest concierge team is available 24/7 to assist with bespoke itineraries.
              </p>
            </div>
          </div>
          <Link
            href="/contact"
            className="px-6 py-3 bg-gradient-to-r from-[#0C627D] to-[#0C4A60] hover:from-[#09475B] hover:to-[#073645] text-white text-xs uppercase tracking-[0.16em] font-bold rounded-full transition-all duration-300 whitespace-nowrap shadow-md"
          >
            Contact Concierge
          </Link>
        </div>

      </div>
    </section>
  );
}
