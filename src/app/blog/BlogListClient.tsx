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
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Mail
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { BlogPost } from "@/data/blogs";
import { trackEvent } from "@/lib/analytics";

interface BlogListClientProps {
  initialBlogs: BlogPost[];
}

export default function BlogListClient({ initialBlogs }: BlogListClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [visibleBlogCount, setVisibleBlogCount] = useState(3);
  const [subName, setSubName] = useState("");
  const [subEmail, setSubEmail] = useState("");
  const [subHoneypot, setSubHoneypot] = useState("");
  const [submittingSub, setSubmittingSub] = useState(false);
  const [subStatus, setSubStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubStatus(null);
    if (!subEmail.trim()) {
      setSubStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }
    setSubmittingSub(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: subEmail.trim(),
          name: subName.trim(),
          source: "blog",
          honeypot: subHoneypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Subscription failed");
      trackEvent("newsletter_signup", { source: "blog" });
      setSubStatus({ type: "success", text: data.message || "Subscribed! Check your inbox for confirmation." });
      setSubEmail("");
      setSubName("");
    } catch (err: any) {
      setSubStatus({ type: "error", text: err.message || "Could not subscribe right now." });
    } finally {
      setSubmittingSub(false);
    }
  };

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
  const gridBlogs = filteredBlogs.length > 0
    ? (searchQuery ? filteredBlogs.slice(0, visibleBlogCount) : filteredBlogs.slice(1, visibleBlogCount))
    : [];
  const hasMoreBlogs = filteredBlogs.length > visibleBlogCount;

  return (
    <div id="page" className="flex flex-col w-full bg-white text-slate-800 antialiased selection:bg-[#3482b9] selection:text-white font-['Source_Sans_3',sans-serif]">

      {/* ============================================================== */}
      {/* 1. HERO BANNER - PORTO STYLE                                   */}
      {/* ============================================================== */}
      <section className="relative w-full py-16 sm:py-20 lg:py-24 text-white overflow-hidden bg-[#0b1b3d] border-b-4 border-[#3482b9]">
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
            <ChevronRight className="w-3.5 h-3.5 text-[#f0624a]" />
            <span className="text-[#3482b9]">Blog &amp; Knowledge Base</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-none bg-white/10 border border-white/20 text-xs font-bold tracking-widest text-white uppercase mb-4 font-['Montserrat',sans-serif]">
            <span className="w-2 h-2 rounded-none bg-[#f0624a]" />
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
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleBlogCount(3);
                }}
                placeholder="Search articles by topic, keyword, or technology..."
                className="w-full pl-12 pr-4 py-3.5 rounded-none bg-white text-slate-900 placeholder-slate-400 text-xs font-medium border border-slate-200 shadow-md focus:outline-none focus:border-[#3482b9]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 text-xs font-bold uppercase text-slate-400 hover:text-[#3482b9]"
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
                <Filter className="w-3.5 h-3.5 text-[#3482b9]" />
                Filter:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setVisibleBlogCount(3);
                  }}
                  className={`px-4 py-2 rounded-none text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer border ${
                    selectedCategory.toLowerCase() === cat.toLowerCase()
                      ? "bg-[#3482b9] border-[#3482b9] text-white shadow-sm"
                      : "bg-white text-slate-700 hover:text-[#3482b9] hover:border-[#3482b9] border-slate-200"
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
      {/* 3. FEATURED POST HERO: Responsive Porto Card                    */}
      {/* ============================================================== */}
      {!searchQuery && featuredBlog && (
        <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-none overflow-hidden bg-[#0b1b3d] text-white shadow-2xl border border-slate-700 group">
              <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[440px]">
                
                {/* Left: Featured Content */}
                <div className="lg:col-span-7 xl:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6 z-10 bg-[#0b1b3d]">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-none bg-[#3482b9] text-white text-[11px] font-black uppercase tracking-wider font-['Montserrat',sans-serif]">
                        <TrendingUp className="w-3 h-3 text-[#f0624a]" />
                        Featured Guide
                      </span>
                      <span className="px-2.5 py-1 rounded-none bg-white/10 border border-white/15 text-[11px] text-sky-200 font-bold uppercase tracking-wider font-['Montserrat',sans-serif]">
                        {featuredBlog.category}
                      </span>
                    </div>

                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-snug uppercase tracking-tight group-hover:text-sky-300 transition-colors font-['Montserrat',sans-serif]">
                      <Link href={`/blog/${featuredBlog.slug}`}>
                        {featuredBlog.title}
                      </Link>
                    </h2>

                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed line-clamp-3 font-normal font-['Source_Sans_3',sans-serif]">
                      {featuredBlog.summary}
                    </p>
                  </div>

                  <div className="space-y-4 pt-2 border-t border-white/10 font-['Montserrat',sans-serif]">
                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 font-bold uppercase tracking-wider">
                      <span className="flex items-center gap-1.5 text-sky-300">
                        <Calendar className="w-3.5 h-3.5 text-[#3482b9]" />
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

                    <div>
                      <Link
                        href={`/blog/${featuredBlog.slug}`}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-none bg-[#3482b9] hover:bg-[#1f6595] text-white text-xs font-bold uppercase tracking-widest transition-all shadow-md hover:scale-105"
                      >
                        <span>Read Full Guide</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Right: Featured Illustration Graphic */}
                <div className="lg:col-span-5 xl:col-span-5 relative w-full min-h-[300px] sm:min-h-[380px] lg:min-h-full bg-gradient-to-br from-slate-100 to-sky-50 overflow-hidden border-t lg:border-t-0 lg:border-l border-white/10 flex items-center justify-center p-4 sm:p-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/crm-illustration.jpg"
                    alt={featuredBlog.title}
                    className="w-full h-full max-h-[380px] object-contain object-center group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================== */}
      {/* 4. ARTICLES GRID: Porto Edge-to-Edge Hover Reveal Cards        */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-20 bg-[#f8fafc] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-6 h-1 bg-[#3482b9] inline-block" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-slate-500 font-['Montserrat',sans-serif]">
                  ALL PUBLICATIONS
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0b1b3d] tracking-tight uppercase leading-tight font-['Montserrat',sans-serif]">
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
                className="px-6 py-2.5 rounded-none bg-[#3482b9] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1f6595] transition-colors font-['Montserrat',sans-serif]"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {gridBlogs.map((post) => (
                <article
                  key={post.slug}
                  className="bg-white rounded-none overflow-hidden border border-slate-200 shadow-sm hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] hover:border-[#3482b9] transition-all duration-300 flex flex-col justify-between group h-full"
                >
                  <div>
                    {/* Featured Thumbnail */}
                    <Link
                      href={`/blog/${post.slug}`}
                      className="relative block w-full aspect-[16/10] overflow-hidden bg-slate-900 border-b border-slate-200"
                    >
                      {post.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-400 font-bold uppercase text-xs">
                          MCT Blog
                        </div>
                      )}

                      {/* Top Category Badge */}
                      {post.category && (
                        <div className="absolute top-3 left-3">
                          <span className="px-3 py-1 rounded-none bg-[#0b1b3d]/90 backdrop-blur-md border border-white/20 text-[10px] font-bold uppercase tracking-widest text-white shadow-md font-['Montserrat',sans-serif]">
                            {post.category}
                          </span>
                        </div>
                      )}
                    </Link>

                    {/* Content Body */}
                    <div className="p-6 sm:p-7 space-y-3">
                      {/* Date & Author */}
                      <div className="flex items-center gap-2 text-[11px] text-slate-400 font-bold uppercase tracking-wider font-['Montserrat',sans-serif]">
                        <span className="text-[#3482b9]">
                          {post.date}
                        </span>
                        <span>•</span>
                        <span>By {post.author}</span>
                      </div>

                      {/* Title */}
                      <h3 className="text-base sm:text-lg font-bold text-[#0b1b3d] group-hover:text-[#3482b9] transition-colors leading-snug line-clamp-2 uppercase tracking-tight font-['Montserrat',sans-serif]">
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
                  <div className="px-6 sm:px-7 pb-6 pt-2 font-['Montserrat',sans-serif] border-t border-slate-100">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-xs font-bold text-[#3482b9] group-hover:text-[#1f6595] uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          {hasMoreBlogs && (
            <div className="text-center mt-10">
              <button
                type="button"
                onClick={() => setVisibleBlogCount((count) => count + 3)}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#3482b9] hover:bg-[#1f6595] text-white text-xs font-bold uppercase tracking-widest transition-colors shadow-md"
              >
                <span>Load More Blog Posts</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </section>

      {/* ============================================================== */}
      {/* 5. NEWSLETTER / BOTTOM CTA                                     */}
      {/* ============================================================== */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto p-8 sm:p-12 rounded-none bg-[#0b1b3d] text-white text-center space-y-6 shadow-xl border-2 border-[#3482b9]">
          <span className="text-xs font-bold uppercase tracking-widest text-[#f0624a] font-['Montserrat',sans-serif]">
            Stay Informed
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-white tracking-tight font-['Montserrat',sans-serif]">
            Get Enterprise Microsoft Insights Delivered
          </h2>
          <p className="text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
            Subscribe to our periodic technical bulletins covering Dynamics 365 AL developments, compliance standards (ZATCA / UAE), and Copilot AI automation.
          </p>

          <form onSubmit={handleSubscribe} className="max-w-xl mx-auto pt-2 space-y-3 text-left">
            <input
              type="text"
              name="website"
              value={subHoneypot}
              onChange={(e) => setSubHoneypot(e.target.value)}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            {subStatus && (
              <div
                className={`p-3.5 rounded-none text-xs sm:text-sm flex items-center gap-2 font-medium ${
                  subStatus.type === "success"
                    ? "bg-emerald-950/80 text-emerald-200 border border-emerald-500/60"
                    : "bg-red-950/80 text-red-200 border border-red-500/60"
                }`}
              >
                {subStatus.type === "success" ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                )}
                <span>{subStatus.text}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
              <input
                type="text"
                placeholder="Your Name (optional)"
                value={subName}
                onChange={(e) => setSubName(e.target.value)}
                className="sm:col-span-4 px-4 py-3.5 rounded-none bg-white/10 border border-slate-600 text-white placeholder:text-slate-400 text-sm focus:outline-none focus:border-[#3482b9]"
              />
              <div className="sm:col-span-5 relative">
                <input
                  type="email"
                  required
                  placeholder="Enter your business email *"
                  value={subEmail}
                  onChange={(e) => setSubEmail(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-none bg-white text-slate-900 placeholder:text-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-[#3482b9] pr-9"
                />
                <Mail className="w-4 h-4 text-slate-400 absolute right-3 top-4" />
              </div>
              <button
                type="submit"
                disabled={submittingSub}
                className="sm:col-span-3 bg-[#3482b9] hover:bg-[#1f6595] text-white px-5 py-3.5 rounded-none font-bold text-xs uppercase tracking-widest transition-all shadow-md inline-flex items-center justify-center gap-2 font-['Montserrat',sans-serif] cursor-pointer disabled:opacity-60"
              >
                {submittingSub ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <span>Subscribe</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
            <p className="text-[11px] text-slate-400 text-center">
              Zero spam. Enterprise Microsoft insights only — unsubscribe anytime.
            </p>
          </form>
        </div>
      </section>

    </div>
  );
}
