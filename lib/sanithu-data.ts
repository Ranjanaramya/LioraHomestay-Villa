export interface SanithuRoom {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  size: string;
  capacity: string;
  bed: string;
  price: number;
  image: string;
  gallery: string[];
  amenities: string[];
  rating: number;
  reviewsCount: number;
}

export interface SanithuFacility {
  id: string;
  title: string;
  description: string;
  icon: string;
  badge: string;
  image: string;
}

export interface NearbyAttraction {
  id: string;
  name: string;
  distance: string;
  driveTime: string;
  description: string;
  category: 'Beach' | 'Culture' | 'Wildlife' | 'Adventure';
  image: string;
}

export const sanithuInfo = {
  name: 'Liora Homestay & Villa',
  shortName: 'Liora Villa',
  destination: 'Galle',
  tagline: 'A peaceful tropical stay in Galle, just 700m from Pitiwella Beach.',
  description: 'Enjoy comfortable accommodation, lush gardens, fresh daily local breakfast, and warm Sri Lankan hospitality on the golden southern coast of Sri Lanka.',
  address: 'Pitiwella, Boossa, Galle 80270, Sri Lanka',
  phone: '+94 77 123 4567',
  whatsapp: '+94771234567',
  email: 'stay@lioravilla.com',
  coordinates: '06°04\'12"N 80°10\'45"E',
  rating: 9.6,
  ratingText: 'Exceptional',
  reviewsCount: 148,
  highlights: [
    { label: '700m to Pitiwella Beach', icon: 'Waves' },
    { label: '10 Mins to UNESCO Galle Fort', icon: 'Compass' },
    { label: 'Lush Garden & Shaded Pergola', icon: 'Trees' },
    { label: 'Fresh Daily Ceylon Breakfast', icon: 'Coffee' },
  ],
};

export const sanithuHeroCards = [
  {
    id: 'garden-pergola',
    badge: 'Daytime Villa & Garden',
    badgeIcon: 'Leaf',
    badgeColor: 'bg-[#183A2E]/85 text-[#E6DEC8] border-emerald-500/30',
    title: 'Tropical Hotel Villa & Garden Pergola',
    subtitle: 'Sunlit boutique villa sanctuary with lush tropical flora',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85',
    detail: 'An open-air boutique villa sanctuary nestled among flowering tropical palms and shaded pergolas. Relax in comfortable lounge seating with fresh king coconut water or morning Ceylon tea.',
  },
  {
    id: 'fresh-breakfast',
    badge: 'Fresh Daily',
    badgeIcon: 'Coffee',
    badgeColor: 'bg-[#8C4724]/90 text-white border-amber-400/30',
    title: 'Fresh Daily Breakfast',
    subtitle: 'Local breakfast options served fresh',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=85',
    detail: 'Authentic Sri Lankan breakfast served each morning in the garden: crispy lacy hoppers, string hoppers with coconut sambol, fresh seasonal tropical fruits, farm eggs, and rich Ceylon highland tea.',
  },
  {
    id: 'evening-courtyard',
    badge: 'Evening Serenity',
    badgeIcon: 'Sparkles',
    badgeColor: 'bg-[#0E4D64]/90 text-white border-cyan-400/30',
    title: 'Peaceful Courtyard by Night',
    subtitle: 'Warm illuminated villa & tranquil evening atmosphere',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=85',
    detail: 'As dusk falls across the southern coast, fairy lights illuminate the courtyard garden into an intimate haven with cooling sea breezes and quiet starry skies.',
  },
];

export const sanithuRooms: SanithuRoom[] = [
  {
    id: 'deluxe-garden-room',
    name: 'Deluxe Garden View Room',
    category: 'Ground Floor Verandah',
    tagline: 'Step directly into the lush tropical garden and pergola.',
    description: 'A bright, welcoming room with soothing coastal tones, queen canopy bed, whisper-quiet air conditioning, private en-suite bathroom with rainfall shower, and a private verandah seating area.',
    size: '32 m²',
    capacity: '2 Guests',
    bed: '1 Large Queen Bed',
    price: 45,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85',
    ],
    amenities: ['Air Conditioning', 'Free High-Speed WiFi', 'Private En-suite Shower', 'Garden Verandah', 'Daily Housekeeping', 'Complimentary Ceylon Tea'],
    rating: 9.7,
    reviewsCount: 64,
  },
  {
    id: 'family-terrace-suite',
    name: 'Family Suite with Balcony',
    category: 'Upper Floor Terrace',
    tagline: 'Expansive private balcony with panoramic palm tree views.',
    description: 'Perfect for families or small groups, featuring two connected sleeping spaces with a King bed and twin beds, private balcony with outdoor seating, dining nook, and refrigerator.',
    size: '54 m²',
    capacity: '4 Guests',
    bed: '1 King Bed + 2 Single Beds',
    price: 85,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85',
    ],
    amenities: ['Air Conditioning', 'Private Sunset Balcony', 'Mini Fridge', 'Work Desk', 'Free High-Speed WiFi', 'Hot Water Rainfall Shower'],
    rating: 9.8,
    reviewsCount: 52,
  },
  {
    id: 'superior-king-room',
    name: 'Superior King Room',
    category: 'Garden Wing',
    tagline: 'Peaceful garden sanctuary with custom teak furnishings.',
    description: 'Elegantly furnished with handcrafted Sri Lankan teak furniture, large glass windows with garden views, plush King mattress, work station, and premium organic linen.',
    size: '36 m²',
    capacity: '2 Guests',
    bed: '1 King Teak Bed',
    price: 52,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85',
    ],
    amenities: ['Air Conditioning', 'King Bed', 'Garden Outlook', 'Free Fast WiFi', 'Electric Kettle & Tea Bar', 'Quiet Ceiling Fan'],
    rating: 9.5,
    reviewsCount: 32,
  },
  {
    id: 'entire-villa-buyout',
    name: 'Full Private Villa Buyout',
    category: 'Exclusive Residence',
    tagline: 'Complete privacy for your family or group up to 10 guests.',
    description: 'Enjoy exclusive private access to the entire 4-bedroom villa, private shaded passion fruit garden pergola, fully equipped kitchen, barbecue facilities, and dedicated resident host service.',
    size: '180 m²',
    capacity: '8–10 Guests',
    bed: '3 King Beds + 4 Single Beds',
    price: 180,
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85',
    ],
    amenities: ['Exclusive Entire Property', '4 Air-Conditioned Bedrooms', 'Private Garden Pergola', 'Full Guest Kitchen', 'Barbecue Setup', 'Dedicated Host Assistance'],
    rating: 9.9,
    reviewsCount: 28,
  },
];

export const sanithuAttractions: NearbyAttraction[] = [
  {
    id: 'pitiwella-beach',
    name: 'Pitiwella Beach & Coral Reef',
    distance: '700 meters',
    driveTime: '2 mins (easy 8 min stroll)',
    description: 'A serene, uncrowded golden sandy beach with natural reef pools where you can swim and often spot giant sea turtles feeding in shallow waters.',
    category: 'Beach',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'galle-fort',
    name: 'UNESCO Galle Fort Ramparts',
    distance: '6.5 km',
    driveTime: '10 mins drive / Tuk-Tuk',
    description: 'Historic 17th-century Dutch fortress with cobblestone lanes, artisan boutiques, colonial ramparts, the iconic lighthouse, and romantic ocean sunsets.',
    category: 'Culture',
    image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'sea-turtle-hatchery',
    name: 'Mahamodara Sea Turtle Hatchery',
    distance: '3.8 km',
    driveTime: '6 mins drive',
    description: 'A community-run sanctuary dedicated to protecting nesting sea turtles and rehabilitating rescued ocean wildlife along the southern coast.',
    category: 'Wildlife',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'hikkaduwa-surfing',
    name: 'Hikkaduwa Beach & Surf Breaks',
    distance: '11 km',
    driveTime: '15 mins drive',
    description: 'Famous for world-class surfing waves, coral marine sanctuary snorkeling, beachfront seafood cafes, and lively coastal atmosphere.',
    category: 'Adventure',
    image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=800&q=85',
  },
];

export const guestReviews = [
  {
    id: 1,
    name: 'Emma & Lucas',
    country: 'United Kingdom',
    rating: 10,
    date: 'February 2026',
    stayType: 'Couple · Deluxe Garden Room',
    title: 'An absolute oasis of peace in Galle!',
    text: 'Liora Villa was the highlight of our Sri Lanka trip. The garden pergola is so relaxing under the passion fruit vine, and the breakfast with fresh hoppers and fruit was unforgettable. Just a short walk to Pitiwella beach to see turtles!',
  },
  {
    id: 2,
    name: 'David Keller',
    country: 'Germany',
    rating: 9.8,
    date: 'January 2026',
    stayType: 'Solo Traveler · Superior King',
    title: 'Warm hospitality and spotless clean rooms',
    text: 'The host family is exceptionally kind and helpful with arranging tuk-tuks to Galle Fort and airport transfers. The room was super clean, air conditioning worked perfectly, and the nighttime ambiance in the garden is magical.',
  },
  {
    id: 3,
    name: 'Sophie & Marc',
    country: 'France',
    rating: 10,
    date: 'December 2025',
    stayType: 'Family · Family Suite with Balcony',
    title: 'Perfect base for exploring the southern coast',
    text: 'We stayed 5 nights with our two children. Having the garden for kids to play in while we had tea on the terrace was wonderful. Close to both Galle Fort and Pitiwella beach. 10/10 recommended!',
  },
];
