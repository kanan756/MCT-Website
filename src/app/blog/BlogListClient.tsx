"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  Calendar,
  Clock,
  ArrowRight,
  Search,
  Sparkles,
  BookOpen,
  Filter,
  TrendingUp,
  Tag,
  ArrowUpRight
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { BlogPost } from "@/data/blogs";

interface BlogListClientProps {
  initialBlogs: BlogPost[];
}

export default function BlogListClient({ initialBlogs }: BlogListClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", ...Array.from(new Set(initialBlogs.map((b) => b.category).filter(Boolean)))];

  const filteredBlogs = initialBlogs.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" || post.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredBlog = filteredBlogs[0] || initialBlogs[0];
  const gridBlogs = filteredBlogs.length > 0 ? (searchQuery ? filteredBlogs : filteredBlogs.slice(1)) : [];

  return (
    <div id="page" className="flex flex-col w-full bg-white text-slate-800 antialiased selection:bg-[#0042a5] selection:text-white font-['Source_Sans_3',sans-serif]">

      {/* ============================================================== */}
      {/* 1. HERO BANNER - PORTO STYLE                                   */}
      {/* ============================================================== */}
      <section className="relative w-full py-20 sm:py-24 lg:py-28 text-white overflow-hidden bg-[#0b1b3d] border-b-4 border-[#0042a5]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/bg-aboutus.png"
            alt="MCT IT Solutions Insights & Blog"
            fill
            priority
            className="object-cover object-center opacity-30 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b1b3d] via-[#0b1b3d]/90 to-[#0b1b3d]/80" />
        </div>

        {/* Ambient Puzzle Watermark */}
        <div className="absolute -right-20 -bottom-20 w-[450px] h-[450px] opacity-10 pointer-events-none select-none">
          <Image
            src="/puzzle-and-dots.png"
            alt="Watermark"
            fill
            className="object-contain"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <nav className="flex items-center justify-center flex-wrap gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-300 mb-6 font-['Montserrat',sans-serif]">
            <Link href="/" className="hover:text-white transition-colors duration-200">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#f1c40f]" />
            <span className="text-[#3482b9]">Blog &amp; Knowledge Base</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-none bg-white/10 border border-white/20 text-xs font-bold tracking-widest text-[#f1c40f] uppercase mb-4 font-['Montserrat',sans-serif]">
            <Sparkles className="w-3.5 h-3.5 text-[#f1c40f]" />
            <span>MCT IT Solutions (P) Ltd.</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight max-w-4xl mx-auto mb-5 uppercase font-['Montserrat',sans-serif]">
            Blog &amp; <span className="text-[#3482b9]">Insights</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-200 max-w-3xl mx-auto font-normal leading-relaxed mb-8">
            Deep dives, operational guides, and architectural best practices in Microsoft Dynamics 365, Power Platform, ERP &amp; Enterprise AI.
          </p>

          {/* Search bar inside Hero banner with square styling */}
          <div className="max-w-xl mx-auto relative font-['Montserrat',sans-serif]">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles by topic, keyword, or technology..."
                className="w-full pl-12 pr-4 py-3.5 rounded-none bg-white text-slate-900 placeholder-slate-400 text-xs font-medium border border-slate-200 shadow-md focus:outline-none focus:border-[#0042a5]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 text-xs font-bold uppercase text-slate-400 hover:text-[#0042a5]"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. CATEGORY FILTER BAR: Square Porto Tab Selectors             */}
      {/* ============================================================== */}
      <section className="py-4 bg-white border-b border-slate-200 sticky top-16 z-20 shadow-sm font-['Montserrat',sans-serif]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 overflow-x-auto no-scrollbar py-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mr-2">
                <Filter className="w-3.5 h-3.5 text-[#0042a5]" />
                Filter:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-none text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer border ${
                    selectedCategory.toLowerCase() === cat.toLowerCase()
                      ? "bg-[#0042a5] border-[#0042a5] text-white shadow-sm"
                      : "bg-white text-slate-700 hover:text-[#0042a5] hover:border-[#0042a5] border-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="hidden md:flex items-center text-xs font-bold uppercase tracking-wider text-slate-500 whitespace-nowrap">
              Showing <span className="text-[#0b1b3d] mx-1">{filteredBlogs.length}</span> articles
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. FEATURED POST HERO (When not filtering by text search)       */}
      {/* ============================================================== */}
      {!searchQuery && featuredBlog && (
        <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-none overflow-hidden bg-[#0b1b3d] text-white shadow-xl border-2 border-[#0042a5] group">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Left: Featured Content */}
                <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-none bg-[#0042a5] text-[#f1c40f] text-xs font-bold uppercase tracking-widest border border-white/20 font-['Montserrat',sans-serif]">
                      <TrendingUp className="w-3.5 h-3.5" />
                      Featured Guide
                    </span>
                    <span className="text-xs text-slate-300 font-bold uppercase tracking-wider font-['Montserrat',sans-serif]">
                      {featuredBlog.category}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight uppercase tracking-tight group-hover:text-sky-300 transition-colors font-['Montserrat',sans-serif]">
                    <Link href={`/blog/${featuredBlog.slug}`}>
                      {featuredBlog.title}
                    </Link>
                  </h2>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed line-clamp-3 font-normal">
                    {featuredBlog.summary}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-bold uppercase tracking-wider pt-2 font-['Montserrat',sans-serif]">
                    <span className="flex items-center gap-1.5 text-[#f1c40f]">
                      <Calendar className="w-3.5 h-3.5" />
                      {featuredBlog.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {featuredBlog.readTime}
                    </span>
                    <span>•</span>
                    <span className="text-slate-300">By {featuredBlog.author}</span>
                  </div>

                  <div className="pt-2 font-['Montserrat',sans-serif]">
                    <Link
                      href={`/blog/${featuredBlog.slug}`}
                      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-none bg-[#0042a5] hover:bg-[#003380] text-white text-xs font-bold uppercase tracking-widest transition-all shadow-md"
                    >
                      <span>Read Full Guide</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>

                {/* Right: Featured Image */}
                <div className="lg:col-span-5 relative h-72 sm:h-96 lg:h-full min-h-[320px] overflow-hidden bg-slate-900 border-l border-white/10">
                  {featuredBlog.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={featuredBlog.image}
                      alt={featuredBlog.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full bg-slate-800 flex items-center justify-center text-slate-400 font-bold uppercase">
                      MCT Featured Post
                    </div>
                  )}
                </div>

              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================== */}
      {/* 4. ARTICLES GRID: Porto Edge-to-Edge Hover Reveal Cards        */}
      {/* ============================================================== */}
      <section className="py-20 sm:py-24 bg-[#f8fafc] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 font-['Montserrat',sans-serif]">
                ALL PUBLICATIONS
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0b1b3d] tracking-tight uppercase leading-tight font-['Montserrat',sans-serif] mt-1">
                Latest Articles &amp; Insights
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 max-w-sm">
              Discover real-world use cases, timesheet automation guides, and Dynamics 365 implementation architectures.
            </p>
          </div>

          {filteredBlogs.length === 0 ? (
            <div className="text-center py-20 bg-white border border-dashed border-slate-300 p-8">
              <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-slate-800 uppercase mb-2 font-['Montserrat',sans-serif]">No Articles Found</h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto mb-6">
                We couldn&apos;t find any posts matching &ldquo;{searchQuery}&rdquo;. Try another keyword or clear your filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="px-6 py-2.5 rounded-none bg-[#0042a5] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#003380] transition-colors font-['Montserrat',sans-serif]"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {(searchQuery ? filteredBlogs : gridBlogs).map((post) => (
                <article
                  key={post.slug}
                  className="bg-white rounded-none overflow-hidden border border-slate-200 shadow-sm hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] hover:border-[#0042a5] transition-all duration-300 flex flex-col justify-between group h-full"
                >
                  <div>
                    {/* Featured Thumbnail */}
                    <Link
                      href={`/blog/${post.slug}`}
                      className="relative block w-full h-56 sm:h-60 overflow-hidden bg-slate-900 border-b border-slate-200"
                    >
                      {post.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-400 font-bold uppercase text-xs">
                          MCT Blog
                        </div>
                      )}

                      {/* Top Category Badge */}
                      {post.category && (
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 rounded-none bg-[#0b1b3d] border border-white/20 text-[10px] font-bold uppercase tracking-widest text-[#f1c40f] shadow-md font-['Montserrat',sans-serif]">
                            {post.category}
                          </span>
                        </div>
                      )}
                    </Link>

                    {/* Content Body */}
                    <div className="p-7 space-y-4">
                      {/* Date & Author */}
                      <div className="flex items-center gap-2 text-xs text-slate-400 font-bold uppercase tracking-wider font-['Montserrat',sans-serif]">
                        <span className="text-[#0042a5]">
                          {post.date}
                        </span>
                        <span>•</span>
                        <span>By {post.author}</span>
                      </div>

                      {/* Title */}
                      <h3 className="text-lg font-bold text-[#0b1b3d] group-hover:text-[#0042a5] transition-colors leading-snug line-clamp-2 uppercase tracking-tight font-['Montserrat',sans-serif]">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>

                      {/* Excerpt */}
                      {post.summary && (
                        <p className="text-slate-600 text-xs sm:text-sm line-clamp-3 leading-relaxed font-normal">
                          {post.summary}
                        </p>
                      )}

                      {/* Tags */}
                      {post.tags && post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {post.tags.slice(0, 3).map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className="px-2 py-0.5 rounded-none bg-slate-100 border border-slate-200 text-[10px] font-bold uppercase tracking-wider text-slate-600 font-['Montserrat',sans-serif]"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Bottom CTA */}
                  <div className="px-7 pb-7 pt-2 font-['Montserrat',sans-serif]">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-xs font-bold text-[#0042a5] group-hover:text-[#003380] uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* ============================================================== */}
      {/* 5. NEWSLETTER / BOTTOM CTA                                     */}
      {/* ============================================================== */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto p-8 sm:p-12 rounded-none bg-[#0b1b3d] text-white text-center space-y-6 shadow-xl border-2 border-[#0042a5]">
          <span className="text-xs font-bold uppercase tracking-widest text-[#f1c40f] font-['Montserrat',sans-serif]">
            Stay Informed
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-white tracking-tight font-['Montserrat',sans-serif]">
            Get Enterprise Microsoft Insights Delivered
          </h2>
          <p className="text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
            Subscribe to our periodic technical bulletins covering Dynamics 365 AL developments, compliance standards (ZATCA / UAE), and Copilot AI automation.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 font-['Montserrat',sans-serif]">
            <Link
              href="/contact"
              className="bg-[#0042a5] hover:bg-[#003380] text-white px-8 py-3.5 rounded-none font-bold text-xs uppercase tracking-widest transition-all shadow-md inline-flex items-center gap-2"
            >
              <span>Subscribe to Insights</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
