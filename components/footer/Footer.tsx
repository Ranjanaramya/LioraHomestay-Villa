'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, ArrowRight, ShieldCheck, Award } from 'lucide-react';
import { ThemaCollectionEmblem, EcoLeaf } from '../svg';

export function Footer() {
  return (
    <footer className="bg-[#0F2318] text-[#E6D5B8] border-t border-[#C5A880]/30 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-white/10">
          
          {/* Brand Col (Span 4) */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <ThemaCollectionEmblem className="w-10 h-10 text-[#C5A880] shrink-0" />
              <div className="flex flex-col">
                <span className="font-serif text-2xl tracking-[0.16em] uppercase font-normal text-white">
                  THEMA COLLECTION
                </span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A880] font-sans">
                  Sri Lanka · Eco Luxury
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-gray-300 font-sans leading-relaxed">
              An iconic collection of authentic eco-luxury resorts, wildlife glamping sanctuaries, heritage bungalows, and Ayurvedic wellness retreats celebrating the biodiversity and soul of Sri Lanka.
            </p>

            <div className="pt-2 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs text-[#C5A880]">
                <EcoLeaf className="w-4 h-4 text-[#2D5A43]" />
                <span className="tracking-widest uppercase text-[10px] font-bold">EarthCheck Gold Certified Hospitality</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#E6D5B8]/80">
                <ShieldCheck className="w-4 h-4 text-[#C5A880]" />
                <span className="text-[11px]">Zero Single-Use Plastics &amp; 100% Solar-Assisted</span>
              </div>
            </div>
          </div>

          {/* Quick Navigation (Span 2) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif text-sm uppercase tracking-[0.18em] text-white font-semibold">
              Explore
            </h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li><Link href="/" className="hover:text-[#C5A880] transition-colors">Home</Link></li>
              <li><Link href="/rooms" className="hover:text-[#C5A880] transition-colors">Resorts &amp; Villas</Link></li>
              <li><Link href="/experiences" className="hover:text-[#C5A880] transition-colors">Curated Safaris</Link></li>
              <li><Link href="/dining" className="hover:text-[#C5A880] transition-colors">Ahaara Organic Dining</Link></li>
              <li><Link href="/gallery" className="hover:text-[#C5A880] transition-colors">Visual Gallery</Link></li>
              <li><Link href="/about" className="hover:text-[#C5A880] transition-colors">Eco Sustainability</Link></li>
              <li><Link href="/blog" className="hover:text-[#C5A880] transition-colors">Journal &amp; Stories</Link></li>
            </ul>
          </div>

          {/* Thematic Properties List (Span 3) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-sm uppercase tracking-[0.18em] text-white font-semibold">
              Thematic Collection
            </h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li><Link href="/rooms" className="hover:text-[#C5A880] transition-colors">Aliya Resort &amp; Spa (Sigiriya)</Link></li>
              <li><Link href="/rooms" className="hover:text-[#C5A880] transition-colors">Wild Glamping Gal Oya</Link></li>
              <li><Link href="/rooms" className="hover:text-[#C5A880] transition-colors">Maalu Maalu Resort (Passekudah)</Link></li>
              <li><Link href="/rooms" className="hover:text-[#C5A880] transition-colors">Mountbatten Bungalow (Kandy)</Link></li>
              <li><Link href="/rooms" className="hover:text-[#C5A880] transition-colors">Ayurvie Weligama &amp; Sigiriya</Link></li>
              <li><Link href="/rooms" className="hover:text-[#C5A880] transition-colors">Heli&apos;s Villa &amp; Sanctuary</Link></li>
            </ul>
          </div>

          {/* Contact / Enquiries (Span 3) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-sm uppercase tracking-[0.18em] text-white font-semibold">
              Central Reservations
            </h4>
            <div className="space-y-2.5 text-xs text-gray-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5" />
                <span>Thema Collection Head Office, Colombo &amp; Island Sanctuaries, Sri Lanka</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A880] shrink-0" />
                <span>reservations@themacollection.com</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A880] shrink-0" />
                <span>+94 11 738 6386 / +94 77 123 4567</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#C5A880] to-[#A8875A] text-[#0F2318] hover:from-[#d4b483] hover:to-[#b89564] text-xs uppercase tracking-[0.16em] font-bold rounded-full transition-all shadow-md"
              >
                <span>Book Direct &amp; Save</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>

        {/* Legal & Generic Disclaimer Row */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div className="text-center md:text-left">
            <p>© {new Date().getFullYear()} Thema Collection. Authentic Eco-Luxury Hospitality in Sri Lanka. All Rights Reserved.</p>
          </div>

          <div className="flex items-center gap-6 text-xs">
            <Link href="/about" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/about" className="hover:text-white transition-colors">Sustainability Charter</Link>
            <Link href="/sitemap.xml" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
