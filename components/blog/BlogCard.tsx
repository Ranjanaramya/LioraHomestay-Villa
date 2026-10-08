'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Clock, Calendar, ArrowRight } from 'lucide-react';
import { BlogPostItem } from '@/lib/sample-data';

interface BlogCardProps {
  post: BlogPostItem;
}

export function BlogCard({ post }: BlogCardProps) {
  const formattedDate = new Date(post.publishedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <article className="group bg-white rounded-3xl overflow-hidden border border-amber-200 shadow-[0_6px_20px_rgba(12,74,96,0.05)] hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5">
      {/* Featured Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-amber-50">
        <Image
          src={post.featuredImage}
          alt={post.imageAlt || post.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3.5 left-3.5 bg-[#0C4A60]/95 backdrop-blur-md text-white px-3.5 py-1 rounded-full text-[10px] uppercase tracking-[0.18em] font-bold shadow-xs">
          {post.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1 justify-between">
        <div>
          {/* Metadata */}
          <div className="flex items-center gap-3 text-[11px] text-[#D4AF37] mb-2.5 font-bold">
            <span className="flex items-center gap-1 text-[#0A2E3B]/70 font-semibold">
              <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
              <time dateTime={post.publishedAt}>{formattedDate}</time>
            </span>
            <span className="text-amber-300">·</span>
            <span className="flex items-center gap-1 text-[#0A2E3B]/70 font-semibold">
              <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{post.readingTime}</span>
            </span>
          </div>

          {/* Title */}
          <Link href={`/blog/${post.slug}`} className="group-hover:text-[#0C4A60] transition-colors">
            <h3 className="font-serif text-xl text-[#072D3B] font-semibold leading-snug">
              {post.title}
            </h3>
          </Link>

          {/* Excerpt */}
          <p className="mt-2.5 text-xs sm:text-sm text-[#0A2E3B]/80 font-sans leading-relaxed line-clamp-2">
            {post.excerpt}
          </p>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-amber-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative w-6 h-6 rounded-full overflow-hidden border border-amber-300">
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-[11px] text-[#0A2E3B]/80 font-medium">{post.author.name.split(' ')[0]}</span>
          </div>

          <Link
            href={`/blog/${post.slug}`}
            className="text-xs uppercase tracking-[0.16em] text-[#0C4A60] hover:text-[#072D3B] font-bold flex items-center gap-1 group/btn"
          >
            <span>Read Story</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform text-[#D4AF37]" />
          </Link>
        </div>
      </div>
    </article>
  );
}
