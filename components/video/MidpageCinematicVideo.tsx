'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';
import { BotanicalPalmLeaf, WaveDivider } from '../svg/CeylonDecorations';

gsap.registerPlugin(ScrollTrigger);

export function MidpageCinematicVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoWrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (videoWrapperRef.current) {
        gsap.fromTo(
          videoWrapperRef.current,
          { scale: 0.94, opacity: 0.85 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.2,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 85%',
              end: 'center 50%',
              scrub: 1,
            },
          }
        );
      }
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
      className="py-20 sm:py-32 bg-[#F7F3EA] text-[#183A2E] overflow-hidden border-b border-[#E9DDC8]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        
        {/* Video Frame (occupies ~75–80% width) */}
        <div
          ref={videoWrapperRef}
          className="relative w-full lg:w-[82%] aspect-[16/9] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl bg-[#183A2E] border-2 border-[#E9DDC8]"
        >
          <video
            ref={videoRef}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            onLoadedData={() => setIsVideoLoaded(true)}
            className={`w-full h-full object-cover transition-opacity duration-1000 ${
              isVideoLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-tropical-beach-with-palm-trees-and-blue-sea-42878-large.mp4"
              type="video/mp4"
            />
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-sun-setting-over-the-sea-in-a-tropical-paradise-42876-large.mp4"
              type="video/mp4"
            />
          </video>

          {/* Fallback image */}
          <div
            className={`absolute inset-0 transition-opacity duration-1000 ${
              isVideoLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          >
            <Image
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=85"
              alt="Coastal sunset over southern Sri Lanka"
              fill
              sizes="(max-width: 1024px) 100vw, 80vw"
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />

          {/* Controls */}
          <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
            <button
              onClick={togglePlay}
              className="p-2.5 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md text-white/90 hover:text-white border border-white/20 transition-all shadow-md"
              aria-label={isPlaying ? 'Pause film' : 'Play film'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={toggleMute}
              className="p-2.5 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md text-white/90 hover:text-white border border-white/20 transition-all shadow-md"
              aria-label={isMuted ? 'Unmute film audio' : 'Mute film audio'}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[#B79B63]" />}
            </button>
          </div>
        </div>

        {/* Editorial Statement Below Video */}
        <div className="mt-12 text-center max-w-2xl mx-auto flex flex-col items-center">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.28em] text-[#73543C] font-semibold mb-2 block">
            THE LIVING RHYTHM
          </span>

          <h3 className="font-serif text-2xl sm:text-4xl text-[#183A2E] font-light leading-snug">
            &ldquo;In the hush of the Ceylon morning,{' '}
            <span className="italic font-serif font-normal text-[#B79B63]">
              nature speaks in whispers and golden light.&rdquo;
            </span>
          </h3>

          <div className="my-4 w-24">
            <WaveDivider className="w-full h-2 text-[#B79B63]" />
          </div>

          <p className="text-xs sm:text-sm text-[#242522]/75 font-sans font-light leading-relaxed">
            Slow days between ocean breezes, dappled garden verandahs, and ancient Sri Lankan soul.
          </p>
        </div>

      </div>
    </section>
  );
}
