'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Calendar, ArrowRight, ChevronDown, Sparkles, Compass } from 'lucide-react';
import { ThemaCollectionEmblem, EcoLeaf, AyurvedaLotus } from '../svg';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resortsDropdown, setResortsDropdown] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const resortProperties = [
    { name: 'Aliya Resort & Spa', location: 'Sigiriya · Cultural Triangle', tag: 'Eco Luxury' },
    { name: 'Maalu Maalu Resort & Spa', location: 'Passekudah · East Coast', tag: 'Coastal Escape' },
    { name: 'Mountbatten Bungalow', location: 'Kandy · Central Highlands', tag: 'Heritage Manor' },
    { name: 'Wild Glamping Gal Oya', location: 'Gal Oya National Park', tag: 'Wildlife Safari' },
    { name: 'Ayurvie Weligama & Sigiriya', location: 'Weligama · South Coast', tag: 'Ayurvedic Retreat' },
    { name: "Heli's Villa & Sanctuary", location: 'Unawatuna · Galle Coast', tag: 'Boutique Garden' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Banner with Eco-Heritage Message */}
      <div className="bg-[#163022] text-[#E6D5B8] py-1.5 px-4 text-center text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-medium border-b border-[#C5A880]/20 flex items-center justify-center gap-3">
        <span className="hidden sm:inline">🍃 Authentic Sri Lankan Experiences</span>
        <span className="hidden sm:inline">·</span>
        <span>Eco-Luxury &amp; Sustainable Hospitality</span>
        <span className="hidden sm:inline">·</span>
        <span className="text-[#C5A880] font-semibold">Best Direct Booking Rates</span>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-[#163022]/98 backdrop-blur-md shadow-xl text-white py-3 border-b border-[#C5A880]/30'
            : 'bg-[#163022]/90 backdrop-blur-sm text-white py-4 border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Brand Logo & Wordmark */}
            <Link href="/" className="flex items-center gap-3 group">
              <ThemaCollectionEmblem className="w-8 h-8 sm:w-9 sm:h-9 text-[#C5A880] shrink-0 group-hover:rotate-12 transition-transform duration-500" />
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl tracking-[0.16em] uppercase font-normal text-white group-hover:text-[#E6D5B8] transition-colors">
                  THEMA COLLECTION
                </span>
                <span className="text-[9px] uppercase tracking-[0.3em] text-[#C5A880] font-sans -mt-0.5">
                  Sri Lanka · Eco Luxury
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
              {/* Dropdown for Hotels & Resorts */}
              <div 
                className="relative py-2"
                onMouseEnter={() => setResortsDropdown(true)}
                onMouseLeave={() => setResortsDropdown(false)}
              >
                <button className="flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-medium text-white/90 hover:text-[#C5A880] transition-colors py-1">
                  <span>Resorts &amp; Villas</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${resortsDropdown ? 'rotate-180 text-[#C5A880]' : ''}`} />
                </button>

                {resortsDropdown && (
                  <div className="absolute top-full left-0 w-80 bg-[#163022] rounded-2xl shadow-2xl border border-[#C5A880]/30 p-3 animate-fade-in">
                    <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#C5A880] px-3 py-1.5 border-b border-white/10">
                      Thematic Properties
                    </div>
                    <div className="mt-1 space-y-1">
                      {resortProperties.map((resort, idx) => (
                        <Link
                          key={idx}
                          href="/rooms"
                          onClick={() => setResortsDropdown(false)}
                          className="block p-2.5 rounded-xl hover:bg-white/10 transition-colors group"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-serif font-medium text-white group-hover:text-[#E6D5B8]">
                              {resort.name}
                            </span>
                            <span className="text-[9px] uppercase tracking-wider text-[#C5A880] bg-black/20 px-2 py-0.5 rounded-full">
                              {resort.tag}
                            </span>
                          </div>
                          <span className="text-[10px] text-gray-400 block mt-0.5 font-sans">
                            {resort.location}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/experiences"
                className="text-xs uppercase tracking-[0.18em] font-medium text-white/90 hover:text-[#C5A880] transition-colors"
              >
                Experiences
              </Link>

              <Link
                href="/dining"
                className="text-xs uppercase tracking-[0.18em] font-medium text-white/90 hover:text-[#C5A880] transition-colors"
              >
                Dining &amp; Farm
              </Link>

              <Link
                href="/gallery"
                className="text-xs uppercase tracking-[0.18em] font-medium text-white/90 hover:text-[#C5A880] transition-colors"
              >
                Gallery
              </Link>

              <Link
                href="/about"
                className="text-xs uppercase tracking-[0.18em] font-medium text-white/90 hover:text-[#C5A880] transition-colors"
              >
                Sustainability &amp; Story
              </Link>

              <Link
                href="/blog"
                className="text-xs uppercase tracking-[0.18em] font-medium text-white/90 hover:text-[#C5A880] transition-colors"
              >
                Journal
              </Link>
            </nav>

            {/* Right Action: BOOK A STAY */}
            <div className="flex items-center gap-3">
              <Link
                href="/booking"
                className="px-5 sm:px-6 py-2.5 bg-gradient-to-r from-[#C5A880] to-[#A8875A] hover:from-[#d4b483] hover:to-[#b89564] text-[#0F2318] text-xs uppercase tracking-[0.2em] font-bold rounded-full transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5 flex items-center gap-2"
              >
                <Calendar className="w-3.5 h-3.5 text-[#0F2318]" />
                <span>Book A Stay</span>
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-white/90 hover:text-white lg:hidden rounded-lg hover:bg-white/10 transition-colors"
                aria-label="Toggle Navigation"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#163022] border-b border-[#C5A880]/30 text-white p-6 shadow-2xl animate-fade-in max-h-[85vh] overflow-y-auto">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 pb-3 border-b border-white/10">
              <ThemaCollectionEmblem className="w-6 h-6 text-[#C5A880]" />
              <span className="font-serif text-lg tracking-wider text-white">THEMA COLLECTION</span>
            </div>

            <nav className="flex flex-col gap-2">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm uppercase tracking-wider text-white hover:text-[#C5A880] font-medium"
              >
                Home
              </Link>
              <Link
                href="/rooms"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm uppercase tracking-wider text-white hover:text-[#C5A880] font-medium"
              >
                All Resorts &amp; Villas
              </Link>
              <Link
                href="/experiences"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm uppercase tracking-wider text-white hover:text-[#C5A880] font-medium"
              >
                Experiences &amp; Safaris
              </Link>
              <Link
                href="/dining"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm uppercase tracking-wider text-white hover:text-[#C5A880] font-medium"
              >
                Organic Farm-to-Table Dining
              </Link>
              <Link
                href="/gallery"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm uppercase tracking-wider text-white hover:text-[#C5A880] font-medium"
              >
                Visual Gallery
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm uppercase tracking-wider text-white hover:text-[#C5A880] font-medium"
              >
                Eco Sustainability &amp; Heritage
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm uppercase tracking-wider text-white hover:text-[#C5A880] font-medium"
              >
                Contact &amp; Concierge
              </Link>
            </nav>

            <div className="pt-3 border-t border-white/10">
              <Link
                href="/booking"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 bg-[#C5A880] text-[#0F2318] text-xs uppercase tracking-widest font-bold rounded-xl text-center flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4 text-[#0F2318]" />
                <span>Check Availability &amp; Rates</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
