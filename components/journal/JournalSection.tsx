'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { journalArticles } from '@/lib/resort-data';
import { BotanicalPalmLeaf, WaveDivider } from '../svg/CeylonDecorations';

export function JournalSection() {
  return (
    <section id="journal" className="py-24 sm:py-36 bg-[#F7F3EA] text-[#183A2E] border-b border-[#E9DDC8]/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <BotanicalPalmLeaf className="w-4 h-4 text-[#B79B63]" />
              <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#73543C]">
                CEYLON JOURNAL
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#183A2E] font-light tracking-tight">
              Stories from Sri Lanka
            </h2>
          </div>

          <div className="mt-4 md:mt-0">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-bold text-[#183A2E] hover:text-[#B79B63] transition-colors"
            >
              <span>VIEW ALL ESSAYS</span>
              <ArrowRight className="w-4 h-4 text-[#B79B63] group-hover:translate-x-1.5 transition-transform" />
            </Link>
          </div>
        </div>

        {/* 3 Featured Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {journalArticles.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col justify-between"
            >
              <div>
                {/* Large Editorial Image */}
                <div className="editorial-img-container relative aspect-[16/11] w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-md border border-[#E9DDC8] bg-[#183A2E] mb-6">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/15 group-hover:bg-black/25 transition-colors duration-500" />
                </div>

                {/* Meta */}
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#B79B63] font-semibold mb-2 font-sans">
                  <span>{article.category}</span>
                  <span>·</span>
                  <span>{article.date}</span>
                </div>

                {/* Title */}
                <h3 className="font-serif text-xl sm:text-2xl text-[#183A2E] font-light leading-snug group-hover:text-[#B79B63] transition-colors mb-3">
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="text-xs sm:text-sm text-[#242522]/75 font-sans font-light leading-relaxed line-clamp-3 mb-6">
                  {article.excerpt}
                </p>
              </div>

              {/* Action */}
              <div className="pt-4 border-t border-[#E9DDC8]/80">
                <Link
                  href={`/blog/${article.slug}`}
                  className="group/link inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] font-semibold text-[#183A2E] hover:text-[#B79B63] transition-colors"
                >
                  <span>READ STORY</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#B79B63] group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
