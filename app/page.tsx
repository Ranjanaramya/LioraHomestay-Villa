import React from 'react';
import { SanithuHero } from '@/components/hero/SanithuHero';
import { SanithuAbout } from '@/components/about/SanithuAbout';
import { SanithuRooms } from '@/components/rooms/SanithuRooms';
import { SanithuFacilities } from '@/components/facilities/SanithuFacilities';
import { SanithuGallery } from '@/components/gallery/SanithuGallery';
import { SanithuExploreGalle } from '@/components/explore/SanithuExploreGalle';
import { SanithuReviews } from '@/components/reviews/SanithuReviews';
import { SanithuContact } from '@/components/contact/SanithuContact';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAF6EE] text-[#1E3A45]">
      {/* 1. HERO SECTION — EXACT REPLICA OF THE REQUESTED UI (3-CARD ARCHITECTURAL BENTO) */}
      <SanithuHero />

      {/* 2. ABOUT LIORA HOMESTAY & VILLA */}
      <SanithuAbout />

      {/* 4. OUR ROOMS & PRIVATE VILLA BUYOUT */}
      <SanithuRooms />

      {/* 5. VILLA FACILITIES & GARDEN AMENITIES */}
      <SanithuFacilities />

      {/* 6. PHOTO GALLERY & VISUAL MOMENTS */}
      <SanithuGallery />

      {/* 7. EXPLORE GALLE & SURROUNDING ATTRACTIONS */}
      <SanithuExploreGalle />

      {/* 8. GUEST REVIEWS & TRIPADVISOR / BOOKING RATINGS (9.6/10) */}
      <SanithuReviews />

      {/* 9. DIRECT INQUIRY & CONTACT HOST */}
      <SanithuContact />
    </div>
  );
}
