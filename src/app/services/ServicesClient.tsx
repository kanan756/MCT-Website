"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Layers,
  FileCheck,
  Globe,
  Smartphone,
  ChevronRight,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Phone,
  Mail,
  ShieldCheck,
  Zap,
  Cpu,
  Database,
  Code2,
  FolderKanban,
  Users2,
  Compass,
  Workflow,
  Rocket,
  Clock,
  ShieldAlert
} from "lucide-react";
import { useEffect } from "react";
import { servicesData, ServiceCategory, ServiceItem } from "@/data/services";

export default function ServicesPage() {
  const [servicesList, setServicesList] = useState<ServiceCategory[]>(servicesData);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const loadServices = () => {
    setLoading(true);
    setFetchError(null);
    fetch("/api/services", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (json.data && Array.isArray(json.data) && json.data.length > 0) {
          setServicesList(json.data);
        } else {
          setServicesList(servicesData);
        }
      })
      .catch((err) => {
        console.warn("Could not fetch dynamic services, using static fallback:", err);
        setServicesList(servicesData);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadServices();
  }, []);

  const filteredCategories =
    activeCategory === "all"
      ? servicesList
      : servicesList.filter((cat) => cat.id === activeCategory);

  return (
    <div id="page" className="flex flex-col w-full bg-white text-slate-800 antialiased selection:bg-[#0042a5] selection:text-white font-['Source_Sans_3',sans-serif]">

      {/* ============================================================== */}
      {/* 1. HERO BANNER - PORTO STYLE                                   */}
      {/* ============================================================== */}
      <section className="relative w-full py-20 sm:py-24 lg:py-28 text-white overflow-hidden bg-[#0b1b3d] border-b-4 border-[#0042a5]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/serviceweprovide.png"
            alt="MCT Services Background"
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
            <span className="text-[#3482b9]">Services</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-none bg-white/10 border border-white/20 text-xs font-bold tracking-widest text-[#f1c40f] uppercase mb-4 font-['Montserrat',sans-serif]">
            <Sparkles className="w-3.5 h-3.5 text-[#f1c40f]" />
            <span>Enterprise Technology Capabilities</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight max-w-4xl mx-auto mb-5 uppercase font-['Montserrat',sans-serif]">
            Services &amp; <span className="text-[#3482b9]">Solutions</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-200 max-w-3xl mx-auto font-normal leading-relaxed mb-4">
            Accelerate your growth with next-generation tailored business solutions that drive measurable results.
          </p>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed mb-8">
            Whether you aim to streamline operations, enhance scalability, or boost customer engagement, MCT IT Solutions delivers proven strategies for sustainable growth across Microsoft Dynamics 365, E-Invoicing, Web, and Mobile.
          </p>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6 border-t border-white/15">
            <div className="text-center p-3.5 rounded-none bg-white/5 border border-white/10">
              <span className="block text-2xl sm:text-3xl font-extrabold text-white font-['Montserrat',sans-serif]">4</span>
              <span className="text-xs text-slate-300 font-bold uppercase tracking-wider font-['Montserrat',sans-serif]">Core Practices</span>
            </div>
            <div className="text-center p-3.5 rounded-none bg-white/5 border border-white/10">
              <span className="block text-2xl sm:text-3xl font-extrabold text-[#f1c40f] font-['Montserrat',sans-serif]">15+</span>
              <span className="text-xs text-slate-300 font-bold uppercase tracking-wider font-['Montserrat',sans-serif]">Specialized Offerings</span>
            </div>
            <div className="text-center p-3.5 rounded-none bg-white/5 border border-white/10">
              <span className="block text-2xl sm:text-3xl font-extrabold text-white font-['Montserrat',sans-serif]">100%</span>
              <span className="text-xs text-slate-300 font-bold uppercase tracking-wider font-['Montserrat',sans-serif]">Compliance-Ready</span>
            </div>
            <div className="text-center p-3.5 rounded-none bg-white/5 border border-white/10">
              <span className="block text-2xl sm:text-3xl font-extrabold text-[#f1c40f] font-['Montserrat',sans-serif]">24/7</span>
              <span className="text-xs text-slate-300 font-bold uppercase tracking-wider font-['Montserrat',sans-serif]">Dedicated Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. CATEGORY FILTER TABS - PORTO RECTANGULAR BUTTONS            */}
      {/* ============================================================== */}
      <section className="sticky top-20 md:top-[112px] z-30 bg-white border-b border-slate-200 shadow-sm py-3.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none font-['Montserrat',sans-serif]">
            <button
              onClick={() => setActiveCategory("all")}
              className={`px-5 py-2.5 rounded-none text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 border ${
                activeCategory === "all"
                  ? "bg-[#0042a5] border-[#0042a5] text-white shadow-sm"
                  : "bg-white border-slate-200 text-slate-700 hover:border-[#0042a5] hover:text-[#0042a5]"
              }`}
            >
              All Services
            </button>
            {servicesList.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-none text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 border ${
                  activeCategory === cat.id
                    ? "bg-[#0042a5] border-[#0042a5] text-white shadow-sm"
                    : "bg-white border-slate-200 text-slate-700 hover:border-[#0042a5] hover:text-[#0042a5]"
                }`}
              >
                <span>{cat.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. MAIN SERVICES CONTENT CONTAINER                             */}
      {/* ============================================================== */}
      <div className="py-16 sm:py-20 lg:py-24 space-y-20 lg:space-y-24">
        {loading && servicesList.length === 0 ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {[1, 2].map((s) => (
              <div key={s} className="p-8 bg-slate-50 border border-slate-200 animate-pulse space-y-6">
                <div className="h-6 bg-slate-200 w-48" />
                <div className="h-10 bg-slate-200 w-3/4 max-w-xl" />
                <div className="h-4 bg-slate-200 w-full max-w-3xl" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
                  {[1, 2, 3].map((c) => (
                    <div key={c} className="h-56 bg-slate-200" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="text-center py-20 bg-white border border-dashed border-slate-300 max-w-xl mx-auto p-8 shadow-sm">
            <Layers className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold uppercase text-slate-800 mb-1 font-['Montserrat',sans-serif]">No Services Available</h3>
            <p className="text-xs sm:text-sm text-slate-500 mb-6">
              No services found matching this selection.
            </p>
            <button
              onClick={() => {
                setActiveCategory("all");
                loadServices();
              }}
              className="px-6 py-2.5 rounded-none bg-[#0042a5] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#003380] transition-colors font-['Montserrat',sans-serif]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredCategories.map((category) => (
            <section
              key={category.id}
              id={category.id}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28"
            >
            {/* Category Header Card */}
            <div className="relative rounded-none p-6 sm:p-8 lg:p-10 bg-[#0b1b3d] text-white border-2 border-[#0042a5] shadow-lg mb-10 overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 opacity-10 pointer-events-none select-none">
                <Image
                  src="/puzzle-and-dots.png"
                  alt="Puzzle pattern"
                  fill
                  className="object-contain"
                />
              </div>

              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
                <div className="space-y-3 max-w-3xl">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-none bg-white/10 border border-white/20 flex items-center justify-center text-[#f1c40f] font-bold text-sm font-['Montserrat',sans-serif]">
                      {category.number}
                    </span>
                    <span className="inline-block px-3 py-1 rounded-none text-xs font-bold uppercase tracking-widest bg-white/10 border border-white/20 text-[#f1c40f] font-['Montserrat',sans-serif]">
                      {category.badge}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight uppercase font-['Montserrat',sans-serif]">
                    {category.title}
                  </h2>

                  <p className="text-sm sm:text-base font-semibold text-[#3482b9]">
                    {category.tagline}
                  </p>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                    {category.summary}
                  </p>
                </div>

                <div className="shrink-0 flex items-center gap-3 font-['Montserrat',sans-serif]">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-none bg-[#0042a5] hover:bg-[#003380] text-white text-xs font-bold uppercase tracking-widest shadow transition-all"
                  >
                    <span>Consult with Experts</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Subgroups */}
            {category.subgroups && category.subgroups.length > 0 && (
              <div className="space-y-12 sm:space-y-16">
                {category.subgroups.map((subgroup) => (
                  <div key={subgroup.id} className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b-2 border-slate-200">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="w-4 h-1 bg-[#f1c40f] inline-block" />
                          <h3 className="text-xl sm:text-2xl font-extrabold text-[#0b1b3d] tracking-tight uppercase font-['Montserrat',sans-serif]">
                            {subgroup.name}
                          </h3>
                        </div>
                        {subgroup.description && (
                          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-3xl">
                            {subgroup.description}
                          </p>
                        )}
                      </div>
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest shrink-0 font-['Montserrat',sans-serif]">
                        {subgroup.items.length} {subgroup.items.length === 1 ? "Solution" : "Solutions"}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {subgroup.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex flex-col justify-between rounded-none bg-white border border-slate-200 hover:border-[#0042a5] shadow-sm hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] transition-all duration-300 p-7 group"
                        >
                          <div className="space-y-4">
                            <div className="flex items-center justify-between gap-2">
                              {item.badge && (
                                <span className="px-2.5 py-1 rounded-none text-[11px] font-bold uppercase tracking-wider bg-slate-100 text-[#0042a5] border border-slate-200 font-['Montserrat',sans-serif]">
                                  {item.badge}
                                </span>
                              )}
                              <Link
                                href={`/services/${item.id}`}
                                className="w-8 h-8 rounded-none bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-[#0042a5] group-hover:text-white transition-colors shrink-0"
                                aria-label={`View details for ${item.name}`}
                              >
                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                              </Link>
                            </div>

                            <div>
                              <Link href={`/services/${item.id}`} className="block">
                                <h4 className="text-base sm:text-lg font-bold uppercase text-[#0b1b3d] group-hover:text-[#0042a5] transition-colors leading-snug font-['Montserrat',sans-serif]">
                                  {item.name}
                                </h4>
                              </Link>
                              {item.tagline && (
                                <p className="text-xs font-medium text-slate-500 mt-1">
                                  {item.tagline}
                                </p>
                              )}
                            </div>

                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                              {item.description}
                            </p>

                            {item.highlights && item.highlights.length > 0 && (
                              <div className="pt-3 space-y-2 border-t border-slate-100">
                                {item.highlights.map((point, pIdx) => (
                                  <div key={pIdx} className="flex items-start gap-2 text-xs text-slate-600">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0042a5] shrink-0 mt-0.5" />
                                    <span>{point}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>

                          {item.technologies && item.technologies.length > 0 && (
                            <div className="pt-4 mt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                              {item.technologies.map((tech, tIdx) => (
                                <span
                                  key={tIdx}
                                  className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-none bg-slate-100 text-slate-600 font-['Montserrat',sans-serif]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Additional Top-Level Items (e.g. Power Platform) */}
            {category.additionalItems && category.additionalItems.length > 0 && (
              <div className="mt-12 sm:mt-16 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b-2 border-slate-200">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="w-4 h-1 bg-[#f1c40f] inline-block" />
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#0b1b3d] tracking-tight uppercase font-['Montserrat',sans-serif]">
                        Power Platform &amp; Automation
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      Low-code enterprise innovation, external portals, and hyper-automated business processes.
                    </p>
                  </div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest shrink-0 font-['Montserrat',sans-serif]">
                    {category.additionalItems.length} Solutions
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {category.additionalItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between rounded-none bg-white border border-slate-200 hover:border-[#0042a5] shadow-sm hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] transition-all duration-300 p-7 group"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          {item.badge && (
                            <span className="px-2.5 py-1 rounded-none text-[11px] font-bold uppercase tracking-wider bg-slate-100 text-[#0042a5] border border-slate-200 font-['Montserrat',sans-serif]">
                              {item.badge}
                            </span>
                          )}
                          <Link
                            href={`/services/${item.id}`}
                            className="w-8 h-8 rounded-none bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-[#0042a5] group-hover:text-white transition-colors shrink-0"
                            aria-label={`View details for ${item.name}`}
                          >
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                          </Link>
                        </div>

                        <div>
                          <Link href={`/services/${item.id}`} className="block">
                            <h4 className="text-base sm:text-lg font-bold uppercase text-[#0b1b3d] group-hover:text-[#0042a5] transition-colors leading-snug font-['Montserrat',sans-serif]">
                              {item.name}
                            </h4>
                          </Link>
                          {item.tagline && (
                            <p className="text-xs font-medium text-slate-500 mt-1">
                              {item.tagline}
                            </p>
                          )}
                        </div>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                          {item.description}
                        </p>

                        {item.highlights && item.highlights.length > 0 && (
                          <div className="pt-3 space-y-2 border-t border-slate-100">
                            {item.highlights.map((point, pIdx) => (
                              <div key={pIdx} className="flex items-start gap-2 text-xs text-slate-600">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#0042a5] shrink-0 mt-0.5" />
                                <span>{point}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {item.technologies && item.technologies.length > 0 && (
                        <div className="pt-4 mt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                          {item.technologies.map((tech, tIdx) => (
                            <span
                              key={tIdx}
                              className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-none bg-slate-100 text-slate-600 font-['Montserrat',sans-serif]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Direct Items (For Categories like E-Invoicing & WEB) */}
            {category.items && category.items.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {category.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between rounded-none bg-white border border-slate-200 hover:border-[#0042a5] shadow-sm hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] transition-all duration-300 p-8 group relative overflow-hidden"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        {item.badge && (
                          <span className="px-3 py-1 rounded-none text-xs font-bold uppercase tracking-widest bg-slate-100 text-[#0042a5] border border-slate-200 font-['Montserrat',sans-serif]">
                            {item.badge}
                          </span>
                        )}
                        <Link
                          href={`/services/${item.id}`}
                          className="w-9 h-9 rounded-none bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-[#0042a5] group-hover:text-white transition-colors shrink-0"
                          aria-label={`View details for ${item.name}`}
                        >
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </div>

                      <div>
                        <Link href={`/services/${item.id}`} className="block">
                          <h4 className="text-xl sm:text-2xl font-bold uppercase text-[#0b1b3d] group-hover:text-[#0042a5] transition-colors leading-tight font-['Montserrat',sans-serif]">
                            {item.name}
                          </h4>
                        </Link>
                        {item.tagline && (
                          <p className="text-xs sm:text-sm font-semibold text-[#0042a5] mt-1.5">
                            {item.tagline}
                          </p>
                        )}
                      </div>

                      <p className="text-sm text-slate-600 leading-relaxed font-normal">
                        {item.description}
                      </p>

                      {item.highlights && item.highlights.length > 0 && (
                        <div className="pt-3 space-y-2 border-t border-slate-100">
                          <p className="text-xs font-bold uppercase tracking-wider text-[#0b1b3d] font-['Montserrat',sans-serif]">
                            Key Deliverables:
                          </p>
                          {item.highlights.map((point, pIdx) => (
                            <div key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600">
                              <CheckCircle2 className="w-4 h-4 text-[#0042a5] shrink-0 mt-0.5" />
                              <span>{point}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {item.technologies && item.technologies.length > 0 && (
                      <div className="pt-6 mt-6 border-t border-slate-100 flex flex-wrap gap-2">
                        {item.technologies.map((tech, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-none bg-slate-100 text-slate-700 border border-slate-200 font-['Montserrat',sans-serif]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        )))}
      </div>

      {/* ============================================================== */}
      {/* 4. PORTO-STYLE OVERLAPPING CAPABILITY HIGHLIGHT                */}
      {/* ============================================================== */}
      <section className="py-20 sm:py-24 bg-white border-y border-slate-200 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            
            {/* Left Column: Porto-Style Staggered Overlapping Cards */}
            <div className="lg:col-span-6 relative pb-10 sm:pb-12 lg:pb-0">
              <div className="relative w-full max-w-lg mx-auto lg:max-w-none">
                <div className="absolute -top-16 -left-20 sm:-left-24 w-[380px] sm:w-[480px] h-[380px] sm:h-[480px] pointer-events-none z-0 opacity-80 select-none">
                  <Image
                    src="/puzzle-and-dots.png"
                    alt="Puzzle and dots background"
                    fill
                    className="object-contain object-left-top"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 relative z-10">
                  {/* Card 1: Turnkey Consulting */}
                  <div className="rounded-none bg-white border border-slate-200 shadow-[0_15px_45px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col sm:-translate-y-4 hover:-translate-y-6 transition-transform duration-300">
                    <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                      <Image
                        src="/solutions-perspective.jpg"
                        alt="Turnkey Consulting & Architecture"
                        fill
                        sizes="(max-width: 640px) 100vw, 240px"
                        className="object-cover object-center hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="w-6 h-1 bg-[#f1c40f] inline-block" />
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[#0b1b3d] font-['Montserrat',sans-serif]">
                            Turnkey Consulting
                          </h4>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          End-to-end Dynamics 365 and Business Central roadmap definition, gap assessment, and prototype POCs.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card 2: 24/7 SLA Support */}
                  <div className="rounded-none bg-white border border-slate-200 shadow-[0_15px_45px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col sm:translate-y-6 hover:translate-y-4 transition-transform duration-300">
                    <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                      <Image
                        src="/serviceweprovide.png"
                        alt="24/7 SLA Operations & Support"
                        fill
                        sizes="(max-width: 640px) 100vw, 240px"
                        className="object-cover object-center hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="w-6 h-1 bg-[#f1c40f] inline-block" />
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[#0b1b3d] font-['Montserrat',sans-serif]">
                            24/7 SLA Support
                          </h4>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Guaranteed P0/P1 rapid emergency response within 2–4 hours with proactive telemetry health monitoring.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Strategic Text Content */}
            <div className="lg:col-span-6 space-y-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 font-['Montserrat',sans-serif]">
                  ENTERPRISE DELIVERY ENGINE
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0b1b3d] leading-tight tracking-tight font-['Montserrat',sans-serif]">
                We focus on bringing value and solving business challenges through modern IT services and solutions
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                From custom AL extensions to mission-critical Dynamics 365 customer journeys and multi-country tax compliance, our squads build and support resilient platforms tailored to your exact business rules.
              </p>

              <div className="pt-2">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 text-xs font-bold text-[#0042a5] hover:text-[#003380] uppercase tracking-widest font-['Montserrat',sans-serif] transition-colors"
                >
                  <span>Schedule an Architectural Review</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 5. WHY CHOOSE MCT IT SOLUTIONS FOR SERVICES                    */}
      {/* ============================================================== */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 font-['Montserrat',sans-serif]">
              DELIVERY EXCELLENCE
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0b1b3d] tracking-tight uppercase font-['Montserrat',sans-serif] mt-2">
              Why Partner With MCT IT Solutions
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 font-normal">
              Proven Microsoft ecosystem specialists, agile delivery methodologies, and enterprise-grade SLA backing for global brands.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-7 rounded-none bg-white border border-slate-200 hover:border-[#0042a5] hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] transition-all space-y-3">
              <div className="w-12 h-12 rounded-none bg-slate-100 flex items-center justify-center text-[#0042a5]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold uppercase text-[#0b1b3d] font-['Montserrat',sans-serif]">Microsoft Certified</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Certified Dynamics 365, Business Central, and Power Platform architects ensuring architecture best practices.
              </p>
            </div>

            <div className="p-7 rounded-none bg-white border border-slate-200 hover:border-[#0042a5] hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] transition-all space-y-3">
              <div className="w-12 h-12 rounded-none bg-slate-100 flex items-center justify-center text-[#0042a5]">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold uppercase text-[#0b1b3d] font-['Montserrat',sans-serif]">Seamless Integration</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Turnkey API integration with government tax portals, IRP, Peppol gateways, and third-party SaaS ecosystems.
              </p>
            </div>

            <div className="p-7 rounded-none bg-white border border-slate-200 hover:border-[#0042a5] hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] transition-all space-y-3">
              <div className="w-12 h-12 rounded-none bg-slate-100 flex items-center justify-center text-[#0042a5]">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold uppercase text-[#0b1b3d] font-['Montserrat',sans-serif]">Modern Engineering</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Modern full-stack TypeScript, React, Node.js, React Native, and Swift native implementations for future-proof agility.
              </p>
            </div>

            <div className="p-7 rounded-none bg-white border border-slate-200 hover:border-[#0042a5] hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] transition-all space-y-3">
              <div className="w-12 h-12 rounded-none bg-slate-100 flex items-center justify-center text-[#0042a5]">
                <FolderKanban className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold uppercase text-[#0b1b3d] font-['Montserrat',sans-serif]">Agile Delivery</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Transparent sprint milestones, rigorous quality assurance, automated CI/CD pipelines, and dedicated post-launch SLAs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 6. ENTERPRISE DELIVERY & INCIDENT SLA GUARANTEE               */}
      {/* ============================================================== */}
      <section className="py-20 sm:py-24 bg-[#0b1b3d] text-white relative overflow-hidden border-b-4 border-[#0042a5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 font-['Montserrat',sans-serif]">
              SERVICE LEVEL AGREEMENTS
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight uppercase font-['Montserrat',sans-serif] mt-2">
              Built for Speed. Backed by Rigorous SLAs.
            </h2>
            <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              Every enterprise project at MCT IT Solutions follows strict turn-around commitments, prototype validation, and mission-critical incident handling.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12">
            {/* SLA Card 1 */}
            <div className="p-8 rounded-none bg-white/[0.04] border border-white/15 hover:border-[#0042a5] hover:bg-white/[0.08] transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-none bg-white/10 text-[#f1c40f] flex items-center justify-center">
                      <Rocket className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-400">
                      001
                    </span>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#f1c40f] bg-white/10 border border-white/20 px-3 py-1 rounded-none font-['Montserrat',sans-serif]">
                    Pre-Kickoff
                  </span>
                </div>
                <h3 className="text-lg font-bold uppercase text-white mb-2 font-['Montserrat',sans-serif]">
                  5-Day Miniature POC
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Before budget commitment, our consultants construct an interactive miniature prototype of your required workflow to validate feasibility, technical boundaries, and data mapping.
                </p>
              </div>
              <div className="pt-6 border-t border-white/10 mt-6 flex items-center gap-2 text-xs text-emerald-400 font-bold uppercase tracking-wider font-['Montserrat',sans-serif]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Zero implementation surprise</span>
              </div>
            </div>

            {/* SLA Card 2 */}
            <div className="p-8 rounded-none bg-white/[0.04] border border-white/15 hover:border-[#0042a5] hover:bg-white/[0.08] transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-none bg-white/10 text-[#f1c40f] flex items-center justify-center">
                      <Clock className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-400">
                      002
                    </span>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#f1c40f] bg-white/10 border border-white/20 px-3 py-1 rounded-none font-['Montserrat',sans-serif]">
                    Sprint Velocity
                  </span>
                </div>
                <h3 className="text-lg font-bold uppercase text-white mb-2 font-['Montserrat',sans-serif]">
                  Accelerated Turnaround (TAT)
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  By utilizing modular AL extensions, reusable Power Automate flow libraries, and CI/CD pipelines, custom features ship in 2-week agile sprints without quality compromise.
                </p>
              </div>
              <div className="pt-6 border-t border-white/10 mt-6 flex items-center gap-2 text-xs text-sky-400 font-bold uppercase tracking-wider font-['Montserrat',sans-serif]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Rapid production deployment</span>
              </div>
            </div>

            {/* SLA Card 3 */}
            <div className="p-8 rounded-none bg-white/[0.04] border border-white/15 hover:border-[#0042a5] hover:bg-white/[0.08] transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-none bg-white/10 text-[#f1c40f] flex items-center justify-center">
                      <ShieldAlert className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-400">
                      003
                    </span>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#f1c40f] bg-white/10 border border-white/20 px-3 py-1 rounded-none font-['Montserrat',sans-serif]">
                    SLA &lt; 2-4 Hours
                  </span>
                </div>
                <h3 className="text-lg font-bold uppercase text-white mb-2 font-['Montserrat',sans-serif]">
                  P0 &amp; P1 Incident Escalation
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Dedicated emergency response pods for system-down or blocker scenarios. Live escalation bridge within hours to ensure maximum business continuity and revenue protection.
                </p>
              </div>
              <div className="pt-6 border-t border-white/10 mt-6 flex items-center gap-2 text-xs text-amber-300 font-bold uppercase tracking-wider font-['Montserrat',sans-serif]">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>Immediate engineer assignment</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 7. CALL TO ACTION                                              */}
      {/* ============================================================== */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto p-8 sm:p-12 rounded-none bg-[#0b1b3d] text-white text-center space-y-6 shadow-xl border-2 border-[#0042a5]">
          <span className="text-xs font-bold uppercase tracking-widest text-[#f1c40f] font-['Montserrat',sans-serif]">
            Let's Collaborate
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white uppercase font-['Montserrat',sans-serif]">
            Ready to Accelerate Your Digital Transformation?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-normal">
            Schedule a free discovery session with our technology consultants to evaluate your architecture, migration roadmap, or e-invoicing integration.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 font-['Montserrat',sans-serif]">
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-3.5 rounded-none bg-[#0042a5] hover:bg-[#003380] text-white text-xs font-bold uppercase tracking-widest shadow-md transition-all inline-flex items-center justify-center gap-2"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+919510879991"
              className="w-full sm:w-auto px-8 py-3.5 rounded-none bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold uppercase tracking-widest transition-all inline-flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#f1c40f]" />
              <span>+91 9510879991</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
