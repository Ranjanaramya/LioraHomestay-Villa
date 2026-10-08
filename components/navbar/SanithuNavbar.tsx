'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Calendar, Phone, MapPin, Compass, ArrowRight, Sparkles } from 'lucide-react';

interface SanithuNavbarProps {
  onOpenBooking?: () => void;
}

const navLinks = [
  { href: '#about', id: 'about', label: 'About' },
  { href: '#rooms', id: 'rooms', label: 'Rooms' },
  { href: '#facilities', id: 'facilities', label: 'Facilities' },
  { href: '#gallery', id: 'gallery', label: 'Gallery' },
  { href: '#explore', id: 'explore', label: 'Explore' },
  { href: '#contact', id: 'contact', label: 'Contact' },
];

export function SanithuNavbar({ onOpenBooking }: SanithuNavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  // Scroll position & Scrollspy detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Scrollspy calculation
      const scrollPosition = window.scrollY + 140; // Offset for sticky navbar
      const sectionIds = navLinks.map((l) => l.id);

      // Check sections from bottom up or top down
      let currentSection = '';
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            currentSection = id;
            break;
          }
        }
      }

      // If scrolled near the bottom of page, highlight contact
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100) {
        currentSection = 'contact';
      }

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll handler with precise header offset
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 75;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(id);
    }
    setMobileMenuOpen(false);
  };

  const handleBookClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const headerOffset = 75;
      const elementPosition = contactSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
    if (onOpenBooking) {
      onOpenBooking();
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Main Bar */}
      <div
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FAF6EE]/95 backdrop-blur-md shadow-md border-b border-[#E6DEC8] py-3'
            : 'bg-[#FAF6EE] py-4 sm:py-5 border-b border-[#E6DEC8]/80'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Brand Logo */}
            <Link 
              href="/" 
              onClick={(e) => {
                if (window.location.pathname === '/') {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  setActiveSection('');
                }
              }}
              className="flex items-center gap-1 group"
            >
              <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#0E4D64] group-hover:text-[#0369A1] transition-colors">
                Liora Homestay
              </span>
              <span className="font-serif italic font-normal text-2xl sm:text-3xl text-[#C5A059] ml-1.5">
                &amp; Villa
              </span>
            </Link>

            {/* Desktop Navigation Links with Active Scroll Indicator */}
            <nav className="hidden md:flex items-center gap-1 lg:gap-2 bg-white/60 p-1.5 rounded-full border border-[#E6DEC8]/70 shadow-2xs">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.id)}
                    className={`relative px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all duration-300 rounded-full ${
                      isActive
                        ? 'bg-[#0E4D64] text-white shadow-xs'
                        : 'text-[#243E48] hover:text-[#0E4D64] hover:bg-amber-50/70'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right Action: Check Availability CTA Button */}
            <div className="flex items-center gap-3">
              <a
                href="#contact"
                onClick={handleBookClick}
                className="hidden sm:inline-flex items-center gap-2 px-6 py-2.5 bg-[#8C4724] hover:bg-[#73381B] text-white text-xs uppercase tracking-wider font-bold rounded-full transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                <span>Check Availability</span>
              </a>

              {/* Mobile Menu Toggle Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-[#0E4D64] hover:text-[#0369A1] md:hidden rounded-lg hover:bg-amber-100/50 transition-colors"
                aria-label="Toggle navigation"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown with Scroll Active States */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF6EE] border-b border-[#E6DEC8] p-6 shadow-xl animate-fade-in">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-1 pb-3 border-b border-[#E6DEC8]">
              <span className="font-serif text-xl font-bold text-[#0E4D64]">Liora Homestay</span>
              <span className="font-serif italic text-xl text-[#C5A059]">&amp; Villa</span>
            </div>

            <nav className="flex flex-col gap-1.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.id)}
                    className={`py-2 px-3.5 rounded-xl text-sm font-semibold transition-colors flex items-center justify-between ${
                      isActive
                        ? 'bg-[#0E4D64] text-white'
                        : 'text-[#243E48] hover:bg-amber-100/50'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="text-xs text-[#C5A059] font-bold uppercase tracking-wider">
                        Active
                      </span>
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-[#E6DEC8]">
              <a
                href="#contact"
                onClick={handleBookClick}
                className="w-full py-3 bg-[#8C4724] hover:bg-[#73381B] text-white text-xs uppercase tracking-wider font-bold rounded-full text-center flex items-center justify-center gap-2 shadow-md"
              >
                <Calendar className="w-4 h-4" />
                <span>Check Availability &amp; Book</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
