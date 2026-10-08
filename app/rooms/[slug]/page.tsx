import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  Users,
  Maximize2,
  Bed,
  Eye,
  Check,
  Calendar,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { getRooms, getRoomBySlug } from '@/lib/sanity';
import { LeafAccent } from '@/components/svg';
import { RoomCard } from '@/components/rooms/RoomCard';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const room = await getRoomBySlug(slug);
  if (!room) {
    return { title: 'Room Not Found' };
  }

  return {
    title: `${room.name} | Boutique Suite in Sri Lanka`,
    description: room.description.slice(0, 160),
    openGraph: {
      title: `${room.name} | Aura Ceylon`,
      description: room.description.slice(0, 160),
      images: [{ url: room.mainImage, width: 1200, height: 800, alt: room.name }],
    },
  };
}

export async function generateStaticParams() {
  const rooms = await getRooms();
  return rooms.map((room) => ({ slug: room.slug }));
}

export default async function RoomDetailPage({ params }: Props) {
  const { slug } = await params;
  const room = await getRoomBySlug(slug);
  const allRooms = await getRooms();

  if (!room) {
    notFound();
  }

  const relatedRooms = allRooms.filter((r) => r.slug !== room.slug).slice(0, 2);

  return (
    <div className="pt-28 pb-20 bg-white min-h-screen">
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <nav className="flex items-center gap-2 text-xs text-[#13262C]/60">
          <Link href="/" className="hover:text-[#0E4658]">Home</Link>
          <span>/</span>
          <Link href="/rooms" className="hover:text-[#0E4658]">Rooms</Link>
          <span>/</span>
          <span className="text-[#0E4658] font-medium">{room.name}</span>
        </nav>
      </div>

      {/* Header & Title */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-[#9A6045] mb-2">
              <LeafAccent className="w-4 h-4 text-[#4D7057]" />
              <span className="text-xs uppercase tracking-[0.25em] font-semibold">{room.category}</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0E4658] font-normal leading-tight">
              {room.name}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#13262C]/75 font-sans font-light">
              {room.tagline}
            </p>
          </div>

          <div className="flex items-baseline gap-2 bg-white px-5 py-3 rounded-sm border border-gray-200 shadow-xs">
            <span className="text-xs uppercase tracking-wider text-[#13262C]/60">From</span>
            <span className="font-serif text-2xl sm:text-3xl font-bold text-[#0E4658]">${room.basePriceNight}</span>
            <span className="text-xs text-[#13262C]/60">USD / night</span>
          </div>
        </div>
      </div>

      {/* Image Gallery Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 relative aspect-[16/10] rounded-sm overflow-hidden bg-gray-100 shadow-xs border border-gray-200">
            <Image
              src={room.gallery[0] || room.mainImage}
              alt={`${room.name} main view`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 66vw"
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col gap-4">
            {room.gallery.slice(1, 3).map((img, idx) => (
              <div key={idx} className="relative aspect-[16/10] flex-1 rounded-sm overflow-hidden bg-gray-100 shadow-xs border border-gray-200">
                <Image
                  src={img}
                  alt={`${room.name} gallery image ${idx + 2}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content & Reservation Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Room Details (Span 7) */}
          <div className="lg:col-span-7 space-y-10">
            {/* Key Specifications Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 bg-white rounded-sm border border-gray-200 text-center shadow-xs">
              <div>
                <Users className="w-5 h-5 text-[#9A6045] mx-auto mb-1.5" />
                <span className="text-[10px] uppercase text-[#13262C]/60 block tracking-wider">Capacity</span>
                <span className="text-xs sm:text-sm font-semibold text-[#13262C]">{room.guestCapacity} Guests</span>
              </div>
              <div>
                <Maximize2 className="w-5 h-5 text-[#9A6045] mx-auto mb-1.5" />
                <span className="text-[10px] uppercase text-[#13262C]/60 block tracking-wider">Size</span>
                <span className="text-xs sm:text-sm font-semibold text-[#13262C]">{room.roomSize}</span>
              </div>
              <div>
                <Bed className="w-5 h-5 text-[#9A6045] mx-auto mb-1.5" />
                <span className="text-[10px] uppercase text-[#13262C]/60 block tracking-wider">Bed Setup</span>
                <span className="text-xs sm:text-sm font-semibold text-[#13262C]">{room.bedConfiguration}</span>
              </div>
              <div>
                <Eye className="w-5 h-5 text-[#9A6045] mx-auto mb-1.5" />
                <span className="text-[10px] uppercase text-[#13262C]/60 block tracking-wider">View</span>
                <span className="text-xs sm:text-sm font-semibold text-[#13262C] truncate block" title={room.viewType}>{room.viewType.split(' ')[0]} View</span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="font-serif text-2xl text-[#0E4658] font-normal mb-4">
                About the Suite
              </h2>
              <p className="text-sm sm:text-base text-[#13262C]/80 font-sans leading-relaxed">
                {room.description}
              </p>
            </div>

            {/* Architectural Highlights */}
            {room.features && room.features.length > 0 && (
              <div className="p-6 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="font-serif text-lg text-[#0E4658] font-medium mb-3">
                  Architectural Highlights
                </h3>
                <ul className="space-y-2">
                  {room.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#13262C]/80">
                      <Sparkles className="w-4 h-4 text-[#B9965A] flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Included Amenities Grid */}
            <div>
              <h2 className="font-serif text-2xl text-[#0E4658] font-normal mb-6">
                Amenities & Inclusions
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {room.amenities.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 p-3 bg-white rounded-sm border border-gray-200 text-xs sm:text-sm text-[#13262C]/80 shadow-2xs">
                    <Check className="w-4 h-4 text-[#4D7057] flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Reservation Card (Span 5) */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="bg-white rounded-sm border border-gray-200 p-6 sm:p-8 shadow-xl">
              <div className="pb-6 border-b border-gray-100">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#9A6045] font-semibold block mb-1">
                  Enquire for Availability
                </span>
                <h3 className="font-serif text-2xl text-[#0E4658] font-normal">
                  Reserve {room.name}
                </h3>
                <p className="mt-1 text-xs text-[#13262C]/70">
                  Includes gourmet breakfast, afternoon tea, and twice-daily housekeeping.
                </p>
              </div>

              {/* Booking Action Button */}
              <div className="mt-6 space-y-4">
                <Link
                  href={`/booking?room=${room.slug}`}
                  className="w-full py-4 bg-[#0E4658] hover:bg-[#083342] text-white text-xs uppercase tracking-[0.2em] font-semibold rounded-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-md"
                >
                  <Calendar className="w-4 h-4 text-[#B9965A]" />
                  <span>Request Dates for this Suite</span>
                </Link>

                <div className="p-4 bg-gray-50 rounded-sm text-xs text-[#13262C]/75 space-y-2 border border-gray-200">
                  <div className="flex items-center gap-2 text-[#234C3B]">
                    <ShieldCheck className="w-4 h-4 flex-shrink-0" />
                    <span className="font-medium">Direct Enquiry Confirmation</span>
                  </div>
                  <p className="text-[11px] text-[#13262C]/60">
                    Our guest hospitality team will review availability and send a customized itinerary confirmation within 6 hours.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Related Rooms */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 border-t border-gray-100">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#0E4658] font-normal">
            Other Suites You May Like
          </h2>
          <Link href="/rooms" className="text-xs uppercase tracking-[0.18em] text-[#0E4658] font-semibold flex items-center gap-1 hover:underline">
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {relatedRooms.map((r) => (
            <RoomCard key={r.slug} room={r} />
          ))}
        </div>
      </div>
    </div>
  );
}
