import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound, redirect } from "next/navigation";
import {
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  MapPin,
  Building2,
  Clock,
  Sparkles,
  Layers,
  CheckCircle2,
  ShieldCheck,
  Cpu,
  Target,
  Smartphone,
  Workflow,
  Mail,
  FileCheck,
  Award,
  Zap,
  Tag,
  Briefcase,
  AlertTriangle
} from "lucide-react";

import { PROJECTS } from "@/data/projects";
import { getLiveProjects, getLiveProjectBySlug } from "@/lib/contentRepo";

export const dynamic = "force-dynamic";

interface ProjectDetailsPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const projects = await getLiveProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getLiveProjectBySlug(slug);

  if (!project) {
    return {
      title: "Case Study Not Found | MCT IT Solutions",
    };
  }

  return {
    title: `${project.name} | Case Study | MCT IT Solutions`,
    description: project.summary,
    alternates: {
      canonical: `/case-studies/${slug}`,
    },
    openGraph: {
      title: `${project.name} | Enterprise Case Study | MCT IT Solutions`,
      description: project.summary,
      url: `https://mctwebsite-theta.vercel.app/case-studies/${slug}`,
      siteName: "MCT IT Solutions",
      type: "article",
    },
  };
}

export default async function ProjectDetailsPage({ params }: ProjectDetailsPageProps) {
  const { slug } = await params;
  // Case Studies detail pages hidden for now
  if (slug) redirect("/");
  const project = await getLiveProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const allProjects = await getLiveProjects();
  const otherProjects = allProjects.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <div id="page" className="flex flex-col w-full bg-white text-slate-800 antialiased selection:bg-[#0042a5] selection:text-white font-['Source_Sans_3',sans-serif]">

      {/* ============================================================== */}
      {/* 1. HERO BANNER - PORTO STYLE                                   */}
      {/* ============================================================== */}
      <section className="relative w-full py-20 sm:py-24 lg:py-28 text-white overflow-hidden bg-[#0b1b3d] border-b-4 border-[#0042a5]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/bg-aboutus.png"
            alt={project.name}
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

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-300 mb-6 font-['Montserrat',sans-serif]">
            <Link href="/" className="hover:text-white transition-colors duration-200">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#f1c40f]" />
            <Link href="/about" className="hover:text-white transition-colors duration-200">
              About Us
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#f1c40f]" />
            <Link href="/case-studies" className="hover:text-white transition-colors duration-200">
              Case Studies
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#f1c40f]" />
            <span className="text-[#3482b9] truncate max-w-[200px] sm:max-w-none">
              {project.name}
            </span>
          </nav>

          <div className="max-w-4xl space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-none bg-white/10 border border-white/20 text-xs font-bold tracking-widest text-[#f1c40f] uppercase font-['Montserrat',sans-serif]">
              <Sparkles className="w-3.5 h-3.5 text-[#f1c40f]" />
              <span>{project.solutionCategory}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight uppercase font-['Montserrat',sans-serif]">
              {project.name}
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-slate-200 leading-relaxed max-w-3xl font-normal">
              {project.tagline}
            </p>
          </div>

          {/* Quick Meta Stats Ribbon */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-8 border-t border-white/15 font-['Montserrat',sans-serif]">
            <div className="p-3 bg-white/5 border border-white/10">
              <div className="text-[11px] text-slate-400 uppercase tracking-widest font-bold">Solution Domain</div>
              <div className="text-xs sm:text-sm font-bold uppercase text-white mt-1 flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-[#f1c40f] shrink-0" />
                <span className="truncate">{project.solutionCategory.split("•")[0].trim()}</span>
              </div>
            </div>

            <div className="p-3 bg-white/5 border border-white/10">
              <div className="text-[11px] text-slate-400 uppercase tracking-widest font-bold">Location &amp; Region</div>
              <div className="text-xs sm:text-sm font-bold uppercase text-white mt-1 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#f1c40f] shrink-0" />
                <span className="truncate">{project.location}</span>
              </div>
            </div>

            <div className="p-3 bg-white/5 border border-white/10">
              <div className="text-[11px] text-slate-400 uppercase tracking-widest font-bold">Engagement Duration</div>
              <div className="text-xs sm:text-sm font-bold uppercase text-white mt-1 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#f1c40f] shrink-0" />
                <span className="truncate">{project.duration}</span>
              </div>
            </div>

            <div className="p-3 bg-white/5 border border-white/10">
              <div className="text-[11px] text-slate-400 uppercase tracking-widest font-bold">Client Industry</div>
              <div className="text-xs sm:text-sm font-bold uppercase text-white mt-1 flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-[#f1c40f] shrink-0" />
                <span className="truncate">{project.client}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. MAIN CASE STUDY CONTENT                                     */}
      {/* ============================================================== */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            
            {/* Left Content Column (8 cols) */}
            <div className="lg:col-span-8 space-y-12">
              
              {/* Featured Project Image */}
              <div className="relative w-full h-80 sm:h-96 rounded-none overflow-hidden border border-slate-200 shadow-md bg-slate-900">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  priority
                  className="object-cover object-center"
                />
              </div>

              {/* Executive Summary */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-1 bg-[#f1c40f] inline-block" />
                  <h2 className="text-xl sm:text-2xl font-extrabold uppercase text-[#0b1b3d] font-['Montserrat',sans-serif]">
                    Executive Summary
                  </h2>
                </div>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {project.summary}
                </p>
                {project.overview && project.overview.length > 0 && (
                  <div className="space-y-3 pt-2">
                    {project.overview.map((para, pIdx) => (
                      <p key={pIdx} className="text-slate-600 text-sm sm:text-base leading-relaxed">
                        {para}
                      </p>
                    ))}
                  </div>
                )}
              </div>

              {/* The Challenges */}
              {project.businessChallenges && project.businessChallenges.length > 0 && (
                <div className="p-8 rounded-none bg-slate-50 border border-slate-200 space-y-4">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
                    <h3 className="text-lg font-bold uppercase text-[#0b1b3d] font-['Montserrat',sans-serif]">
                      The Business Challenges
                    </h3>
                  </div>
                  <div className="space-y-2.5">
                    {project.businessChallenges.map((challenge, cIdx) => (
                      <div key={cIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                        <span className="w-4 h-4 rounded-none bg-amber-100 text-amber-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">!</span>
                        <span>{challenge}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Solution Delivered */}
              {project.solutionDelivered && project.solutionDelivered.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-1 bg-[#f1c40f] inline-block" />
                    <h3 className="text-xl sm:text-2xl font-extrabold uppercase text-[#0b1b3d] font-['Montserrat',sans-serif]">
                      Solution Architecture &amp; Delivery
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {project.solutionDelivered.map((sol, sIdx) => (
                      <p key={sIdx} className="text-slate-600 text-sm sm:text-base leading-relaxed">
                        {sol}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {/* Capabilities & Features */}
              {project.capabilities && project.capabilities.length > 0 && (
                <div className="space-y-4">
                  <h4 className="text-base font-bold uppercase text-[#0b1b3d] font-['Montserrat',sans-serif]">
                    Key Functional Capabilities
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.capabilities.map((cap, idx) => (
                      <div key={idx} className="p-5 bg-white border border-slate-200 space-y-1.5">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#0042a5] shrink-0" />
                          <span className="text-xs font-bold uppercase text-[#0b1b3d] font-['Montserrat',sans-serif]">{cap.title}</span>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed pl-6">{cap.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Business Value & Measured Outcomes */}
              {project.businessValues && project.businessValues.length > 0 && (
                <div className="p-8 rounded-none bg-[#0b1b3d] text-white border-2 border-[#0042a5] space-y-6">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-[#f1c40f]" />
                    <h3 className="text-lg font-bold uppercase text-white font-['Montserrat',sans-serif]">
                      Measured Outcomes &amp; Business Value
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.businessValues.map((val, idx) => (
                      <div key={idx} className="p-4 bg-white/5 border border-white/10 flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm text-slate-200">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Right Sidebar Column (4 cols) */}
            <div className="lg:col-span-4 space-y-8">
              
              {/* Architecture Stack Box */}
              <div className="p-7 rounded-none bg-slate-50 border border-slate-200 space-y-5">
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#0b1b3d] font-['Montserrat',sans-serif] pb-3 border-b border-slate-200">
                  Technology Stack
                </h4>
                <div className="space-y-3">
                  {project.technologies.map((tech, idx) => (
                    <div key={idx} className="p-3 bg-white border border-slate-200">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#0042a5] font-['Montserrat',sans-serif]">{tech.name}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{tech.purpose}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Project Tags */}
              <div className="p-7 rounded-none bg-slate-50 border border-slate-200 space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#0b1b3d] font-['Montserrat',sans-serif] pb-3 border-b border-slate-200">
                  Solution Tags
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-none bg-white border border-slate-200 text-[11px] font-medium text-slate-600"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Contact / Consultation Box */}
              <div className="p-8 rounded-none bg-[#0b1b3d] text-white border-2 border-[#0042a5] space-y-4 text-center">
                <h4 className="text-lg font-bold uppercase text-white font-['Montserrat',sans-serif]">
                  Need a Similar Solution?
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Connect with our solution architects to evaluate feasibility, fit-gap scope, and roadmap options.
                </p>
                <div className="pt-2 font-['Montserrat',sans-serif]">
                  <Link
                    href={`/contact?service=${encodeURIComponent(project.solutionCategory)}`}
                    className="w-full py-3 px-5 rounded-none bg-[#0042a5] hover:bg-[#003380] text-white font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow"
                  >
                    <span>Request Discovery Call</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. OTHER CASE STUDIES                                          */}
      {/* ============================================================== */}
      {otherProjects.length > 0 && (
        <section className="py-20 sm:py-24 bg-[#f8fafc] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 font-['Montserrat',sans-serif]">
                  MORE EVIDENCE
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-[#0b1b3d] font-['Montserrat',sans-serif] mt-1">
                  Explore Other Case Studies
                </h2>
              </div>
              <Link
                href="/case-studies"
                className="text-xs font-bold text-[#0042a5] hover:text-[#003380] uppercase tracking-widest inline-flex items-center gap-1 font-['Montserrat',sans-serif]"
              >
                <span>View All Case Studies</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {otherProjects.map((p) => (
                <article
                  key={p.slug}
                  className="bg-white rounded-none border border-slate-200 hover:border-[#0042a5] shadow-sm hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] transition-all duration-300 p-8 flex flex-col justify-between space-y-6 group"
                >
                  <div className="space-y-4">
                    <span className="px-3 py-1 rounded-none text-[10px] font-bold uppercase tracking-widest bg-[#0042a5] text-white font-['Montserrat',sans-serif]">
                      {p.solutionCategory.split("•")[0].trim()}
                    </span>

                    <h3 className="text-xl font-bold uppercase text-[#0b1b3d] group-hover:text-[#0042a5] transition-colors font-['Montserrat',sans-serif]">
                      <Link href={`/case-studies/${p.slug}`}>
                        {p.name}
                      </Link>
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {p.tagline}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between font-['Montserrat',sans-serif]">
                    <span className="text-xs text-slate-500 font-medium">{p.location}</span>
                    <Link
                      href={`/case-studies/${p.slug}`}
                      className="text-xs font-bold text-[#0042a5] hover:text-[#003380] uppercase tracking-wider inline-flex items-center gap-1"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

    </div>
  );
}
