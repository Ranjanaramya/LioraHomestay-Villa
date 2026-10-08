'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BotanicalPalmLeaf, WaveDivider } from '../svg/CeylonDecorations';

gsap.registerPlugin(ScrollTrigger);

export function TheResortStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const largeImgRef = useRef<HTMLDivElement>(null);
  const smallImgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Subtle parallax on overlapping small image
      if (smallImgRef.current) {
        gsap.to(smallImgRef.current, {
          y: -35,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 sm:py-36 bg-[#F7F3EA] text-[#183A2E] border-b border-[#E9DDC8]/60 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT: Overlapping Image Composition (Span 6) */}
          <div className="lg:col-span-6 relative pb-10 sm:pb-12">
            
            {/* Large Image */}
            <div
              ref={largeImgRef}
              className="editorial-img-container relative aspect-[4/3] sm:aspect-[16/11] w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border-2 border-[#E9DDC8] bg-[#183A2E]"
            >
              <Image
                src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=85"
                alt="Open-air tropical verandah in Sri Lanka surrounded by frangipani"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/15 pointer-events-none" />
            </div>

            {/* Small Overlapping Supporting Image */}
            <div
              ref={smallImgRef}
              className="absolute -bottom-4 right-2 sm:-bottom-8 sm:right-6 w-44 sm:w-60 aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-[#F7F3EA] bg-[#183A2E] z-20 hidden xs:block"
            >
              <Image
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=85"
                alt="Handcrafted Ceylon terracotta clay pottery"
                fill
                sizes="250px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

          </div>

          {/* RIGHT: Narrative (Span 6) */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            <div className="flex items-center gap-2 mb-3">
              <BotanicalPalmLeaf className="w-4 h-4 text-[#B79B63]" />
              <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#73543C]">
                ARCHITECTURE &amp; SOUL
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl text-[#183A2E] font-light leading-[1.18] tracking-tight mb-4">
              Tropical Modernism,{' '}
              <span className="italic font-serif font-normal text-[#B79B63]">
                Born of the Coast
              </span>
            </h2>

            <div className="w-24 mb-6">
              <WaveDivider className="w-full h-2 text-[#B79B63]" />
            </div>

            <div className="space-y-4 text-xs sm:text-sm md:text-base text-[#242522]/80 font-sans font-light leading-relaxed">
              <p>
                Inspired by the timeless tropical modernism of Geoffrey Bawa, Kaya Ceylon was conceived not to conquer nature, but to gently frame it. Soaring open-air timber pavilions catch the southwest monsoon breezes, while wide overhangs provide shelter from equatorial sun.
              </p>
              <p>
                Every column is carved from salvaged Ceylon jackfruit timber; each terracotta floor tile was dried in southern kilns; and our reflection ponds mirror the canopy of ancient frangipani and coconut palms.
              </p>
            </div>

            {/* 3 Value Pillars */}
            <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-[#E9DDC8]/80 text-left">
              <div>
                <span className="font-serif text-2xl text-[#183A2E] font-medium block">100%</span>
                <span className="text-[10px] uppercase tracking-wider text-[#73543C] font-sans">Organic Materials</span>
              </div>
              <div className="border-x border-[#E9DDC8] px-2 sm:px-4">
                <span className="font-serif text-2xl text-[#183A2E] font-medium block">Zero</span>
                <span className="text-[10px] uppercase tracking-wider text-[#73543C] font-sans">Single-Use Plastics</span>
              </div>
              <div>
                <span className="font-serif text-2xl text-[#183A2E] font-medium block">40+</span>
                <span className="text-[10px] uppercase tracking-wider text-[#73543C] font-sans">Local Artisans</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
