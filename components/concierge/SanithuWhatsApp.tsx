'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { sanithuInfo } from '@/lib/sanithu-data';

export function SanithuWhatsApp() {
  const whatsappUrl = `https://wa.me/${sanithuInfo.whatsapp.replace('+', '')}?text=Hello!%20I%20would%20like%20to%20inquire%20about%20booking%20a%20stay%20at%20Liora%20Homestay%20%26%20Villa%20Galle.`;

  return (
    <div className="fixed bottom-6 right-6 z-50 group">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#10B981] hover:bg-[#059669] text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 border-2 border-white"
      >
        <MessageCircle className="w-7 h-7 fill-white text-[#10B981]" />

        {/* Pulse beacon ring */}
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#0284C7] border-2 border-white animate-pulse" />

        {/* Tooltip on hover */}
        <span className="absolute right-16 px-3.5 py-1.5 rounded-xl bg-[#072B3B] text-white text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg border border-white/10">
          Chat with Host
        </span>
      </a>
    </div>
  );
}
