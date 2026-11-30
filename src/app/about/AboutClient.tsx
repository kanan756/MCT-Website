"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  Users,
  Compass,
  Eye,
  Laptop,
  Globe,
  BarChart2,
  CheckCircle2,
  TrendingUp,
  Mail,
  Layers,
  Rocket,
  Clock,
  Award,
  BadgeCheck,
  Sparkles,
  Target,
  Building2,
  Cpu,
  Workflow
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

export default function AboutPage() {
  const whatWeDoCapabilities = [
    {
      title: "Consulting & Architecture",
      desc: "Business-first discovery, fit-gap analysis, and architecture blueprints for enterprise digital transformations.",
      icon: Compass,
    },
    {
      title: "Implementation & Rollout",
      desc: "End-to-end deployment of Microsoft Dynamics 365, Business Central, and enterprise ERP ecosystems.",
      icon: Rocket,
    },
    {
      title: "Custom AL & Extensions",
      desc: "Bespoke development, AppSource add-ons, and tailored modules that fit complex organizational workflows.",
      icon: Cpu,
    },
    {
      title: "Integration & Automation",
      desc: "Seamless connectivity with third-party APIs, legacy databases, e-invoicing portals (ZATCA, UAE), and Power Automate.",
      icon: Workflow,
    },
    {
      title: "Dedicated SLA & Support",
      desc: "Mission-critical maintenance, P0/P1 rapid response within 2–4 hours, and ongoing functional enhancement.",
      icon: ShieldCheck,
    },
  ];

  const coreValues = [
    {
      title: "Integrity & Transparency",
      desc: "We communicate with radical honesty—offering predictable budgets, measurable timelines, and verified architectural standards.",
      icon: ShieldCheck,
    },
    {
      title: "Innovation with Precision",
      desc: "We bring modern AI, cloud-native automation, and proven engineering discipline to eliminate manual overhead.",
      icon: Sparkles,
    },
    {
      title: "Client-Centric Partnership",
      desc: "Your business outcomes dictate our success. We operate as an embedded technology arm rather than a detached vendor.",
      icon: Target,
    },
    {
      title: "Continuous Excellence",
      desc: "Our agile certified squads invest constantly in Microsoft certifications, best-in-class tooling, and iterative quality.",
      icon: Award,
    },
  ];

  const milestones = [
    {
      year: "Foundation",
      title: "Inception & India Operations",
      desc: "Founded by seasoned Microsoft enterprise specialists with a single anchor global client and a mission to deliver agile CRM solutions.",
    },
    {
      year: "Expansion",
      title: "Global Client Footprint & Business Central",
      desc: "Expanded delivery into Microsoft Dynamics 365 Business Central ERP, serving enterprise clients across India, UAE, and Singapore.",
    },
    {
      year: "Innovation",
      title: "Proprietary Product Add-ons",
      desc: "Launched CleanMail Pro, SalesPro, MultiSelect Option Set, and INTX TaxInvoicePro—expanding AppSource and enterprise software utilities.",
    },
    {
      year: "Today & Beyond",
      title: "Enterprise AI & Cloud Integrations",
      desc: "Scaling IntelliKB AI knowledge platform, automated compliance integrations (ZATCA / UAE E-Invoicing), and robust 2–4hr SLA guarantees.",
    },
  ];

  const leaders = [
    {
      name: "Ravi Brahmbhatt",
      role: "Founder India, Chairman & CEO",
      image: "/ravi-brahmbhatt.png",
      bio: "Microsoft certified leader with 8+ years of enterprise engineering experience, architecting global CRM/ERP transformations across multinational enterprises.",
      email: "rmb@miraclecloud-technology.com",
    },
    {
      name: "Nihal Bhatasna",
      role: "Chief Technology Officer",
      image: "/nihal.png",
      bio: "Leads technical strategy, architecture governance, and modern cloud platforms, driving rigorous delivery standards across all client deployments.",
      email: "nbhatasna@miraclecloud-technology.com",
    },
    {
      name: "Sunny Macwan",
      role: "Chief Information Officer",
      image: "/sunny_01.png",
      bio: "Oversees enterprise systems architecture, security infrastructure, and vendor technology alignment to ensure seamless operational continuity.",
      email: "sunnym@miraclecloud-technology.com",
    },
    {
      name: "Nilesh Kalma",
      role: "Chief Financial Officer",
      image: "/nilesh-scaled-thegem-person.jpg",
      bio: "Heads corporate financial governance, capital planning, and commercial risk management to ensure long-term stability and sustainable growth.",
      email: "nkalma@miraclecloud-technology.com",
    },
    {
      name: "Kaushal Lalani",
      role: "Resource Manager",
      image: "/kaushal-scaled-thegem-person.jpg",
      bio: "Specializes in talent orchestration, agile pod allocations, and sprint workload balancing to guarantee on-time project execution.",
      email: "klalani@miraclecloud-technology.com",
    },
  ];

  const credentials = [
    {
      badge: "Partner Ecosystem",
      title: "Microsoft Dynamics 365 & Power Platform",
      issuer: "Microsoft Certified Competency",
      desc: "Verified technical alignment in Dynamics 365 Sales, Customer Service, Business Central, and Power Automate architectures.",
    },
    {
      badge: "Delivery Discipline",
      title: "Agile SDLC & DevOps CI/CD",
      issuer: "Certified Scrum & Agile Frameworks",
      desc: "Sprint-driven deployment pipelines ensuring zero-downtime releases, automated regression testing, and code review governance.",
    },
    {
      badge: "Regulatory Readiness",
      title: "E-Invoicing & Compliance Engineering",
      issuer: "ZATCA (KSA) & UAE Tax Authorities",
      desc: "Proven cryptographic Phase 2 XML/JSON transmission, QR code generation, and official tax authority clearance integrations.",
    },
    {
      badge: "SLA Commitment",
      title: "P0 / P1 Mission-Critical Response",
      issuer: "Enterprise Service Level Guarantee",
      desc: "Contractually committed incident response under 2–4 hours for critical core operations and business-halting pipeline blockers.",
    },
  ];

  const whyChoosePoints = [
    {
      title: "Comprehensive Process",
      desc: "From planning and requirements definition to development, testing and delivery, we ensure every project meets and exceeds expectations.",
    },
    {
      title: "Certified Expertise",
      desc: "Our team specializes in Microsoft Dynamics 365, Business Central, Power Platform and Agile, bringing years of experience and precision to every solution.",
    },
    {
      title: "Tailored Efficiency",
      desc: "Custom solutions designed to enhance operational efficiency across multiple devices and platforms.",
    },
    {
      title: "Cost-Effective Innovation",
      desc: "Creative strategies that reduce development costs while maximizing value and ROI.",
    },
    {
      title: "Proven Results",
      desc: "Trusted by worldwide clients to deliver solutions that enhance productivity and transform businesses, resulting in measurable growth and a high ROI.",
    },
    {
      title: "Data-driven Decision-Making",
      desc: "We do not work with assumptions or gut feelings, we rely on frequent and diligent feedback from our clients to minimize risk and deliver verified value.",
    },
  ];

  return (
    <div id="page" className="flex flex-col w-full bg-white text-slate-800 antialiased selection:bg-[#0042a5] selection:text-white font-['Source_Sans_3',sans-serif]">

      {/* ============================================================== */}
      {/* 1. HERO BANNER - PORTO STYLE                                   */}
      {/* ============================================================== */}
      <section className="relative w-full py-20 sm:py-24 lg:py-28 text-white overflow-hidden bg-[#0b1b3d] border-b-4 border-[#0042a5]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/bg-aboutus.png"
            alt="About MCT IT Solutions Background"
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
          <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-300 mb-6 font-['Montserrat',sans-serif]">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#f1c40f]" />
            <span className="text-[#3482b9]">About Us</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-none bg-white/10 border border-white/20 text-xs font-bold tracking-widest text-[#f1c40f] uppercase mb-6 font-['Montserrat',sans-serif]">
            <span>MCT IT Solutions (P) Ltd.</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight max-w-4xl mx-auto mb-6 tracking-tight font-['Montserrat',sans-serif]">
            About <span className="text-[#3482b9]">Us</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-200 leading-relaxed max-w-3xl mx-auto font-normal">
            Founded by seasoned Microsoft enterprise specialists to deliver tailored Microsoft Dynamics 365, Business Central, and Power Platform solutions worldwide.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-8 font-['Montserrat',sans-serif]">
            <Link
              href="/contact"
              className="bg-[#0042a5] hover:bg-[#003380] text-white px-8 py-3.5 rounded-none font-bold text-xs tracking-widest uppercase transition-all shadow-md inline-flex items-center gap-2"
            >
              <span>Connect With Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#story"
              className="px-8 py-3.5 rounded-none font-bold text-xs tracking-widest uppercase bg-transparent hover:bg-white/10 text-white border border-white/30 transition-all"
            >
              Our Story &amp; Leadership
            </a>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. COMPANY OVERVIEW - PORTO STAGGERED OVERLAPPING CARDS         */}
      {/* ============================================================== */}
      <section id="story" className="py-20 sm:py-24 bg-white border-b border-slate-200 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            
            {/* Left Column: Porto Staggered Overlapping Cards with Puzzle Watermark */}
            <div className="lg:col-span-6 relative pb-10 sm:pb-12 lg:pb-0">
              <div className="relative w-full max-w-lg mx-auto lg:max-w-none">
                {/* Porto Official Puzzle and Dots Background Image */}
                <div className="absolute -top-16 -left-20 sm:-left-24 w-[380px] sm:w-[480px] h-[380px] sm:h-[480px] pointer-events-none z-0 opacity-75 select-none">
                  <Image
                    src="/puzzle-and-dots.png"
                    alt="Puzzle and dots background"
                    fill
                    className="object-contain object-left-top"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 relative z-10">
                  {/* Card 1: Enterprise Strategy */}
                  <div className="rounded-none bg-white border border-slate-200 shadow-[0_15px_45px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col sm:-translate-y-4 hover:-translate-y-6 transition-transform duration-300">
                    <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                      <Image
                        src="/solutions-perspective.jpg"
                        alt="Enterprise Strategy & Engineering"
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
                            Strategy &amp; Architecture
                          </h4>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Tailored Dynamics 365 and Business Central roadmaps, fit-gap analysis, and risk-free prototypes.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card 2: Agile Velocity */}
                  <div className="rounded-none bg-white border border-slate-200 shadow-[0_15px_45px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col sm:translate-y-6 hover:translate-y-4 transition-transform duration-300">
                    <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                      <Image
                        src="/aboutsusbanner.png"
                        alt="Agile Delivery Velocity"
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
                            Agile Delivery
                          </h4>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Certified engineering squads delivering rapid AL code extensions, automated CI/CD, and 24/7 SLA pods.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Text */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 font-['Montserrat',sans-serif]">
                  COMPANY OVERVIEW
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0b1b3d] tracking-tight font-['Montserrat',sans-serif] leading-tight">
                Architecting Enterprise Agility Through Microsoft Technology
              </h2>
              <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                <p>
                  MCT IT Solutions Pvt Ltd is a fast-emerging technology consulting and software engineering firm founded by seasoned industry practitioners. We engineer mission-critical CRM and ERP systems for enterprises navigating operational complexity.
                </p>
                <p>
                  Rather than imposing monolithic, one-size-fits-all software, we calibrate Microsoft Dynamics 365, Business Central, and the Power Platform to our clients&apos; exact operational logic. Our team acts as an agile engineering extension, bridging business discovery with verifiable deployment velocity.
                </p>
              </div>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-bold text-slate-700 font-['Montserrat',sans-serif]">
                <div className="p-3 bg-slate-50 border border-slate-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0042a5] shrink-0" />
                  <span>30+ Certified Technologists</span>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0042a5] shrink-0" />
                  <span>Global Client Delivery</span>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0042a5] shrink-0" />
                  <span>20% Efficiency Uplift</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. CAPABILITIES MATRIX - SQUARE SHARP CARDS                     */}
      {/* ============================================================== */}
      <section className="py-20 sm:py-24 bg-[#f8fafc] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 font-['Montserrat',sans-serif]">
              WHAT WE DO
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0b1b3d] tracking-tight font-['Montserrat',sans-serif]">
              End-to-End Enterprise Delivery Capabilities
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              From initial gap assessment to custom AL code and production SLAs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {whatWeDoCapabilities.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <div
                  key={idx}
                  className="p-8 rounded-none bg-white border border-slate-200 shadow-sm hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] hover:border-[#0042a5] transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-none bg-slate-100 text-[#0042a5] flex items-center justify-center group-hover:bg-[#0042a5] group-hover:text-white transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-4 h-0.5 bg-[#f1c40f] inline-block" />
                      <h3 className="text-base font-bold uppercase text-[#0b1b3d] tracking-wide font-['Montserrat',sans-serif]">
                        {cap.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {cap.desc}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-100 mt-6 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400 group-hover:text-[#0042a5] transition-colors font-['Montserrat',sans-serif]">
                    <span>Verified Scope</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}

            {/* View Full Services Tile */}
            <div className="p-8 rounded-none bg-[#0b1b3d] text-white border border-[#0042a5] shadow-lg flex flex-col justify-between group">
              <div className="space-y-4">
                <span className="text-[11px] font-bold text-[#f1c40f] uppercase tracking-widest font-['Montserrat',sans-serif]">
                  Full Service Catalog
                </span>
                <h3 className="text-xl font-bold uppercase text-white font-['Montserrat',sans-serif]">
                  Explore All Solutions
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Discover detailed breakdowns of Dynamics 365 CRM, Business Central ERP, Power Apps, and Automated Integrations.
                </p>
              </div>
              <div className="pt-6">
                <Link
                  href="/services"
                  className="w-full py-3.5 px-5 rounded-none bg-[#0042a5] hover:bg-[#003380] text-white font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-md font-['Montserrat',sans-serif]"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. MISSION, VISION & VALUES                                    */}
      {/* ============================================================== */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            
            {/* Mission Box */}
            <div className="p-8 sm:p-10 rounded-none bg-white border border-slate-200 shadow-[0_15px_45px_rgba(0,0,0,0.06)] flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-none bg-[#0b1b3d] text-white flex items-center justify-center">
                  <Target className="w-6 h-6 text-[#f1c40f]" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-1 bg-[#f1c40f] inline-block" />
                  <h2 className="text-2xl font-extrabold text-[#0b1b3d] tracking-tight font-['Montserrat',sans-serif] uppercase">
                    Our Mission
                  </h2>
                </div>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  To empower global businesses by delivering adaptable, high-precision Microsoft Dynamics 365, Business Central, and Power Platform solutions that accelerate productivity and eliminate operational friction.
                </p>
                <ul className="space-y-3 text-xs sm:text-sm text-slate-700 font-medium pt-2">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0042a5] shrink-0" />
                    <span>Personalized ERP/CRM architectures tailored to business logic</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0042a5] shrink-0" />
                    <span>Transparent collaboration with zero speculative budget surprises</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0042a5] shrink-0" />
                    <span>Continuous improvement keeping clients future-ready</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Vision Box */}
            <div className="p-8 sm:p-10 rounded-none bg-white border border-slate-200 shadow-[0_15px_45px_rgba(0,0,0,0.06)] flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-none bg-[#0b1b3d] text-white flex items-center justify-center">
                  <Eye className="w-6 h-6 text-[#f1c40f]" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-1 bg-[#f1c40f] inline-block" />
                  <h2 className="text-2xl font-extrabold text-[#0b1b3d] tracking-tight font-['Montserrat',sans-serif] uppercase">
                    Our Vision
                  </h2>
                </div>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  To become the most dependable and value-driven Microsoft Solutions Partner, recognized internationally for engineering excellence, rapid deployment velocity, and lasting client trust.
                </p>
                <div className="p-5 rounded-none bg-slate-50 border border-slate-200 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-none bg-[#0042a5] text-white flex items-center justify-center font-bold text-base shrink-0 font-['Montserrat',sans-serif]">
                    20%
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#0b1b3d] uppercase tracking-wide font-['Montserrat',sans-serif]">
                      Average Operational Efficiency Uplift
                    </div>
                    <div className="text-xs text-slate-500">
                      Delivered across client enterprise workflows
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Core Values Grid */}
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center">
              <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 font-['Montserrat',sans-serif]">
                GUIDING PRINCIPLES
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0b1b3d] tracking-tight font-['Montserrat',sans-serif] mt-2">
                Our Core Values
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {coreValues.map((val, idx) => {
                const Icon = val.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-none bg-white border border-slate-200 shadow-sm hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] hover:border-[#0042a5] transition-all flex flex-col justify-between group"
                  >
                    <div className="space-y-3">
                      <div className="w-10 h-10 rounded-none bg-slate-100 text-[#0042a5] flex items-center justify-center group-hover:bg-[#0042a5] group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h4 className="text-base font-bold uppercase text-[#0b1b3d] font-['Montserrat',sans-serif]">
                        {val.title}
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {val.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 5. VERIFIED MILESTONES TIMELINE - SQUARE PORTO BOXES           */}
      {/* ============================================================== */}
      <section className="py-20 sm:py-24 bg-[#f8fafc] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 font-['Montserrat',sans-serif]">
              COMPANY JOURNEY
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0b1b3d] tracking-tight font-['Montserrat',sans-serif]">
              Key Milestones in Our Evolution
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              A consistent trajectory of technical specialization and verified delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {milestones.map((m, idx) => (
              <div
                key={idx}
                className="relative p-7 rounded-none bg-white border border-slate-200 shadow-sm hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] hover:border-[#0042a5] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-none text-xs font-bold uppercase tracking-widest text-[#0042a5] bg-blue-50 border border-blue-100 mb-4 font-['Montserrat',sans-serif]">
                    {m.year}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold uppercase text-[#0b1b3d] mb-2 font-['Montserrat',sans-serif]">
                    {m.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {m.desc}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 mt-6 flex items-center gap-1.5 text-xs font-bold text-[#0042a5] uppercase tracking-wider font-['Montserrat',sans-serif]">
                  <BadgeCheck className="w-4 h-4" />
                  <span>Verified Milestone</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 6. EXECUTIVE LEADERSHIP SPOTLIGHT                              */}
      {/* ============================================================== */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="relative rounded-none bg-[#0b1b3d] text-white p-8 sm:p-12 lg:p-14 overflow-hidden shadow-2xl border-2 border-[#0042a5]">
            {/* Ambient Puzzle Watermark */}
            <div className="absolute top-0 right-0 w-80 h-80 opacity-10 pointer-events-none select-none">
              <Image
                src="/puzzle-and-dots.png"
                alt="Puzzle pattern"
                fill
                className="object-contain"
              />
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              {/* Left Column: Heading, Vision & Action */}
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-none text-[11px] font-bold tracking-widest uppercase text-[#f1c40f] bg-white/10 border border-white/20 font-['Montserrat',sans-serif]">
                  <span className="w-2 h-2 rounded-none bg-[#f1c40f]" />
                  Executive Leadership
                </div>

                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight font-['Montserrat',sans-serif]">
                  Guided by Experienced Enterprise{" "}
                  <span className="text-[#3482b9]">
                    Architects &amp; Visionaries
                  </span>
                </h2>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  Our executive team combines over 25+ years of cumulative expertise across Microsoft Dynamics 365, enterprise ERP/CRM modernization, cloud infrastructure, and AI engineering. Discover the leaders shaping our technology strategy and client delivery worldwide.
                </p>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-4 font-['Montserrat',sans-serif]">
                  <Link
                    href="/about/leadership"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-none bg-[#0042a5] hover:bg-[#003380] text-white text-xs font-bold uppercase tracking-widest transition-all shadow-md"
                  >
                    <span>Meet the Full Leadership Team</span>
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </Link>

                  <a
                    href="mailto:rmb@miraclecloud-technology.com"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-none bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-widest transition-all border border-white/20"
                  >
                    <Mail className="w-4 h-4 text-[#f1c40f] shrink-0" />
                    <span>Connect with Leadership</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Leadership Preview Showcase */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center w-full">
                <div className="w-full max-w-lg p-6 sm:p-8 rounded-none bg-[#102a5c]/80 border border-white/10 backdrop-blur-md flex flex-col items-center text-center space-y-5 shadow-2xl">
                  
                  {/* Overlapping Circle Portraits matching exact design */}
                  <div className="flex items-center justify-center -space-x-3 sm:-space-x-4 py-2">
                    {leaders.slice(0, 5).map((l, idx) => (
                      <div
                        key={idx}
                        className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-white shadow-xl bg-white transition-transform duration-300 hover:scale-110 hover:z-20 shrink-0"
                        style={{ zIndex: idx + 1 }}
                        title={`${l.name} - ${l.role}`}
                      >
                        <Image
                          src={l.image}
                          alt={l.name}
                          fill
                          sizes="(max-width: 640px) 64px, 80px"
                          className="object-cover object-top"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Eyebrow & Names matching exact typography & styling */}
                  <div className="space-y-2 px-2 max-w-md">
                    <p className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#38bdf8] font-['Montserrat',sans-serif]">
                      5 EXECUTIVE DIRECTORS &amp; HEADS
                    </p>
                    <p className="text-sm sm:text-base text-slate-200 font-medium leading-relaxed font-['Source_Sans_3',sans-serif]">
                      Ravi Brahmbhatt • Nihal Bhatasna • Sunny Macwan • Nilesh Kalma • Kaushal Lalani
                    </p>
                  </div>

                  {/* Read detailed executive bios link */}
                  <div className="pt-2">
                    <Link
                      href="/about/leadership"
                      className="text-xs sm:text-sm font-bold text-[#00b4d8] hover:text-[#38bdf8] inline-flex items-center justify-center gap-1.5 group transition-colors font-['Montserrat',sans-serif]"
                    >
                      <span>Read detailed executive bios &amp; roles</span>
                      <ChevronRight className="w-4 h-4 text-[#00b4d8] group-hover:translate-x-1 transition-transform shrink-0" />
                    </Link>
                  </div>

                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 7. DEDICATED CREDENTIALS & PARTNERSHIPS                        */}
      {/* ============================================================== */}
      <section className="py-20 sm:py-24 bg-[#0b1b3d] text-white border-b-4 border-[#0042a5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 font-['Montserrat',sans-serif]">
              VERIFIED STANDARDS
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight font-['Montserrat',sans-serif]">
              Credentials &amp; Ecosystem Partnerships
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Certified technical competence, agile frameworks, and compliance standards backing every deployment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {credentials.map((cred, idx) => (
              <div
                key={idx}
                className="p-7 rounded-none bg-white/[0.04] border border-white/15 hover:border-[#0042a5] hover:bg-white/[0.08] transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#f1c40f] bg-white/10 px-2.5 py-1 rounded-none border border-white/20 font-['Montserrat',sans-serif]">
                      {cred.badge}
                    </span>
                    <BadgeCheck className="w-5 h-5 text-emerald-400" />
                  </div>
                  <h3 className="text-base font-bold uppercase text-white font-['Montserrat',sans-serif] leading-snug">
                    {cred.title}
                  </h3>
                  <div className="text-xs font-semibold text-slate-300">
                    {cred.issuer}
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {cred.desc}
                  </p>
                </div>
                <div className="pt-4 border-t border-white/10 mt-6 flex items-center gap-1.5 text-[11px] font-bold text-emerald-400 uppercase tracking-wider font-['Montserrat',sans-serif]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Active &amp; Verified</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 8. WHY CHOOSE & FINAL CONSULTATION CTA                         */}
      {/* ============================================================== */}
      <section className="relative py-20 sm:py-24 bg-white border-b border-slate-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="text-center max-w-4xl mx-auto space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 font-['Montserrat',sans-serif]">
              CORE STRENGTHS
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0b1b3d] tracking-tight uppercase leading-tight font-['Montserrat',sans-serif]">
              Transforming Ideas Into Impactful Solutions for a Brighter Business Future
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start max-w-6xl mx-auto">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 border border-slate-200 text-[#0042a5] text-xs font-bold uppercase tracking-wider font-['Montserrat',sans-serif]">
                <span>Why Choose MCT IT Solutions?</span>
              </div>
              <div className="space-y-4 pt-2">
                {whyChoosePoints.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3.5 group">
                    <div className="w-5 h-5 rounded-none bg-slate-100 text-[#0042a5] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#0042a5] group-hover:text-white transition-colors">
                      <TrendingUp className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                      <strong className="text-[#0b1b3d] font-bold">{item.title}</strong>
                      <span className="text-slate-400"> – </span>
                      <span>{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6 flex flex-col justify-start">
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                At MCT IT Solutions, we transform complex business challenges into innovative solutions by leveraging our expertise in Microsoft Dynamics 365 and Business Central. Our streamlined approach combines technical proficiency with deep client collaboration.
              </p>
              <div className="relative w-full aspect-[16/9] rounded-none overflow-hidden shadow-md border border-slate-200 bg-white group hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] transition-all duration-300">
                <Image
                  src="/Why Choose MCT IT Solutions.png"
                  alt="Why Choose MCT IT Solutions - Reliable Solutions. Stronger Business. Lasting Impact."
                  fill
                  className="object-contain sm:object-cover sm:object-center group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* Final Call to Action */}
          <div className="max-w-4xl mx-auto p-8 sm:p-12 rounded-none bg-[#0b1b3d] text-white text-center space-y-6 shadow-xl border-2 border-[#0042a5]">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-['Montserrat',sans-serif]">
              Ready to Accelerate Your Business Transformation?
            </h3>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
              Schedule a technical consultation with our solution architects to evaluate your Dynamics 365, Business Central, or Power Platform roadmap.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4 font-['Montserrat',sans-serif]">
              <Link
                href="/contact"
                className="bg-[#0042a5] hover:bg-[#003380] text-white px-8 py-3.5 rounded-none font-bold text-xs tracking-widest uppercase transition-all shadow-md inline-flex items-center gap-2"
              >
                <span>Schedule a Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact?type=poc"
                className="px-8 py-3.5 rounded-none font-bold text-xs tracking-widest uppercase bg-transparent hover:bg-white/10 text-white border border-white/30 transition-all"
              >
                Request a 5-Day POC
              </Link>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
