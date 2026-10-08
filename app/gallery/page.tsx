import React from 'react';
import type { Metadata } from 'next';
import { getGalleryImages } from '@/lib/sanity';
import { GallerySection } from '@/components/gallery/GallerySection';

export const metadata: Metadata = {
  title: 'Visual Gallery | Architecture, Tropical Gardens & Coastal Ocean Views',
  description: 'Explore high-resolution photography of Aura Ceylon: suites, infinity pool, botanical courtyards, dining pavilions, and Sri Lankan coastal landscapes.',
};

export default async function GalleryPage() {
  const images = await getGalleryImages();

  return (
    <div className="pt-20 bg-white min-h-screen">
      <GallerySection images={images} />
    </div>
  );
}
