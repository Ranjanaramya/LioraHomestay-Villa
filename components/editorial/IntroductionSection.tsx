'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { Sparkles, Sun, ShieldCheck, Award, ArrowRight, Heart } from 'lucide-react';
import { ThemaCollectionEmblem, CrestDivider, EcoLeaf, AyurvedaLotus, TaperedGoldUnderline } from '../svg';

export function IntroductionSection() {
  return (
    <section id="intro" className="py-24 sm:py-32 bg-white text-[#163022] relative overflow-hidden border-b border-[#C5A880]/20">
      {/* Ambient background soft light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E6D5B8]/15 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
        
        {/* Emblem & Kicker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#163022]/10 text-[#163022] mb-6 border border-[#C5A880]/30"
        >
          <EcoLeaf className="w-4 h-4 text-[#2D5A43]" />
          <span className="text-[11px] uppercase tracking-[0.25em] font-bold">
            The Thema Philosophy
          </span>
        </motion.div>

        {/* Big Editorial Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#163022] font-normal leading-[1.14] tracking-tight max-w-4xl"
        >
          A Sanctuary of Soul and Silence,{' '}
          <span className="text-thema-gold-gradient italic font-serif font-light block sm:inline">
            Rooted in Sri Lankan Heritage
          </span>
        </motion.h2>

        {/* Divider */}
        <div className="my-6">
          <CrestDivider className="w-72 h-6 text-[#C5A880]" />
        </div>

        {/* Narrative Paragraphs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-5 text-base sm:text-lg md:text-xl text-[#1A2E22]/85 font-sans font-light leading-relaxed max-w-3xl"
        >
          <p>
            Thema Collection is an ode to the resplendent biodiversity, sacred heritage, and timeless spirit of Sri Lanka. Each property in our collection is born of a singular thematic vision—where Geoffrey Bawa-inspired tropical modernism meets regenerative eco-luxury.
          </p>
          <p className="text-sm sm:text-base text-[#1A2E22]/75">
            We pioneer sustainable hospitality across our island: from 100% solar-assisted energy and zero single-use plastics to organic farm-to-table cuisine and the preservation of indigenous Vedda forest wisdom.
          </p>
        </motion.div>

        {/* Key Signature Pillars (4-card grid) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 w-full text-left"
        >
          <div className="p-5 bg-[#FBF9F5] rounded-2xl border border-[#C5A880]/30 shadow-xs">
            <ShieldCheck className="w-5 h-5 text-[#2D5A43] mb-2" />
            <h3 className="font-serif text-base text-[#163022] font-semibold">EarthCheck Gold</h3>
            <p className="text-xs text-[#1A2E22]/70 font-sans mt-1">International benchmark for sustainable hospitality.</p>
          </div>

          <div className="p-5 bg-[#FBF9F5] rounded-2xl border border-[#C5A880]/30 shadow-xs">
            <Sun className="w-5 h-5 text-[#A8875A] mb-2" />
            <h3 className="font-serif text-base text-[#163022] font-semibold">100% Solar Energy</h3>
            <p className="text-xs text-[#1A2E22]/70 font-sans mt-1">Off-grid wilderness camps &amp; clean solar grids.</p>
          </div>

          <div className="p-5 bg-[#FBF9F5] rounded-2xl border border-[#C5A880]/30 shadow-xs">
            <EcoLeaf className="w-5 h-5 text-[#2D5A43] mb-2" />
            <h3 className="font-serif text-base text-[#163022] font-semibold">Ahaara Farm Cuisine</h3>
            <p className="text-xs text-[#1A2E22]/70 font-sans mt-1">Organic paddy fields &amp; clay pot woodfired cooking.</p>
          </div>

          <div className="p-5 bg-[#FBF9F5] rounded-2xl border border-[#C5A880]/30 shadow-xs">
            <AyurvedaLotus className="w-5 h-5 text-[#C5A880] mb-2" />
            <h3 className="font-serif text-base text-[#163022] font-semibold">Ayurvie Wellness</h3>
            <p className="text-xs text-[#1A2E22]/70 font-sans mt-1">Panchakarma healing with resident physicians.</p>
          </div>
        </motion.div>

        {/* CTA */}
        <div className="mt-10">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#163022] hover:bg-[#0F2318] text-[#E6D5B8] text-xs uppercase tracking-[0.2em] font-bold rounded-full transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5 group"
          >
            <span>Discover Our Story &amp; Ethos</span>
            <ArrowRight className="w-4 h-4 text-[#C5A880] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

      </div>
    </section>
  );
}
