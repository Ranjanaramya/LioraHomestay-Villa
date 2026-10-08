'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ArrowRight, Volume2, VolumeX, Play, Pause, ChevronDown } from 'lucide-react';
import { KayaLogo, BotanicalPalmLeaf, WaveDivider } from '../svg/CeylonDecorations';

export function FiftyFiftyHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftContentRef = useRef<HTMLDivElement>(null);
  const videoWrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      // 1. Initial states
      gsap.set('.hero-anim-item', { opacity: 0, y: 30 });
      gsap.set(videoWrapperRef.current, {
        clipPath: 'inset(0 100% 0 0)',
        scale: 1.05,
      });

      // 2. Video reveal
      tl.to(
        videoWrapperRef.current,
        {
          clipPath: 'inset(0 0% 0 0)',
          scale: 1,
          duration: 1.4,
          ease: 'power2.inOut',
        },
        0.1
      );

      // 3. Left-side typography stagger upward
      tl.to(
        '.hero-anim-item',
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          stagger: 0.1,
        },
        0.3
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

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
    <section
      ref={containerRef}
      className="relative w-full min-h-[88vh] lg:min-h-screen bg-[#F7F3EA] overflow-hidden flex flex-col justify-between pt-24 lg:pt-0"
    >
      <div className="w-full h-full flex-1 grid grid-cols-1 lg:grid-cols-2 items-stretch">
        
        {/* ================================================== */}
        {/* LEFT 50% — EDITORIAL CONTENT                       */}
        {/* ================================================== */}
        <div
          ref={leftContentRef}
          className="flex flex-col justify-center px-6 sm:px-12 lg:px-16 xl:px-24 py-12 sm:py-16 lg:py-24 z-10"
        >
          <div className="max-w-xl mx-auto lg:mx-0 flex flex-col items-start">
            
            {/* Logo & Botanical mark */}
            <div className="hero-anim-item flex items-center gap-3 mb-6">
              <KayaLogo className="w-10 h-10 text-[#183A2E]" />
              <div className="h-4 w-px bg-[#B79B63]/60" />
              <BotanicalPalmLeaf className="w-5 h-5 text-[#B79B63]" />
            </div>

            {/* Eyebrow */}
            <div className="hero-anim-item">
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-[#73543C] block mb-3">
                WELCOME TO KAYA CEYLON
              </span>
            </div>

            {/* Large Serif Heading */}
            <h1 className="hero-anim-item font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light text-[#183A2E] leading-[1.12] tracking-tight">
              A quieter way{' '}
              <span className="italic font-serif font-normal text-[#B79B63] block">
                to experience
              </span>{' '}
              Sri Lanka.
            </h1>

            {/* Organic SVG underline */}
            <div className="hero-anim-item my-5 w-32">
              <WaveDivider className="w-full h-2.5 text-[#B79B63]" />
            </div>

            {/* Short Narrative */}
            <p className="hero-anim-item text-sm sm:text-base lg:text-lg text-[#242522]/80 font-sans font-light leading-relaxed max-w-lg mb-8">
              Discover a place where nature, heritage and warm hospitality come together. Handcrafted villas, wild ocean vistas, and slow Ceylon living.
            </p>

            {/* Minimal Editorial CTA */}
            <div className="hero-anim-item flex items-center gap-5 pt-1">
              <a
                href="#stays"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-[#183A2E] hover:bg-[#242522] text-[#F7F3EA] text-xs uppercase tracking-[0.22em] font-medium rounded-full transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                <span>EXPLORE THE RESORT</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#B79B63] group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#story"
                className="inline-flex items-center text-xs uppercase tracking-[0.2em] font-semibold text-[#183A2E] hover:text-[#B79B63] transition-colors py-3"
              >
                <span>OUR STORY</span>
              </a>
            </div>

          </div>
        </div>

        {/* ================================================== */}
        {/* RIGHT 50% — CINEMATIC FULL-HEIGHT VIDEO            */}
        {/* ================================================== */}
        <div
          ref={videoWrapperRef}
          className="relative w-full h-[48vh] sm:h-[58vh] lg:h-auto min-h-full overflow-hidden bg-[#183A2E]"
        >
          {/* Ambient Video */}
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

          {/* High-res Poster Fallback */}
          <div
            className={`absolute inset-0 transition-opacity duration-1000 ${
              isVideoLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          >
            <Image
              src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=85"
              alt="Kaya Ceylon Resort & Sanctuary ocean horizon"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Muted Cinematic Scrim */}
          <div className="absolute inset-0 bg-[#183A2E]/10 pointer-events-none" />

          {/* Audio & Play Controls */}
          <div className="absolute bottom-6 right-6 z-20 flex items-center gap-2">
            <button
              onClick={togglePlay}
              className="p-2.5 rounded-full bg-black/35 hover:bg-black/55 backdrop-blur-md text-white/90 hover:text-white border border-white/20 transition-all shadow-md"
              aria-label={isPlaying ? 'Pause film' : 'Play film'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={toggleMute}
              className="p-2.5 rounded-full bg-black/35 hover:bg-black/55 backdrop-blur-md text-white/90 hover:text-white border border-white/20 transition-all shadow-md"
              aria-label={isMuted ? 'Unmute film audio' : 'Mute film audio'}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[#B79B63]" />}
            </button>
          </div>

        </div>

      </div>

      {/* Subtle Scroll Indicator */}
      <div className="hidden lg:flex absolute bottom-5 left-1/4 -translate-x-1/2 z-20 items-center gap-2 text-xs font-sans tracking-[0.24em] text-[#73543C]/80">
        <span className="text-[10px] uppercase font-semibold">SCROLL</span>
        <ChevronDown className="w-3.5 h-3.5 animate-bounce text-[#B79B63]" />
      </div>
    </section>
  );
}
