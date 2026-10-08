'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Compass, Sparkles } from 'lucide-react';
import { BotanicalPalmLeaf, WaveDivider } from '../svg/CeylonDecorations';

gsap.registerPlugin(ScrollTrigger);

export function EditorialExperiences() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.exp-card').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experiences"
      ref={sectionRef}
      className="py-24 sm:py-36 bg-[#F7F3EA] text-[#183A2E] border-b border-[#E9DDC8]/60 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <BotanicalPalmLeaf className="w-4 h-4 text-[#B79B63]" />
              <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#73543C]">
                CURATED JOURNEYS
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#183A2E] font-light tracking-tight">
              Experiences
            </h2>
          </div>

          <div className="mt-4 md:mt-0">
            <p className="text-xs sm:text-sm text-[#242522]/70 font-sans font-light max-w-sm">
              Tailored island encounters curated by resident naturalists, tea masters, and local artisans.
            </p>
          </div>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          {/* Large Hero Card (Span 7) - Nature & Wildlife */}
          <div className="exp-card lg:col-span-7 flex flex-col justify-between">
            <div className="editorial-img-container relative aspect-[16/10] w-full rounded-3xl overflow-hidden shadow-lg border border-[#E9DDC8] bg-[#183A2E] group">
              <Image
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1400&q=85"
                alt="Wild Elephant Safari in Sri Lankan National Park"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

              <div className="absolute top-5 left-5">
                <span className="px-3.5 py-1 rounded-full bg-[#183A2E]/90 backdrop-blur-md text-[#F7F3EA] text-[10px] uppercase tracking-[0.2em] font-medium border border-white/20">
                  Nature &amp; Wildlife
                </span>
              </div>

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <h3 className="font-serif text-2xl sm:text-3xl font-light text-white mb-2">
                  Wild Elephant Lagoons &amp; Vedda Forest Trails
                </h3>
                <p className="text-xs sm:text-sm text-gray-200 font-sans font-light line-clamp-2 max-w-lg">
                  Boat safaris on tranquil wilderness lakes to witness swimming wild elephants, guided by indigenous elders.
                </p>
              </div>
            </div>
          </div>

          {/* Right Stack (Span 5) - 2 Asymmetric Cards */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            
            {/* Card 2: Ceylon Tea */}
            <div className="exp-card flex-1">
              <div className="editorial-img-container relative aspect-[16/9] sm:aspect-[2/1] lg:aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-md border border-[#E9DDC8] bg-[#183A2E] group">
                <Image
                  src="https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1000&q=85"
                  alt="Highland Ceylon White Tea Plucking in Sri Lanka"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-[#183A2E]/90 text-[#F7F3EA] text-[10px] uppercase tracking-[0.18em] font-medium backdrop-blur-md border border-white/20">
                    Highland Heritage
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h4 className="font-serif text-xl font-light text-white">Virgin White Tea Tasting</h4>
                  <p className="text-xs text-gray-200 font-light mt-0.5 line-clamp-1">Single-estate artisanal processing in misty gardens.</p>
                </div>
              </div>
            </div>

            {/* Card 3: Ayurveda & Sound Wellness */}
            <div className="exp-card flex-1">
              <div className="editorial-img-container relative aspect-[16/9] sm:aspect-[2/1] lg:aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-md border border-[#E9DDC8] bg-[#183A2E] group">
                <Image
                  src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1000&q=85"
                  alt="Ayurveda Herbal Wellness Treatment"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-[#183A2E]/90 text-[#F7F3EA] text-[10px] uppercase tracking-[0.18em] font-medium backdrop-blur-md border border-white/20">
                    Holistic Wellness
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h4 className="font-serif text-xl font-light text-white">Ayurvie Panchakarma &amp; Sound Healing</h4>
                  <p className="text-xs text-gray-200 font-light mt-0.5 line-clamp-1">Customized herbal steam, dosha balance &amp; ocean yoga.</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
