'use client';

import React, { useState } from 'react';
import { MessageSquare, X, Send, Sparkles, Clock, ChevronRight } from 'lucide-react';
import { KayaLogo } from '../svg/CeylonDecorations';

export function WhatsAppFloating() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  const quickPrompts = [
    'Check Ocean Canopy Villa availability',
    'Arrange private Colombo airport transfer',
    'Inquire about in-villa dining & chef',
    'Ask about Galle Fort & tea estate tours',
  ];

  const handleSendWhatsApp = (customMsg?: string) => {
    const textToSend = customMsg || message || 'Hello Kaya Ceylon concierge, I would like to inquire about a reservation.';
    const encodedText = encodeURIComponent(textToSend);
    const phone = '94771234567';
    window.open(`https://wa.me/${phone}?text=${encodedText}`, '_blank');
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative group w-14 h-14 bg-[#183A2E] hover:bg-[#242522] text-white rounded-full shadow-2xl border border-[#B79B63]/40 transition-all duration-300 hover:scale-105 flex items-center justify-center"
          aria-label="Open Kaya Ceylon Concierge Chat"
        >
          {/* Green online badge */}
          <span className="absolute top-0 right-0 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B79B63] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#B79B63] border-2 border-white"></span>
          </span>

          <MessageSquare className="w-6 h-6 text-[#F7F3EA]" />
        </button>
      </div>

      {/* Interactive Concierge Drawer / Popup */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-[92vw] sm:w-[380px] bg-[#F7F3EA] rounded-3xl shadow-2xl border border-[#E9DDC8] overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="bg-[#183A2E] p-5 text-white relative">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-[#B79B63]">
                <KayaLogo className="w-6 h-6 text-[#B79B63]" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="font-serif text-base font-medium text-white">Kaya Ceylon Concierge</h4>
                  <Sparkles className="w-3.5 h-3.5 text-[#B79B63]" />
                </div>
                <p className="text-[11px] text-[#E9DDC8]/80 font-sans flex items-center gap-1 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  Southern Coast, Sri Lanka · Online
                </p>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="p-5 space-y-4 max-h-[380px] overflow-y-auto">
            <div className="bg-white p-3.5 rounded-2xl rounded-tl-xs text-xs text-[#183A2E]/90 font-sans leading-relaxed border border-[#E9DDC8]">
              Ayubowan! 🙏 Welcome to Kaya Ceylon Resort &amp; Sanctuary. How may our concierge team assist you today?
            </div>

            <div>
              <span className="text-[10px] uppercase tracking-wider font-bold text-gray-500 block mb-2 font-sans">
                Quick Inquiries
              </span>
              <div className="space-y-1.5">
                {quickPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setMessage(prompt);
                      handleSendWhatsApp(prompt);
                    }}
                    className="w-full text-left p-2.5 text-xs text-[#183A2E] hover:text-[#183A2E] bg-white hover:bg-[#E9DDC8]/40 rounded-xl transition-colors font-medium flex items-center justify-between group border border-[#E9DDC8]/60"
                  >
                    <span>{prompt}</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform text-[#B79B63]" />
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-[#E9DDC8]">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your question or request..."
                rows={2}
                className="w-full p-3 text-xs bg-white rounded-xl border border-[#E9DDC8] focus:outline-none focus:ring-1 focus:ring-[#183A2E] resize-none text-[#183A2E]"
              />

              <button
                onClick={() => handleSendWhatsApp()}
                className="w-full mt-2 py-3 bg-[#183A2E] hover:bg-[#242522] text-[#F7F3EA] text-xs uppercase tracking-wider font-semibold rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-3.5 h-3.5 text-[#B79B63]" />
                <span>Start Direct Chat</span>
              </button>
            </div>
          </div>

          <div className="bg-[#E9DDC8]/30 px-4 py-2 text-[10px] text-center text-gray-600 font-sans border-t border-[#E9DDC8] flex items-center justify-center gap-1">
            <Clock className="w-3 h-3 text-[#B79B63]" />
            <span>Southern Coast, Sri Lanka (GMT +5:30)</span>
          </div>
        </div>
      )}
    </>
  );
}
