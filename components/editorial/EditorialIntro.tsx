'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BotanicalPalmLeaf, WaveDivider } from '../svg/CeylonDecorations';

gsap.registerPlugin(ScrollTrigger);

export function EditorialIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax and clip reveal on the large image
      if (imageWrapperRef.current) {
        gsap.fromTo(
          imageWrapperRef.current,
          { clipPath: 'inset(10% 0% 10% 0%)', opacity: 0.7, scale: 1.04 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            scale: 1,
            duration: 1.4,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: imageWrapperRef.current,
              start: 'top 80%',
              end: 'bottom 40%',
              scrub: false,
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Stagger text reveal
      if (textRef.current) {
        gsap.fromTo(
          textRef.current.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: textRef.current,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="py-24 sm:py-36 bg-[#F7F3EA] text-[#183A2E] overflow-hidden border-b border-[#E9DDC8]/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Text Statement */}
        <div ref={textRef} className="text-center max-w-4xl mx-auto mb-16 sm:mb-24 flex flex-col items-center">
          
          <div className="flex items-center gap-2 mb-4">
            <BotanicalPalmLeaf className="w-4 h-4 text-[#B79B63]" />
            <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#73543C]">
              OUR STORY
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#183A2E] font-light leading-[1.18] tracking-tight">
            &ldquo;Where nature, heritage{' '}
            <span className="italic font-serif font-normal text-[#B79B63] block sm:inline">
              and hospitality meet.&rdquo;
            </span>
          </h2>

          <div className="my-6">
            <WaveDivider className="w-28 h-2 text-[#B79B63]" />
          </div>

          <p className="text-sm sm:text-base md:text-lg text-[#242522]/80 font-sans font-light leading-relaxed max-w-2xl">
            Conceived as a mindful retreat on Sri Lanka&apos;s quiet southern coast, Kaya Ceylon dissolves the boundary between lush tropical forest and refined architectural sanctuary. Here, days are measured by the tides, birdsong across cinnamon groves, and the warmth of genuine Ceylon hospitality.
          </p>
        </div>

        {/* Large Editorial Image Feature */}
        <div
          ref={imageWrapperRef}
          className="relative aspect-[16/10] sm:aspect-[21/9] lg:aspect-[2.3/1] w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl bg-[#183A2E] border-2 border-[#E9DDC8]"
        >
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2200&q=85"
            alt="Sri Lankan tropical modernism architecture with reflection pool and native garden"
            fill
            sizes="100vw"
            className="object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

          {/* Minimal Editorial Plaque */}
          <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 z-10 text-white">
            <span className="text-[10px] uppercase tracking-[0.24em] font-medium text-[#E9DDC8] block mb-1">
              Architecture &amp; Landscape
            </span>
            <p className="font-serif text-lg sm:text-2xl font-light text-white">
              Open courtyards, natural cross-breezes &amp; indigenous Ceylon teak.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
