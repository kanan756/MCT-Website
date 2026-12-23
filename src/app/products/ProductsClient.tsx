"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Layers,
  ArrowRight,
  Database,
  Cpu,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Zap,
  Check,
  Search,
  Code,
  Monitor,
  TrendingUp,
  Briefcase,
  FileText,
  ArrowUpRight
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

export default function ProductsPage() {
  return (
    <div id="page" className="flex flex-col w-full bg-white text-slate-800 antialiased selection:bg-[#0042a5] selection:text-white font-['Source_Sans_3',sans-serif]">

      {/* ============================================================== */}
      {/* 1. HERO SECTION - PORTO STYLE                                   */}
      {/* ============================================================== */}
      <section className="relative w-full py-20 sm:py-24 lg:py-28 text-white overflow-hidden bg-[#0b1b3d] border-b-4 border-[#0042a5]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/bg-product.png"
            alt="MCT Products Background"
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
          <nav className="flex items-center justify-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-300 mb-6 font-['Montserrat',sans-serif]">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#f1c40f]" />
            <span className="text-[#3482b9]">Products</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-none bg-white/10 border border-white/20 text-xs font-bold tracking-widest text-[#f1c40f] uppercase mb-6 font-['Montserrat',sans-serif]">
            <span>MCT IT Solutions (P) Ltd.</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight max-w-4xl mx-auto mb-6 tracking-tight uppercase font-['Montserrat',sans-serif]">
            Explore Our <span className="text-[#3482b9]">Enterprise Products</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl mx-auto font-normal">
            Specialized extensions, productivity plug-ins, and intelligent automation built to enhance Microsoft Dynamics 365, ERP platforms, and cloud environments.
          </p>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. THREE CORE PRODUCT PILLARS (CRM, ERP, AI)                   */}
      {/* ============================================================== */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 font-['Montserrat',sans-serif]">
              PRODUCT CATALOG
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0b1b3d] tracking-tight uppercase font-['Montserrat',sans-serif]">
              Engineered Add-Ons &amp; Utilities
            </h2>
            <div className="w-12 h-1 bg-[#f1c40f] mx-auto mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">

            {/* 1. CRM CARD */}
            <div id="crm" className="flex flex-col rounded-none bg-white border border-slate-200 shadow-sm hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] hover:border-[#0042a5] transition-all duration-300 group overflow-hidden justify-between">
              <div>
                <Link href="/products/crm" className="block w-full relative aspect-[16/10] bg-slate-900 border-b border-slate-200 overflow-hidden">
                  <Image
                    src="/crm.png"
                    alt="CRM Solutions"
                    fill
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-none text-[10px] font-bold uppercase tracking-widest bg-[#0b1b3d] text-[#f1c40f] border border-white/20 font-['Montserrat',sans-serif]">
                      Dynamics 365
                    </span>
                  </div>
                </Link>

                <div className="p-7 text-center flex flex-col items-center">
                  <Link href="/products/crm">
                    <h3 className="text-xl sm:text-2xl font-bold uppercase text-[#0b1b3d] mb-3 tracking-tight group-hover:text-[#0042a5] transition-colors font-['Montserrat',sans-serif]">
                      CRM
                    </h3>
                  </Link>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
                    A good CRM is a prerequisite for any business as customers nowadays are more enlightened and demanding. Product-centric approach has now become obsolete.
                  </p>
                </div>
              </div>

              <div className="pb-8 pt-2 px-8 flex justify-center font-['Montserrat',sans-serif]">
                <Link
                  href="/products/crm"
                  className="w-full sm:w-auto text-center px-8 py-3 rounded-none border-2 border-[#0042a5] text-[#0042a5] hover:bg-[#0042a5] hover:text-white font-bold text-xs uppercase tracking-widest transition-all"
                >
                  MORE INFO
                </Link>
              </div>
            </div>

            {/* 2. ERP CARD */}
            <div id="erp" className="flex flex-col rounded-none bg-white border border-slate-200 shadow-sm hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] hover:border-[#0042a5] transition-all duration-300 group overflow-hidden justify-between">
              <div>
                <Link href="/products/erp" className="block w-full relative aspect-[16/10] bg-slate-900 border-b border-slate-200 overflow-hidden">
                  <Image
                    src="/erp.png"
                    alt="ERP Solutions"
                    fill
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-none text-[10px] font-bold uppercase tracking-widest bg-[#0b1b3d] text-[#f1c40f] border border-white/20 font-['Montserrat',sans-serif]">
                      Business Central
                    </span>
                  </div>
                </Link>

                <div className="p-7 text-center flex flex-col items-center">
                  <Link href="/products/erp">
                    <h3 className="text-xl sm:text-2xl font-bold uppercase text-[#0b1b3d] mb-3 tracking-tight group-hover:text-[#0042a5] transition-colors font-['Montserrat',sans-serif]">
                      ERP
                    </h3>
                  </Link>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
                    We offer platform-specific and cross-platform ERP application development services to transform your software idea into a market success. Our applications are lightweight, easy to deploy, update, and secure.
                  </p>
                </div>
              </div>

              <div className="pb-8 pt-2 px-8 flex justify-center font-['Montserrat',sans-serif]">
                <Link
                  href="/products/erp"
                  className="w-full sm:w-auto text-center px-8 py-3 rounded-none border-2 border-[#0042a5] text-[#0042a5] hover:bg-[#0042a5] hover:text-white font-bold text-xs uppercase tracking-widest transition-all"
                >
                  MORE INFO
                </Link>
              </div>
            </div>

            {/* 3. AI / INTELLIKB CARD */}
            <div id="ai" className="flex flex-col rounded-none bg-white border border-slate-200 shadow-sm hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] hover:border-[#0042a5] transition-all duration-300 group overflow-hidden justify-between">
              <div>
                <Link href="/products/ai" className="block w-full relative aspect-[16/10] bg-slate-900 border-b border-slate-200 overflow-hidden">
                  <Image
                    src="/solutions-perspective.jpg"
                    alt="AI Solutions"
                    fill
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-none text-[10px] font-bold uppercase tracking-widest bg-[#0b1b3d] text-[#f1c40f] border border-white/20 font-['Montserrat',sans-serif]">
                      Intelligent Automation
                    </span>
                  </div>
                </Link>

                <div className="p-7 text-center flex flex-col items-center">
                  <Link href="/products/ai">
                    <h3 className="text-xl sm:text-2xl font-bold uppercase text-[#0b1b3d] mb-3 tracking-tight group-hover:text-[#0042a5] transition-colors font-['Montserrat',sans-serif]">
                      Intelligent AI
                    </h3>
                  </Link>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
                    IntelliKB and automated Copilot integration bots designed to reduce employee rework, streamline customer inquiries, and index knowledge bases automatically.
                  </p>
                </div>
              </div>

              <div className="pb-8 pt-2 px-8 flex justify-center font-['Montserrat',sans-serif]">
                <Link
                  href="/products/ai"
                  className="w-full sm:w-auto text-center px-8 py-3 rounded-none border-2 border-[#0042a5] text-[#0042a5] hover:bg-[#0042a5] hover:text-white font-bold text-xs uppercase tracking-widest transition-all"
                >
                  MORE INFO
                </Link>
              </div>
            </div>

            {/* 4. MOBILE + WEB CARD */}
            <div id="mobile-web" className="flex flex-col rounded-none bg-white border border-slate-200 shadow-sm hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] hover:border-[#0042a5] transition-all duration-300 group overflow-hidden justify-between">
              <div>
                <Link href="/products" className="block w-full relative aspect-[16/10] bg-slate-900 border-b border-slate-200 overflow-hidden">
                  <Image
                    src="/web + mobile.png"
                    alt="Mobile + Web Products"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-none text-[10px] font-bold uppercase tracking-widest bg-[#0b1b3d] text-[#f1c40f] border border-white/20 font-['Montserrat',sans-serif]">
                      Web &amp; Mobile
                    </span>
                  </div>
                </Link>

                <div className="p-7 text-center flex flex-col items-center">
                  <Link href="/products">
                    <h3 className="text-xl sm:text-2xl font-bold uppercase text-[#0b1b3d] mb-3 tracking-tight group-hover:text-[#0042a5] transition-colors font-['Montserrat',sans-serif]">
                      Mobile + Web
                    </h3>
                  </Link>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
                    Discover MCT&apos;s smart digital products for web and mobile. Explore innovative solutions designed to simplify business operations, enhance productivity, and deliver seamless experiences across devices.
                  </p>
                </div>
              </div>

              <div className="pb-8 pt-2 px-8 flex justify-center font-['Montserrat',sans-serif]">
                <Link
                  href="/products"
                  className="w-full sm:w-auto text-center px-8 py-3 rounded-none border-2 border-[#0042a5] text-[#0042a5] hover:bg-[#0042a5] hover:text-white font-bold text-xs uppercase tracking-widest transition-all"
                >
                  MORE INFO
                </Link>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. FINAL CTA                                                   */}
      {/* ============================================================== */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto p-8 sm:p-12 rounded-none bg-[#0b1b3d] text-white text-center space-y-6 shadow-xl border-2 border-[#0042a5]">
          <span className="text-xs font-bold uppercase tracking-widest text-[#f1c40f] font-['Montserrat',sans-serif]">
            Custom Add-On Engineering
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase text-white font-['Montserrat',sans-serif]">
            Need a Tailored Microsoft Dynamics Extension?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-normal">
            Our engineering squad builds bespoke AL extensions and Power Apps modules calibrated to your unique operational logic.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 font-['Montserrat',sans-serif]">
            <Link
              href="/contact?type=poc"
              className="bg-[#0042a5] hover:bg-[#003380] text-white px-8 py-3.5 rounded-none font-bold text-xs uppercase tracking-widest transition-all shadow-md inline-flex items-center gap-2"
            >
              <span>Request 5-Day POC</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
