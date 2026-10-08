'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { Volume2, VolumeX, Play, Pause, Compass, ArrowDown } from 'lucide-react';
import { ThemaCollectionEmblem, TaperedGoldUnderline } from '../svg';

export function FullWidthVideoBreak() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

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
    <section className="relative w-full h-[65vh] sm:h-[75vh] min-h-[500px] overflow-hidden bg-[#0F2318] text-white flex items-center justify-center border-y border-[#C5A880]/30">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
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
            src="https://assets.mixkit.co/videos/preview/mixkit-top-view-of-waves-crashing-on-a-tropical-beach-41551-large.mp4"
            type="video/mp4"
          />
        </video>

        {/* Fallback Image */}
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${
            isVideoLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <Image
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=85"
            alt="Passekudah Bay Coral Reef Waters"
            fill
            sizes="100vw"
            className="object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Gradient Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/60" />
      </div>

      {/* Controls (Top Right) */}
      <div className="absolute top-6 right-6 z-20 flex items-center gap-2">
        <button
          onClick={togglePlay}
          className="p-2.5 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md text-white/90 hover:text-white border border-white/20 transition-all shadow-md"
          aria-label={isPlaying ? 'Pause film' : 'Play film'}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
        <button
          onClick={toggleMute}
          className="p-2.5 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md text-white/90 hover:text-white border border-white/20 transition-all shadow-md"
          aria-label={isMuted ? 'Unmute film' : 'Mute film'}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#C5A880]" />}
        </button>
      </div>

      {/* Centered Editorial Quote */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
        <ThemaCollectionEmblem className="w-10 h-10 text-[#C5A880] mb-4" />

        <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] font-bold text-[#E6D5B8] mb-3">
          The Living Earth of Ceylon
        </span>

        <h3 className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-normal leading-tight text-white drop-shadow-md">
          &ldquo;In the hush of the Ceylon tide,{' '}
          <span className="italic text-thema-gold-gradient font-serif">
            nature speaks in whisper &amp; golden light.&rdquo;
          </span>
        </h3>

        <div className="w-48 sm:w-64 my-4">
          <TaperedGoldUnderline className="w-full h-3 text-[#C5A880]" />
        </div>

        <p className="text-xs sm:text-sm md:text-base text-gray-200 font-sans font-light max-w-xl leading-relaxed">
          From sunrise elephant boat safaris in Gal Oya to coral reef snorkeling in Passekudah, discover the untamed rhythm of paradise.
        </p>

        <a
          href="#experiences"
          className="mt-8 inline-flex items-center gap-2 px-7 py-3 bg-white/10 hover:bg-white/25 text-white border border-[#C5A880]/50 backdrop-blur-md text-xs uppercase tracking-[0.2em] font-bold rounded-full transition-all duration-300"
        >
          <span>Explore Curated Experiences</span>
          <ArrowDown className="w-3.5 h-3.5 text-[#C5A880] animate-bounce" />
        </a>
      </div>
    </section>
  );
}
