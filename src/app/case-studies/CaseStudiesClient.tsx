"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  ArrowRight,
  Sparkles,
  Building2,
  Cpu,
  Layers,
  MapPin,
  Filter,
  CheckCircle2,
  Clock
} from "lucide-react";

import { Project, PROJECTS } from "@/data/projects";

export default function ProjectsPage() {
  const [projectsList, setProjectsList] = useState<Project[]>(PROJECTS);
  const [loading, setLoading] = useState(true);
  const [selectedTech, setSelectedTech] = useState<string>("All");

  useEffect(() => {
    fetch("/api/projects", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("API error");
        return res.json();
      })
      .then((json) => {
        if (json.data && Array.isArray(json.data) && json.data.length > 0) {
          setProjectsList(json.data);
        } else {
          setProjectsList(PROJECTS);
        }
      })
      .catch((err) => {
        console.warn("Failed to fetch live projects, using fallback:", err);
        setProjectsList(PROJECTS);
      })
      .finally(() => setLoading(false));
  }, []);

  // Filter categories based on core technologies / sectors
  const techFilters = [
    { label: "All Case Studies", value: "All" },
    { label: "Customer Service (CRM)", value: "Customer Service" },
    { label: "Business Central (ERP)", value: "Business Central" },
    { label: "E-Invoicing & Compliance", value: "E-Invoicing" },
    { label: "API & Mobile Integration", value: "API" },
    { label: "Workflow Automation", value: "Workflow" },
  ];

  const filteredProjects = projectsList.filter((project) => {
    if (selectedTech === "All") return true;

    const matchesCategory = (project.solutionCategory || "").toLowerCase().includes(selectedTech.toLowerCase());
    const matchesTags = (project.tags || []).some((tag) => tag.toLowerCase().includes(selectedTech.toLowerCase()));
    const matchesTechs = (project.technologies || []).some((t) => t.name && t.name.toLowerCase().includes(selectedTech.toLowerCase()));
    const matchesName = (project.name || "").toLowerCase().includes(selectedTech.toLowerCase());

    return matchesCategory || matchesTags || matchesTechs || matchesName;
  });

  return (
    <div id="page" className="flex flex-col w-full bg-white text-slate-800 antialiased selection:bg-[#0042a5] selection:text-white font-['Source_Sans_3',sans-serif]">
      {/* ============================================================== */}
      {/* 1. HERO BANNER - PORTO STYLE                                   */}
      {/* ============================================================== */}
      <section className="relative w-full py-20 sm:py-24 lg:py-28 text-white overflow-hidden bg-[#0b1b3d] border-b-4 border-[#0042a5]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/bg-aboutus.png"
            alt="Case Studies Hero Background"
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
            <Link href="/about" className="hover:text-white transition-colors duration-200">
              About Us
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#f1c40f]" />
            <span className="text-[#3482b9]">Case Studies</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-none bg-white/10 border border-white/20 text-xs font-bold tracking-widest text-[#f1c40f] uppercase mb-4 font-['Montserrat',sans-serif]">
            <Sparkles className="w-3.5 h-3.5 text-[#f1c40f]" />
            <span>Proven Enterprise Delivery</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight max-w-4xl mx-auto mb-5 uppercase font-['Montserrat',sans-serif]">
            Case Studies &amp; <span className="text-[#3482b9]">Portfolio</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-200 max-w-3xl mx-auto font-normal leading-relaxed">
            Explore our verified track record of enterprise digital transformations, Microsoft Dynamics 365 implementations, and mission-critical automation platforms.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-8 font-['Montserrat',sans-serif]">
            <Link
              href="/contact?type=case-study"
              className="bg-[#0042a5] hover:bg-[#003380] text-white px-8 py-3.5 rounded-none font-bold text-xs tracking-widest uppercase transition-all shadow-md inline-flex items-center gap-2"
            >
              <span>Discuss Your Architecture</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#portfolio"
              className="px-8 py-3.5 rounded-none font-bold text-xs tracking-widest uppercase bg-transparent hover:bg-white/10 text-white border border-white/30 transition-all"
            >
              View Projects
            </a>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. CASE STUDIES LISTING & TECHNOLOGY FILTER - SQUARE CARDS     */}
      {/* ============================================================== */}
      <section id="portfolio" className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 font-['Montserrat',sans-serif]">
              ENTERPRISE DELIVERY EVIDENCE
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0b1b3d] tracking-tight uppercase font-['Montserrat',sans-serif]">
              Real Business Impact &amp; Measured Outcomes
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Click on any project to review the complete business challenge, solution architecture, scope deliverables, and verified operational results.
            </p>

            {/* Square Porto Tab Filters */}
            <div className="pt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3 font-['Montserrat',sans-serif]">
              {techFilters.map((tab) => {
                const isActive = selectedTech === tab.value;
                return (
                  <button
                    key={tab.value}
                    onClick={() => setSelectedTech(tab.value)}
                    className={`px-4 sm:px-5 py-2.5 rounded-none text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center gap-2 border ${
                      isActive
                        ? "bg-[#0042a5] border-[#0042a5] text-white shadow-sm"
                        : "bg-white text-slate-700 hover:text-[#0042a5] hover:border-[#0042a5] border-slate-200"
                    }`}
                  >
                    <Cpu className={`w-3.5 h-3.5 ${isActive ? "text-[#f1c40f]" : "text-[#0042a5]"}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {loading && projectsList.length === 0 ? (
            <div className="text-center py-16 bg-slate-50 border border-slate-200 max-w-xl mx-auto p-8 shadow-sm">
              <div className="w-8 h-8 border-3 border-[#0042a5] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-xs sm:text-sm text-slate-500">Loading case studies...</p>
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="text-center py-16 bg-white border border-dashed border-slate-300 max-w-xl mx-auto p-8 shadow-sm">
              <Layers className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <h3 className="text-lg font-bold uppercase text-slate-800 mb-1 font-['Montserrat',sans-serif]">No Case Studies Found</h3>
              <p className="text-xs sm:text-sm text-slate-500 mb-6">
                No projects matched &ldquo;{selectedTech}&rdquo;. Try another filter.
              </p>
              <button
                onClick={() => setSelectedTech("All")}
                className="px-6 py-2.5 rounded-none bg-[#0042a5] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#003380] transition-colors font-['Montserrat',sans-serif]"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {filteredProjects.map((project) => (
                <article
                  key={project.slug}
                  className="group bg-white rounded-none border border-slate-200 shadow-sm hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] hover:border-[#0042a5] transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  {/* Card Visual Banner */}
                  <div className="relative w-full h-56 sm:h-60 bg-slate-900 overflow-hidden border-b border-slate-200">
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-none text-[10px] font-bold uppercase tracking-widest bg-[#0b1b3d] text-[#f1c40f] border border-white/20 shadow-md font-['Montserrat',sans-serif]">
                        {project.solutionCategory.split("•")[0].trim()}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-7 flex-1 flex flex-col justify-between space-y-6">
                    <div className="space-y-3">
                      {/* Location & Client meta */}
                      <div className="flex items-center justify-between text-xs text-slate-500 font-bold uppercase tracking-wider font-['Montserrat',sans-serif]">
                        <span className="flex items-center gap-1.5 text-slate-700">
                          <MapPin className="w-3.5 h-3.5 text-[#0042a5]" />
                          <span>{project.location}</span>
                        </span>
                        <span className="text-slate-400">{project.duration}</span>
                      </div>

                      {/* Project Name */}
                      <h3 className="text-lg sm:text-xl font-bold uppercase text-[#0b1b3d] group-hover:text-[#0042a5] transition-colors leading-snug font-['Montserrat',sans-serif]">
                        <Link href={`/case-studies/${project.slug}`}>
                          {project.name}
                        </Link>
                      </h3>

                      {/* Tagline / Brief Description */}
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-3">
                        {project.tagline}
                      </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100">
                      {project.tags.slice(0, 3).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded-none bg-slate-100 border border-slate-200 text-[10px] font-bold uppercase tracking-wider text-slate-600 font-['Montserrat',sans-serif]"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 3 && (
                        <span className="px-2 py-0.5 rounded-none bg-slate-100 border border-slate-200 text-[10px] font-bold uppercase tracking-wider text-[#0042a5] font-['Montserrat',sans-serif]">
                          +{project.tags.length - 3} more
                        </span>
                      )}
                    </div>

                    {/* Explore Button */}
                    <div className="pt-2 font-['Montserrat',sans-serif]">
                      <Link
                        href={`/case-studies/${project.slug}`}
                        className="w-full inline-flex items-center justify-center gap-2 bg-[#0042a5] hover:bg-[#003380] text-white py-3 px-5 rounded-none font-bold text-xs uppercase tracking-widest transition-all shadow-sm"
                      >
                        <span>View Full Case Study</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. BOTTOM CTA BANNER - PORTO STYLE                             */}
      {/* ============================================================== */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto p-8 sm:p-12 rounded-none bg-[#0b1b3d] text-white text-center space-y-6 shadow-xl border-2 border-[#0042a5]">
          <span className="text-xs font-bold uppercase tracking-widest text-[#f1c40f] font-['Montserrat',sans-serif]">
            Start Your Digital Transformation
          </span>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white uppercase font-['Montserrat',sans-serif]">
            Have a Complex Enterprise CRM or ERP Roadmap?
          </h3>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-normal">
            Speak directly with our technical consultants to audit your current architecture, explore relevant case studies, and receive a 5-Day POC.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 font-['Montserrat',sans-serif]">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#0042a5] hover:bg-[#003380] text-white px-8 py-3.5 rounded-none font-bold text-xs uppercase tracking-widest shadow-md transition-all"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact?type=poc"
              className="px-8 py-3.5 rounded-none font-bold text-xs uppercase tracking-widest bg-transparent hover:bg-white/10 text-white border border-white/30 transition-all"
            >
              Request 5-Day POC
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
