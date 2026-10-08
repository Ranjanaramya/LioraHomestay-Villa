export interface HotelSettings {
  brandName: string;
  tagline: string;
  region: string;
  contactEmail: string;
  contactPhone: string;
  checkInTime: string;
  checkOutTime: string;
  currency: string;
  disclaimer: string;
}

export interface RoomItem {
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

export interface DiningItem {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  cuisineType: string;
  hours: string;
  atmosphere: string;
  mainImage: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  duration: string;
  suitableFor: string;
  description: string;
  mainImage: string;
  highlights: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Rooms' | 'Dining' | 'Pool' | 'Garden' | 'Architecture' | 'Experiences';
  image: string;
  alt: string;
  aspectRatio?: 'landscape' | 'portrait' | 'square';
}

export interface BlogPostItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  featuredImage: string;
  imageAlt: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  seoTitle: string;
  seoDescription: string;
  content: Array<{
    type: 'paragraph' | 'heading2' | 'heading3' | 'quote' | 'image' | 'internalLink';
    text?: string;
    citation?: string;
    imageUrl?: string;
    imageAlt?: string;
    caption?: string;
    linkHref?: string;
    linkText?: string;
  }>;
  relatedSlugs: string[];
  externalLinks?: Array<{
    title: string;
    url: string;
  }>;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  guestLocation: string;
  guestType: string;
  stayDuration: string;
}

export const sampleHotelSettings: HotelSettings = {
  brandName: "Thema Collection",
  tagline: "Authentic Eco-Luxury Resorts, Glamping Sanctuaries & Heritage Manors in Sri Lanka",
  region: 'Cultural Triangle, Gal Oya, Kandy, Passekudah & Weligama, Sri Lanka',
  contactEmail: 'reservations@themacollection.com',
  contactPhone: '+94 11 738 6386',
  checkInTime: '14:00',
  checkOutTime: '11:00',
  currency: 'USD',
  disclaimer: 'Thema Collection is a pioneer of authentic eco-luxury hospitality in Sri Lanka. Direct booking guaranteed best rates.',
};

export const sampleRooms: RoomItem[] = [
  {
    id: 'four-poster-canopy-suite',
    name: 'Four-Poster Canopy Suite',
    slug: 'four-poster-canopy-suite',
    category: 'Canopy Suite',
    tagline: 'High wood ceilings & cool breezes with a handcrafted king four-poster canopy bed.',
    description: 'An airy tropical sanctuary featuring towering colonial wood ceilings, a romantic handcrafted king four-poster bed with sheer draped linen canopy, polished terrazzo floors, and double French doors leading to lush garden verandahs.',
    roomSize: '72 m² / 775 sq ft',
    guestCapacity: 2,
    bedConfiguration: '1 King Four-Poster Bed',
    viewType: 'Tropical Garden & Pool Vista',
    basePriceNight: 195,
    amenities: [
      'King Four-Poster Canopy Bed with Linen Drapes',
      'High Wood Ceilings & Overhead Fans',
      'Private Garden Verandah with Teak Loungers',
      'Open-Air Rain Shower with Ayurvedic Amenities',
      'Artisanal Ceylon White Tea & French Press Station',
      'High-Speed Wi-Fi & Work Desk',
      'Complimentary Daily Tropical Breakfast',
    ],
    features: [
      'Handcrafted natural timber canopy bed frame',
      'High pitched colonial timber roof for natural cooling',
      'Direct stepping stones to the outdoor swimming pool & gazebo',
    ],
    mainImage: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
    ],
    isAvailable: true,
  },
  {
    id: 'the-ocean-pavilion',
    name: 'The Ocean Pavilion',
    slug: 'the-ocean-pavilion',
    category: 'Oceanfront Pavilion',
    tagline: 'Expansive private terrace looking out across turquoise reef breaks and coconut palms.',
    description: 'Perched along the coastal fringe surrounded by swaying palms, The Ocean Pavilion offers seamless indoor-outdoor living. Enjoy polished terrazzo floors, hand-carved local teak furnishings, an open-air rain shower immersed in tropical flora, and an oversized daybed positioned for golden hour sunsets.',
    roomSize: '78 m² / 840 sq ft',
    guestCapacity: 3,
    bedConfiguration: '1 King Bed + 1 Daybed',
    viewType: 'Panoramic Indian Ocean & Sunset Horizon',
    basePriceNight: 320,
    amenities: [
      'Private Oceanview Verandah with Daybed',
      'Open-Air Tropical Rain Shower',
      'Artisanal Ceylon Single-Origin Tea Bar',
      'French Press Coffee & Fresh Bean Selection',
      'Handwoven Organic Cotton Robes',
      'Natural Ayurvedic Herbal Bath Amenities',
      'High-Speed Wi-Fi & Bluetooth Sound',
      'Twice-Daily Housekeeping & Turndown Ritual',
    ],
    features: [
      'Handmade terracotta floor tiles keeping rooms naturally cool',
      'Direct pathway to private sandy beach cove',
      'Natural cross-ventilation louvered timber architecture',
    ],
    mainImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
    ],
    isAvailable: true,
  },
  {
    id: 'garden-courtyard-suite',
    name: 'Garden Courtyard Suite',
    slug: 'garden-courtyard-suite',
    category: 'Botanical Garden Suite',
    tagline: 'Quiet sanctuary enclosed by aromatic frangipani trees and tranquil reflection pools.',
    description: 'A serene ground-floor suite framed by lush foliage and fragrant jasmine. Features high timber ceilings, earth-toned linens, artisan Sri Lankan ceramics, and glass doors opening to a private walled garden with a standalone stone bathtub.',
    roomSize: '65 m² / 700 sq ft',
    guestCapacity: 2,
    bedConfiguration: '1 King Bed',
    viewType: 'Private Botanical Courtyard & Frangipani Garden',
    basePriceNight: 240,
    amenities: [
      'Private Walled Garden with Outdoor Stone Tub',
      'Custom Woven Rattan Reading Lounger',
      'Curated Ceylon Herbal Infusion Station',
      'Organic Cotton Linens & Hypoallergenic Pillows',
      'Botanical Essential Oil Diffuser',
      'High-Speed Wi-Fi & Work Bureau',
      'Beach Basket & Sun Hats Provided',
    ],
    features: [
      'Intimate courtyard with fragrant night-blooming frangipani',
      'Architectural water fountain for ambient natural sounds',
      'Locally crafted brass bathroom fixtures',
    ],
    mainImage: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
    ],
    isAvailable: true,
  },
  {
    id: 'cinnamon-valley-villa',
    name: 'Cinnamon Valley Villa',
    slug: 'cinnamon-valley-villa',
    category: 'Two-Bedroom Luxury Villa',
    tagline: 'Expansive private pool villa nestled amid rolling spice gardens and wild cinnamon groves.',
    description: 'Designed for families or friends seeking privacy and space. This standalone hillside villa features two king bedrooms with private ensuites, a grand open-air living pavilion, private infinity plunge pool, and dedicated personal butler service.',
    roomSize: '135 m² / 1,450 sq ft',
    guestCapacity: 5,
    bedConfiguration: '2 King Beds + 1 Rollaway Daybed',
    viewType: 'Hillside Spice Garden & Distant Ocean Ridge',
    basePriceNight: 460,
    amenities: [
      'Private 8-Meter Saltwater Plunge Pool',
      'Dedicated Villa Butler & Concierge Service',
      'Spacious Open-Air Living & Dining Salon',
      'Kitchenette & Curated Organic Wine Cellar',
      'Two Luxury En-Suite Stone Bathrooms',
      'In-Villa Dining & Breakfast Service',
      'Yoga Mats & Private Meditation Space',
    ],
    features: [
      'Surrounded by organic cinnamon and black pepper vines',
      'Expansive timber sun deck with teak recliners',
      'Double vanity stone bathrooms with rainforest views',
    ],
    mainImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    ],
    isAvailable: true,
  },
  {
    id: 'palm-canopy-penthouse',
    name: 'Palm Canopy Penthouse',
    slug: 'palm-canopy-penthouse',
    category: 'Top-Floor Master Suite',
    tagline: 'Crown residence with 270-degree canopy views and wrap-around stargazing terrace.',
    description: 'Elevated above the coconut canopy, the Penthouse offers unmatched panoramic vistas of the coast and hill country. Features floor-to-ceiling retractable glass, a deep circular soaking tub facing the sea, and bespoke evening cocktail service on your private observation deck.',
    roomSize: '110 m² / 1,180 sq ft',
    guestCapacity: 2,
    bedConfiguration: '1 Grand King Bed',
    viewType: '270° Ocean, Coastal Palms & Skyline Panorama',
    basePriceNight: 550,
    amenities: [
      'Wrap-Around Observation Sun Deck',
      'Rooftop Stargazing Daybed',
      'Dual Rain Shower & Freestanding Tub with Ocean View',
      'Daily Sunset Cocktails & Chef Canapés Included',
      'Custom Pillow & Linen Selection Menu',
      'Personal Priority Dining Reservations',
    ],
    features: [
      'Top-floor exclusivity with private keyed elevator access',
      'Dramatic vaulted ceiling inspired by Sri Lankan pavilions',
      'Bespoke solid brass fixtures and teak timber millwork',
    ],
    mainImage: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    ],
    isAvailable: true,
  },
  {
    id: 'heritage-verandah-suite',
    name: 'Heritage Verandah Suite',
    slug: 'heritage-verandah-suite',
    category: 'Verandah Suite',
    tagline: 'Classic Sri Lankan architectural warmth with wide colonnaded verandahs.',
    description: 'Paying homage to Sri Lanka’s timeless coastal manor architecture. Wide louvered doors, antique planter chairs, brass sconces, and generous covered verandahs overlooking the reflection lotus pond create an atmosphere of quiet contemplation.',
    roomSize: '70 m² / 750 sq ft',
    guestCapacity: 3,
    bedConfiguration: '1 King Bed + 1 Single Daybed',
    viewType: 'Lotus Reflection Pond & Central Verandah Gardens',
    basePriceNight: 280,
    amenities: [
      'Wide Shaded Verandah with Plantation Rattan Chairs',
      'En-Suite Stone Bathroom with Garden Rain Shower',
      'Handcrafted Single-Estate Ceylon Black Tea Service',
      'Artisanal Linen Beach Bags & Robes',
      'Writing Desk with Garden Outlook',
    ],
    features: [
      'Colonnaded timber pillars crafted by master local carpenters',
      'Direct access to library and central courtyard pool',
    ],
    mainImage: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
    ],
    isAvailable: true,
  },
];

export const sampleDining: DiningItem[] = [
  {
    id: 'karapincha-dining-room',
    title: 'Karapincha Dining Room',
    slug: 'karapincha-dining-room',
    tagline: 'Modern Sri Lankan coastal dining rooted in ancient spice traditions.',
    description: 'Named after the fragrant curry leaf indispensable to island cooking. Karapincha celebrates local fishermen’s daily catches, wild herbs from our organic gardens, and heirloom rice varieties simmered over coconut embers in traditional clay pots.',
    cuisineType: 'Contemporary Sri Lankan & Coastal Seafood',
    hours: 'Breakfast: 7:00 AM – 11:00 AM | Dinner: 6:30 PM – 10:30 PM',
    atmosphere: 'Open-air pavilion illuminated by warm lanterns overlooking the water garden',
    mainImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'Clay Pot Lagoon Crab Curry with Roasted Coconut Sambol',
      'Freshly Made Egg & Plain Hoppers with Seeni Sambol',
      'Wild Cinnamon Smoked Yellowfin Tuna Tataki',
      'Coconut Treacle Mousse with Cashew Praline',
    ],
  },
  {
    id: 'sunset-verandah-bar',
    title: 'The Sunset Verandah & Lounge',
    slug: 'sunset-verandah-bar',
    tagline: 'Small-batch Ceylon arrack mixology and coastal small plates.',
    description: 'As the sun dips into the Indian Ocean, gather on the breezy timber verandah for artisanal cocktails infused with wild cardamom, tamarind, and aged Ceylon coconut arrack, accompanied by wood-fired island tapas.',
    cuisineType: 'Artisanal Cocktails, Wine & Coastal Tapas',
    hours: '12:00 PM – 11:30 PM daily',
    atmosphere: 'Relaxed barefoot luxury with panoramic ocean views and low lounge seating',
    mainImage: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'Aged Arrack Sour with Ginger Honey & Lemongrass Foam',
      'Crispy Jaffna-Spiced Squid with Lime Aioli',
      'Jackfruit & Curried Chickpea Croquettes',
      'Chilled Young Coconut Infusions',
    ],
  },
  {
    id: 'garden-breakfast-pavilion',
    title: 'Spice Garden Breakfast & Afternoon Tea',
    slug: 'garden-breakfast-pavilion',
    tagline: 'Slow morning rituals with king coconuts and rare high-grown teas.',
    description: 'Start your island morning with the chorus of tropical birdsong. Indulge in fresh tropical papayas, passionfruit bowls, freshly tapped coconut water, and artisanal single-estate white and silver-tip teas from the highlands.',
    cuisineType: 'Fresh Tropical Breakfast & High Country Tea',
    hours: '7:00 AM – 4:00 PM',
    atmosphere: 'Intimate garden setting shaded by nutmeg, clove, and pepper canopies',
    mainImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'Tropical Fruit Platter with Wood Apple & Passionfruit',
      'String Hoppers with Kiri Hodi and Pol Sambol',
      'Single-Estate Hand-Rolled White Tea Service',
      'Housemade Spiced Cardamom Brioche',
    ],
  },
];

export const sampleExperiences: ExperienceItem[] = [
  {
    id: 'south-coast-tides-reef',
    title: 'South Coast Tides & Marine Discovery',
    slug: 'south-coast-tides-reef',
    category: 'Ocean & Coast',
    duration: '3.5 Hours (Morning or Afternoon)',
    suitableFor: 'Couples, Families, Solo Travellers',
    description: 'Explore quiet sandy bays, tidal rock pools, and natural barrier reefs with our resident marine guide. Spot gentle sea turtles grazing on sea grass in sheltered coves.',
    mainImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'Guided reef walk and marine biodiversity briefing',
      'Snorkeling gear and life jackets included',
      'Fresh coconut water refreshments on the beach',
    ],
  },
  {
    id: 'ceylon-white-tea-trail',
    title: 'Artisanal Ceylon Tea & Cinnamon Grove Trail',
    slug: 'ceylon-white-tea-trail',
    category: 'Culture & Nature',
    duration: '4 Hours (Morning)',
    suitableFor: 'All Travellers & Food Enthusiasts',
    description: 'Walk through historic organic tea plantations and spice groves. Learn the rare art of harvesting virgin white tea, peel fresh cinnamon bark with estate artisans, and participate in a guided tea sensory tasting.',
    mainImage: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'Private estate walking tour with senior planter',
      'Interactive cinnamon peeling demonstration',
      'Comparative tasting of 6 rare Ceylon single-estate teas',
    ],
  },
  {
    id: 'galle-fort-architecture-walk',
    title: 'Galle Fort Heritage & Living Architecture Walk',
    slug: 'galle-fort-architecture-walk',
    category: 'Heritage & Art',
    duration: '3 Hours (Late Afternoon)',
    suitableFor: 'Couples, Cultural Travellers, Photographers',
    description: 'Stroll along the historic 17th-century ramparts and cobblestone lanes of UNESCO World Heritage Galle Fort. Discover vibrant artisan boutiques, Dutch-colonial merchant houses, and panoramic ocean sunset vantage points.',
    mainImage: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'Knowledgeable local historian and architectural guide',
      'Visit hidden courtyards and antique jewelry craftsmen',
      'Sunset drinks on the fortress bastion overlooking the lighthouse',
    ],
  },
  {
    id: 'ayurvedic-botanical-wellness',
    title: 'Ayurvedic Botanical Therapy & Sound Immersion',
    slug: 'ayurvedic-botanical-wellness',
    category: 'Wellness & Healing',
    duration: '2.5 Hours',
    suitableFor: 'Solo Travellers, Couples & Rest Seekers',
    description: 'Rebalance your senses with tailored traditional Ayurvedic therapies using warm herbal medicated oils, steam chambers infused with wild leaves, and Tibetan singing bowl resonance under frangipani trees.',
    mainImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'One-on-one consultation with certified Ayurvedic doctor',
      'Traditional Shirodhara warm herbal oil treatment',
      'Fresh botanical herbal tea and relaxation lounge time',
    ],
  },
  {
    id: 'sri-lankan-culinary-masterclass',
    title: 'Clay Pot Culinary Masterclass with Chef',
    slug: 'sri-lankan-culinary-masterclass',
    category: 'Food & Cooking',
    duration: '3 Hours (Includes Lunch)',
    suitableFor: 'Couples, Families, Food Lovers',
    description: 'Visit a morning village market to select fresh produce, grind whole roasted spices on traditional granite miris gala, and cook 5 authentic Sri Lankan curries over open woodfire.',
    mainImage: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'Morning spice identification and grinding session',
      'Hands-on cooking of curries, pol sambol, and hopper making',
      'Communal multi-course lunch with recipe booklet to keep',
    ],
  },
  {
    id: 'mirissa-whale-safari',
    title: 'Ethical Marine & Blue Whale Expedition',
    slug: 'mirissa-whale-safari',
    category: 'Wildlife & Adventure',
    duration: '4-5 Hours (Early Sunrise)',
    suitableFor: 'Families, Nature Lovers, Wildlife Enthusiasts',
    description: 'Set sail at dawn on a private chartered vessel equipped with certified marine naturalists to observe magnificent blue whales, spinner dolphins, and flying fish in their natural offshore migration corridors.',
    mainImage: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
    highlights: [
      'Ethical vessel keeping responsible distance from wildlife',
      'On-board breakfast basket with fresh fruits and warm pastries',
      'Hydrophone listening for whale communication clicks',
    ],
  },
];

export const sampleGallery: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'Infinity Pool Facing Coconut Palms',
    category: 'Pool',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    alt: 'Serene infinity pool surrounded by tropical Sri Lankan coconut palms and sun loungers',
    aspectRatio: 'landscape',
  },
  {
    id: 'g-2',
    title: 'Ocean Pavilion Master Bedroom',
    category: 'Rooms',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
    alt: 'Spacious boutique hotel room with king bed and panoramic view of tropical gardens',
    aspectRatio: 'landscape',
  },
  {
    id: 'g-3',
    title: 'Clay Pot Island Dining Experience',
    category: 'Dining',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    alt: 'Ambient restaurant with candlelit timber tables and garden outlook in Sri Lanka',
    aspectRatio: 'landscape',
  },
  {
    id: 'g-4',
    title: 'Tropical Modernism Courtyard & Reflection Pool',
    category: 'Architecture',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    alt: 'Architectural open courtyard with water lily reflection pond and stone colonnades',
    aspectRatio: 'portrait',
  },
  {
    id: 'g-5',
    title: 'Garden Suite Outdoor Bathtub',
    category: 'Rooms',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
    alt: 'Freestanding stone bathtub in a private botanical courtyard with frangipani petals',
    aspectRatio: 'portrait',
  },
  {
    id: 'g-6',
    title: 'Southern Coast Golden Hour Ocean Break',
    category: 'Experiences',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    alt: 'Golden sunset over quiet tropical sandy beach with warm turquoise ocean waves',
    aspectRatio: 'landscape',
  },
  {
    id: 'g-7',
    title: 'Artisan Ceylon Spices & Clay Pot Preparation',
    category: 'Dining',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Authentic Sri Lankan spices, cinnamon quills, cardamom, and fresh curry leaves in clay bowls',
    aspectRatio: 'square',
  },
  {
    id: 'g-8',
    title: 'Lush Botanical Gardens & Walking Paths',
    category: 'Garden',
    image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1200&q=80',
    alt: 'Paved walking pathway shaded by wild nutmeg, ferns, and towering palm trees',
    aspectRatio: 'landscape',
  },
  {
    id: 'g-9',
    title: 'Sunset Verandah Lounge & Cocktails',
    category: 'Dining',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
    alt: 'Verandah bar lounge with wooden furniture and evening drinks in warm ambient light',
    aspectRatio: 'landscape',
  },
  {
    id: 'g-10',
    title: 'Highland Ceylon Tea Estate Mist',
    category: 'Experiences',
    image: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1200&q=80',
    alt: 'Rolling emerald green tea hills in Sri Lanka with gentle morning mountain mist',
    aspectRatio: 'landscape',
  },
  {
    id: 'g-11',
    title: 'Penthouse Verandah Panoramic Deck',
    category: 'Rooms',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
    alt: 'Balcony daybed looking out across tropical tree line and ocean horizon',
    aspectRatio: 'landscape',
  },
  {
    id: 'g-12',
    title: 'Timber Louvered Architectural Pavilion',
    category: 'Architecture',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    alt: 'Contemporary Sri Lankan villa architecture blending timber, glass, and tropical foliage',
    aspectRatio: 'portrait',
  },
];

export const sampleBlogPosts: BlogPostItem[] = [
  {
    id: 'post-1',
    title: 'A Slow Morning in Southern Sri Lanka: Tea, Ocean Tides, and Tropical Architecture',
    slug: 'a-slow-morning-in-southern-sri-lanka',
    excerpt: 'Discover why slow mornings on the southern coast of Sri Lanka offer one of the most rejuvenating travel experiences in the world.',
    category: 'Travel',
    featuredImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Sunlight filtering through coconut palms over an infinity pool in southern Sri Lanka',
    author: {
      name: 'Nadeesha Wickramasinghe',
      role: 'Curator of Island Experiences & Cultural Historian',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    publishedAt: '2025-01-14T08:00:00Z',
    updatedAt: '2025-01-14T08:00:00Z',
    readingTime: '5 min read',
    seoTitle: 'Slow Mornings in Southern Sri Lanka | Aura Ceylon Journal',
    seoDescription: 'Experience the magic of slow travel in Sri Lanka: morning birdcalls, single-estate white tea, and tropical modernist architecture.',
    content: [
      {
        type: 'paragraph',
        text: 'Morning arrives quietly in Sri Lanka. Long before the midday tropical warmth settles across the coastline, the world is painted in shades of muted gold and cool emerald. The gentle swell of the Indian Ocean provides a steady acoustic baseline, accompanied by the melodious calls of the Asian koel and brown-capped babbler echoing through the frangipani boughs.',
      },
      {
        type: 'heading2',
        text: 'The Art of the Slow Island Breakfast',
      },
      {
        type: 'paragraph',
        text: 'In contemporary Sri Lankan hospitality, breakfast is neither rushed nor transactional. It begins with freshly tapped king coconut water—cooling, electrolyte-rich, and subtly sweet. Next comes a steaming bowl of herbal kola kenda made with local gotu kola and heirloom red rice, served with a small shard of dark coconut jaggery.',
      },
      {
        type: 'quote',
        text: 'To travel slowly in Sri Lanka is to understand that beauty lives not in the rush between destinations, but in the lingering fragrance of morning rain on cinnamon leaves.',
        citation: 'Aura Ceylon Living Philosophy',
      },
      {
        type: 'heading2',
        text: 'Architecture Designed to Breathe with Nature',
      },
      {
        type: 'paragraph',
        text: 'Influenced by the pioneering philosophy of tropical modernism, thoughtful hotels in Sri Lanka eliminate hard boundaries between inside and outside. Louvered timber screens invite cross-ventilating ocean breezes, while shaded verandahs and reflecting lotus pools keep living spaces naturally cool without constant mechanical refrigeration.',
      },
      {
        type: 'internalLink',
        linkHref: '/rooms',
        linkText: 'Explore our nature-integrated suites and pavilions',
      },
      {
        type: 'heading3',
        text: 'How to Spend Your Morning Hours',
      },
      {
        type: 'paragraph',
        text: 'Between 6:30 AM and 9:30 AM, coastal temperatures are ideal for a mindful barefoot walk along the reef, a private yoga practice under the shade of palm trees, or a leisurely visit to a neighboring spice grove before enjoying the afternoon shade.',
      },
      {
        type: 'internalLink',
        linkHref: '/experiences',
        linkText: 'Discover curated private excursions and wildlife safaris',
      },
    ],
    relatedSlugs: ['essential-guide-to-sri-lankan-culinary-traditions', 'tropical-modernism-architecture-in-sri-lanka'],
    externalLinks: [
      { title: 'Sri Lanka Tourism Official Portal', url: 'https://www.srilanka.travel' },
      { title: 'UNESCO World Heritage Sites in Sri Lanka', url: 'https://whc.unesco.org/en/statesparties/lk' },
    ],
  },
  {
    id: 'post-2',
    title: 'The Flavors of Ceylon: A Journey Through Native Spices, Clay Pots, and Morning Hoppers',
    slug: 'essential-guide-to-sri-lankan-culinary-traditions',
    excerpt: 'An insider look into traditional Sri Lankan gastronomy: the alchemy of roasted curry powders, fresh coconut milk, and woodfired clay pots.',
    category: 'Food',
    featuredImage: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Authentic Sri Lankan curry ingredients with fragrant cinnamon and curry leaves in clay bowls',
    author: {
      name: 'Chef Priyantha Senanayake',
      role: 'Executive Chef & Culinary Heritage Researcher',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    },
    publishedAt: '2025-01-22T10:30:00Z',
    updatedAt: '2025-01-22T10:30:00Z',
    readingTime: '6 min read',
    seoTitle: 'Guide to Sri Lankan Cuisine & Ceylon Spices | Aura Ceylon',
    seoDescription: 'Discover the rich culinary heritage of Sri Lanka, from delicate hopper making to aromatic clay pot curry preparations and native spices.',
    content: [
      {
        type: 'paragraph',
        text: 'Sri Lankan cuisine is one of the most layered and aromatic culinary traditions in Asia. Shaped by centuries of maritime spice trade and an abundant tropical biodiversity, the island’s food philosophy balances intense spices with rich coconut milk, tangy tamarind, and the earthy aroma of wood-fired clay cookware.',
      },
      {
        type: 'heading2',
        text: 'The Secret of True Ceylon Cinnamon and Roasted Thuna Paha',
      },
      {
        type: 'paragraph',
        text: 'Unlike common cassia bark found in many supermarkets worldwide, true Ceylon cinnamon (Cinnamomum verum) is indigenous to the southwestern hills of Sri Lanka. It possesses a delicate, papery texture with subtle sweet citrus notes that elevate curries without overpowering them.',
      },
      {
        type: 'paragraph',
        text: 'Sri Lankan curries rely on "Thuna Paha"—a trinity of coriander seeds, cumin, and sweet fennel—slowly dry-roasted to a deep mahogany hue alongside fresh sprigs of karapincha (curry leaves) and pandan.',
      },
      {
        type: 'quote',
        text: 'When curry cooks slowly inside porous unglazed earthenware, the clay breathes, imparting an unmistakable mineral sweetness that modern stainless steel simply cannot replicate.',
        citation: 'Chef Priyantha Senanayake',
      },
      {
        type: 'heading2',
        text: 'The Hopper: Sri Lanka’s Iconic Crisp Bowl',
      },
      {
        type: 'paragraph',
        text: 'No culinary exploration of Sri Lanka is complete without tasting an "Appa" (hopper). Fermented overnight with coconut water and rice flour, hoppers are swirled in small wok-like pans, yielding an ethereal bowl with lace-thin golden crispy edges and a soft, spongy coconut center. Add a poached egg in the middle and a dollop of spicy onion seeni sambol for pure breakfast perfection.',
      },
      {
        type: 'internalLink',
        linkHref: '/dining',
        linkText: 'Explore dining experiences and seasonal menus at Aura Ceylon',
      },
    ],
    relatedSlugs: ['a-slow-morning-in-southern-sri-lanka', 'best-times-to-visit-sri-lanka-coastal-guide'],
    externalLinks: [
      { title: 'Sri Lanka Export Development Board: Ceylon Cinnamon', url: 'https://www.srilankabusiness.com/spices/' },
    ],
  },
  {
    id: 'post-3',
    title: 'When to Visit Sri Lanka: A Season-by-Season Guide to Coastal Sunshine and Hill Country Mist',
    slug: 'best-times-to-visit-sri-lanka-coastal-guide',
    excerpt: 'Because of Sri Lanka’s unique dual-monsoon geography, somewhere on the island is always experiencing sunny skies and calm seas.',
    category: 'Travel',
    featuredImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Golden sunset over palm-fringed tropical beach in Sri Lanka',
    author: {
      name: 'Nadeesha Wickramasinghe',
      role: 'Curator of Island Experiences & Cultural Historian',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    publishedAt: '2025-02-05T09:15:00Z',
    updatedAt: '2025-02-05T09:15:00Z',
    readingTime: '7 min read',
    seoTitle: 'Best Time to Visit Sri Lanka: Travel & Weather Guide | Aura Ceylon',
    seoDescription: 'Plan your journey to Sri Lanka with our comprehensive weather guide covering coastal seasons, wildlife migrations, and cultural festivals.',
    content: [
      {
        type: 'paragraph',
        text: 'One of Sri Lanka’s greatest geographical blessings is its dual monsoon climate. When rains arrive on one coast, the opposite coast experiences clear blue skies and calm ocean water. This ensures that no matter what month you choose to travel, there is always an idyllic coastal destination waiting for you.',
      },
      {
        type: 'heading2',
        text: 'November to April: The Golden Season on the South & West Coasts',
      },
      {
        type: 'paragraph',
        text: 'During these months, the southern and western coastlines—spanning from Bentota and Galle down to Tangalle—enjoy daily sunshine, calm turquoise swimming waters, and ideal conditions for whale watching and reef snorkeling.',
      },
      {
        type: 'heading2',
        text: 'May to October: The East Coast & Cultural Triangle',
      },
      {
        type: 'paragraph',
        text: 'As the southwest monsoon brings dramatic tropical showers to the coast, the east coast (Passikudah, Trincomalee, Arugam Bay) awakens with crystal clear waters and world-class surf breaks. The central Cultural Triangle remains pleasantly dry and warm throughout this period.',
      },
      {
        type: 'internalLink',
        linkHref: '/contact',
        linkText: 'Inquire with our concierge about current weather and personalized itineraries',
      },
    ],
    relatedSlugs: ['a-slow-morning-in-southern-sri-lanka', 'tropical-modernism-architecture-in-sri-lanka'],
  },
  {
    id: 'post-4',
    title: 'The Living Architecture of Geoffrey Bawa: Tropical Modernism Explained',
    slug: 'tropical-modernism-architecture-in-sri-lanka',
    excerpt: 'How Sri Lanka gifted the architectural world with Tropical Modernism—a harmonious dialogue between concrete, timber, water, and jungle.',
    category: 'Living',
    featuredImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Open courtyard with water reflection pool and clean architectural lines surrounded by tropical greenery',
    author: {
      name: 'Nadeesha Wickramasinghe',
      role: 'Curator of Island Experiences & Cultural Historian',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    publishedAt: '2025-02-18T11:00:00Z',
    updatedAt: '2025-02-18T11:00:00Z',
    readingTime: '5 min read',
    seoTitle: 'Tropical Modernism Architecture in Sri Lanka | Aura Ceylon',
    seoDescription: 'Explore the legacy of Geoffrey Bawa and the timeless principles of Tropical Modernist design in contemporary Sri Lankan boutique hotels.',
    content: [
      {
        type: 'paragraph',
        text: 'In the mid-20th century, legendary Sri Lankan architect Geoffrey Bawa pioneered a revolutionary approach to building in the tropics known as Tropical Modernism. Rather than walling humans inside air-conditioned concrete boxes, Bawa created structures that dissolved the threshold between interior shelter and external landscape.',
      },
      {
        type: 'heading2',
        text: 'Key Tenets of Tropical Modernist Design',
      },
      {
        type: 'paragraph',
        text: '1. **Courtyards and Cross-Breeze**: Internal courtyards draw cooling air into the heart of the home, replacing stale humidity with moving mountain or sea air.\n2. **Water as a Climate Modifier**: Reflecting ponds and lotus pools actively lower ambient temperatures through evaporative cooling.\n3. **Honest Local Materials**: Using unvarnished local kumbuk and teak woods, rough-hewn granite, and terracotta roof tiles that age gracefully in tropical weather.',
      },
      {
        type: 'internalLink',
        linkHref: '/about',
        linkText: 'Learn about our architectural ethos and sustainable design',
      },
    ],
    relatedSlugs: ['a-slow-morning-in-southern-sri-lanka', 'essential-guide-to-sri-lankan-culinary-traditions'],
  },
  {
    id: 'post-5',
    title: 'Curating the Perfect Weekend Escape: A Retreat for Colombo and Local Travellers',
    slug: 'weekend-escapes-for-local-travellers',
    excerpt: 'Whether escaping Colombo for 48 hours or taking a mid-week break, here is how to unplug, recharge, and reconnect with island tranquility.',
    category: 'Travel',
    featuredImage: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Peaceful garden suite courtyard with private daybed and frangipani blossoms',
    author: {
      name: 'Chef Priyantha Senanayake',
      role: 'Executive Chef & Culinary Heritage Researcher',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    },
    publishedAt: '2025-03-01T14:00:00Z',
    updatedAt: '2025-03-01T14:00:00Z',
    readingTime: '4 min read',
    seoTitle: 'Weekend Escapes & Staycations in Sri Lanka | Aura Ceylon',
    seoDescription: 'Tips for local residents and weekend travellers looking for quick, rejuvenating escapes from the city into serene coastal luxury.',
    content: [
      {
        type: 'paragraph',
        text: 'For residents of Colombo and busy urban centers, the southern expressway has made a weekend retreat remarkably accessible. Within two hours of departing the city, the roar of traffic is replaced by rustling coconut palms and the therapeutic sound of rolling ocean breakers.',
      },
      {
        type: 'heading2',
        text: 'Why Short Retreats Reset the Nervous System',
      },
      {
        type: 'paragraph',
        text: 'Immersing oneself in nature—even for just 48 hours—measurably lowers cortisol levels. Spending time in natural open-air architecture, enjoying farm-to-table Ayurvedic meals, and sleeping with windows cracked open to the ocean breeze allows deep, restorative sleep.',
      },
      {
        type: 'internalLink',
        linkHref: '/booking',
        linkText: 'Check weekend availability and special resident escape rates',
      },
    ],
    relatedSlugs: ['a-slow-morning-in-southern-sri-lanka', 'essential-guide-to-sri-lankan-culinary-traditions'],
  },
];

export const sampleFaqs: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What room and suite options are available?',
    answer: 'Aura Ceylon features five distinct accommodation types: The Ocean Pavilion (oceanfront with private verandah), Garden Courtyard Suite (with private enclosed frangipani garden and stone tub), Cinnamon Valley Villa (two-bedroom private pool villa), Palm Canopy Penthouse (top-floor suite with wrap-around observation deck), and Heritage Verandah Suite (colonial-inspired with colonnaded verandahs).',
    category: 'Rooms & Booking',
  },
  {
    id: 'faq-2',
    question: 'Is breakfast included in the room rate?',
    answer: 'Yes, all direct bookings include an artisanal Ceylon breakfast. Guests can choose between our traditional Sri Lankan breakfast (fresh hoppers, string hoppers, clay pot curries, seeni sambol, and king coconut water) or a contemporary wellness breakfast featuring fresh tropical fruits, homemade granola, and artisan breads.',
    category: 'Dining',
  },
  {
    id: 'faq-3',
    question: 'Do you arrange airport transfers from Colombo (BIA)?',
    answer: 'Yes, our concierge can organize comfortable private chauffeured transfers directly between Bandaranaike International Airport (CMB) or Mattala Rajapaksa International Airport (HRI) and the retreat. The drive via the Southern Expressway is approximately 2 to 2.5 hours in air-conditioned comfort.',
    category: 'Travel & Location',
  },
  {
    id: 'faq-4',
    question: 'Are children and families welcome at the retreat?',
    answer: 'Warmly! Families are welcome throughout the property, with our Cinnamon Valley Villa offering dedicated space for parents and children. We also provide bespoke family-friendly excursions such as guided coastal reef walks, sea turtle conservation visits, and cooking masterclasses.',
    category: 'General',
  },
  {
    id: 'faq-5',
    question: 'Can you cater to dietary preferences (vegan, vegetarian, gluten-free, halal)?',
    answer: 'Absolutely. Traditional Sri Lankan cuisine is naturally rich in plant-based ingredients, coconut milk, and gluten-free heirloom rice. Our culinary team happily prepares custom vegan, vegetarian, gluten-free, dairy-free, and halal-compliant dishes upon request.',
    category: 'Dining',
  },
  {
    id: 'faq-6',
    question: 'What is your check-in and check-out policy?',
    answer: 'Standard check-in begins at 14:00 (2:00 PM) and check-out is at 11:00 AM. Early check-in or late check-out can be requested and is subject to room availability on the day of arrival or departure.',
    category: 'Rooms & Booking',
  },
  {
    id: 'faq-7',
    question: 'Is high-speed Wi-Fi available throughout the property?',
    answer: 'Yes, complimentary high-speed fiber-optic Wi-Fi covers all guest rooms, suites, villas, pool areas, restaurant pavilions, and common lounges, making remote work seamless and reliable.',
    category: 'General',
  },
  {
    id: 'faq-8',
    question: 'How do I submit a reservation enquiry?',
    answer: 'You can use our online Availability & Reservation Enquiry widget on this website, or reach out directly to our reservations team via our Contact page. Our team responds with detailed availability and personalized quotes within 6 hours.',
    category: 'Rooms & Booking',
  },
];

export const sampleTestimonials: TestimonialItem[] = [
  {
    id: 't-1',
    quote: 'The sense of calm here is immediate. Slow mornings listening to the ocean breeze and having warm egg hoppers under the palms made this our favorite stay in Sri Lanka.',
    guestLocation: 'Melbourne, Australia',
    guestType: 'Couple Escape',
    stayDuration: '5 nights in The Ocean Pavilion',
  },
  {
    id: 't-2',
    quote: 'As someone living in Colombo, finding a retreat that respects local architectural heritage without feeling commercial is rare. The food and hospitality are genuine and deeply comforting.',
    guestLocation: 'Colombo, Sri Lanka',
    guestType: 'Weekend Traveller',
    stayDuration: 'Weekend in Garden Courtyard Suite',
  },
  {
    id: 't-3',
    quote: 'The Cinnamon Valley Villa was exceptional for our family. The kids loved the plunge pool and private tea trail, while the butler service made everything effortless.',
    guestLocation: 'London, United Kingdom',
    guestType: 'Family Holiday',
    stayDuration: '7 nights in Cinnamon Valley Villa',
  },
];
