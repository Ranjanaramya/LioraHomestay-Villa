export interface ResortData {
  name: string;
  tagline: string;
  location: string;
  coordinates: string;
  email: string;
  phone: string;
}

export interface StayItem {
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
  layout: 'left-image' | 'right-image' | 'full-image';
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  category: 'NATURE' | 'CULTURE' | 'WELLNESS' | 'DINING' | 'ADVENTURE' | 'OCEAN';
  title: string;
  tagline: string;
  description: string;
  duration: string;
  image: string;
  highlight: string;
}

export interface JournalArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  slug: string;
}

export const resortInfo: ResortData = {
  name: 'KAYA CEYLON',
  tagline: 'A quieter way to experience Sri Lanka.',
  location: 'Southern Coastal Belt, Sri Lanka',
  coordinates: '06°01\'49"N 80°14\'26"E',
  email: 'concierge@kayaceylon.com',
  phone: '+94 77 123 4567',
};

export const staysData: StayItem[] = [
  {
    id: 'ocean-villa',
    name: 'Ocean Villa',
    category: 'Oceanfront Sanctuary',
    tagline: 'Wake up to the sound of the Indian Ocean.',
    description: 'An open-air master pavilion with handcrafted king canopy bed draped in pure organic linen, private ocean plunge pool, and shaded teak deck overlooking the breaking surf.',
    size: '95 m² / 1,020 sq ft',
    capacity: '2 Guests',
    bed: 'King Four-Poster Canopy Bed',
    price: 420,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=85',
    layout: 'left-image',
    highlights: ['Private ocean plunge pool', 'Outdoor stone soaking tub', 'Artisanal Ceylon tea bar', 'Daily organic breakfast'],
  },
  {
    id: 'cinnamon-garden-suite',
    name: 'Cinnamon Garden Suite',
    category: 'Botanical Courtyard',
    tagline: 'Secluded courtyard living enveloped in frangipani blossoms.',
    description: 'Surrounded by wild cinnamon trees and ancient palms, this suite features soaring wood ceilings, polished terracotta tiles, and double French doors opening into a private walled garden.',
    size: '78 m² / 840 sq ft',
    capacity: '2 Guests',
    bed: 'Handcrafted Teak King Bed',
    price: 320,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=85',
    layout: 'right-image',
    highlights: ['Private garden verandah', 'Open-sky rain shower', 'Ayurvedic bath amenities', 'Afternoon high tea in-suite'],
  },
  {
    id: 'heritage-plantation-manor',
    name: 'Heritage Plantation Manor',
    category: 'Colonial Residence',
    tagline: 'Two-bedroom historic estate residence with private butler.',
    description: 'A secluded private residence celebrating 19th-century Ceylon architecture with hand-carved furniture, sprawling verandahs, expansive living salon, and dedicated in-villa chef service.',
    size: '165 m² / 1,770 sq ft',
    capacity: '4 Guests',
    bed: '2 King Canopy Suites',
    price: 680,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    layout: 'left-image',
    highlights: ['Dedicated private butler', 'Private freshwater lap pool', 'In-villa private dining', 'Complimentary airport transfer'],
  },
  {
    id: 'forest-canopy-pavilion',
    name: 'Forest Canopy Pavilion',
    category: 'Wilderness Retreat',
    tagline: 'Elevated tree-level pavilion overlooking the canopy.',
    description: 'Perched high among coconut palms, this light-filled pavilion captures sea breezes through woven bamboo blinds with a sunset observation terrace and outdoor copper soaking tub.',
    size: '88 m² / 940 sq ft',
    capacity: '2 Guests',
    bed: 'King Canopy Bed',
    price: 360,
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=85',
    layout: 'right-image',
    highlights: ['Tree-level observation deck', 'Outdoor copper tub', 'Binoculars & star guide', 'Daily sunset refreshments'],
  },
];

export const experiencesData: ExperienceItem[] = [
  {
    id: 'wild-side',
    category: 'NATURE',
    title: 'Discover the wild side of Sri Lanka.',
    tagline: 'Boat safaris with swimming wild elephants and sacred indigenous trails.',
    description: 'Journey into untamed forest lakes guided by local naturalists to observe elephant gatherings and rare birdlife in their pristine natural habitats.',
    duration: 'Half Day (4–5 Hours)',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1400&q=85',
    highlight: 'Wild Elephant Lagoon & Forest Trail',
  },
  {
    id: 'white-tea',
    category: 'CULTURE',
    title: 'Virgin white tea plucking & factory lore.',
    tagline: 'Hand-plucked single-estate harvest untouched by human hands.',
    description: 'Walk the misty slopes of historical plantations where the world’s purest antioxidant-rich white tea is harvested using gold shears according to ancient royal custom.',
    duration: '3 Hours',
    image: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1200&q=85',
    highlight: 'Handunugoda Estate Masterclass',
  },
  {
    id: 'ayurvedic-sound',
    category: 'WELLNESS',
    title: 'Ayurvie Panchakarma & sound sanctuary.',
    tagline: 'Herbal detoxification and sunrise ocean breathwork.',
    description: 'Customized holistic therapies formulated with wild cinnamon and cold-pressed coconut oil, paired with Tibetan singing bowls beside the ocean.',
    duration: '90–120 Minutes',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=85',
    highlight: 'Resident Ayurvedic Doctor Consultations',
  },
  {
    id: 'coral-reef-sail',
    category: 'OCEAN',
    title: 'Catamaran sailing & private coral snorkeling.',
    tagline: 'Encounter sea turtles and vibrant living barrier reefs.',
    description: 'Board our private teak catamaran at dawn to explore secret turquoise coves, calm lagoons, and protected coral gardens with our marine biologist.',
    duration: '3.5 Hours',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85',
    highlight: 'Private Catamaran & Turtle Snorkel',
  },
  {
    id: 'clay-pot-masterclass',
    category: 'DINING',
    title: 'Open-fire clay pot village gastronomy.',
    tagline: 'Hand-roasted heirloom spice roasting and hopper mastery.',
    description: 'Harvest organic curry leaves, wild turmeric, and coconuts directly from our on-property farm, then cook traditional curries over coconut embers in earthen pottery.',
    duration: '2.5 Hours',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=85',
    highlight: 'Farm Harvest & Earthen Pot Cooking',
  },
  {
    id: 'galle-ramparts',
    category: 'ADVENTURE',
    title: '17th-century UNESCO Galle Fort exploration.',
    tagline: 'Private architectural tour with historian.',
    description: 'Walk the ocean ramparts, secret cobblestone passages, and Dutch colonial manor houses with a historian who reveals four centuries of maritime trade and legend.',
    duration: '4 Hours',
    image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1200&q=85',
    highlight: 'Private Historian Walking Tour',
  },
];

export const journalArticles: JournalArticle[] = [
  {
    id: 'hidden-coves-south',
    title: 'The Untamed Coves of Southern Sri Lanka',
    category: 'JOURNEY & NATURE',
    date: 'OCTOBER 2026',
    readTime: '5 MIN READ',
    excerpt: 'Where dense palm groves meet secret turquoise tidal pools: exploring the secluded southern coast beyond the traveler trails.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=85',
    slug: 'hidden-coves-south',
  },
  {
    id: 'art-of-clay-pot-curry',
    title: 'The Art of the Earthen Pot: Slow-Cooked Ceylon Spices',
    category: 'THE CULINARY TABLE',
    date: 'SEPTEMBER 2026',
    readTime: '4 MIN READ',
    excerpt: 'How coconut shell embers, porous terracotta clay, and freshly roasted wild cinnamon create flavours that cannot be replicated in modern cookware.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85',
    slug: 'art-of-clay-pot-curry',
  },
  {
    id: 'ayurvedic-living-rituals',
    title: 'Morning Sun and Virgin White Tea: An Ayurvedic Day',
    category: 'WELLNESS & RHYTHM',
    date: 'AUGUST 2026',
    readTime: '6 MIN READ',
    excerpt: 'Living according to the ancient rhythms of dosha balance, morning ocean breathwork, and single-estate herbal infusions.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1000&q=85',
    slug: 'ayurvedic-living-rituals',
  },
];
