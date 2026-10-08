'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, ArrowRight } from 'lucide-react';
import { sampleBlogPosts } from '@/lib/sample-data';
import { WaveUnderline, LeafAccent } from '@/components/svg';
import { BlogCard } from '@/components/blog/BlogCard';

export default function BlogIndexPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Travel', 'Food', 'Culture', 'Living', 'Wellness'];

  const filteredPosts = useMemo(() => {
    return sampleBlogPosts.filter((post) => {
      const matchCategory = activeCategory === 'All' || post.category === activeCategory;
      const matchSearch =
        searchQuery.trim() === '' ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  const featuredPost = sampleBlogPosts[0];

  return (
    <div className="pt-28 pb-24 bg-white min-h-screen">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <div className="inline-flex items-center gap-2 text-[#9A6045] mb-3">
          <LeafAccent className="w-4 h-4 text-[#4D7057]" />
          <span className="text-xs uppercase tracking-[0.25em] font-semibold">Travel & Culture Journal</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#0E4658] font-normal leading-tight">
          Sri Lanka{' '}
          <span className="relative inline-block text-[#0E4658]">
            Travel Journal
            <WaveUnderline className="absolute -bottom-2 left-0 w-full h-3 text-[#B9965A]" />
          </span>
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#13262C]/75 font-light font-sans max-w-2xl mx-auto leading-relaxed">
          Essays on slow living, tropical architecture, native spice traditions, coastal seasons, and travel inspiration for your journey through Sri Lanka.
        </p>
      </div>

      {/* Featured Article Hero */}
      {!searchQuery && activeCategory === 'All' && featuredPost && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="bg-white rounded-sm border border-gray-200 overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-gray-100">
              <Image
                src={featuredPost.featuredImage}
                alt={featuredPost.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
                priority
              />
              <div className="absolute top-4 left-4 bg-[#0E4658]/90 backdrop-blur-xs text-white px-3 py-1 rounded-sm text-[11px] uppercase tracking-[0.18em] font-medium">
                Featured Story
              </div>
            </div>

            <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 text-xs text-[#9A6045] font-medium mb-2.5">
                  <span>{featuredPost.category}</span>
                  <span>•</span>
                  <span>{featuredPost.readingTime}</span>
                </div>

                <Link href={`/blog/${featuredPost.slug}`}>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#0E4658] font-normal leading-snug hover:text-[#083342] transition-colors">
                    {featuredPost.title}
                  </h2>
                </Link>

                <p className="mt-4 text-xs sm:text-sm text-[#13262C]/75 font-sans leading-relaxed">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="relative w-8 h-8 rounded-full overflow-hidden">
                    <Image
                      src={featuredPost.author.avatar}
                      alt={featuredPost.author.name}
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <span className="text-xs font-medium text-[#13262C] block">{featuredPost.author.name}</span>
                    <span className="text-[10px] text-[#13262C]/60">Cultural Curator</span>
                  </div>
                </div>

                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="px-4 py-2 bg-[#0E4658] text-white text-xs uppercase tracking-[0.16em] font-medium rounded-sm hover:bg-[#083342] transition-colors flex items-center gap-1 shadow-xs"
                >
                  <span>Read Story</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-6 border-b border-gray-100">
          {/* Category Tabs */}
          <div className="flex items-center flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 text-xs uppercase tracking-[0.14em] font-medium rounded-full transition-colors ${
                  activeCategory === cat
                    ? 'bg-[#0E4658] text-white shadow-xs'
                    : 'bg-white text-[#13262C]/70 border border-gray-200 hover:border-[#0E4658]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-sm pl-9 pr-3.5 py-2 text-xs text-[#13262C] focus:outline-none focus:ring-1 focus:ring-[#0E4658] focus:border-[#0E4658]"
            />
            <Search className="w-4 h-4 text-[#13262C]/40 absolute left-3 top-2.5" />
          </div>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-sm border border-gray-200 p-8">
            <h3 className="font-serif text-xl text-[#0E4658] mb-2">No stories found</h3>
            <p className="text-xs text-[#13262C]/70">
              Try adjusting your search terms or selecting a different category.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
