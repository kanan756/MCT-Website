import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Factory,
  Landmark,
  Building,
  Truck,
  HeartPulse,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ChevronRight,
  ExternalLink,
  Layers,
  Cpu
} from "lucide-react";
import { INDUSTRIES_DATA, Industry } from "@/data/industries";

export const metadata: Metadata = {
  title: "Industry Solutions & Sector Frameworks | MCT IT Solutions",
  description:
    "Tailored Microsoft Dynamics 365, Business Central, and Power Platform solutions built for Manufacturing, Financial Services, Public Sector, Retail & Logistics, and Healthcare.",
  alternates: {
    canonical: "/industries",
  },
  openGraph: {
    title: "Industry Solutions & Sector Frameworks | MCT IT Solutions",
    description:
      "Tailored Microsoft Dynamics 365, Business Central, and Power Platform solutions built for Manufacturing, Financial Services, Public Sector, Retail & Logistics, and Healthcare.",
    url: "https://www.miracle-cloudtechnology.com/industries",
    siteName: "MCT IT Solutions",
    locale: "en_US",
    type: "website",
  },
};

const iconMap = {
  Factory,
  Landmark,
  Building,
  Truck,
  HeartPulse
};

export default function IndustriesOverviewPage() {
  return (
    <div id="page" className="flex flex-col w-full bg-white text-slate-800 antialiased selection:bg-[#0042a5] selection:text-white font-['Source_Sans_3',sans-serif]">
      {/* 1. HERO BANNER - PORTO STYLE */}
      <section className="relative w-full py-20 sm:py-24 lg:py-28 text-white overflow-hidden bg-[#0b1b3d] border-b-4 border-[#0042a5]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/bg-aboutus.png"
            alt="Industry Solutions Background"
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
          <nav aria-label="Breadcrumb" className="flex items-center justify-center flex-wrap gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-300 mb-6 font-['Montserrat',sans-serif]">
            <Link href="/" className="hover:text-white transition-colors duration-200">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#f1c40f]" />
            <span className="text-[#3482b9]">Industries</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-none bg-white/10 border border-white/20 text-xs font-bold tracking-widest text-[#f1c40f] uppercase mb-4 font-['Montserrat',sans-serif]">
            <Sparkles className="w-3.5 h-3.5 text-[#f1c40f]" />
            <span>Approved Vertical Blueprints</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight max-w-4xl mx-auto mb-5 uppercase font-['Montserrat',sans-serif]">
            Specialized Solutions for{" "}
            <span className="text-[#3482b9]">
              High-Value Sectors
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-200 max-w-3xl mx-auto font-normal leading-relaxed">
            Off-the-shelf business systems rarely resolve sector-specific nuances. We architect Microsoft Dynamics 365, Business Central, and Power Platform ecosystems configured precisely for your industry bottlenecks.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-8 font-['Montserrat',sans-serif]">
            <Link
              href="/contact?type=industry-consultation"
              className="bg-[#0042a5] hover:bg-[#003380] text-white px-8 py-3.5 rounded-none font-bold text-xs tracking-widest uppercase transition-all shadow-md inline-flex items-center gap-2"
            >
              <span>Request Sector Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#industries-grid"
              className="px-8 py-3.5 rounded-none font-bold text-xs tracking-widest uppercase bg-transparent hover:bg-white/10 text-white border border-white/30 transition-all"
            >
              Explore 5 Sectors
            </a>
          </div>
        </div>
      </section>

      {/* 2. SECTORS OVERVIEW GRID - PORTO SQUARE CARDS */}
      <section id="industries-grid" className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 font-['Montserrat',sans-serif]">
              TARGET ENTERPRISE VERTICALS
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0b1b3d] tracking-tight uppercase font-['Montserrat',sans-serif]">
              Engineered to Overcome Critical Bottlenecks
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Explore our structured vertical frameworks linking Common Bottlenecks &rarr; MCT Dynamics 365 Solutions &rarr; Applicable Tech &rarr; Relevant Case Studies.
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-none bg-slate-50 text-slate-600 text-xs font-semibold border border-slate-200">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0042a5]" />
                <span>All benchmarks &amp; architectures verified against active Microsoft Dynamics 365 deployments</span>
              </span>
            </div>
          </div>

          <div className="space-y-16">
            {INDUSTRIES_DATA.map((ind, index) => {
              const Icon = iconMap[ind.iconName] || Factory;
              return (
                <div
                  key={ind.slug}
                  id={ind.slug}
                  className="scroll-mt-28 bg-white rounded-none border border-slate-200 shadow-sm hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] hover:border-[#0042a5] transition-all duration-300 overflow-hidden"
                >
                  {/* Industry Card Header Banner */}
                  <div className="bg-[#0b1b3d] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-700">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-none bg-white/10 text-[#f1c40f] flex items-center justify-center shrink-0 border border-white/20">
                        <Icon className="w-7 h-7 sm:w-8 sm:h-8" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="px-3 py-0.5 rounded-none text-[10px] font-bold uppercase tracking-widest bg-white/15 text-[#f1c40f] font-['Montserrat',sans-serif]">
                            Sector 0{index + 1}
                          </span>
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-white uppercase font-['Montserrat',sans-serif]">
                          {ind.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
                          {ind.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 font-['Montserrat',sans-serif]">
                      <Link
                        href={`/industries/${ind.slug}`}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-none bg-[#0042a5] hover:bg-[#003380] text-white text-xs font-bold uppercase tracking-widest transition-all shadow"
                      >
                        <span>View Sector Blueprint</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-8 space-y-8">
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {ind.heroDescription}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Left: Pain Points */}
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 text-[#0b1b3d] font-bold text-sm uppercase tracking-wider font-['Montserrat',sans-serif]">
                          <AlertTriangle className="w-4 h-4 text-amber-500" />
                          <span>Common Industry Bottlenecks</span>
                        </div>
                        <div className="space-y-3">
                          {ind.bottlenecks.map((p, pIdx) => (
                            <div key={pIdx} className="p-4 bg-slate-50 border border-slate-200 flex items-start gap-3">
                              <span className="w-5 h-5 rounded-none bg-amber-100 text-amber-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                                !
                              </span>
                              <div>
                                <span className="text-xs font-bold uppercase text-[#0b1b3d] block font-['Montserrat',sans-serif]">{p.title}</span>
                                <span className="text-xs sm:text-sm text-slate-600 mt-0.5 block">{p.description}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Right: Solutions */}
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 text-[#0b1b3d] font-bold text-sm uppercase tracking-wider font-['Montserrat',sans-serif]">
                          <CheckCircle2 className="w-4 h-4 text-[#0042a5]" />
                          <span>MCT Calibrated Microsoft Solutions</span>
                        </div>
                        <div className="space-y-3">
                          {ind.solutions.map((s, sIdx) => (
                            <div key={sIdx} className="p-4 bg-slate-50 border border-slate-200 flex items-start gap-3">
                              <CheckCircle2 className="w-4 h-4 text-[#0042a5] shrink-0 mt-0.5" />
                              <div>
                                <span className="text-xs font-bold uppercase text-[#0b1b3d] block font-['Montserrat',sans-serif]">{s.title}</span>
                                <span className="text-xs sm:text-sm text-slate-600 mt-0.5 block">{s.description}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Applicable Tech & Case Study Link */}
                    <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-['Montserrat',sans-serif]">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-2">
                          Core Platforms:
                        </span>
                        {ind.technologies.flatMap((t) => t.items).slice(0, 6).map((tech, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-1 rounded-none bg-slate-100 border border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {ind.caseStudy && (
                        <Link
                          href={`/case-studies/${ind.caseStudy.slug}`}
                          className="text-xs font-bold text-[#0042a5] hover:text-[#003380] uppercase tracking-wider inline-flex items-center gap-1.5"
                        >
                          <span>Explore {ind.name} Case Study</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 3. FINAL CTA */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto p-8 sm:p-12 rounded-none bg-[#0b1b3d] text-white text-center space-y-6 shadow-xl border-2 border-[#0042a5]">
          <span className="text-xs font-bold uppercase tracking-widest text-[#f1c40f] font-['Montserrat',sans-serif]">
            Sector-Specific Delivery
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase text-white font-['Montserrat',sans-serif]">
            Ready to Build a Sector-Calibrated System?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-normal">
            Request an architectural fit-gap review with certified Microsoft specialists who understand your industry regulations and operating margins.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 font-['Montserrat',sans-serif]">
            <Link
              href="/contact?type=industry-consultation"
              className="bg-[#0042a5] hover:bg-[#003380] text-white px-8 py-3.5 rounded-none font-bold text-xs uppercase tracking-widest transition-all shadow-md inline-flex items-center gap-2"
            >
              <span>Schedule Architecture Review</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact?type=poc"
              className="px-8 py-3.5 rounded-none font-bold text-xs tracking-widest uppercase bg-transparent hover:bg-white/10 text-white border border-white/30 transition-all"
            >
              Request 5-Day POC
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
