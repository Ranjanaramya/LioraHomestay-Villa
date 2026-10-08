'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Users, Maximize2, Bed, ArrowRight, Check, Eye, X, Calendar, Sparkles } from 'lucide-react';
import { RoomItem } from '@/lib/sample-data';
import { ThemaCollectionEmblem } from '../svg';

interface RoomCardProps {
  room: RoomItem;
}

export function RoomCard({ room }: RoomCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Category Badge Colors
  const getCategoryBadge = (category: string) => {
    switch (category.toLowerCase()) {
      case 'oceanfront suite':
      case 'oceanfront':
        return 'bg-[#EBF5FB] text-[#1B4F72] border-[#AED6F1] font-bold';
      case 'canopy suite':
      case 'garden courtyard suite':
      case 'garden':
      case 'villa':
        return 'bg-[#EAF2EC] text-[#163022] border-[#C5A880]/40 font-bold';
      case 'penthouse':
        return 'bg-[#F9EBEA] text-[#78281F] border-[#F5B7B1] font-bold';
      default:
        return 'bg-[#FEF9E7] text-[#7D6608] border-[#F9E79F] font-bold';
    }
  };

  return (
    <>
      <div className="group bg-white rounded-3xl overflow-hidden border border-[#C5A880]/30 shadow-[0_8px_30px_rgba(22,48,34,0.06)] hover:shadow-2xl transition-all duration-500 flex flex-col justify-between hover:-translate-y-1.5">
        {/* Image Container */}
        <div className="relative aspect-[16/10] overflow-hidden bg-[#163022]">
          <Image
            src={room.mainImage}
            alt={room.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-70 group-hover:opacity-40 transition-opacity" />

          {/* Category Tag */}
          <div className="absolute top-3.5 left-3.5">
            <span className={`inline-block px-3.5 py-1 rounded-full text-[10px] uppercase tracking-[0.18em] border shadow-xs ${getCategoryBadge(room.category)}`}>
              {room.category}
            </span>
          </div>

          {/* Quick View Button on Image */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/95 backdrop-blur-md text-[#163022] hover:text-[#A8875A] hover:bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-md"
            title="Quick preview"
          >
            <Eye className="w-4 h-4" />
          </button>

          {/* Price Tag */}
          <div className="absolute bottom-3.5 right-3.5 bg-white/98 backdrop-blur-md px-4 py-1.5 rounded-full text-right shadow-md border border-[#C5A880]/40">
            <span className="text-[10px] uppercase tracking-wider text-gray-500 mr-1 font-sans font-semibold">From</span>
            <span className="text-base font-serif font-bold text-[#163022]">${room.basePriceNight}</span>
            <span className="text-[11px] text-gray-500 font-sans"> / night</span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 flex flex-col flex-1 justify-between">
          <div>
            {/* Room Name */}
            <Link href={`/rooms/${room.slug}`} className="group-hover:text-[#A8875A] transition-colors">
              <h3 className="font-serif text-xl sm:text-2xl text-[#163022] font-semibold leading-snug">
                {room.name}
              </h3>
            </Link>

            {/* Short Description */}
            <p className="mt-2.5 text-xs sm:text-sm text-[#1A2E22]/80 font-sans leading-relaxed line-clamp-2">
              {room.description}
            </p>

            {/* Specifications Row */}
            <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-3 gap-2 text-center text-xs text-[#163022] font-sans">
              <div className="flex flex-col items-center">
                <Users className="w-4 h-4 text-[#C5A880] mb-1" />
                <span className="text-[11px] font-semibold">{room.guestCapacity} Guests</span>
              </div>
              <div className="flex flex-col items-center border-x border-gray-100">
                <Maximize2 className="w-4 h-4 text-[#C5A880] mb-1" />
                <span className="text-[11px] font-semibold">{room.roomSize}</span>
              </div>
              <div className="flex flex-col items-center">
                <Bed className="w-4 h-4 text-[#C5A880] mb-1" />
                <span className="text-[11px] font-semibold">{room.bedConfiguration.split('+')[0]}</span>
              </div>
            </div>

            {/* Amenities Highlight Pills */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {room.amenities.slice(0, 3).map((amenity, idx) => (
                <span key={idx} className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-md bg-[#FBF9F5] border border-[#C5A880]/30 text-[#163022] font-medium font-sans">
                  <Check className="w-3 h-3 text-[#2D5A43]" />
                  <span>{amenity}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Actions Footer */}
          <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
            <button
              onClick={() => setIsModalOpen(true)}
              className="text-xs uppercase tracking-[0.16em] text-[#163022] hover:text-[#A8875A] font-bold flex items-center gap-1.5 group/btn"
            >
              <span>Suite Details</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform text-[#C5A880]" />
            </button>

            <Link
              href={`/booking?room=${room.slug}`}
              className="px-5 py-2.5 bg-[#163022] hover:bg-[#0F2318] text-[#E6D5B8] text-xs uppercase tracking-[0.16em] font-bold rounded-full transition-all duration-200 shadow-xs hover:shadow-md flex items-center gap-1.5"
            >
              <Calendar className="w-3 h-3 text-[#C5A880]" />
              <span>Reserve</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Quick View Details Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-3xl bg-[#FBF9F5] rounded-3xl shadow-2xl border border-[#C5A880]/40 overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#163022]">
              <Image
                src={room.mainImage}
                alt={room.name}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2318] via-black/25 to-transparent" />
              
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-gray-800 hover:bg-white flex items-center justify-center shadow-lg transition-transform hover:scale-105"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className={`inline-block px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.18em] font-bold mb-2 ${getCategoryBadge(room.category)}`}>
                  {room.category}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium">{room.name}</h3>
                <p className="text-xs sm:text-sm text-[#E6D5B8] font-light mt-1">{room.tagline}</p>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
              <div>
                <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-[#163022] mb-2">The Suite Experience</h4>
                <p className="text-sm text-[#1A2E22]/85 font-sans leading-relaxed">{room.description}</p>
              </div>

              {/* Specs Bento */}
              <div className="grid grid-cols-3 gap-3 p-4 bg-white border border-[#C5A880]/30 rounded-2xl text-center">
                <div>
                  <span className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold block">Capacity</span>
                  <span className="font-serif text-lg font-bold text-[#163022]">{room.guestCapacity} Guests</span>
                </div>
                <div className="border-x border-gray-100">
                  <span className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold block">Size</span>
                  <span className="font-serif text-lg font-bold text-[#163022]">{room.roomSize}</span>
                </div>
                <div>
                  <span className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold block">Bedding</span>
                  <span className="font-serif text-base font-bold text-[#163022] truncate block">{room.bedConfiguration}</span>
                </div>
              </div>

              {/* Amenities */}
              <div>
                <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-[#163022] mb-3">Included Amenities</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {room.amenities.map((amenity, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-[#163022] font-medium">
                      <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center text-[#2D5A43]">
                        <Check className="w-2.5 h-2.5" />
                      </div>
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-5 sm:p-6 bg-white border-t border-[#C5A880]/30 flex items-center justify-between gap-4">
              <div>
                <span className="text-xs text-gray-500 font-semibold block uppercase">Nightly Direct Rate</span>
                <span className="text-2xl font-serif font-bold text-[#163022]">${room.basePriceNight}</span>
                <span className="text-xs text-gray-500"> / night + breakfast</span>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href={`/rooms/${room.slug}`}
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 border border-[#C5A880] text-[#163022] text-xs uppercase tracking-wider font-bold rounded-full hover:bg-[#F4EFE6]"
                >
                  Full Details
                </Link>
                <Link
                  href={`/booking?room=${room.slug}`}
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-2.5 bg-[#163022] hover:bg-[#0F2318] text-[#E6D5B8] text-xs uppercase tracking-wider font-bold rounded-full shadow-md flex items-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>Reserve Suite</span>
                </Link>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
