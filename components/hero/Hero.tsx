'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Compass, Calendar, ChevronRight, ChevronLeft, Sparkles, MapPin, Users, Search } from 'lucide-react';
import { ThemaCollectionEmblem, TaperedGoldUnderline, CrestDivider } from '../svg';

const heroSlides = [
  {
    id: 'aliya',
    title: 'Aliya Resort & Spa',
    location: 'Sigiriya · Cultural Triangle',
    tagline: 'Eco-Luxury Overlooking the Ancient Rock Fortress',
    description: 'Immerse in the rustic charm of the Sigiriya wilderness, where panoramic views of the eighth wonder of the world meet Ayurvedic tranquility.',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1800&q=85',
    category: 'Eco Luxury Resort',
  },
  {
    id: 'wild-glamping',
    title: 'Wild Glamping Gal Oya',
    location: 'Gal Oya National Park · Untamed Wilderness',
    tagline: 'Off-Grid Luxury Tented Safari in the Wild Heart of Sri Lanka',
    description: 'Encounter swimming elephants, sacred Vedda indigenous trails, and starlit campfire dining in Sri Lanka’s most pristine national park.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1800&q=85',
    category: 'Wild Safari Glamping',
  },
  {
    id: 'maalu-maalu',
    title: 'Maalu Maalu Resort & Spa',
    location: 'Passekudah Bay · East Coast',
    tagline: 'Traditional Fishing Village Inspired Coastal Sanctuary',
    description: 'Pristine calm turquoise waters, wooden chalets inspired by traditional fishing wadiyas, and world-class fresh seafood dining on golden sands.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=85',
    category: 'Beach & Marine Resort',
  },
  {
    id: 'mountbatten',
    title: 'Mountbatten Bungalow',
    location: 'Kandy · Highland Tea Country',
    tagline: 'Colonial Aristocracy & Tea Planter Heritage Manor',
    description: 'Step into history at Lord Louis Mountbatten’s wartime headquarters, surrounded by century-old gardens, high tea verandahs, and mist-veiled hills.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85',
    category: 'Heritage Tea Manor',
  },
  {
    id: 'helis-villa',
    title: "Heli's Villa & Sanctuary",
    location: 'Unawatuna · Southern Coastal Province',
    tagline: 'Secluded Palm Oasis with Four-Poster Canopy Suites',
    description: 'A serene boutique hideaway nestled in tropical coconut groves, just moments from Bonavista Beach and historic Galle Fort.',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1800&q=85',
    category: 'Boutique Garden Villa',
  },
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedProperty, setSelectedProperty] = useState('all');
  const [checkIn, setCheckIn] = useState(() => {
    const today = new Date();
    today.setDate(today.getDate() + 7);
    return today.toISOString().split('T')[0];
  });
  const [checkOut, setCheckOut] = useState(() => {
    const today = new Date();
    today.setDate(today.getDate() + 10);
    return today.toISOString().split('T')[0];
  });
  const [guests, setGuests] = useState('2');

  // Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[currentSlide];

  return (
    <section className="relative min-h-screen flex flex-col justify-between bg-[#0F2318] text-white pt-28 pb-10 overflow-hidden">
      {/* Background Cinematic Slide with AnimatePresence */}
      <div className="absolute inset-0 -z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
              referrerPolicy="no-referrer"
            />
            {/* Cinematic Multi-stop Gradient Scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F2318] via-[#0F2318]/50 to-[#0F2318]/70" />
            <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#0F2318]/40 to-[#0F2318]/80 pointer-events-none" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Hero Content Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-12 sm:py-16">
        <div className="max-w-3xl">
          
          {/* Tag / Category Badge */}
          <motion.div
            key={`badge-${slide.id}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#163022]/90 border border-[#C5A880]/40 backdrop-blur-md mb-6 shadow-md"
          >
            <ThemaCollectionEmblem className="w-4 h-4 text-[#C5A880]" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.24em] font-semibold text-[#E6D5B8]">
              {slide.category} · {slide.location}
            </span>
          </motion.div>

          {/* Main Display Headline */}
          <motion.h1
            key={`title-${slide.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight leading-[1.08] text-white drop-shadow-md"
          >
            {slide.title}
          </motion.h1>

          {/* Golden Subtitle */}
          <motion.div
            key={`tagline-${slide.id}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-3 font-serif italic text-xl sm:text-2xl lg:text-3xl text-thema-gold-gradient font-normal"
          >
            {slide.tagline}
          </motion.div>

          {/* Narrative description */}
          <motion.p
            key={`desc-${slide.id}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-5 text-sm sm:text-base md:text-lg text-[#E6D5B8]/90 font-sans font-light leading-relaxed max-w-2xl drop-shadow-sm"
          >
            {slide.description}
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            key={`cta-${slide.id}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/rooms"
              className="px-8 py-4 bg-gradient-to-r from-[#C5A880] to-[#A8875A] hover:from-[#d4b483] hover:to-[#b89564] text-[#0F2318] text-xs uppercase tracking-[0.2em] font-bold rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-0.5 flex items-center gap-2.5 group"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#0F2318]" />
            </Link>

            <Link
              href="/about"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-[#C5A880]/50 backdrop-blur-md text-xs uppercase tracking-[0.2em] font-semibold rounded-full transition-all duration-300 flex items-center gap-2"
            >
              <Compass className="w-4 h-4 text-[#C5A880]" />
              <span>Our Eco Story</span>
            </Link>
          </motion.div>

        </div>
      </div>

      {/* Floating Thema Collection Reservation Bar & Slide Switcher */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Booking Engine Pill */}
        <div className="bg-[#163022]/95 backdrop-blur-xl border border-[#C5A880]/35 rounded-3xl p-5 sm:p-6 shadow-2xl mb-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = `/booking?property=${selectedProperty}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`;
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end"
          >
            {/* Property Selector */}
            <div className="lg:col-span-4 space-y-1.5">
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#C5A880] font-semibold">
                Select Destination / Resort
              </label>
              <div className="relative">
                <select
                  value={selectedProperty}
                  onChange={(e) => setSelectedProperty(e.target.value)}
                  className="w-full bg-[#0F2318]/90 border border-white/20 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-1 focus:ring-[#C5A880] appearance-none"
                >
                  <option value="all">All Thema Collection Resorts</option>
                  <option value="aliya">Aliya Resort &amp; Spa (Sigiriya)</option>
                  <option value="wild-glamping">Wild Glamping Gal Oya</option>
                  <option value="maalu-maalu">Maalu Maalu Resort &amp; Spa (Passekudah)</option>
                  <option value="mountbatten">Mountbatten Bungalow (Kandy)</option>
                  <option value="ayurvie">Ayurvie Weligama &amp; Sigiriya</option>
                  <option value="helis-villa">Heli&apos;s Villa &amp; Sanctuary (Unawatuna)</option>
                </select>
                <MapPin className="w-4 h-4 text-[#C5A880] absolute right-3 top-3 pointer-events-none" />
              </div>
            </div>

            {/* Check-In */}
            <div className="lg:col-span-2 space-y-1.5">
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#C5A880] font-semibold">
                Check-In
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full bg-[#0F2318]/90 border border-white/20 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#C5A880]"
                required
              />
            </div>

            {/* Check-Out */}
            <div className="lg:col-span-2 space-y-1.5">
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#C5A880] font-semibold">
                Check-Out
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full bg-[#0F2318]/90 border border-white/20 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#C5A880]"
                required
              />
            </div>

            {/* Guests */}
            <div className="lg:col-span-2 space-y-1.5">
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#C5A880] font-semibold">
                Guests
              </label>
              <div className="relative">
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full bg-[#0F2318]/90 border border-white/20 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#C5A880] appearance-none"
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5">5+ Villa Buyout</option>
                </select>
                <Users className="w-4 h-4 text-[#C5A880] absolute right-3 top-3 pointer-events-none" />
              </div>
            </div>

            {/* Submit */}
            <div className="lg:col-span-2">
              <button
                type="submit"
                className="w-full py-3 px-4 bg-gradient-to-r from-[#C5A880] to-[#A8875A] hover:from-[#d4b483] hover:to-[#b89564] text-[#0F2318] text-xs uppercase tracking-[0.16em] font-bold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 h-[42px]"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Find Rooms</span>
              </button>
            </div>
          </form>
        </div>

        {/* Slide Indicator Switcher Tabs */}
        <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-4">
          <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-1">
            {heroSlides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setCurrentSlide(idx)}
                className={`text-left px-3 sm:px-4 py-1.5 rounded-full text-xs transition-all duration-300 shrink-0 flex items-center gap-2 ${
                  currentSlide === idx
                    ? 'bg-[#C5A880] text-[#0F2318] font-bold shadow-md'
                    : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                <span className="truncate">{s.title}</span>
              </button>
            ))}
          </div>

          <div className="hidden sm:flex items-center gap-1.5 text-white/80">
            <button
              onClick={() => setCurrentSlide((prev) => (prev > 0 ? prev - 1 : heroSlides.length - 1))}
              className="p-2 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Previous Resort"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono text-[#C5A880]">{currentSlide + 1} / {heroSlides.length}</span>
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
              className="p-2 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Next Resort"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
