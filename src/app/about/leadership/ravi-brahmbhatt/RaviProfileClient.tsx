"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  Mail,
  Star,
  Award,
  CheckCircle2,
  MapPin,
  Briefcase,
  Clock,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Code2,
  Layers,
  Building2,
} from "lucide-react";

export default function RaviProfileClient() {
  const cumulativeStats = [
    { label: "Upwork Job Success", value: "100%", sub: "Top Rated on Upwork", icon: Award, accent: "#16a34a" },
    { label: "Upwork Rating", value: "5.0 ★", sub: "Cumulative Client Score", icon: Star, accent: "#f1c40f" },
    { label: "Upwork Jobs & Hours", value: "7 / 1.5K+", sub: "Completed & Delivered", icon: Clock, accent: "#3482b9" },
    { label: "Experience", value: "16+ Years", sub: "Microsoft & Enterprise", icon: ShieldCheck, accent: "#f0624a" },
  ];

  const coreExpertise = [
    {
      title: "Dynamics 365 & Power Platform Architecture",
      desc: "Designing and deploying comprehensive solutions across Dynamics 365 CE (Sales, Customer Service, Marketing), Power Apps, Power Automate, and Power BI.",
    },
    {
      title: "AI-Enabled CRM Solutions",
      desc: "Integrating advanced AI capabilities to automate processes, predict customer behavior, and drive intelligent decision-making within your CRM.",
    },
    {
      title: "CRM Integrations & Migrations",
      desc: "Expertly connecting Dynamics 365 with third-party systems and executing flawless data migrations from legacy platforms.",
    },
    {
      title: "Business Central & ERP Consulting",
      desc: "Providing strategic guidance and technical implementation for Business Central, ensuring integrated financial and operational management.",
    },
    {
      title: "Advanced Customization & Development",
      desc: "Crafting bespoke workflows, plugins, and custom applications to meet unique business requirements.",
    },
  ];

  const workHistory = [
    {
      title: "Support for D365 CRM Customer Service Workspace",
      period: "Sep 12, 2025 – Mar 16, 2026",
      rating: 5,
      tags: ["JavaScript", "Implementation", "Microsoft Dynamics CRM", "C#"],
      summary:
        "Enterprise support and configuration for Dynamics 365 Customer Service Workspace, including Security Roles architecture and workspace customization.",
    },
    {
      title: "Dynamics 365 - Customer Service Support",
      period: "Aug 7, 2024 – Mar 11, 2026",
      rating: 5,
      tags: ["Microsoft Dynamics 365", "Customer Service", "Ongoing Support"],
      summary:
        "Long-term enterprise Dynamics 365 Customer Service consulting, optimization, and technical support engagement.",
    },
  ];

  const portfolioHighlights = [
    {
      title: "Legacy CRM Data Migration & Modernization Solution with Power Apps",
      tag: "Microsoft PowerApps • +4",
      desc: "End-to-end legacy CRM migration and modernization engineered with Power Apps and automated data pipelines.",
    },
    {
      title: "Power Apps Automated Customer Onboarding for Dynamics 365 & Business Central",
      tag: "Microsoft PowerApps • +4",
      desc: "Automated customer onboarding solution integrating Dynamics 365 CRM and Business Central ERP workflows.",
    },
  ];

  const skills = [
    "Microsoft Dynamics 365",
    "Microsoft Dynamics CRM",
    "Microsoft Dynamics ERP",
    "Microsoft Dynamics Development",
    "CRM Automation",
    "Omnichannel Automation",
    "Azure DevOps",
    "ASP.NET / ASP.NET MVC",
    ".NET Core",
    "Salesforce CPQ",
    "CPQ Apttus",
    "Intuit QuickBooks",
  ];

  const sectors = ["Banking", "Insurance", "Retail", "Real Estate"];

  return (
    <div id="page" className="flex flex-col w-full bg-[#fbfcfd] text-slate-800 antialiased selection:bg-[#3482b9] selection:text-white font-['Source_Sans_3',sans-serif]">

      {/* 1. HERO / EXECUTIVE HEADER */}
      <section className="relative w-full py-14 sm:py-20 text-white overflow-hidden bg-[#0b1b3d] border-b-4 border-[#3482b9]">
        <div
          className="absolute -top-10 -right-10 w-[420px] h-[420px] opacity-15 pointer-events-none z-0 bg-no-repeat bg-contain"
          style={{ backgroundImage: `url('/puzzle-and-dots.png')` }}
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <nav className="flex items-center flex-wrap gap-2 text-xs sm:text-sm font-semibold text-slate-300 mb-8 font-['Montserrat',sans-serif]">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#3482b9]" />
            <Link href="/about" className="hover:text-white transition-colors">About</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#3482b9]" />
            <Link href="/about/leadership" className="hover:text-white transition-colors">Leadership</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#3482b9]" />
            <span className="text-[#3482b9] font-bold">Ravi Brahmbhatt</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Portrait */}
            <div className="lg:col-span-3 flex justify-center lg:justify-start">
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-none overflow-hidden border-2 border-[#3482b9] bg-white shadow-2xl">
                <Image
                  src="/ravi-brahmbhatt.png"
                  alt="Ravi Brahmbhatt"
                  fill
                  priority
                  sizes="208px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Executive Identity */}
            <div className="lg:col-span-9 space-y-4 text-center lg:text-left">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-none bg-white/10 border-l-4 border-[#f1c40f] text-xs font-bold tracking-widest text-slate-100 uppercase font-['Montserrat',sans-serif]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#f1c40f]" />
                  <span>Top Rated on Upwork &bull; 100% Job Success</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-[#3482b9]/20 border border-[#3482b9] text-xs font-bold text-[#7dd3fc] font-['Montserrat',sans-serif]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Ahmedabad, India</span>
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white uppercase font-['Montserrat',sans-serif]">
                Ravi <span className="text-[#3482b9]">Brahmbhatt</span>
              </h1>

              <p className="text-sm sm:text-base font-bold text-[#7dd3fc] font-['Montserrat',sans-serif]">
                Microsoft Dynamics 365 &amp; Power Platform Architect &bull; Driving Business Transformation with AI-Enabled CRM Solutions
              </p>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl mx-auto lg:mx-0">
                Founder India, Chairman &amp; CEO at MCT IT Solutions (P) Ltd. With over 16 years of deep expertise, empowering businesses to achieve significant growth and operational efficiency through Microsoft Dynamics 365, Power Platform, and Business Central solutions.
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3 font-['Montserrat',sans-serif]">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-none bg-[#3482b9] hover:bg-[#1f6595] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md"
                >
                  <span>Connect &amp; Discuss Your Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="mailto:rmb@miraclecloud-technology.com"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-none bg-white/10 hover:bg-white/20 text-white border border-white/25 text-xs font-bold transition-all"
                >
                  <Mail className="w-4 h-4 text-[#f1c40f]" />
                  <span>rmb@miraclecloud-technology.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CUMULATIVE RATINGS & STATS BAR */}
      <section className="py-10 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {cumulativeStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="p-5 sm:p-6 bg-[#f8fafc] border border-slate-200 rounded-none flex items-center gap-4"
                  style={{ borderLeft: `4px solid ${stat.accent}` }}
                >
                  <div className="w-11 h-11 bg-[#0b1b3d] text-white flex items-center justify-center shrink-0 rounded-none">
                    <Icon className="w-5 h-5" style={{ color: stat.accent }} />
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-black text-[#0b1b3d] font-['Montserrat',sans-serif]">
                      {stat.value}
                    </div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-700 font-['Montserrat',sans-serif]">
                      {stat.label}
                    </div>
                    <div className="text-xs text-slate-500">{stat.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. ABOUT & CORE EXPERTISE */}
      <section className="py-14 sm:py-16 bg-[#fbfcfd] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Executive Overview & Sectors */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 p-6 sm:p-7 rounded-none shadow-sm space-y-4">
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
                <Building2 className="w-5 h-5 text-[#3482b9]" />
                <h2 className="text-base font-extrabold text-[#0b1b3d] uppercase tracking-wider font-['Montserrat',sans-serif]">
                  Executive Overview
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                My focus is on delivering scalable, AI-enabled CRM strategies that enhance sales, elevate customer service, streamline operations, and provide robust reporting capabilities.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                I partner with organizations seeking a visionary architect and lead consultant for complex Dynamics 365 implementations, seamless CRM integrations, data migrations, and continuous system optimization.
              </p>
              <div className="pt-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 font-['Montserrat',sans-serif]">
                  Industries Delivered
                </div>
                <div className="flex flex-wrap gap-2">
                  {sectors.map((sec) => (
                    <span
                      key={sec}
                      className="px-3 py-1 bg-[#f0f9ff] border border-[#bae6fd] text-xs font-bold text-[#0b1b3d] rounded-none"
                    >
                      {sec}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Skills Matrix */}
            <div className="bg-white border border-slate-200 p-6 sm:p-7 rounded-none shadow-sm space-y-4">
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
                <Code2 className="w-5 h-5 text-[#3482b9]" />
                <h2 className="text-base font-extrabold text-[#0b1b3d] uppercase tracking-wider font-['Montserrat',sans-serif]">
                  Verified Skills
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 bg-[#f8fafc] border border-slate-200 text-xs font-semibold text-slate-700 rounded-none"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: 5 Core Expertise Pillars */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2.5 mb-2">
              <Layers className="w-5 h-5 text-[#3482b9]" />
              <h2 className="text-base font-extrabold text-[#0b1b3d] uppercase tracking-wider font-['Montserrat',sans-serif]">
                Core Expertise
              </h2>
            </div>

            <div className="space-y-3.5">
              {coreExpertise.map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-slate-200 border-l-4 border-l-[#3482b9] p-5 rounded-none shadow-sm space-y-1.5"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#3482b9] shrink-0" />
                    <h3 className="text-sm sm:text-base font-bold text-[#0b1b3d] font-['Montserrat',sans-serif]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed pl-6">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. VERIFIED WORK HISTORY & PORTFOLIO HIGHLIGHTS */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Work History */}
          <div className="space-y-5">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-2.5">
                <Briefcase className="w-5 h-5 text-[#3482b9]" />
                <h2 className="text-base font-extrabold text-[#0b1b3d] uppercase tracking-wider font-['Montserrat',sans-serif]">
                  Verified Upwork Work History &amp; Ratings
                </h2>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#fefce8] border border-[#fde047] text-xs font-bold text-[#854d0e] rounded-none">
                <Star className="w-3.5 h-3.5 fill-[#f1c40f] text-[#f1c40f]" />
                <span>5.0 Upwork Cumulative Rating (4 Completed Jobs)</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {workHistory.map((job) => (
                <div
                  key={job.title}
                  className="bg-[#f8fafc] border border-slate-200 border-t-4 border-t-[#0b1b3d] p-6 rounded-none space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-sm sm:text-base font-bold text-[#0b1b3d] font-['Montserrat',sans-serif]">
                        {job.title}
                      </h3>
                      <div className="flex items-center gap-0.5 text-[#f59e0b] shrink-0">
                        {Array.from({ length: job.rating }).map((_, sIdx) => (
                          <Star key={sIdx} className="w-3.5 h-3.5 fill-[#f59e0b]" />
                        ))}
                      </div>
                    </div>
                    <div className="text-xs font-semibold text-slate-500">{job.period}</div>
                    <p className="text-sm text-slate-600 leading-relaxed">{job.summary}</p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 bg-white border border-slate-200 text-[11px] font-semibold text-slate-700 rounded-none"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Portfolio */}
          <div className="space-y-5 pt-4 border-t border-slate-100">
            <h2 className="text-base font-extrabold text-[#0b1b3d] uppercase tracking-wider font-['Montserrat',sans-serif]">
              Featured Portfolio Solutions (44+ Delivered)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {portfolioHighlights.map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-slate-200 border-l-4 border-l-[#3482b9] p-6 rounded-none shadow-sm space-y-2"
                >
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#3482b9] font-['Montserrat',sans-serif]">
                    {item.tag}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-[#0b1b3d] font-['Montserrat',sans-serif]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Back & CTA */}
          <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100">
            <Link
              href="/about/leadership"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#3482b9] hover:text-[#0b1b3d] transition-colors font-['Montserrat',sans-serif]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Leadership</span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-none bg-[#0b1b3d] hover:bg-[#3482b9] text-white text-xs font-bold uppercase tracking-wider transition-colors font-['Montserrat',sans-serif]"
            >
              <span>Elevate Your CRM Strategy</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
