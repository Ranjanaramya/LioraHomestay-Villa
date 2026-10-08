'use client';

import React, { useState } from 'react';
import { Database, Copy, Check } from 'lucide-react';
import { WaveUnderline } from '@/components/svg';
import { GROQ_QUERIES } from '@/lib/sanity';

export default function SanityStudioPage() {
  const [copiedQuery, setCopiedQuery] = useState<string | null>(null);

  const handleCopy = (query: string, name: string) => {
    navigator.clipboard.writeText(query);
    setCopiedQuery(name);
    setTimeout(() => setCopiedQuery(null), 2000);
  };

  const schemas = [
    { name: 'hotelSettings', label: 'Hotel Brand Settings', path: 'sanity/schemaTypes/hotelSettings.ts', fields: 'brandName, tagline, region, contactEmail, contactPhone, checkInTime' },
    { name: 'room', label: 'Rooms & Suites', path: 'sanity/schemaTypes/room.ts', fields: 'name, slug, category, description, mainImage, gallery, roomSize, guestCapacity, bedConfiguration, amenities' },
    { name: 'diningExperience', label: 'Dining & Culinary', path: 'sanity/schemaTypes/otherSchemas.ts', fields: 'title, slug, cuisineType, hours, atmosphere, mainImage, highlights' },
    { name: 'experience', label: 'Experiences & Activities', path: 'sanity/schemaTypes/otherSchemas.ts', fields: 'title, slug, category, duration, suitableFor, description, mainImage, highlights' },
    { name: 'blogPost', label: 'Blog & Travel Journal', path: 'sanity/schemaTypes/blogPost.ts', fields: 'title, slug, excerpt, category, featuredImage, author, readingTime, seoTitle, seoDescription, content' },
    { name: 'author', label: 'Authors & Curators', path: 'sanity/schemaTypes/otherSchemas.ts', fields: 'name, role, avatar' },
    { name: 'galleryImage', label: 'Visual Gallery', path: 'sanity/schemaTypes/otherSchemas.ts', fields: 'title, category, image, alt, aspectRatio' },
    { name: 'faq', label: 'FAQs', path: 'sanity/schemaTypes/otherSchemas.ts', fields: 'question, answer, category, order' },
  ];

  return (
    <div className="pt-28 pb-24 bg-[#F4F8FA] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-[#9A6045] mb-3">
            <Database className="w-4 h-4 text-[#0E4658]" />
            <span className="text-xs uppercase tracking-[0.25em] font-semibold">Content Management</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#0E4658] font-normal leading-tight">
            Sanity CMS{' '}
            <span className="relative inline-block text-[#0E4658]">
              Schema Architecture
              <WaveUnderline className="absolute -bottom-2 left-0 w-full h-3 text-[#B9965A]" />
            </span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#13262C]/75 font-light font-sans max-w-2xl mx-auto leading-relaxed">
            All hotel specific details, room inventories, dining menus, curated experiences, and dynamic blog posts are defined in type-safe Sanity schemas.
          </p>
        </div>

        {/* Live Status Card */}
        <div className="mb-12 bg-white rounded-sm border border-[#DCE8F0] p-6 sm:p-8 shadow-xs grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#13262C]/80">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#13262C]/60 block mb-1">Sanity Project ID</span>
            <span className="font-mono text-sm font-semibold text-[#0E4658]">
              {process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'demo-project-id'}
            </span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#13262C]/60 block mb-1">Dataset</span>
            <span className="font-mono text-sm font-semibold text-[#0E4658]">production</span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#13262C]/60 block mb-1">Data Pipeline State</span>
            <div className="flex items-center gap-2 text-[#234C3B] font-semibold mt-1">
              <span className="w-2 h-2 rounded-full bg-[#234C3B] animate-pulse" />
              <span>Active & Seeded with Ceylon Luxury Data</span>
            </div>
          </div>
        </div>

        {/* Schema Catalog */}
        <div className="space-y-8 mb-16">
          <h2 className="font-serif text-2xl text-[#0E4658] font-normal">
            Defined Sanity Document Schemas
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {schemas.map((s) => (
              <div key={s.name} className="p-6 bg-white rounded-sm border border-[#DCE8F0] shadow-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-lg text-[#0E4658] font-medium">{s.label}</span>
                  <span className="text-[10px] font-mono bg-[#EDF4F8] text-[#0E4658] px-2 py-0.5 rounded-sm">
                    _type: &quot;{s.name}&quot;
                  </span>
                </div>
                <div className="text-[11px] text-[#9A6045] font-mono">{s.path}</div>
                <p className="text-xs text-[#13262C]/70 font-sans pt-1">
                  <strong>Key fields:</strong> {s.fields}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Pre-Built GROQ Queries */}
        <div className="space-y-6">
          <h2 className="font-serif text-2xl text-[#0E4658] font-normal">
            Standard GROQ Query Library
          </h2>

          <div className="space-y-4">
            {Object.entries(GROQ_QUERIES).map(([queryName, queryString]) => (
              <div key={queryName} className="p-5 bg-white rounded-sm border border-[#DCE8F0] shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#0E4658]">
                    {queryName}
                  </span>
                  <button
                    onClick={() => handleCopy(queryString, queryName)}
                    className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider text-[#9A6045] hover:text-[#0E4658] font-medium"
                  >
                    {copiedQuery === queryName ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-green-600" />
                        <span className="text-green-600">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy GROQ</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-3 bg-[#083342] text-[#EDF4F8] rounded-sm text-xs font-mono overflow-x-auto">
                  <code>{queryString}</code>
                </pre>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
