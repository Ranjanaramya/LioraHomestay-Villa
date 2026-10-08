import { Module, Controller, Get, Param, NotFoundException } from '@nestjs/common';
import { Injectable } from '@nestjs/common';

export interface RoomDto {
  id: string;
  name: string;
  slug: string;
  category: string;
  tagline: string;
  description: string;
  roomSize: string;
  guestCapacity: number;
  bedConfiguration: string;
  viewType: string;
  basePriceNight: number;
  amenities: string[];
  features: string[];
  mainImage: string;
  gallery: string[];
  isAvailable: boolean;
}

@Injectable()
export class BookingService {
  private readonly rooms: RoomDto[] = [
    {
      id: 'the-ocean-pavilion',
      name: 'The Ocean Pavilion',
      slug: 'the-ocean-pavilion',
      category: 'Oceanfront Pavilion',
      tagline: 'Expansive private terrace looking out across the turquoise Indian Ocean reef.',
      description: 'Perched along the coastal fringe surrounded by coconut palms, The Ocean Pavilion offers seamless indoor-outdoor living, polished terrazzo floors, hand-carved teak furnishings, and an open-air rain shower immersed in tropical flora.',
      roomSize: '78 m² / 840 sq ft',
      guestCapacity: 3,
      bedConfiguration: '1 King Bed + 1 Daybed',
      viewType: 'Direct Panoramic Ocean & Sunset View',
      basePriceNight: 320,
      amenities: [
        'Private Oceanview Verandah',
        'Open-Air Tropical Rain Shower',
        'Artisan Ceylon Tea & French Press Coffee Bar',
        'Complimentary High-Speed Wi-Fi',
        'Custom Handwoven Linen Robes',
        'Natural Ayurvedic Botanical Toiletries',
        'Twice-Daily Housekeeping & Turndown Ritual',
        'In-Room Safe & Climate Control',
      ],
      features: [
        'Polished indigenous jackwood joinery',
        'Direct footbridge access to private beach cove',
        'Sunset daybed lounger on elevated balcony',
        'Acoustic silence with natural cross-ventilation',
      ],
      mainImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
      ],
      isAvailable: true,
    },
    {
      id: 'garden-courtyard-suite',
      name: 'Garden Courtyard Suite',
      slug: 'garden-courtyard-suite',
      category: 'Botanical Garden Suite',
      tagline: 'Quiet sanctuary enclosed by aromatic frangipani trees and private plunge pool.',
      description: 'A serene ground-floor haven designed around a secluded courtyard. Features high timber ceilings, earth-toned linens, artisan pottery, and floor-to-ceiling glass doors opening directly to fragrant botanical gardens.',
      roomSize: '65 m² / 700 sq ft',
      guestCapacity: 2,
      bedConfiguration: '1 King Bed',
      viewType: 'Private Botanical Courtyard & Frangipani Garden',
      basePriceNight: 240,
      amenities: [
        'Private Garden Courtyard & Lounger',
        'Deep Soaking Freestanding Stone Tub',
        'Artisan Tea Selection & Minibar',
        'High-Speed Wi-Fi',
        'Plush Organic Cotton Robes',
        'Handmade Ayurvedic Herbal Amenities',
        'Yoga Mats & Meditation Cushions',
      ],
      features: [
        'Handcrafted terracotta tiling',
        'Private garden reading nook',
        'Water fountain soundscape',
      ],
      mainImage: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
      ],
      isAvailable: true,
    },
    {
      id: 'cinnamon-valley-villa',
      name: 'Cinnamon Valley Villa',
      slug: 'cinnamon-valley-villa',
      category: 'Luxury Two-Bedroom Villa',
      tagline: 'Two-bedroom retreat with private infinity plunge pool nestled amid hillside greenery.',
      description: 'Ideal for families or friends traveling together. This spacious standalone villa features two en-suite king bedrooms, an expansive living salon, dining pavilion, private infinity plunge pool, and dedicated butler service.',
      roomSize: '135 m² / 1450 sq ft',
      guestCapacity: 5,
      bedConfiguration: '2 King Beds + 1 Rollaway Option',
      viewType: 'Hillside Spice Garden & Distant Ocean Horizon',
      basePriceNight: 460,
      amenities: [
        'Private 8m Infinity Plunge Pool',
        'Dedicated Butler & Concierge Service',
        'Spacious Living & Dining Salon',
        'Outdoor Kitchenette & Wine Cellar',
        'Two Luxury En-Suite Stone Bathrooms',
        'Evening Cocktail Service on Verandah',
        'Premium Hi-Fi Audio System',
      ],
      features: [
        'Architectural vaulted timber ceilings',
        'Surrounded by wild cinnamon and pepper vines',
        'Private poolside sunbeds and alfresco dining table',
      ],
      mainImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      ],
      isAvailable: true,
    },
    {
      id: 'palm-canopy-penthouse',
      name: 'Palm Canopy Penthouse',
      slug: 'palm-canopy-penthouse',
      category: 'Top-Floor Master Suite',
      tagline: 'Crown residence with 270-degree canopy views and wrap-around observation deck.',
      description: 'The pinnacle of barefoot luxury in Sri Lanka. Elevated above the treetops, this top-floor suite offers dramatic 270-degree views of rolling palm canopies and ocean sunsets, complete with a rooftop stargazing terrace.',
      roomSize: '110 m² / 1180 sq ft',
      guestCapacity: 2,
      bedConfiguration: '1 Grand King Bed',
      viewType: '270° Ocean, Coastal Palms & Skyline Panorama',
      basePriceNight: 550,
      amenities: [
        'Wrap-Around Observation Sun Deck',
        'Rooftop Stargazing Daybed',
        'Dual Rain Shower & Deep Soaking Tub with View',
        'Complimentary Daily Sunset Canapés & Ceylon Arrack Cocktail',
        'Bespoke Pillow Menu & Linen Options',
        'Priority Dining & Experience Booking',
      ],
      features: [
        'Top-floor exclusivity with private access',
        'Floor-to-ceiling glass walls on three sides',
        'Custom brass and timber finishes',
      ],
      mainImage: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      ],
      isAvailable: true,
    },
    {
      id: 'heritage-verandah-suite',
      name: 'Heritage Verandah Suite',
      slug: 'heritage-verandah-suite',
      category: 'Colonial Inspired Verandah Suite',
      tagline: 'Classic Sri Lankan architectural warmth with wide colonnaded verandahs.',
      description: 'Paying homage to Sri Lanka’s rich architectural heritage with wide louvered doors, antique brass fixtures, woven rattan armchairs, and direct access to the central reflection pool and courtyard.',
      roomSize: '70 m² / 750 sq ft',
      guestCapacity: 3,
      bedConfiguration: '1 King Bed + 1 Single Daybed',
      viewType: 'Reflection Water Garden & Central Courtyard',
      basePriceNight: 280,
      amenities: [
        'Colonnaded Shaded Verandah with Rattan Lounge Chairs',
        'En-Suite Stone Bathroom with Garden View',
        'Handcrafted Ceylon Single-Origin Tea Service',
        'Locally Woven Beach Bags & Sun Hats',
        'High-Speed Wi-Fi & Work Desk',
      ],
      features: [
        'Restored antique Sri Lankan planter chairs',
        'Overlooks serene water lily pond',
      ],
      mainImage: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80',
      ],
      isAvailable: true,
    },
  ];

  getAllRooms(): RoomDto[] {
    return this.rooms;
  }

  getRoomBySlug(slug: string): RoomDto {
    const room = this.rooms.find((r) => r.slug === slug);
    if (!room) {
      throw new NotFoundException(`Room with slug ${slug} not found.`);
    }
    return room;
  }
}

@Controller('api/rooms')
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @Get()
  getAllRooms(): RoomDto[] {
    return this.bookingService.getAllRooms();
  }

  @Get(':slug')
  getRoomBySlug(@Param('slug') slug: string): RoomDto {
    return this.bookingService.getRoomBySlug(slug);
  }
}

@Module({
  controllers: [BookingController],
  providers: [BookingService],
  exports: [BookingService],
})
export class BookingModule {}
