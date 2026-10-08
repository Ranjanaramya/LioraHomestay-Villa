import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Clock, Calendar, ArrowRight, ExternalLink, ChevronRight } from 'lucide-react';
import { getBlogPosts, getBlogPostBySlug } from '@/lib/sanity';
import { LeafAccent } from '@/components/svg';
import { BlogCard } from '@/components/blog/BlogCard';

interface Props {
  params: Promise<{ slug: string }>;
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return { title: 'Article Not Found' };
  }

  const canonicalUrl = `${siteUrl}/blog/${post.slug}`;

  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      url: canonicalUrl,
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt || post.publishedAt,
      authors: [post.author.name],
      images: [
        {
          url: post.featuredImage,
          width: 1200,
          height: 630,
          alt: post.imageAlt || post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      images: [post.featuredImage],
    },
  };
}

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  const allPosts = await getBlogPosts();

  if (!post) {
    notFound();
  }

  const relatedPosts = allPosts.filter((p) => p.slug !== post.slug).slice(0, 2);
  const canonicalUrl = `${siteUrl}/blog/${post.slug}`;

  // Schema.org BlogPosting Structured Data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.featuredImage,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author: {
      '@type': 'Person',
      name: post.author.name,
      jobTitle: post.author.role,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Aura Ceylon Retreat & Villas',
      url: siteUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/images/logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
  };

  const formattedDate = new Date(post.publishedAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="pt-28 pb-24 bg-white min-h-screen">
      {/* BlogPosting JSON-LD Script for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumbs */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <nav className="flex items-center gap-2 text-xs text-[#13262C]/60">
          <Link href="/" className="hover:text-[#0E4658]">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/blog" className="hover:text-[#0E4658]">Journal</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-[#0E4658] font-medium truncate max-w-xs">{post.category}</span>
        </nav>
      </div>

      {/* Semantic Article Wrapper */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Article Header */}
        <header className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 text-[#9A6045] mb-4">
            <LeafAccent className="w-4 h-4 text-[#4D7057]" />
            <span className="text-xs uppercase tracking-[0.25em] font-semibold">{post.category}</span>
          </div>

          {/* Strictly ONE H1 for Semantic SEO */}
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#0E4658] font-normal leading-[1.2] tracking-tight">
            {post.title}
          </h1>

          {/* Short Introduction / Excerpt */}
          <p className="mt-5 text-base sm:text-lg text-[#13262C]/80 font-light font-sans max-w-2xl mx-auto leading-relaxed">
            {post.excerpt}
          </p>

          {/* Author, Date, Reading Time */}
          <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-center gap-6 text-xs text-[#13262C]/75">
            <div className="flex items-center gap-2.5">
              <div className="relative w-9 h-9 rounded-full overflow-hidden border border-gray-200">
                <Image
                  src={post.author.avatar}
                  alt={post.author.name}
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="text-left">
                <span className="font-medium text-[#13262C] block">{post.author.name}</span>
                <span className="text-[10px] text-[#13262C]/60">{post.author.role}</span>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-4 text-[#13262C]/60">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#9A6045]" />
                <time dateTime={post.publishedAt}>{formattedDate}</time>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#9A6045]" />
                <span>{post.readingTime}</span>
              </span>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-sm overflow-hidden bg-gray-100 shadow-xs mb-12 border border-gray-200">
          <Image
            src={post.featuredImage}
            alt={post.imageAlt || post.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 900px"
            className="object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Article Body with Structured Content & Hierarchy */}
        <div className="bg-white p-8 sm:p-12 rounded-sm border border-gray-200 shadow-xs space-y-8 text-sm sm:text-base text-[#13262C]/85 font-sans leading-relaxed">
          {post.content.map((block, idx) => {
            if (block.type === 'paragraph') {
              return (
                <p key={idx} className="whitespace-pre-line leading-relaxed font-light text-[#13262C]/90">
                  {block.text}
                </p>
              );
            }

            if (block.type === 'heading2') {
              return (
                <h2 key={idx} className="font-serif text-2xl sm:text-3xl text-[#0E4658] font-normal pt-4 pb-1 border-b border-gray-100">
                  {block.text}
                </h2>
              );
            }

            if (block.type === 'heading3') {
              return (
                <h3 key={idx} className="font-serif text-xl sm:text-2xl text-[#0E4658] font-normal pt-2">
                  {block.text}
                </h3>
              );
            }

            if (block.type === 'quote') {
              return (
                <blockquote key={idx} className="p-6 my-6 bg-gray-50 border-l-4 border-[#0E4658] rounded-r-sm italic font-serif text-lg text-[#0E4658]">
                  <p>&ldquo;{block.text}&rdquo;</p>
                  {block.citation && (
                    <footer className="mt-2 text-xs font-sans not-italic text-[#9A6045] font-medium">
                      — {block.citation}
                    </footer>
                  )}
                </blockquote>
              );
            }

            if (block.type === 'internalLink' && block.linkHref) {
              return (
                <div key={idx} className="my-6 p-4 bg-gray-50 rounded-sm border border-gray-200 flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-medium text-[#0E4658]">
                    {block.linkText || 'Discover more at Aura Ceylon'}
                  </span>
                  <Link
                    href={block.linkHref}
                    className="text-xs uppercase tracking-wider font-semibold text-[#0E4658] hover:text-[#083342] flex items-center gap-1 group"
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              );
            }

            return null;
          })}

          {/* Authoritative External References */}
          {post.externalLinks && post.externalLinks.length > 0 && (
            <div className="mt-10 pt-6 border-t border-gray-100">
              <h4 className="text-xs uppercase tracking-widest font-semibold text-[#0E4658] mb-3">
                Authoritative Cultural & Travel References:
              </h4>
              <ul className="space-y-2 text-xs text-[#13262C]/70">
                {post.externalLinks.map((ext, i) => (
                  <li key={i}>
                    <a
                      href={ext.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#0E4658] hover:underline"
                    >
                      <span>{ext.title}</span>
                      <ExternalLink className="w-3 h-3 text-[#9A6045]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* In-Article Hotel CTA */}
        <div className="my-12 p-8 sm:p-10 bg-[#0E4658] text-white rounded-sm shadow-xl text-center">
          <LeafAccent className="w-6 h-6 text-[#B9965A] mx-auto mb-3" />
          <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal mb-2">
            Experience the Magic in Person
          </h3>
          <p className="text-xs sm:text-sm text-gray-200 max-w-xl mx-auto mb-6 font-sans font-light">
            Plan your stay at Aura Ceylon and immerse yourself in the natural tranquility of Sri Lanka&apos;s southern coast.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/rooms"
              className="px-6 py-3 bg-white text-[#0E4658] hover:bg-gray-100 text-xs uppercase tracking-[0.18em] font-semibold rounded-sm transition-colors shadow-xs"
            >
              Explore Suites
            </Link>
            <Link
              href="/booking"
              className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/30 text-xs uppercase tracking-[0.18em] font-semibold rounded-sm transition-colors"
            >
              Check Availability
            </Link>
          </div>
        </div>
      </article>

      {/* Related Stories */}
      {relatedPosts.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-12 border-t border-gray-100">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#0E4658] font-normal">
              Related Journal Stories
            </h2>
            <Link href="/blog" className="text-xs uppercase tracking-[0.18em] text-[#0E4658] font-semibold flex items-center gap-1 hover:underline">
              <span>All Articles</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedPosts.map((rPost) => (
              <BlogCard key={rPost.slug} post={rPost} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
