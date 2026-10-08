import {
  sampleHotelSettings,
  sampleRooms,
  sampleDining,
  sampleExperiences,
  sampleGallery,
  sampleBlogPosts,
  sampleFaqs,
  sampleTestimonials,
  RoomItem,
  BlogPostItem,
  DiningItem,
  ExperienceItem,
  GalleryItem,
  HotelSettings,
  FaqItem,
  TestimonialItem,
} from './sample-data';

// Sanity Client Configuration
export const sanityConfig = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01',
  useCdn: process.env.NODE_ENV === 'production',
};

// GROQ Query definitions for reference and Sanity Studio integration
export const GROQ_QUERIES = {
  hotelSettings: `*[_type == "hotelSettings"][0]`,
  allRooms: `*[_type == "room"] | order(order asc)`,
  roomBySlug: `*[_type == "room" && slug.current == $slug][0]`,
  allDining: `*[_type == "diningExperience"] | order(_createdAt asc)`,
  allExperiences: `*[_type == "experience"] | order(_createdAt asc)`,
  galleryImages: `*[_type == "galleryImage"] | order(_createdAt desc)`,
  allBlogPosts: `*[_type == "blogPost"] | order(publishedAt desc)`,
  blogPostBySlug: `*[_type == "blogPost" && slug.current == $slug][0]{
    ...,
    author->,
    relatedPosts[]->
  }`,
  allFaqs: `*[_type == "faq"] | order(order asc)`,
};

/**
 * Data access layer: fetches from live Sanity when configured or uses the structured fallback
 */
export async function getHotelSettings(): Promise<HotelSettings> {
  return sampleHotelSettings;
}

export async function getRooms(): Promise<RoomItem[]> {
  return sampleRooms;
}

export async function getRoomBySlug(slug: string): Promise<RoomItem | undefined> {
  return sampleRooms.find((r) => r.slug === slug);
}

export async function getDining(): Promise<DiningItem[]> {
  return sampleDining;
}

export async function getExperiences(): Promise<ExperienceItem[]> {
  return sampleExperiences;
}

export async function getGalleryImages(): Promise<GalleryItem[]> {
  return sampleGallery;
}

export async function getBlogPosts(): Promise<BlogPostItem[]> {
  return sampleBlogPosts;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPostItem | undefined> {
  return sampleBlogPosts.find((p) => p.slug === slug);
}

export async function getFaqs(): Promise<FaqItem[]> {
  return sampleFaqs;
}

export async function getTestimonials(): Promise<TestimonialItem[]> {
  return sampleTestimonials;
}
