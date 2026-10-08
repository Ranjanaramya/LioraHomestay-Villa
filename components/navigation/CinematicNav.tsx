'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight, Compass } from 'lucide-react';
import { KayaLogo } from '../svg/CeylonDecorations';

interface CinematicNavProps {
  onOpenBooking?: () => void;
}

export function CinematicNav({ onOpenBooking }: CinematicNavProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#stays', label: 'Stay' },
    { href: '#experiences', label: 'Experiences' },
    { href: '#dining', label: 'Dining' },
    { href: '#story', label: 'Our Story' },
    { href: '#journal', label: 'Journal' },
  ];

  const fullscreenLinks = [
    { href: '#stays', label: 'STAY', desc: 'Sanctuary Villas & Ocean Pavilions' },
    { href: '#experiences', label: 'EXPERIENCES', desc: 'Wildlife Safaris, Tea & Coral Reefs' },
    { href: '#dining', label: 'DINING', desc: 'The Table & Organic Ceylon Cuisine' },
    { href: '#story', label: 'OUR STORY', desc: 'Architecture, Heritage & Craft' },
    { href: '#sustainability', label: 'SUSTAINABILITY', desc: 'A Stay With Purpose' },
    { href: '#journal', label: 'JOURNAL', desc: 'Stories from Sri Lanka' },
    { href: '#destination', label: 'DESTINATION', desc: 'Southern Coast, Sri Lanka' },
    { href: '#contact', label: 'CONTACT', desc: 'Concierge & Reservations' },
  ];

  const handleBookClick = (e: React.MouseEvent) => {
    if (onOpenBooking) {
      e.preventDefault();
      onOpenBooking();
      setIsMenuOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#F7F3EA]/95 backdrop-blur-md shadow-xs py-3.5 border-b border-[#E9DDC8]/80 text-[#183A2E]'
            : 'bg-transparent py-5 sm:py-6 text-[#183A2E]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* LEFT: Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <KayaLogo className="w-8 h-8 sm:w-9 sm:h-9 text-[#183A2E] group-hover:text-[#B79B63] transition-colors" />
              <div className="flex flex-col">
                <span className="font-serif text-lg sm:text-xl font-medium tracking-[0.14em] uppercase text-[#183A2E]">
                  KAYA CEYLON
                </span>
                <span className="text-[9px] uppercase tracking-[0.26em] text-[#73543C] font-sans -mt-0.5">
                  Resort &amp; Sanctuary
                </span>
              </div>
            </Link>

            {/* CENTER: Minimal Editorial Links */}
            <nav className="hidden md:flex items-center gap-8 lg:gap-10">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-xs uppercase tracking-[0.2em] font-medium text-[#242522]/85 hover:text-[#183A2E] transition-colors relative group py-1"
                >
                  <span>{link.label}</span>
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-[#B79B63] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* RIGHT: Book Your Stay CTA & Menu Toggle */}
            <div className="flex items-center gap-4">
              <a
                href="#booking"
                onClick={handleBookClick}
                className="hidden sm:inline-flex items-center gap-2 px-6 py-2.5 bg-[#183A2E] hover:bg-[#242522] text-[#F7F3EA] text-xs uppercase tracking-[0.2em] font-medium rounded-full transition-all duration-300 shadow-xs hover:shadow-md hover:-translate-y-0.5"
              >
                <span>Book Your Stay</span>
              </a>

              {/* Hamburger Button */}
              <button
                onClick={() => setIsMenuOpen(true)}
                className="p-2 text-[#183A2E] hover:text-[#B79B63] transition-colors flex items-center gap-2"
                aria-label="Open fullscreen navigation menu"
              >
                <span className="hidden lg:inline text-xs uppercase tracking-[0.18em] font-medium">Menu</span>
                <Menu className="w-6 h-6 stroke-[1.5]" />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Fullscreen Overlay Cinematic Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#183A2E] text-[#F7F3EA] flex flex-col justify-between p-6 sm:p-12 overflow-y-auto"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between max-w-7xl mx-auto w-full">
              <div className="flex items-center gap-2.5">
                <KayaLogo className="w-8 h-8 text-[#B79B63]" />
                <span className="font-serif text-lg tracking-[0.16em] uppercase text-white">
                  KAYA CEYLON
                </span>
              </div>

              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-3 text-white/80 hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-all"
                aria-label="Close menu"
              >
                <X className="w-6 h-6 stroke-[1.5]" />
              </button>
            </div>

            {/* Menu Links in Large Serif */}
            <div className="max-w-4xl mx-auto w-full my-auto py-8 sm:py-10">
              <nav className="flex flex-col gap-3 sm:gap-5">
                {fullscreenLinks.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.08 + idx * 0.04 }}
                    className="group flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-white/10 pb-3 hover:border-[#B79B63] transition-colors"
                  >
                    <span className="font-serif text-2xl sm:text-4xl lg:text-5xl text-white group-hover:text-[#B79B63] transition-colors font-light tracking-tight">
                      {item.label}
                    </span>
                    <span className="text-xs uppercase tracking-[0.2em] text-[#E9DDC8]/60 group-hover:text-[#E9DDC8] transition-colors font-sans mt-0.5 sm:mt-0">
                      {item.desc}
                    </span>
                  </motion.a>
                ))}
              </nav>

              <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
                <a
                  href="#booking"
                  onClick={handleBookClick}
                  className="px-8 py-4 bg-[#B79B63] hover:bg-[#c9ae77] text-[#183A2E] text-xs uppercase tracking-[0.24em] font-bold rounded-full transition-all duration-300 shadow-xl flex items-center gap-2.5"
                >
                  <span>BOOK YOUR STAY</span>
                  <ArrowRight className="w-4 h-4 text-[#183A2E]" />
                </a>

                <div className="text-xs text-[#E9DDC8]/70 font-sans">
                  <span>Southern Coastal Province, Sri Lanka</span>
                  <span className="mx-2">·</span>
                  <span>concierge@kayaceylon.com</span>
                </div>
              </div>
            </div>

            {/* Bottom Footer info in Menu */}
            <div className="max-w-7xl mx-auto w-full pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-white/50">
              <p>© {new Date().getFullYear()} Kaya Ceylon Resort &amp; Sanctuary. All Rights Reserved.</p>
              <span className="italic font-serif text-[#B79B63]">Ayubowan · In Serenity We Welcome You</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
