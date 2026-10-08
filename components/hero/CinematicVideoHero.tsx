'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, Play, Pause, ArrowRight, Compass, Calendar, ChevronDown, MapPin, Users, Search, Sparkles } from 'lucide-react';
import { ThemaCollectionEmblem, CrestDivider, TaperedGoldUnderline } from '../svg';

export function CinematicVideoHero() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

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

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#0F2318] text-white pt-24 sm:pt-28 pb-10">
      {/* Background Cinematic Video with Fallback Image */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          onLoadedData={() => setIsVideoLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            isVideoLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-luxury-resort-with-swimming-pool-42868-large.mp4"
            type="video/mp4"
          />
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-tropical-beach-with-palm-trees-and-blue-sea-42878-large.mp4"
            type="video/mp4"
          />
        </video>

        {/* Fallback & Poster Image while video loads */}
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${
            isVideoLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <Image
            src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1920&q=85"
            alt="Thema Collection Luxury Eco-Resort Sri Lanka"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Cinematic Multi-Layer Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F2318] via-[#0F2318]/45 to-[#0F2318]/65" />
        <div className="absolute inset-0 bg-black/25 pointer-events-none" />
      </div>

      {/* Video Control Buttons (Top Right) */}
      <div className="absolute top-28 sm:top-32 right-4 sm:right-8 z-20 flex items-center gap-2">
        <button
          onClick={togglePlay}
          className="p-2.5 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md text-white/90 hover:text-white border border-white/20 transition-all shadow-lg"
          aria-label={isPlaying ? 'Pause ambient video' : 'Play ambient video'}
          title={isPlaying ? 'Pause video' : 'Play video'}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
        <button
          onClick={toggleMute}
          className="p-2.5 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md text-white/90 hover:text-white border border-white/20 transition-all shadow-lg"
          aria-label={isMuted ? 'Unmute ambient sounds' : 'Mute ambient sounds'}
          title={isMuted ? 'Unmute audio' : 'Mute audio'}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#C5A880]" />}
        </button>
      </div>

      {/* Hero Center Editorial Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-10 sm:py-16 text-center flex flex-col items-center">
        
        {/* Category Plaque */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-[#163022]/90 border border-[#C5A880]/45 backdrop-blur-md mb-6 shadow-xl"
        >
          <ThemaCollectionEmblem className="w-4 h-4 text-[#C5A880]" />
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.28em] font-semibold text-[#E6D5B8]">
            THEMA COLLECTION · RESPLENDENT SRI LANKA
          </span>
        </motion.div>

        {/* Display Title */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight leading-[1.06] text-white drop-shadow-lg max-w-5xl"
        >
          Where Eco-Luxury Meets{' '}
          <span className="block italic text-thema-gold-gradient font-serif font-light mt-1 sm:mt-2">
            Ancient Serenity
          </span>
        </motion.h1>

        {/* Tapered Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.8 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-72 sm:w-96 my-4"
        >
          <TaperedGoldUnderline className="w-full h-3 text-[#C5A880]" />
        </motion.div>

        {/* Narrative Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="text-sm sm:text-base md:text-lg text-[#E6D5B8]/95 font-sans font-light leading-relaxed max-w-2xl drop-shadow-sm"
        >
          Immerse in handcrafted sanctuaries across Sigiriya, Gal Oya, Kandy, and Passekudah. Sustainable living rooted in the heart of Ceylon.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#rooms"
            className="px-8 py-4 bg-gradient-to-r from-[#C5A880] to-[#A8875A] hover:from-[#d4b483] hover:to-[#b89564] text-[#0F2318] text-xs uppercase tracking-[0.2em] font-bold rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-0.5 flex items-center gap-2 group"
          >
            <span>Explore The Collection</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#0F2318]" />
          </a>

          <a
            href="#intro"
            className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-[#C5A880]/50 backdrop-blur-md text-xs uppercase tracking-[0.2em] font-semibold rounded-full transition-all duration-300 flex items-center gap-2"
          >
            <Compass className="w-4 h-4 text-[#C5A880]" />
            <span>Discover The Story</span>
          </a>
        </motion.div>

      </div>

      {/* Floating Availability Quick Booking Bar */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-[#163022]/95 backdrop-blur-xl border border-[#C5A880]/40 rounded-3xl p-5 sm:p-6 shadow-2xl">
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
                Destination / Sanctuary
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
                Check-In Date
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
                Check-Out Date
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
                <span>Check Rates</span>
              </button>
            </div>
          </form>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center pt-4">
          <a
            href="#intro"
            className="flex items-center gap-2 text-xs text-[#E6D5B8]/80 hover:text-white transition-colors"
          >
            <span className="uppercase tracking-[0.2em] text-[10px]">Scroll to Explore</span>
            <ChevronDown className="w-3.5 h-3.5 animate-bounce text-[#C5A880]" />
          </a>
        </div>
      </div>
    </section>
  );
}
