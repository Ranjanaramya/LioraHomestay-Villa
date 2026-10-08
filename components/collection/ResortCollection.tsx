'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { MapPin, ArrowRight, Sparkles, Check, Eye, X, Calendar } from 'lucide-react';
import { ThemaCollectionEmblem, CrestDivider, EcoLeaf, AyurvedaLotus } from '../svg';

const themaProperties = [
  {
    id: 'aliya-sigiriya',
    name: 'Aliya Resort & Spa',
    theme: 'Eco-Luxury & Heritage',
    location: 'Sigiriya · Cultural Triangle',
    tagline: 'Authentic Sri Lankan Living with Views of Sigiriya Rock',
    description: 'Set amidst 25 acres of lush rural wilderness, Aliya Resort draws architectural inspiration from the magnificent Sri Lankan elephant. Features an iconic rim-flow swimming pool, traditional paddy field chalets, and authentic Ayurvedic therapies.',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85',
    price: 260,
    highlights: ['Sigiriya Rock view infinity pool', 'Organic paddy farming & village walks', 'Ayurvie Traditional Spa'],
    category: 'nature',
  },
  {
    id: 'wild-glamping-gal-oya',
    name: 'Wild Glamping Gal Oya',
    theme: 'Untamed Safari Glamping',
    location: 'Gal Oya National Park',
    tagline: 'Off-Grid Luxury Tented Safari in Untouched Wilderness',
    description: 'A secluded eco-luxury tented camp set on a private 30-acre forest estate bordering Gal Oya National Park. Experience the rare spectacle of swimming elephants and indigenous Vedda community forest walks.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85',
    price: 380,
    highlights: ['100% Solar-powered off-grid camp', 'Boat safari with swimming elephants', 'Vedda indigenous medicine trails'],
    category: 'nature',
  },
  {
    id: 'maalu-maalu-passekudah',
    name: 'Maalu Maalu Resort & Spa',
    theme: 'Coastal & Marine Escape',
    location: 'Passekudah Bay · East Coast',
    tagline: 'Traditional Fishing Village Inspired Beachfront Sanctuary',
    description: 'The first eco-friendly resort built on the pristine calm shores of Passekudah Bay. Features 40 wooden chalets inspired by traditional fishermen’s huts (Wadiyas), surrounded by vibrant coral reefs.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85',
    price: 290,
    highlights: ['Private beach on calm barrier reef bay', 'Fresh seafood barbecue & crab curry', 'Ayurveda Ayurvie ocean pavilion'],
    category: 'coastal',
  },
  {
    id: 'mountbatten-bungalow-kandy',
    name: 'Mountbatten Bungalow',
    theme: 'Heritage & Colonial Manor',
    location: 'Kandy · Highland Tea Country',
    tagline: 'Aristocratic Tea Planters Manor & WWII Historic Headquarters',
    description: 'A meticulously restored 6-acre tea estate manor that once hosted Lord Louis Mountbatten. Features century-old English gardens, classic stone architecture, four-poster canopy beds, and colonial afternoon tea rituals.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    price: 340,
    highlights: ['Historic 19th-century colonial estate', 'Highland white tea plantation tours', 'Private butler service & plunge pool'],
    category: 'heritage',
  },
  {
    id: 'ayurvie-weligama',
    name: 'Ayurvie Weligama',
    theme: 'Authentic Ayurvedic Sanctuary',
    location: 'Weligama · South Coast',
    tagline: 'Holistic Ayurvedic Health & Panchakarma Retreat',
    description: 'An exclusive oceanfront Ayurvedic wellness haven dedicated to healing and longevity. Every stay includes customized herbal diet plans, Panchakarma detoxification, daily doctor consultations, and sunrise sound meditation.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=85',
    price: 310,
    highlights: ['Certified Ayurvedic physician consultations', 'Organic vegan & vegetarian cuisine', 'Oceanfront yoga & breathwork shala'],
    category: 'wellness',
  },
  {
    id: 'helis-villa-unawatuna',
    name: "Heli's Villa & Sanctuary",
    theme: 'Boutique Palm Retreat',
    location: 'Unawatuna · Galle Coast',
    tagline: 'Secluded Palm Oasis with Four-Poster Canopy Suites',
    description: 'A peaceful botanical boutique hideaway surrounded by swaying palm trees and fresh coastal air, just 1.2km from Bonavista Beach. Features open garden verandahs, handcrafted canopy beds, and personalized island hospitality.',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85',
    price: 195,
    highlights: ['Handcrafted Four-Poster Canopy Suites', 'Outdoor swimming pool & shaded gazebo', 'Fresh garden breakfast & local curries'],
    category: 'coastal',
  },
];

export function ResortCollection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProperty, setSelectedProperty] = useState<typeof themaProperties[0] | null>(null);

  const categories = [
    { id: 'all', label: 'All Collection Resorts' },
    { id: 'nature', label: 'Eco-Luxury & Nature' },
    { id: 'heritage', label: 'Heritage & Colonial' },
    { id: 'coastal', label: 'Coastal & Beach' },
    { id: 'wellness', label: 'Ayurveda Sanctuaries' },
  ];

  const filteredProperties = activeCategory === 'all'
    ? themaProperties
    : themaProperties.filter((p) => p.category === activeCategory);

  return (
    <section className="py-24 sm:py-32 bg-[#FBF9F5] border-b border-[#C5A880]/30 relative" id="resorts">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#163022]/10 text-[#163022] mb-4 border border-[#C5A880]/30">
            <ThemaCollectionEmblem className="w-4 h-4 text-[#C5A880]" />
            <span className="text-[11px] uppercase tracking-[0.25em] font-bold">
              Thema Thematic Destinations
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#163022] font-normal tracking-tight">
            Our Iconic <span className="font-serif italic text-thema-gold-gradient">Resorts &amp; Sanctuaries</span>
          </h2>

          <div className="my-4 flex justify-center">
            <CrestDivider className="w-72 h-6 text-[#C5A880]" />
          </div>

          <p className="text-sm sm:text-base text-[#1A2E22]/80 font-sans font-light leading-relaxed">
            From the misty tea slopes of Kandy to the untamed wilderness of Gal Oya and the sun-kissed shores of Passekudah and Unawatuna.
          </p>

          {/* Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 p-1.5 bg-white rounded-full border border-[#C5A880]/30 shadow-sm max-w-2xl mx-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs uppercase tracking-[0.16em] font-semibold transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-[#163022] text-[#E6D5B8] shadow-md'
                    : 'text-[#163022]/70 hover:text-[#163022] hover:bg-[#F4EFE6]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Resort Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group bg-white rounded-3xl overflow-hidden border border-[#C5A880]/30 shadow-[0_8px_30px_rgba(22,48,34,0.06)] hover:shadow-2xl transition-all duration-500 flex flex-col justify-between hover:-translate-y-1.5"
            >
              {/* Image Container */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#163022]">
                <Image
                  src={property.image}
                  alt={property.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Theme Tag */}
                <div className="absolute top-4 left-4">
                  <span className="px-3.5 py-1 rounded-full bg-[#163022]/90 backdrop-blur-md text-[#E6D5B8] text-[10px] uppercase tracking-[0.2em] font-bold border border-[#C5A880]/40 shadow-xs">
                    {property.theme}
                  </span>
                </div>

                {/* Quick View Button */}
                <button
                  onClick={() => setSelectedProperty(property)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md text-[#163022] hover:bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                  aria-label="View property details"
                >
                  <Eye className="w-4 h-4" />
                </button>

                {/* Location & Rate */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                  <div className="flex items-center gap-1.5 text-xs text-[#E6D5B8]">
                    <MapPin className="w-3.5 h-3.5 text-[#C5A880]" />
                    <span className="font-sans font-medium">{property.location}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-gray-300 block uppercase font-sans">From</span>
                    <span className="font-serif text-base font-bold text-[#E6D5B8]">${property.price}</span>
                    <span className="text-[10px] text-gray-300"> / night</span>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="font-serif text-2xl text-[#163022] font-semibold mb-2 group-hover:text-[#A8875A] transition-colors">
                    {property.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#1A2E22]/75 font-sans leading-relaxed line-clamp-3">
                    {property.description}
                  </p>

                  {/* Highlights */}
                  <div className="mt-5 space-y-2 border-t border-gray-100 pt-4">
                    {property.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#163022]/85">
                        <Check className="w-3.5 h-3.5 text-[#2D5A43] shrink-0" />
                        <span className="truncate">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="mt-7 pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                  <button
                    onClick={() => setSelectedProperty(property)}
                    className="text-xs uppercase tracking-[0.16em] text-[#163022] hover:text-[#A8875A] font-bold flex items-center gap-1.5"
                  >
                    <span>Resort Details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C5A880]" />
                  </button>

                  <Link
                    href={`/booking?property=${property.id}`}
                    className="px-5 py-2.5 bg-[#163022] hover:bg-[#0F2318] text-[#E6D5B8] text-xs uppercase tracking-[0.16em] font-bold rounded-full transition-all duration-200 shadow-sm"
                  >
                    Book Stay
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Property Details Modal */}
      {selectedProperty && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-3xl bg-[#FBF9F5] rounded-3xl shadow-2xl border border-[#C5A880]/40 overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Header Image */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#163022]">
              <Image
                src={selectedProperty.image}
                alt={selectedProperty.name}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2318] via-black/30 to-transparent" />
              
              <button
                onClick={() => setSelectedProperty(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-gray-800 hover:bg-white flex items-center justify-center shadow-lg"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="inline-block px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] font-bold mb-2 bg-[#C5A880] text-[#0F2318]">
                  {selectedProperty.theme}
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-medium">{selectedProperty.name}</h3>
                <p className="text-xs sm:text-sm text-[#E6D5B8] font-light mt-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>{selectedProperty.location}</span>
                </p>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
              <div>
                <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-[#163022] mb-2">The Sanctuary Story</h4>
                <p className="text-sm text-[#1A2E22]/85 font-sans leading-relaxed">{selectedProperty.description}</p>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-[#163022] mb-3">Signature Experiences &amp; Inclusions</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedProperty.highlights.map((h, i) => (
                    <div key={i} className="p-3 bg-white rounded-2xl border border-[#C5A880]/30 flex items-center gap-2.5 text-xs text-[#163022] font-medium">
                      <Sparkles className="w-4 h-4 text-[#C5A880] shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 bg-[#163022] border-t border-[#C5A880]/30 flex items-center justify-between gap-4 text-white">
              <div>
                <span className="text-[11px] text-gray-400 block uppercase">Nightly Direct Rate</span>
                <span className="text-2xl font-serif font-bold text-[#E6D5B8]">${selectedProperty.price}</span>
                <span className="text-xs text-gray-400"> / night + breakfast</span>
              </div>

              <Link
                href={`/booking?property=${selectedProperty.id}`}
                onClick={() => setSelectedProperty(null)}
                className="px-7 py-3 bg-gradient-to-r from-[#C5A880] to-[#A8875A] text-[#0F2318] text-xs uppercase tracking-wider font-bold rounded-full shadow-lg flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve This Sanctuary</span>
              </Link>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
