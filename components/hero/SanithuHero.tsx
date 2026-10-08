'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, MapPin, Sparkles, Coffee, Trees, Maximize2, X, ArrowRight, Star, Waves } from 'lucide-react';
import { sanithuHeroCards, sanithuInfo } from '@/lib/sanithu-data';

export function SanithuHero() {
  const [activeModalCard, setActiveModalCard] = useState<string | null>(null);

  const selectedCard = sanithuHeroCards.find((c) => c.id === activeModalCard);

  return (
    <section className="relative w-full min-h-screen bg-[#FAF7F2] text-[#1E3A45] pt-28 sm:pt-32 pb-16 lg:pb-24 overflow-hidden">
      {/* ========================================================= */}
      {/* TASTEFUL, SOFT TROPICAL COLOR WASH (SUBTLE & NON-OVERWHELMING) */}
      {/* ========================================================= */}
      {/* Soft Sky & Ocean Lagoon Glow in top right */}
      <div className="absolute top-[-40px] right-[-40px] w-[600px] h-[600px] bg-gradient-to-bl from-[#E0F2FE]/45 via-[#E6FFFA]/30 to-transparent rounded-full filter blur-3xl pointer-events-none -z-0" />
      
      {/* Soft Warm Morning Sunlight in center/left */}
      <div className="absolute top-16 left-[8%] w-[520px] h-[520px] bg-gradient-to-br from-[#FEF3C7]/40 via-[#FED7AA]/25 to-transparent rounded-full filter blur-3xl pointer-events-none -z-0" />
      
      {/* Soft Garden Mint Whisper in bottom left */}
      <div className="absolute bottom-[-30px] left-[-30px] w-[480px] h-[480px] bg-gradient-to-tr from-[#E6F4EA]/45 via-[#F0FDF4]/30 to-transparent rounded-full filter blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 items-center">
          
          {/* ========================================================= */}
          {/* LEFT COLUMN: EDITORIAL BRAND NARRATIVE & HIGHLIGHTS        */}
          {/* ========================================================= */}
          <div className="lg:col-span-5 xl:col-span-5 flex flex-col items-start lg:pr-3">
            
            {/* 1. Soft Island Kicker Badge (Gentle Sea Glass Tint) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF6F3] border border-[#CCE7E0] text-[#0C5858] shadow-2xs mb-5"
            >
              <Compass className="w-3.5 h-3.5 text-[#C59B4B]" />
              <span className="text-[11px] uppercase tracking-[0.22em] font-bold text-[#0C5858]">
                BOUTIQUE TROPICAL STAY • GALLE
              </span>
            </motion.div>

            {/* 2. Headline: Bold, High-End Editorial Typography with Warm Gold */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#0C4E63] leading-[1.08] tracking-tight"
            >
              Liora Homestay
              <span className="block mt-1 sm:mt-2">
                <span className="font-serif italic font-normal text-[#C59B4B] mr-3">
                  &amp; Villa
                </span>
                <span className="inline-block relative px-5 py-1 rounded-full bg-[#FDF7ED] text-[#0C4E63] font-serif italic font-bold shadow-2xs border border-[#ECD9BE]">
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span className="tracking-wide">Galle</span>
                    <span className="text-[#0284C7] text-xs font-mono not-italic font-normal">≈</span>
                  </span>
                  {/* Refined Hand-Drawn Coastal Wave SVG */}
                  <svg
                    className="absolute -bottom-2.5 left-2.5 w-[calc(100%-20px)] h-3 pointer-events-none overflow-visible"
                    viewBox="0 0 100 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 7C18 1.5 35 11 52 6C69 1 85 9.5 98 4"
                      stroke="#C59B4B"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M8 9.5C26 5 45 11.5 62 8C76 5 88 9 94 7"
                      stroke="#0284C7"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      opacity="0.8"
                    />
                  </svg>
                </span>
              </span>
            </motion.h1>

            {/* 3. Narrative Description */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-5 text-base sm:text-lg text-[#284955]/90 font-sans font-normal leading-relaxed max-w-lg"
            >
              A peaceful tropical stay in Galle, just 700m from Pitiwella Beach. Enjoy comfortable accommodation, lush gardens, fresh Ceylon breakfast, and warm Sri Lankan hospitality.
            </motion.p>

            {/* 4. Cohesive Feature Highlights Card with Soft Pastel Color Coding */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-7 w-full bg-gradient-to-br from-white via-[#FCFBF8] to-[#F3F8F6] border border-[#D5E6E1] rounded-2xl p-5 shadow-xs hover:shadow-sm transition-all"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#0C5858] text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <Compass className="w-5 h-5 text-[#FDE68A]" />
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-serif text-base sm:text-lg font-bold text-[#0C4E63]">
                      Serene Coastal Sanctuary
                    </h3>
                    <Sparkles className="w-3.5 h-3.5 text-[#C59B4B]" />
                  </div>
                  <p className="text-xs sm:text-sm text-[#48606B] font-sans mt-0.5">
                    Peaceful tropical setting with attentive host family care &amp; private garden
                  </p>
                </div>
              </div>

              {/* Gentle Pastel Color-Coded Tags */}
              <div className="mt-4 pt-3.5 border-t border-[#E5EFEA] flex flex-wrap items-center gap-2">
                {/* Beach: Soft Ocean Sky Blue */}
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF5FB] border border-[#CCE4F5] text-[#136199] text-xs font-semibold">
                  <MapPin className="w-3.5 h-3.5 text-[#0284C7]" />
                  <span>700m to Pitiwella Beach</span>
                </span>

                {/* Garden: Soft Botanical Sage */}
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EDF7F2] border border-[#CEEBDD] text-[#1E6B47] text-xs font-semibold">
                  <Trees className="w-3.5 h-3.5 text-[#16A34A]" />
                  <span>Lush Garden Pergola</span>
                </span>

                {/* Rating: Soft Honey Amber */}
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF8EB] border border-[#FDEAC4] text-[#A1681D] text-xs font-semibold">
                  <Star className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
                  <span>9.6 Guest Rating</span>
                </span>
              </div>
            </motion.div>

            {/* 5. Purposeful, Elegant CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-6 flex flex-wrap items-center gap-3 w-full"
            >
              <a
                href="#rooms"
                className="px-7 py-3.5 bg-[#8C4724] hover:bg-[#773A1B] text-white text-xs uppercase tracking-[0.18em] font-bold rounded-full transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 flex items-center gap-2 group"
              >
                <span>Explore Rooms &amp; Rates</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="px-6 py-3.5 bg-white hover:bg-[#F0F6F8] text-[#0C4E63] border border-[#CCE1E8] text-xs uppercase tracking-[0.16em] font-semibold rounded-full transition-all duration-300 shadow-2xs flex items-center gap-2"
              >
                <span>Contact Host</span>
              </a>

              <a
                href={`https://wa.me/${sanithuInfo.whatsapp.replace(/[^0-9]/g, '')}?text=Hello%20Liora%20Homestay,%20I%20would%20like%20to%20inquire%20about%20a%20room%20reservation.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3.5 bg-[#ECF7F2] hover:bg-[#DDF0E6] text-[#126645] border border-[#BDE3D2] rounded-full text-xs font-semibold uppercase tracking-wider transition-all shadow-2xs"
                title="Direct WhatsApp"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>WhatsApp</span>
              </a>
            </motion.div>

          </div>

          {/* ========================================================= */}
          {/* RIGHT COLUMN: 3-CARD ARCHITECTURAL BENTO COMPOSITION       */}
          {/* ========================================================= */}
          <div className="lg:col-span-7 xl:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 lg:gap-8 xl:gap-9 items-stretch">
              
              {/* Card 1: Left Tall Card (Villa & Garden Pergola) - Span 7 */}
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                onClick={() => setActiveModalCard('garden-pergola')}
                className="sm:col-span-7 group relative cursor-pointer aspect-[3/4] sm:aspect-[4/5] lg:h-[530px] rounded-[26px] overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 border-2 border-white bg-[#0C4E63]"
              >
                <Image
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85"
                  alt="Tropical Hotel Villa & Garden Sanctuary at Liora Homestay Galle"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover animate-moving-image group-hover:scale-108 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />

                {/* Subtle Cinematic Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 group-hover:via-black/15 transition-colors duration-300" />

                {/* Top Badge: Deep Botanical Green Tinted Pill */}
                <div className="absolute top-4 left-4 z-10 animate-gentle-float">
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0C382A]/80 backdrop-blur-md border border-emerald-400/30 text-[#E8F8F2] text-xs font-medium shadow-sm">
                    <Trees className="w-3.5 h-3.5 text-[#FDE68A]" />
                    <span>Daytime Villa &amp; Garden</span>
                  </div>
                </div>

                {/* Top Right Expand Trigger */}
                <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="p-2 rounded-full bg-black/40 backdrop-blur-md text-white border border-white/20">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Bottom Overlay Text */}
                <div className="absolute bottom-5 left-5 right-5 z-10 text-white">
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold leading-tight text-white drop-shadow-sm">
                    Tropical Villa &amp; Shaded Pergola
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-gray-200 font-sans font-light leading-relaxed">
                    Sunlit boutique sanctuary surrounded by lush Sri Lankan flora
                  </p>
                </div>
              </motion.div>

              {/* Right Stack: 2 Stacked Cards - Span 5 */}
              <div className="sm:col-span-5 flex flex-col gap-5 sm:gap-6 lg:gap-6 justify-between">
                
                {/* Card 2: Fresh Daily Breakfast (Top Right) */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7, delay: 0.3 }}
                  onClick={() => setActiveModalCard('fresh-breakfast')}
                  className="group relative cursor-pointer aspect-[4/3] sm:h-[248px] rounded-[24px] overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 border-2 border-white bg-[#8C4724]"
                >
                  <Image
                    src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=85"
                    alt="Fresh Daily Sri Lankan Breakfast with egg hoppers and tropical fruits"
                    fill
                    sizes="(max-width: 1024px) 100vw, 30vw"
                    className="object-cover animate-moving-image-alt group-hover:scale-108 transition-transform duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 group-hover:via-black/15 transition-colors duration-300" />

                  {/* Top Badge: Warm Amber/Cinnamon Tinted Pill */}
                  <div className="absolute top-3.5 left-3.5 z-10 animate-gentle-float-alt">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#52290F]/80 backdrop-blur-md border border-amber-400/30 text-[#FFF3E8] text-[11px] font-medium shadow-sm">
                      <Coffee className="w-3 h-3 text-[#FDE68A]" />
                      <span>Fresh Daily</span>
                    </div>
                  </div>

                  {/* Expand Icon */}
                  <div className="absolute top-3.5 right-3.5 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="p-1.5 rounded-full bg-black/40 backdrop-blur-md text-white border border-white/20">
                      <Maximize2 className="w-3 h-3" />
                    </div>
                  </div>

                  {/* Bottom Text */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 text-white">
                    <h4 className="font-serif text-lg sm:text-xl font-bold leading-snug text-white">
                      Fresh Daily Breakfast
                    </h4>
                    <p className="text-[11px] sm:text-xs text-amber-100/90 font-sans font-light mt-0.5">
                      Local specialties served fresh in the garden
                    </p>
                  </div>
                </motion.div>

                {/* Card 3: Peaceful Courtyard by Night (Bottom Right) */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7, delay: 0.4 }}
                  onClick={() => setActiveModalCard('evening-courtyard')}
                  className="group relative cursor-pointer aspect-[4/3] sm:h-[248px] rounded-[24px] overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 border-2 border-white bg-[#0C4E63]"
                >
                  <Image
                    src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=85"
                    alt="Peaceful Courtyard by Night with warm lighting at Liora Homestay"
                    fill
                    sizes="(max-width: 1024px) 100vw, 30vw"
                    className="object-cover animate-moving-image group-hover:scale-108 transition-transform duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/35 group-hover:via-black/20 transition-colors duration-300" />

                  {/* Top Badge: Deep Twilight Tinted Pill */}
                  <div className="absolute top-3.5 left-3.5 z-10 animate-gentle-float">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#092D3E]/80 backdrop-blur-md border border-sky-400/30 text-[#E5F5FD] text-[11px] font-medium shadow-sm">
                      <Sparkles className="w-3 h-3 text-[#FDE68A]" />
                      <span>Evening Serenity</span>
                    </div>
                  </div>

                  {/* Expand Icon */}
                  <div className="absolute top-3.5 right-3.5 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="p-1.5 rounded-full bg-black/40 backdrop-blur-md text-white border border-white/20">
                      <Maximize2 className="w-3 h-3" />
                    </div>
                  </div>

                  {/* Bottom Text */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 text-white">
                    <h4 className="font-serif text-lg sm:text-xl font-bold leading-snug text-white">
                      Peaceful Courtyard by Night
                    </h4>
                    <p className="text-[11px] sm:text-xs text-sky-100/90 font-sans font-light mt-0.5">
                      Warm illuminated villa &amp; tranquil atmosphere
                    </p>
                  </div>
                </motion.div>

              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Lightbox / Detail Modal */}
      <AnimatePresence>
        {selectedCard && (
          <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-3xl w-full bg-[#FAF7F2] rounded-3xl overflow-hidden shadow-2xl border border-[#E3D9C6]"
            >
              {/* Modal Image */}
              <div className="relative aspect-[16/10] w-full bg-black">
                <Image
                  src={selectedCard.image}
                  alt={selectedCard.title}
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={() => setActiveModalCard(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 text-white hover:bg-black/70 flex items-center justify-center backdrop-blur-xs transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#EBF6F3] text-[#0C5858] text-xs font-bold uppercase tracking-wider">
                    {selectedCard.badge}
                  </span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0C4E63]">
                  {selectedCard.title}
                </h3>
                <p className="text-sm sm:text-base text-[#284955] font-sans font-normal leading-relaxed">
                  {selectedCard.detail}
                </p>

                <div className="pt-4 flex items-center justify-end gap-3 border-t border-[#E3D9C6]">
                  <a
                    href="#rooms"
                    onClick={() => setActiveModalCard(null)}
                    className="px-6 py-2.5 bg-[#8C4724] hover:bg-[#773A1B] text-white text-xs uppercase tracking-wider font-bold rounded-full transition-all shadow-sm"
                  >
                    View Rooms
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
