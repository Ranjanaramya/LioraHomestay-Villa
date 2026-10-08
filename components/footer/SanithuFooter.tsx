'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Compass, MapPin, Phone, Mail, Heart, ExternalLink, Navigation, Clock, Waves, Copy, Check, Car, Plane } from 'lucide-react';
import { sanithuInfo } from '@/lib/sanithu-data';

export function SanithuFooter() {
  const [copiedCoords, setCopiedCoords] = useState(false);
  const [activeMapTarget, setActiveMapTarget] = useState<'villa' | 'galleFort' | 'turtle' | 'hikkaduwa'>('villa');

  const mapLocations = {
    villa: {
      title: 'Liora Homestay & Villa · Pitiwella Beach',
      query: 'Pitiwella Beach, Boossa, Galle, Sri Lanka',
      embedUrl: 'https://maps.google.com/maps?q=Pitiwella%20Beach,%20Boossa,%20Galle,%20Sri%20Lanka&t=&z=15&ie=UTF8&iwloc=&output=embed',
      distance: '700m to Turtle Bay',
      drive: '8 min walk to beach',
    },
    galleFort: {
      title: 'UNESCO Galle Fort Ramparts & Lighthouse',
      query: 'Galle Fort, Galle, Sri Lanka',
      embedUrl: 'https://maps.google.com/maps?q=Galle%20Fort,%20Galle,%20Sri%20Lanka&t=&z=15&ie=UTF8&iwloc=&output=embed',
      distance: '6.5 km from Villa',
      drive: '10 mins by Tuk-Tuk',
    },
    turtle: {
      title: 'Mahamodara Sea Turtle Hatchery & Sanctuary',
      query: 'Mahamodara Sea Turtle Hatchery, Galle, Sri Lanka',
      embedUrl: 'https://maps.google.com/maps?q=Mahamodara%20Sea%20Turtle%20Hatchery,%20Galle,%20Sri%20Lanka&t=&z=15&ie=UTF8&iwloc=&output=embed',
      distance: '3.8 km from Villa',
      drive: '6 mins drive',
    },
    hikkaduwa: {
      title: 'Hikkaduwa Coral Reef & Surf Beach',
      query: 'Hikkaduwa Beach, Sri Lanka',
      embedUrl: 'https://maps.google.com/maps?q=Hikkaduwa%20Beach,%20Sri%20Lanka&t=&z=14&ie=UTF8&iwloc=&output=embed',
      distance: '11 km from Villa',
      drive: '15 mins drive',
    },
  };

  const currentMap = mapLocations[activeMapTarget];
  const directDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(currentMap.query)}`;

  const handleCopyCoords = () => {
    navigator.clipboard.writeText('6.0700, 80.1792 (Pitiwella, Boossa, Galle, Sri Lanka)');
    setCopiedCoords(true);
    setTimeout(() => setCopiedCoords(false), 2500);
  };

  return (
    <footer className="bg-[#072B3B] text-white pt-16 pb-12 border-t border-[#0E4D64]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* 1. MAP SECTION (NOW POSITIONED ABOVE THE 3-COLUMN FOOTER LINKS) */}
        <div>
          <div className="bg-[#0A3644] rounded-3xl p-5 sm:p-7 border border-[#0E4D64] shadow-2xl">
            
            {/* Map Header & Controls */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0284C7] animate-pulse" />
                  <span className="text-[11px] uppercase tracking-[0.24em] font-bold text-[#C5A059]">
                    Interactive Location &amp; Surroundings Map
                  </span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                  {currentMap.title}
                </h3>
              </div>

              {/* Quick Preset Buttons */}
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <button
                  onClick={() => setActiveMapTarget('villa')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 ${
                    activeMapTarget === 'villa'
                      ? 'bg-[#8C4724] text-white shadow-sm'
                      : 'bg-black/30 text-[#E0F2FE] hover:bg-black/50 border border-white/15'
                  }`}
                >
                  <MapPin className="w-3 h-3 text-[#C5A059]" />
                  <span>Liora Villa (Pitiwella)</span>
                </button>

                <button
                  onClick={() => setActiveMapTarget('galleFort')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 ${
                    activeMapTarget === 'galleFort'
                      ? 'bg-[#8C4724] text-white shadow-sm'
                      : 'bg-black/30 text-[#E0F2FE] hover:bg-black/50 border border-white/15'
                  }`}
                >
                  <Clock className="w-3 h-3 text-[#C5A059]" />
                  <span>Galle Fort (10 Mins)</span>
                </button>

                <button
                  onClick={() => setActiveMapTarget('turtle')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 ${
                    activeMapTarget === 'turtle'
                      ? 'bg-[#8C4724] text-white shadow-sm'
                      : 'bg-black/30 text-[#E0F2FE] hover:bg-black/50 border border-white/15'
                  }`}
                >
                  <Waves className="w-3 h-3 text-[#0284C7]" />
                  <span>Turtle Sanctuary</span>
                </button>

                <a
                  href={directDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold flex items-center gap-1 transition-all"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Interactive Map Iframe Container */}
            <div className="relative w-full h-[340px] sm:h-[400px] rounded-2xl overflow-hidden border-2 border-white/15 bg-[#072B3B] shadow-inner">
              <iframe
                key={activeMapTarget}
                title={`Location map of ${currentMap.title}`}
                src={currentMap.embedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full filter brightness-95 contrast-105"
              />

              {/* Location Floating Plaque Overlay (Bottom Left) */}
              <div className="absolute bottom-4 left-4 z-10 bg-[#072B3B]/95 backdrop-blur-md border border-[#0E4D64] rounded-2xl p-3.5 shadow-xl text-white max-w-xs sm:max-w-sm">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#0284C7] text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-serif text-sm font-bold block text-white">
                      {activeMapTarget === 'villa' ? 'Liora Homestay & Villa' : currentMap.title}
                    </span>
                    <span className="text-[11px] text-[#E0F2FE]/80 block">
                      {currentMap.distance} · {currentMap.drive}
                    </span>
                  </div>
                </div>
              </div>

              {/* Airport / Express Distance Tag (Top Right) */}
              <div className="absolute top-4 right-4 z-10 hidden sm:flex items-center gap-2 bg-[#072B3B]/90 backdrop-blur-md border border-white/15 rounded-xl px-3 py-1.5 text-xs text-[#E0F2FE]">
                <Plane className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>2 Hrs from Colombo Int. Airport (CMB) via Southern Expressway</span>
              </div>
            </div>

            {/* Travel Route Info Cards */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 text-xs text-[#E0F2FE]/80">
              <div className="p-2.5 rounded-xl bg-black/25 border border-white/10 flex items-center gap-2">
                <Waves className="w-4 h-4 text-[#0284C7] shrink-0" />
                <span><strong>700m Walk:</strong> Easy stroll to uncrowded Pitiwella beach &amp; reefs</span>
              </div>
              <div className="p-2.5 rounded-xl bg-black/25 border border-white/10 flex items-center gap-2">
                <Car className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span><strong>10 Mins Tuk-Tuk:</strong> Quick ride to Galle Dutch Fort ramparts</span>
              </div>
              <div className="p-2.5 rounded-xl bg-black/25 border border-white/10 flex items-center gap-2">
                <Compass className="w-4 h-4 text-emerald-400 shrink-0" />
                <span><strong>Host Assistance:</strong> Tuk-tuk hire, scooter rental &amp; airport transfers</span>
              </div>
            </div>

          </div>
        </div>

        {/* 2. 3-COLUMN INFO SECTION (NOW POSITIONED BELOW THE MAP) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pt-6 pb-8 border-t border-b border-white/10">
          
          {/* Col 1: Brand (Span 4) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-baseline gap-1">
              <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Liora Homestay
              </span>
              <span className="font-serif italic font-normal text-2xl sm:text-3xl text-[#C5A059] ml-1">
                &amp; Villa
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#E0F2FE]/80 font-sans leading-relaxed max-w-sm">
              A peaceful tropical getaway in Galle, Sri Lanka. Lush shaded garden pergola, comfortable air-conditioned suites, authentic daily breakfast, and 700m from Pitiwella Beach.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#C5A059] font-medium pt-2">
              <MapPin className="w-4 h-4 shrink-0 text-[#C5A059]" />
              <span>Pitiwella, Boossa, Galle 80270, Sri Lanka</span>
            </div>
          </div>

          {/* Col 2: Navigation Links (Span 3) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C5A059]">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs text-[#E0F2FE]/80 font-sans">
              <li><a href="#about" className="hover:text-white transition-colors">About the Villa</a></li>
              <li><a href="#rooms" className="hover:text-white transition-colors">Rooms &amp; Rates</a></li>
              <li><a href="#facilities" className="hover:text-white transition-colors">Garden &amp; Facilities</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Photo Gallery</a></li>
              <li><a href="#explore" className="hover:text-white transition-colors">Explore Galle Attractions</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact &amp; Reservations</a></li>
            </ul>
          </div>

          {/* Col 3: Direct Contact (Span 5) */}
          <div className="lg:col-span-5 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C5A059]">
              Direct Reservations &amp; Host Contact
            </h4>
            <p className="text-xs text-[#E0F2FE]/80 font-sans">
              Book directly with the family host for guaranteed best nightly rates and complimentary homemade Sri Lankan breakfast.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-3 sm:gap-6 text-xs text-[#E0F2FE]">
              <a href={`tel:${sanithuInfo.phone}`} className="flex items-center gap-2 hover:text-[#C5A059] transition-colors">
                <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>{sanithuInfo.phone}</span>
              </a>
              <a href={`mailto:${sanithuInfo.email}`} className="flex items-center gap-2 hover:text-[#C5A059] transition-colors">
                <Mail className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>{sanithuInfo.email}</span>
              </a>
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-2.5">
              <a
                href={directDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-[#E0F2FE] hover:text-white text-xs font-semibold border border-white/20 transition-all"
              >
                <Navigation className="w-3.5 h-3.5 text-[#0284C7]" />
                <span>Get Driving Directions</span>
                <ExternalLink className="w-3 h-3 text-[#C5A059]" />
              </a>

              <button
                onClick={handleCopyCoords}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-black/30 hover:bg-black/50 text-[#E0F2FE] text-xs font-medium border border-white/10 transition-colors"
                title="Copy GPS coordinates"
              >
                {copiedCoords ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300 font-semibold">GPS Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>Copy GPS</span>
                  </>
                )}
              </button>
            </div>
          </div>

        </div>

        {/* 3. Bottom Bar */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between text-xs text-white/60 gap-4">
          <p>© {new Date().getFullYear()} Liora Homestay &amp; Villa Galle. All Rights Reserved.</p>
          <div className="flex items-center gap-1.5 text-xs text-[#C5A059]">
            <span>Made with warm Sri Lankan hospitality</span>
            <Heart className="w-3.5 h-3.5 fill-[#C5A059]" />
          </div>
        </div>

      </div>
    </footer>
  );
}
