'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Sun, Droplets, Leaf } from 'lucide-react';
import { BotanicalPalmLeaf, WaveDivider } from '../svg/CeylonDecorations';

export function SustainabilitySection() {
  return (
    <section id="sustainability" className="py-24 sm:py-36 bg-[#183A2E] text-[#F7F3EA] overflow-hidden relative">
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-[#B79B63]/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Narrative Left (Span 6) */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#E9DDC8] mb-4 border border-white/20">
              <Leaf className="w-3.5 h-3.5 text-[#B79B63]" />
              <span className="text-[10px] uppercase tracking-[0.26em] font-semibold">
                A STAY WITH PURPOSE
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-light leading-[1.14] tracking-tight mb-4">
              Luxury that respects{' '}
              <span className="italic font-serif font-normal text-[#B79B63]">
                the land around us.
              </span>
            </h2>

            <div className="w-24 mb-6">
              <WaveDivider className="w-full h-2 text-[#B79B63]" />
            </div>

            <p className="text-sm sm:text-base text-gray-200 font-sans font-light leading-relaxed mb-8">
              True luxury leaves no trace. At Kaya Ceylon, 100% of our energy is assisted by solar generation, our organic gardens supply the daily kitchen harvests, and we operate with zero single-use plastics across the entire property.
            </p>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-2 gap-4 w-full mb-8 pt-4 border-t border-white/10 text-left">
              <div className="p-3.5 bg-white/5 rounded-2xl border border-white/10">
                <Sun className="w-4 h-4 text-[#B79B63] mb-1.5" />
                <h4 className="font-serif text-sm text-white font-medium">100% Solar Energy</h4>
                <p className="text-[11px] text-gray-300 font-sans mt-0.5">Clean solar grid powering water heating and illumination.</p>
              </div>

              <div className="p-3.5 bg-white/5 rounded-2xl border border-white/10">
                <Droplets className="w-4 h-4 text-[#B79B63] mb-1.5" />
                <h4 className="font-serif text-sm text-white font-medium">Rainwater Harvesting</h4>
                <p className="text-[11px] text-gray-300 font-sans mt-0.5">Closed-loop greywater purification for organic orchards.</p>
              </div>

              <div className="p-3.5 bg-white/5 rounded-2xl border border-white/10">
                <ShieldCheck className="w-4 h-4 text-[#B79B63] mb-1.5" />
                <h4 className="font-serif text-sm text-white font-medium">Zero Single-Use Plastic</h4>
                <p className="text-[11px] text-gray-300 font-sans mt-0.5">Glass bottling and bamboo amenities exclusively.</p>
              </div>

              <div className="p-3.5 bg-white/5 rounded-2xl border border-white/10">
                <Leaf className="w-4 h-4 text-[#B79B63] mb-1.5" />
                <h4 className="font-serif text-sm text-white font-medium">Local Community First</h4>
                <p className="text-[11px] text-gray-300 font-sans mt-0.5">Over 90% of our team and produce sourced within 20km.</p>
              </div>
            </div>

            <Link
              href="/about"
              className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#B79B63] hover:text-white transition-colors"
            >
              <span>DISCOVER OUR APPROACH</span>
              <ArrowRight className="w-4 h-4 text-[#B79B63] group-hover:translate-x-1.5 transition-transform" />
            </Link>
          </div>

          {/* Environmental Photography Right (Span 6) */}
          <div className="lg:col-span-6">
            <div className="editorial-img-container relative aspect-[4/5] sm:aspect-[16/11] w-full rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20 bg-[#0F2318]">
              <Image
                src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1400&q=85"
                alt="Protected marine life and sea turtles in southern Sri Lanka"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-[10px] uppercase tracking-[0.24em] font-medium text-[#B79B63] block mb-1">
                  Conservation &amp; Wildlife
                </span>
                <p className="font-serif text-lg sm:text-xl font-light text-white">
                  Active coral reef sanctuary &amp; nesting sea turtle preservation.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
