import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Phone,
  Mail,
  Layers,
  Sparkles,
  Cpu,
  Workflow,
  AlertTriangle,
  FolderGit2,
  Calendar,
  MapPin,
  ExternalLink,
  Target
} from "lucide-react";
import { getAllServiceItems, getServiceItemBySlug } from "@/data/servicesHelpers";
import { getLiveServices, getLiveProjects } from "@/lib/contentRepo";

export const dynamic = "force-dynamic";

interface ServiceSubpageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const liveCategories = await getLiveServices();
  const allServices = getAllServiceItems(liveCategories);
  return allServices.map((service) => ({
    slug: service.id,
  }));
}

export async function generateMetadata({ params }: ServiceSubpageProps): Promise<Metadata> {
  const { slug } = await params;
  const liveCategories = await getLiveServices();
  const service = getServiceItemBySlug(slug, liveCategories);

  if (!service) {
    return {
      title: "Service Not Found | MCT IT Solutions",
    };
  }

  return {
    title: `${service.name} | MCT IT Solutions Services`,
    description: service.description,
  };
}

// Common enterprise challenges mapped by category/service context
function getCommonChallenges(serviceName: string, categoryTitle: string) {
  if (categoryTitle.toLowerCase().includes("dynamics") || serviceName.toLowerCase().includes("crm") || serviceName.toLowerCase().includes("sales")) {
    return [
      {
        title: "Disjointed Customer & Sales Data",
        desc: "Siloed communication channels and fragmented customer timelines that prevent sales teams from closing deals efficiently.",
      },
      {
        title: "Manual Overhead & Inaccurate Data",
        desc: "High volume of repetitive manual entries leading to duplicate records, missed follow-ups, and erratic forecast reporting.",
      },
      {
        title: "Rigid Workflows & Low Adoption",
        desc: "Off-the-shelf software failing to align with real-world sales stages, causing friction and low user adoption rates.",
      },
    ];
  }

  if (serviceName.toLowerCase().includes("erp") || serviceName.toLowerCase().includes("business central") || serviceName.toLowerCase().includes("finance") || serviceName.toLowerCase().includes("warehouse")) {
    return [
      {
        title: "Inventory & Fulfillment Bottlenecks",
        desc: "Lack of real-time visibility between purchase orders, warehouse bin stocks, and multi-state fulfillment schedules.",
      },
      {
        title: "Complex Multi-Entity Financial Reporting",
        desc: "Delayed month-end closings, disparate general ledgers, and cumbersome multi-currency reconciliation processes.",
      },
      {
        title: "Legacy Infrastructure Maintenance Risk",
        desc: "High cost of maintaining brittle on-premise ERP code bases with limited scalability and security upgrade paths.",
      },
    ];
  }

  if (categoryTitle.toLowerCase().includes("e-invoicing") || serviceName.toLowerCase().includes("invoice") || serviceName.toLowerCase().includes("zatca")) {
    return [
      {
        title: "Fast-Moving Government Mandates",
        desc: "Strict cryptographic hashing, Phase 2 XML formats, and QR code standards that non-compliant systems fail to generate.",
      },
      {
        title: "Data Transmission Rejections",
        desc: "Direct clearance API errors and clearance validation failures that can halt legitimate commercial trade and trigger penalties.",
      },
      {
        title: "ERP Sync Delays",
        desc: "Lag between core sales order posting in Business Central and tax authority invoice registration receipts.",
      },
    ];
  }

  return [
    {
      title: "Scalability & Architecture Limitations",
      desc: "Legacy systems unable to handle increased transactional load or multi-platform user access requirements.",
    },
    {
      title: "Inefficient Integration Pipelines",
      desc: "Manual double-entry and unmonitored point-to-point connections prone to silent failures and data discrepancies.",
    },
    {
      title: "Lack of 24/7 Mission-Critical Support",
      desc: "Prolonged incident resolution times during high-severity system outages that directly impact business revenue.",
    },
  ];
}

export default async function ServiceSubpage({ params }: ServiceSubpageProps) {
  const { slug } = await params;
  const liveCategories = await getLiveServices();
  const service = getServiceItemBySlug(slug, liveCategories);

  if (!service) {
    notFound();
  }

  // Related projects / case studies
  const allProjects = await getLiveProjects();
  const relatedProjects = allProjects.filter((p) => {
    const sName = service.name.toLowerCase();
    const cTitle = service.categoryTitle.toLowerCase();
    const tags = p.tags.map((t) => t.toLowerCase()).join(" ");
    const cat = p.solutionCategory.toLowerCase();
    return (
      tags.includes(sName) ||
      cat.includes(sName) ||
      (cTitle.includes("dynamics") && (cat.includes("dynamics") || tags.includes("dynamics"))) ||
      (cTitle.includes("invoicing") && (cat.includes("invoicing") || tags.includes("invoicing"))) ||
      (cTitle.includes("web") && (cat.includes("web") || cat.includes("app")))
    );
  }).slice(0, 2);

  const challenges = getCommonChallenges(service.name, service.categoryTitle);

  return (
    <div id="page" className="flex flex-col w-full bg-white text-slate-800 antialiased selection:bg-[#0042a5] selection:text-white font-['Source_Sans_3',sans-serif]">

      {/* ============================================================== */}
      {/* 1. HERO BANNER - PORTO STYLE                                   */}
      {/* ============================================================== */}
      <section className="relative w-full py-20 sm:py-24 lg:py-28 text-white overflow-hidden bg-[#0b1b3d] border-b-4 border-[#0042a5]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/serviceweprovide.png"
            alt={service.name}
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
            <Link href="/services" className="hover:text-white transition-colors duration-200">
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#f1c40f]" />
            <span className="text-slate-300">{service.categoryTitle}</span>
            {service.subgroupName && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-[#f1c40f]" />
                <span className="text-slate-300">{service.subgroupName}</span>
              </>
            )}
            <ChevronRight className="w-3.5 h-3.5 text-[#f1c40f]" />
            <span className="text-[#3482b9] font-bold">{service.name}</span>
          </nav>

          {service.badge && (
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-none bg-white/10 border border-white/20 text-xs font-bold tracking-widest text-[#f1c40f] uppercase mb-4 font-['Montserrat',sans-serif]">
              <Sparkles className="w-3.5 h-3.5 text-[#f1c40f]" />
              <span>{service.badge}</span>
            </div>
          )}

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight max-w-4xl mx-auto mb-5 uppercase font-['Montserrat',sans-serif]">
            {service.name}
          </h1>

          {service.tagline && (
            <p className="text-base sm:text-lg md:text-xl text-[#3482b9] max-w-3xl mx-auto font-semibold leading-relaxed mb-6 font-['Montserrat',sans-serif]">
              {service.tagline}
            </p>
          )}

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Enterprise-grade implementation, end-to-end integration, custom extension development, and SLA-backed support by MCT IT Solutions.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-8 font-['Montserrat',sans-serif]">
            <Link
              href={`/contact?service=${encodeURIComponent(service.name)}`}
              className="bg-[#0042a5] hover:bg-[#003380] text-white px-8 py-3.5 rounded-none font-bold text-xs tracking-widest uppercase transition-all shadow-md inline-flex items-center gap-2"
            >
              <span>Talk to Our Experts</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#overview"
              className="px-8 py-3.5 rounded-none font-bold text-xs tracking-widest uppercase bg-transparent hover:bg-white/10 text-white border border-white/30 transition-all"
            >
              Explore Capabilities
            </a>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. OVERVIEW & SOLUTION ARCHITECTURE                            */}
      {/* ============================================================== */}
      <section id="overview" className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 border border-slate-200 text-[#0042a5] text-xs font-bold uppercase tracking-wider font-['Montserrat',sans-serif]">
                <Layers className="w-3.5 h-3.5" />
                <span>{service.categoryTitle} Practice</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0b1b3d] tracking-tight leading-tight font-['Montserrat',sans-serif]">
                Empowering Business Operations with {service.name}
              </h2>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                {service.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-none bg-slate-50 border border-slate-200 space-y-1">
                  <div className="flex items-center gap-2 text-[#0042a5] font-bold text-xs uppercase tracking-wider font-['Montserrat',sans-serif]">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Risk-Free Delivery</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    5–7 Day Miniature POC option before contract kickoff to validate technical feasibility.
                  </p>
                </div>
                <div className="p-5 rounded-none bg-slate-50 border border-slate-200 space-y-1">
                  <div className="flex items-center gap-2 text-[#0042a5] font-bold text-xs uppercase tracking-wider font-['Montserrat',sans-serif]">
                    <Zap className="w-4 h-4" />
                    <span>Sprint Velocity</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    2x faster deployment utilizing pre-engineered AL connectors and Power Platform workflows.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Consultation Card */}
            <div className="lg:col-span-5 rounded-none bg-slate-50 border border-slate-200 p-8 space-y-6 shadow-sm">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#0042a5] font-['Montserrat',sans-serif]">
                  Expert Discovery
                </span>
                <h3 className="text-xl font-bold uppercase text-[#0b1b3d] font-['Montserrat',sans-serif]">
                  Ready to deploy {service.name}?
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Speak directly with our technical consultants to audit your current system, design a migration path, and receive a fixed-scope proposal.
                </p>
              </div>

              <div className="space-y-3 pt-2 font-['Montserrat',sans-serif]">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.name)}`}
                  className="w-full py-3.5 px-6 rounded-none bg-[#0042a5] hover:bg-[#003380] text-white text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow transition-all"
                >
                  <span>Request Solution Architecture</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="tel:+919510879991"
                  className="w-full py-3.5 px-6 rounded-none bg-white hover:bg-slate-100 text-[#0b1b3d] border border-slate-200 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#0042a5]" />
                  <span>Call +91 9510879991</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. COMMON CHALLENGES ADDRESSED                                  */}
      {/* ============================================================== */}
      <section className="py-20 sm:py-24 bg-[#f8fafc] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 font-['Montserrat',sans-serif]">
              OPERATIONAL BOTTLENECKS
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0b1b3d] tracking-tight uppercase font-['Montserrat',sans-serif]">
              Key Challenges We Eliminate
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Enterprise friction points resolved through calibrated Microsoft architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {challenges.map((c, idx) => (
              <div
                key={idx}
                className="p-8 rounded-none bg-white border border-slate-200 shadow-sm hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] hover:border-[#0042a5] transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-none bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold uppercase text-[#0b1b3d] font-['Montserrat',sans-serif]">
                    {c.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {c.desc}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 mt-6 flex items-center gap-1.5 text-xs font-bold text-[#0042a5] uppercase tracking-wider font-['Montserrat',sans-serif]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>MCT Solves This</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. KEY DELIVERABLES & CAPABILITIES                             */}
      {/* ============================================================== */}
      {service.highlights && service.highlights.length > 0 && (
        <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 font-['Montserrat',sans-serif]">
                CORE CAPABILITIES
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0b1b3d] tracking-tight uppercase font-['Montserrat',sans-serif]">
                What We Deliver
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Structured delivery methodology designed for rapid enterprise time-to-value and minimal operational disruption.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="p-7 rounded-none bg-white border border-slate-200 hover:border-[#0042a5] hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] transition-all space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-none bg-slate-100 flex items-center justify-center text-[#0042a5]">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold uppercase text-[#0b1b3d] font-['Montserrat',sans-serif]">
                      Deliverable #{idx + 1}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-100 mt-4 text-[11px] font-bold text-[#0042a5] uppercase tracking-wider font-['Montserrat',sans-serif]">
                    Scope Item
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================== */}
      {/* 5. TECHNOLOGY STACK & CONNECTORS                               */}
      {/* ============================================================== */}
      {service.technologies && service.technologies.length > 0 && (
        <section className="py-20 sm:py-24 bg-[#f8fafc] border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 font-['Montserrat',sans-serif]">
                ARCHITECTURE &amp; TOOLS
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0b1b3d] tracking-tight uppercase font-['Montserrat',sans-serif]">
                Technology Stack &amp; Connectors
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Enterprise platforms and frameworks leveraged to build reliable, high-performance solutions.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto">
              {service.technologies.map((tech, idx) => (
                <div
                  key={idx}
                  className="px-5 py-3 rounded-none bg-white border border-slate-200 shadow-xs hover:border-[#0042a5] hover:shadow-md transition-all flex items-center gap-2.5 font-bold text-xs uppercase tracking-wider text-[#0b1b3d] font-['Montserrat',sans-serif]"
                >
                  <Cpu className="w-4 h-4 text-[#0042a5]" />
                  <span>{tech}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================== */}
      {/* 6. RELATED CASE STUDIES                                        */}
      {/* ============================================================== */}
      {relatedProjects.length > 0 && (
        <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 font-['Montserrat',sans-serif]">
                  PROVEN DELIVERY
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0b1b3d] tracking-tight uppercase font-['Montserrat',sans-serif] mt-1">
                  Related Case Studies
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
              {relatedProjects.map((p) => (
                <div
                  key={p.slug}
                  className="p-8 rounded-none bg-white border border-slate-200 hover:border-[#0042a5] hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col justify-between space-y-6 group"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-none text-[11px] font-bold uppercase tracking-widest bg-[#0042a5] text-white font-['Montserrat',sans-serif]">
                        {p.solutionCategory}
                      </span>
                      <span className="px-3 py-1 rounded-none text-[11px] font-semibold bg-slate-50 border border-slate-200 text-slate-600 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#0042a5]" />
                        <span>{p.location}</span>
                      </span>
                    </div>

                    <h3 className="text-xl font-bold uppercase text-[#0b1b3d] group-hover:text-[#0042a5] transition-colors font-['Montserrat',sans-serif]">
                      <Link href={`/case-studies/${p.slug}`}>
                        {p.name}
                      </Link>
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {p.tagline}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {p.tags.slice(0, 4).map((t, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-0.5 rounded-none bg-slate-100 border border-slate-200 text-[10px] font-bold uppercase tracking-wider text-slate-600 font-['Montserrat',sans-serif]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between font-['Montserrat',sans-serif]">
                    <span className="text-xs font-semibold text-slate-500">
                      Duration: {p.duration}
                    </span>
                    <Link
                      href={`/case-studies/${p.slug}`}
                      className="text-xs font-bold text-[#0042a5] hover:text-[#003380] uppercase tracking-wider inline-flex items-center gap-1"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================== */}
      {/* 7. BACK TO SERVICES & FINAL CONTACT CTA                        */}
      {/* ============================================================== */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto p-8 sm:p-12 rounded-none bg-[#0b1b3d] text-white text-center space-y-6 shadow-xl border-2 border-[#0042a5]">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs text-[#f1c40f] hover:text-white transition-colors uppercase tracking-widest font-bold font-['Montserrat',sans-serif]"
          >
            <span>&larr; View All Services</span>
          </Link>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white uppercase font-['Montserrat',sans-serif]">
            Let&apos;s Build Your Solution Together
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Whether you are planning a fresh rollout or modernizing legacy infrastructure, MCT IT Solutions brings deep technical competence, agile delivery pods, and verified SLAs.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4 font-['Montserrat',sans-serif]">
            <Link
              href={`/contact?service=${encodeURIComponent(service.name)}`}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-none bg-[#0042a5] hover:bg-[#003380] text-white text-xs font-bold uppercase tracking-widest shadow-md transition-all"
            >
              <span>Schedule Discovery Session</span>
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
