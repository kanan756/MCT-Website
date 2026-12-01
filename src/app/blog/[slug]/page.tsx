import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getLiveBlogs, getLiveBlogBySlug, getLiveComments } from "@/lib/contentRepo";
import {
  ChevronRight,
  MessageSquare,
  Share2,
  Calendar,
  User,
  Heart,
  ChevronLeft,
  MapPin,
  Phone,
  Mail,
  Globe,
  Clock,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  ArrowUpRight
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import BlogArticleContent from "@/components/BlogArticleContent";
import BlogCommentForm from "./BlogCommentForm";
import SocialShare from "./SocialShare";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const blogs = await getLiveBlogs();
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getLiveBlogBySlug(slug);
  if (!post) return { title: "Blog Not Found | MCT IT Solutions" };

  return {
    title: `${post.title} | MCT IT Solutions`,
    description: post.summary || post.title,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: `${post.title} | MCT IT Solutions`,
      description: post.summary || post.title,
      url: `https://www.miracle-cloudtechnology.com/blog/${slug}`,
      siteName: "MCT IT Solutions",
      type: "article",
    },
  };
}

export default async function BlogPostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, allBlogs, postComments, allComments] = await Promise.all([
    getLiveBlogBySlug(slug),
    getLiveBlogs(),
    getLiveComments(slug),
    getLiveComments(),
  ]);

  if (!post) {
    notFound();
  }

  const recentComments = allComments.slice(0, 3);

  // Previous and Next Post navigation
  const currentIndex = allBlogs.findIndex((b) => b.slug === slug);
  const prevPost = currentIndex > 0 ? allBlogs[currentIndex - 1] : null;
  const nextPost = currentIndex < allBlogs.length - 1 ? allBlogs[currentIndex + 1] : null;

  const recentPosts = allBlogs.filter((b) => b.published !== false && b.slug !== slug).slice(0, 5);

  // Group Categories with count
  const categoriesMap = new Map<string, number>();
  allBlogs.forEach((b) => {
    if (b.category) {
      categoriesMap.set(b.category, (categoriesMap.get(b.category) || 0) + 1);
    }
  });

  // Filter related articles (same category or recent other posts)
  const relatedArticles = allBlogs
    .filter((b) => b.published !== false && b.slug !== slug)
    .sort((a, b) => {
      // Prioritize same category
      if (a.category === post.category && b.category !== post.category) return -1;
      if (b.category === post.category && a.category !== post.category) return 1;
      return 0;
    })
    .slice(0, 3);

  return (
    <div id="page" className="flex flex-col w-full bg-[#fbfcfd] text-slate-800 antialiased selection:bg-[#3482b9] selection:text-white">
      {/* Structured Article Schema for Google Rich Results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.summary || post.title,
            image: post.image ? [post.image] : ["https://www.miracle-cloudtechnology.com/mctlogo.png"],
            datePublished: post.date || undefined,
            author: {
              "@type": "Person",
              name: post.author || "MCT IT Solutions Team",
            },
            publisher: {
              "@type": "Organization",
              name: "MCT IT Solutions (P) Ltd.",
              url: "https://www.miracle-cloudtechnology.com",
              logo: {
                "@type": "ImageObject",
                url: "https://www.miracle-cloudtechnology.com/mctlogo.png",
              },
            },
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `https://www.miracle-cloudtechnology.com/blog/${slug}`,
            },
          }),
        }}
      />

      {/* ============================================================== */}
      {/* 1. HERO BANNER: Aligned with mctwebsite-theta.vercel.app Theme */}
      {/* ============================================================== */}
      <section className="relative w-full py-20 sm:py-24 text-white overflow-hidden border-b-4 border-[#3482b9]">
        {/* Background Image with Dark Professional Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/bg-aboutus.png"
            alt="MCT IT Solutions Knowledge & Insights"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b1b3d]/95 via-[#0b1b3d]/90 to-[#0b1b3d]/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1b3d]/95 via-transparent to-[#0b1b3d]/45" />
        </div>

        {/* Ambient Brand Glows */}
        <div className="absolute top-1/4 right-1/4 w-[450px] h-[450px] bg-[#3482b9]/25 rounded-full blur-[140px] pointer-events-none z-0" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none z-0" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center justify-center flex-wrap gap-2 text-xs sm:text-sm font-semibold text-slate-300 mb-6 tracking-wide">
            <Link href="/" className="hover:text-white transition-colors duration-200">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#3482b9]" />
            <Link href="/blog" className="hover:text-white transition-colors duration-200">
              Blog
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#3482b9]" />
            <span className="text-[#3482b9] font-bold line-clamp-1 max-w-xs sm:max-w-md">
              {post.category || "Article"}
            </span>
          </nav>

          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-none bg-white/10 border border-[#3482b9]/40 text-xs sm:text-sm font-bold tracking-wider text-slate-100 uppercase mb-4 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-[#3482b9]" />
            <span>MCT Thought Leadership &amp; Engineering</span>
          </div>

          {/* Hero Category & Reading Time */}
          <div className="flex items-center justify-center gap-3 text-xs sm:text-sm text-sky-300 font-semibold mb-3">
            <span>{post.category}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime || "5 min read"}
            </span>
          </div>

          {/* Main Title in Hero */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight max-w-5xl mx-auto uppercase">
            {post.title}
          </h1>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. MAIN POST CONTENT & SIDEBAR CONTAINER                       */}
      {/* ============================================================== */}
      <section className="py-14 sm:py-18 bg-white">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">

            {/* ═══════════════════════════════════════════════════════════ */}
            {/* LEFT COLUMN: ARTICLE CONTENT (9 Cols)                      */}
            {/* ═══════════════════════════════════════════════════════════ */}
            <article className="lg:col-span-9 space-y-8">

              {/* 1. Featured Image with Dots decoration on top-left */}
              <ScrollReveal direction="up" duration={700}>
                <div className="relative">
                  {/* Top-left dotted line decorative element */}
                  <div className="text-[#3482b9] text-xs tracking-[5px] mb-2 font-mono select-none font-bold">
                    ••••••
                  </div>

                  {post.image ? (
                    <div className="w-full overflow-hidden rounded-none bg-slate-100 shadow-xl border border-slate-200">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-auto object-cover max-h-[580px]"
                      />
                    </div>
                  ) : null}
                </div>
              </ScrollReveal>

              {/* 2. Meta Bar matching exact screenshot styling */}
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-[13px] text-slate-500 pt-2 pb-4 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <span>
                    By{" "}
                    <span className="text-[#3482b9] hover:underline cursor-pointer font-bold">
                      {post.author || "admin"}
                    </span>
                  </span>
                  <span>|</span>
                  {post.category && (
                    <>
                      <span className="text-[#3482b9] hover:underline cursor-pointer font-bold">
                        {post.category}
                      </span>
                      <span>|</span>
                    </>
                  )}
                  <span className="font-medium text-slate-600">{post.date}</span>
                </div>

                {/* Right icons: Comments & Navigation arrows */}
                <div className="flex items-center gap-4 text-slate-500">
                  <a href="#comments" className="flex items-center gap-1 hover:text-[#3482b9] transition-colors">
                    <MessageSquare className="w-3.5 h-3.5" /> {postComments.length}
                  </a>
                  <span className="flex items-center gap-1.5 pl-2 border-l border-slate-200">
                    {prevPost && (
                      <Link href={`/blog/${prevPost.slug}`} title="Previous post" className="hover:text-[#3482b9] p-1 rounded-none hover:bg-slate-100 transition-colors">
                        <ChevronLeft className="w-4 h-4" />
                      </Link>
                    )}
                    {nextPost && (
                      <Link href={`/blog/${nextPost.slug}`} title="Next post" className="hover:text-[#3482b9] p-1 rounded-none hover:bg-slate-100 transition-colors">
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    )}
                  </span>
                </div>
              </div>

              {/* 3. Main Title in Large Bold Typography */}
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight leading-[1.25]">
                {post.title}
              </h2>

              {/* Summary Lead Callout */}
              {post.summary && (
                <div className="p-5 sm:p-6 bg-[#f8fafc] border-l-4 border-[#3482b9] text-slate-700 text-sm sm:text-base leading-relaxed font-medium">
                  {post.summary}
                </div>
              )}

              {/* 4. Dynamic Article Body Content */}
              <BlogArticleContent content={post.content} summary={post.summary} />

              {/* ── 5. DYNAMIC ENTERPRISE CTA BANNER ── */}
              <ScrollReveal direction="up" duration={700}>
                <div className="relative w-full rounded-none overflow-hidden bg-gradient-to-r from-[#0b1b3d] via-[#152e5d] to-[#0b1b3d] text-white p-8 sm:p-12 my-10 shadow-2xl border border-slate-700">
                  <div className="absolute top-0 right-0 w-80 h-80 bg-[#3482b9]/20 rounded-full blur-3xl pointer-events-none" />

                  <div className="relative z-10 space-y-4">
                    <span className="inline-block px-3.5 py-1 rounded-none text-xs font-black tracking-wider uppercase bg-[#3482b9]/30 text-sky-300 border border-sky-400/20 mb-2">
                      {post.category || "Enterprise Architecture"}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-wider">
                      Ready to Implement This in Your Organization?
                    </h3>
                    <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-3xl">
                      Partner with MCT IT Solutions to architect, customize, and deploy enterprise Microsoft Dynamics 365, Business Central, Power Platform, and AI workflows tailored to your operations.
                    </p>
                    <div className="pt-2 flex flex-wrap gap-3">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-none bg-[#3482b9] hover:bg-[#1f6595] text-white text-xs sm:text-sm font-black uppercase tracking-wider transition-all duration-300 shadow-lg"
                      >
                        <span>Talk to Our Experts</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href="/contact?type=poc"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-none bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-black uppercase tracking-wider transition-all duration-300"
                      >
                        <span>Request 5-Day POC</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* ── Social Sharing Section ── */}
              <ScrollReveal direction="up" duration={700}>
                <SocialShare
                  title={post.title}
                  url={`https://www.miracle-cloudtechnology.com/blog/${slug}`}
                  summary={post.summary || post.title}
                />
              </ScrollReveal>

              {/* ── 6. LEAVE A COMMENT SECTION (Interactive form with Google Sheets sync) ── */}
              <div id="comments" className="scroll-mt-24">
                <ScrollReveal direction="up" duration={700}>
                  <BlogCommentForm postSlug={slug} />
                </ScrollReveal>
              </div>

            </article>

            {/* ═══════════════════════════════════════════════════════════ */}
            {/* RIGHT COLUMN: SIDEBAR (3 Cols) matching reference screenshot*/}
            {/* ═══════════════════════════════════════════════════════════ */}
            <aside className="lg:col-span-3 space-y-10">

              {/* 1. RECENT POSTS (Plain text list) */}
              <ScrollReveal direction="left" duration={600}>
                <div className="space-y-4 p-6 rounded-none bg-[#f8fafc] border border-slate-200/80 shadow-sm">
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-2">
                    RECENT POSTS
                  </h3>
                  <ul className="space-y-3.5 text-xs text-slate-600 leading-snug">
                    {recentPosts.map((b) => (
                      <li key={b.slug} className="hover:text-[#3482b9] transition-colors">
                        <Link href={`/blog/${b.slug}`} className="line-clamp-2">
                          {b.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>

              {/* 2. RECENT COMMENTS */}
              <div className="space-y-3 p-6 rounded-none bg-[#f8fafc] border border-slate-200/80 shadow-sm">
                <div className="flex items-center gap-1.5 border-b border-slate-200 pb-2">
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                    RECENT COMMENTS
                  </h3>
                  <span className="w-1.5 h-1.5 bg-[#f0624a] rounded-none" />
                </div>
                {recentComments.length > 0 ? (
                  <ul className="space-y-3 text-xs text-slate-600">
                    {recentComments.map((c) => (
                      <li key={c.id} className="border-b border-slate-200/70 pb-2.5 last:border-0 last:pb-0">
                        <Link href={`/blog/${c.slug}#comments`} className="block group">
                          <span className="font-bold text-[#0b1b3d] group-hover:text-[#3482b9] transition-colors">
                            {c.name}
                          </span>
                          <p className="text-slate-500 line-clamp-2 mt-0.5 leading-relaxed">
                            &ldquo;{c.message}&rdquo;
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-slate-400 italic">No comments to show.</p>
                )}
              </div>

              {/* 3. CATEGORIES with coral accent indicator */}
              <ScrollReveal direction="left" duration={600} delay={100}>
                <div className="space-y-4 p-6 rounded-none bg-[#f8fafc] border border-slate-200/80 shadow-sm">
                  <div className="flex items-center gap-1.5 border-b border-slate-200 pb-2">
                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                      CATEGORIES
                    </h3>
                    <span className="w-1.5 h-1.5 bg-[#f0624a] rounded-none" />
                  </div>

                  <div className="space-y-2">
                    {Array.from(categoriesMap.entries()).map(([cat]) => (
                      <Link
                        key={cat}
                        href="/blog"
                        className="block p-3 rounded-none bg-white border border-slate-200 text-xs font-bold uppercase text-slate-800 hover:border-[#3482b9] hover:text-[#3482b9] transition-colors shadow-xs"
                      >
                        {cat}
                      </Link>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* 4. RECENT POSTS WITH THUMBNAILS (with coral accent indicator) */}
              <ScrollReveal direction="left" duration={600} delay={200}>
                <div className="space-y-4 p-6 rounded-none bg-[#f8fafc] border border-slate-200/80 shadow-sm">
                  <div className="flex items-center gap-1.5 border-b border-slate-200 pb-2">
                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                      RECENT POSTS
                    </h3>
                    <span className="w-1.5 h-1.5 bg-[#f0624a] rounded-none" />
                  </div>

                  <div className="space-y-4">
                    {recentPosts.slice(0, 3).map((b) => (
                      <div key={b.slug} className="flex items-center gap-3 group">
                        <Link
                          href={`/blog/${b.slug}`}
                          className="w-14 h-14 rounded-none overflow-hidden flex-shrink-0 bg-slate-100 border border-slate-200 block"
                        >
                          {b.image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={b.image}
                              alt={b.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                          ) : null}
                        </Link>
                        <div className="flex-1 min-w-0">
                          <Link
                            href={`/blog/${b.slug}`}
                            className="text-xs font-bold text-slate-800 group-hover:text-[#3482b9] line-clamp-2 transition-colors leading-snug block"
                          >
                            {b.title}
                          </Link>
                          <span className="text-[11px] text-[#3482b9] mt-0.5 block font-semibold">
                            {b.date}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* 5. CONTACT WIDGET (with coral accent indicator) */}
              <ScrollReveal direction="left" duration={600} delay={300}>
                <div className="space-y-4 p-6 rounded-none bg-[#f8fafc] border border-slate-200/80 shadow-sm">
                  <div className="flex items-center gap-1.5 border-b border-slate-200 pb-2">
                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                      CONTACT
                    </h3>
                    <span className="w-1.5 h-1.5 bg-[#f0624a] rounded-none" />
                  </div>

                  <div className="space-y-3.5 text-xs text-slate-600 leading-relaxed">
                    <div>
                      <span className="font-bold text-slate-900 block mb-0.5">Address:</span>
                      <span>306-307 Radhe Kishan Arista, Maninagar, Ahmedabad (Gujarat, India)</span>
                    </div>

                    <div>
                      <span className="font-bold text-slate-900 mr-1.5">Phone:</span>
                      <a href="tel:+919510879991" className="text-[#3482b9] hover:underline font-semibold">
                        +91 9510879991
                      </a>
                    </div>

                    <div>
                      <span className="font-bold text-slate-900 mr-1.5">Email:</span>
                      <a href="mailto:mct@miraclecloud-technology.com" className="text-[#3482b9] hover:underline font-semibold">
                        mct@miraclecloud-technology.com
                      </a>
                    </div>

                    <div>
                      <span className="font-bold text-slate-900 mr-1.5">Website:</span>
                      <a href="https://www.miracle-cloudtechnology.com" target="_blank" rel="noreferrer" className="text-[#3482b9] hover:underline font-semibold">
                        www.miracle-cloudtechnology.com
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

            </aside>

          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2.5 RELATED ARTICLES SECTION (Point 7 Requirement)            */}
      {/* ============================================================== */}
      {relatedArticles.length > 0 && (
        <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-sky-50 border border-[#3482b9]/25 text-[#3482b9] text-[11px] font-bold uppercase tracking-wider mb-2 font-['Montserrat',sans-serif]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Further Reading</span>
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase tracking-tight font-['Montserrat',sans-serif]">
                  Related Articles
                </h3>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#3482b9] hover:text-[#1f6595] uppercase tracking-wider font-['Montserrat',sans-serif]"
              >
                <span>Explore All Insights</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedArticles.map((item) => (
                <article
                  key={item.slug}
                  className="group bg-white rounded-none border border-slate-200/90 hover:border-[#3482b9] overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div>
                    {/* 16:9 Thumbnail image container */}
                    <div className="relative aspect-[16/9] w-full bg-slate-100 overflow-hidden">
                      <Image
                        src={item.image || "/blog-business-central.jpg"}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {item.category && (
                        <div className="absolute top-3 left-3 bg-[#0b1b3d]/90 backdrop-blur-md px-3 py-1 rounded-none text-[10px] font-bold text-white uppercase tracking-wider font-['Montserrat',sans-serif]">
                          {item.category}
                        </div>
                      )}
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 font-mono">
                        <Calendar className="w-3.5 h-3.5 text-[#3482b9]" />
                        <span>{item.date || "2026"}</span>
                        {item.readTime && (
                          <>
                            <span>•</span>
                            <span>{item.readTime}</span>
                          </>
                        )}
                      </div>

                      <h4 className="text-base sm:text-lg font-black text-slate-900 group-hover:text-[#3482b9] transition-colors leading-snug line-clamp-2 font-['Montserrat',sans-serif]">
                        <Link href={`/blog/${item.slug}`}>
                          {item.title}
                        </Link>
                      </h4>

                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 font-['Source_Sans_3',sans-serif]">
                        {item.summary || ""}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2">
                    <Link
                      href={`/blog/${item.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#3482b9] group-hover:text-[#1f6595] font-['Montserrat',sans-serif]"
                    >
                      <span>Read Article</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================== */}
      {/* 3. CTA DEMO BANNER: Matching Homepage & About footer CTA        */}
      {/* ============================================================== */}
      <section className="py-16 bg-gradient-to-r from-[#0b1b3d] via-[#11254e] to-[#0b1b3d] text-white border-t-4 border-[#3482b9] relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 space-y-4">
          <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
            Elevate Your Enterprise Operations With MCT
          </h3>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Get in touch with our Dynamics 365, ERP, and AI experts for a free consultation or custom demo.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#3482b9] hover:bg-[#1f6595] text-white font-black text-xs uppercase tracking-wider transition-all duration-300 shadow-xl shadow-[#3482b9]/30 hover:scale-105"
            >
              <span>Contact Us Today</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
