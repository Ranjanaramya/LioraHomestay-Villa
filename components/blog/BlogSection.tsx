'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BlogPostItem } from '@/lib/sample-data';
import { BlogCard } from './BlogCard';
import { CrestDivider, CartoucheBadge, BotanicalOliveBranch } from '../svg';

interface BlogSectionProps {
  posts: BlogPostItem[];
}

export function BlogSection({ posts }: BlogSectionProps) {
  return (
    <section className="py-20 sm:py-28 bg-[#FFFDF9] border-b border-amber-200/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <CartoucheBadge className="mb-4">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#0C4A60] font-bold flex items-center gap-2">
              <BotanicalOliveBranch className="w-4 h-4 text-[#2D6A4F]" />
              From Our Travel Journal
            </span>
          </CartoucheBadge>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#072D3B] font-normal tracking-tight">
            Stories &amp; <span className="text-gold-gradient italic font-serif font-medium">Island Notes</span>
          </h2>

          <div className="my-4">
            <CrestDivider className="w-72 h-6 text-[#D4AF37]" />
          </div>

          <p className="text-sm sm:text-base text-[#0A2E3B]/80 font-sans font-light max-w-xl mx-auto leading-relaxed">
            Curated dispatches on Sri Lankan slow living, heritage architecture, culinary traditions, and travel inspirations.
          </p>
        </div>

        {/* Blog Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.slice(0, 3).map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>

        {/* Read More Button */}
        <div className="mt-14 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white hover:bg-amber-50 text-[#0C4A60] border-2 border-amber-300 text-xs uppercase tracking-[0.2em] font-bold rounded-full transition-all duration-300 shadow-sm hover:shadow-md"
          >
            <span>Read All Journal Articles</span>
            <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
          </Link>
        </div>

      </div>
    </section>
  );
}
