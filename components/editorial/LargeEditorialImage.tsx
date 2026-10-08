'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { MapPin, Sparkles, Compass } from 'lucide-react';
import { ThemaCollectionEmblem, TaperedGoldUnderline } from '../svg';

export function LargeEditorialImage() {
  return (
    <section className="py-12 sm:py-20 bg-white border-b border-[#C5A880]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Large Editorial Panoramic Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-[16/9] sm:aspect-[21/9] lg:aspect-[2.4/1] w-full rounded-3xl sm:rounded-[36px] overflow-hidden shadow-2xl border-4 border-[#F4EFE6] bg-[#0F2318] group"
        >
          {/* Panoramic High-Res Image */}
          <Image
            src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=2200&q=85"
            alt="Thema Collection Aliya Resort Sigiriya infinity rim pool overlooking ancient rock fortress"
            fill
            sizes="100vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-1000 ease-out"
            referrerPolicy="no-referrer"
          />

          {/* Vignette Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/30 pointer-events-none" />

          {/* Top Left Tag */}
          <div className="absolute top-6 left-6 sm:top-8 sm:left-8 z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white shadow-md">
              <ThemaCollectionEmblem className="w-4 h-4 text-[#C5A880]" />
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.24em] font-medium text-[#E6D5B8]">
                Aliya Resort &amp; Spa · Sigiriya
              </span>
            </div>
          </div>

          {/* Top Right Coordinates */}
          <div className="hidden sm:flex absolute top-8 right-8 z-10 items-center gap-2 text-xs font-mono text-[#E6D5B8]/80 bg-black/40 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20">
            <MapPin className="w-3.5 h-3.5 text-[#C5A880]" />
            <span>07°57&apos;18&quot;N 80°45&apos;36&quot;E · Cultural Triangle</span>
          </div>

          {/* Bottom Narrative Overlay */}
          <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-10 z-10 flex flex-col md:flex-row md:items-end justify-between gap-4 text-white">
            <div className="max-w-2xl">
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.28em] text-[#C5A880] font-bold block mb-1">
                Architectural Horizon
              </span>
              <h3 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-normal leading-tight text-white drop-shadow-md">
                Infinity Rim-Flow Overlooking the Ancient World
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-gray-200 font-sans font-light line-clamp-2 max-w-xl">
                A 30-meter rim-flow pool conceived in harmony with rural Sigiriya paddy fields and the sacred 5th-century rock fortress.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href="#rooms"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#C5A880] hover:bg-[#d4b483] text-[#0F2318] text-xs uppercase tracking-[0.18em] font-bold rounded-full transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                <span>View Suites</span>
                <Sparkles className="w-3.5 h-3.5 text-[#0F2318]" />
              </a>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
