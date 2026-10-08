'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, ArrowRight, Instagram } from 'lucide-react';
import { KayaLogo } from '../svg/CeylonDecorations';

export function CinematicFooter() {
  return (
    <footer className="bg-[#183A2E] text-[#F7F3EA] border-t border-[#B79B63]/25 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-white/10">
          
          {/* Brand Col (Span 5) */}
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <KayaLogo className="w-9 h-9 text-[#B79B63]" />
              <div className="flex flex-col">
                <span className="font-serif text-xl font-medium tracking-[0.16em] uppercase text-white">
                  KAYA CEYLON
                </span>
                <span className="text-[9px] uppercase tracking-[0.28em] text-[#E9DDC8]/80 font-sans">
                  Resort &amp; Sanctuary · Sri Lanka
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-gray-300 font-sans font-light leading-relaxed max-w-sm">
              An intimate coastal retreat where tropical nature, Geoffrey Bawa-inspired architecture, and genuine Sri Lankan hospitality meet.
            </p>

            <div className="pt-2 text-xs font-serif italic text-[#B79B63]">
              &ldquo;Ayubowan — May you be gifted with long life and enduring peace.&rdquo;
            </div>
          </div>

          {/* Nav Links (Span 3) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-xs uppercase tracking-[0.2em] text-[#B79B63] font-semibold">
              The Sanctuary
            </h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li><a href="#stays" className="hover:text-[#B79B63] transition-colors">Our Stays &amp; Villas</a></li>
              <li><a href="#experiences" className="hover:text-[#B79B63] transition-colors">Curated Experiences</a></li>
              <li><a href="#dining" className="hover:text-[#B79B63] transition-colors">The Table &amp; Dining</a></li>
              <li><a href="#story" className="hover:text-[#B79B63] transition-colors">Our Story &amp; Ethos</a></li>
              <li><a href="#location" className="hover:text-[#B79B63] transition-colors">Location &amp; Access</a></li>
            </ul>
          </div>

          {/* Contact (Span 4) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-serif text-xs uppercase tracking-[0.2em] text-[#B79B63] font-semibold">
              Reservations &amp; Concierge
            </h4>
            <div className="space-y-2.5 text-xs text-gray-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B79B63] shrink-0 mt-0.5" />
                <span>Southern Coastal Province, Sri Lanka (06°01&apos;49&quot;N 80°14&apos;26&quot;E)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B79B63] shrink-0" />
                <span>concierge@kayaceylon.com</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B79B63] shrink-0" />
                <span>+94 77 123 4567</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#booking"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#B79B63] text-[#183A2E] text-xs uppercase tracking-[0.18em] font-semibold rounded-full hover:bg-[#c9ae77] transition-colors"
              >
                <span>Book Direct</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

        {/* Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} Kaya Ceylon Resort &amp; Sanctuary. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/about" className="hover:text-white transition-colors">Terms of Stay</Link>
            <Link href="/sitemap.xml" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
