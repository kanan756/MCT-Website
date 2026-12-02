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
  Globe2,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Code2,
} from "lucide-react";

export default function RaviProfileClient() {
  const cumulativeStats = [
    { label: "Job Success Score", value: "100%", sub: "Consistent Delivery", icon: Award },
    { label: "Cumulative Rating", value: "5.0 / 5.0", sub: "Client Satisfaction", icon: Star },
    { label: "Experience", value: "16+ Years", sub: "Microsoft & Enterprise", icon: Clock },
    { label: "Global Reach", value: "MNCs", sub: "US, UK, UAE, India, AU", icon: Globe2 },
  ];

  const coreSkills = [
    "Microsoft Dynamics 365 Business Central",
    "Dynamics 365 CRM / Customer Engagement",
    "AL Language & Extension Architecture",
    "Power Platform (Power Apps & Power Automate)",
    "UAE & ZATCA E-Invoicing Integration",
    "Azure Cloud & CI/CD DevOps",
    "Enterprise ERP Modernization",
    "AI & Document Intelligence (IntelliKB)",
  ];

  const clientHighlights = [
    {
      title: "Enterprise Dynamics 365 Business Central & CI/CD Automation",
      region: "Global Enterprise",
      rating: 5,
      feedback:
        "Exceptional technical depth in Microsoft Dynamics 365 Business Central on-premises and cloud architecture. Delivered automated CI/CD pipelines and clean AL extensions ahead of schedule.",
    },
    {
      title: "UAE E-Invoicing & Compliance Integration for Business Central",
      region: "Middle East (UAE)",
      rating: 5,
      feedback:
        "Deep domain understanding of regulatory e-invoicing workflows and ERP integration. Clear communication, reliable milestones, and zero-downtime deployment.",
    },
    {
      title: "Dynamics 365 CRM Sales & Customer Service Modernization",
      region: "North America",
      rating: 5,
      feedback:
        "Transformed our legacy CRM into a unified Dynamics 365 platform with custom validation tools and automated reporting. Highly recommended for complex enterprise builds.",
    },
  ];

  return (
    <div id="page" className="flex flex-col w-full bg-[#fbfcfd] text-slate-800 antialiased selection:bg-[#3482b9] selection:text-white font-['Source_Sans_3',sans-serif]">

      {/* 1. HERO / EXECUTIVE HEADER */}
      <section className="relative w-full py-16 sm:py-20 lg:py-24 text-white overflow-hidden bg-[#0b1b3d] border-b-4 border-[#3482b9]">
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
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-none bg-white/10 border-l-4 border-[#f1c40f] text-xs font-bold tracking-widest text-slate-100 uppercase font-['Montserrat',sans-serif]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#f1c40f]" />
                <span>Verified Public Executive Profile</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white uppercase font-['Montserrat',sans-serif]">
                Ravi <span className="text-[#3482b9]">Brahmbhatt</span>
              </h1>

              <p className="text-sm sm:text-base font-bold uppercase tracking-wider text-[#7dd3fc] font-['Montserrat',sans-serif]">
                Founder India, Chairman &amp; CEO &bull; Microsoft Certified Solutions Architect
              </p>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl mx-auto lg:mx-0">
                B.Tech. Computer Science graduate and Microsoft Certified leader with 16+ years of experience delivering enterprise-grade Dynamics 365, ERP/CRM, Cloud, and AI solutions for multinational organizations worldwide.
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3 font-['Montserrat',sans-serif]">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-none bg-[#3482b9] hover:bg-[#1f6595] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md"
                >
                  <span>Schedule a Consultation</span>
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

      {/* 2. CUMULATIVE RATINGS & PERFORMANCE BAR */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {cumulativeStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="p-6 bg-[#f8fafc] border border-slate-200 border-l-4 border-l-[#3482b9] rounded-none flex items-center gap-4"
                >
                  <div className="w-11 h-11 bg-[#0b1b3d] text-white flex items-center justify-center shrink-0 rounded-none">
                    <Icon className="w-5 h-5 text-[#7dd3fc]" />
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

      {/* 3. CORE SPECIALIZATIONS & CLIENT RATINGS */}
      <section className="py-16 sm:py-20 bg-[#fbfcfd] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Expertise */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 p-7 rounded-none shadow-sm space-y-5">
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
                <Code2 className="w-5 h-5 text-[#3482b9]" />
                <h2 className="text-base font-extrabold text-[#0b1b3d] uppercase tracking-wider font-['Montserrat',sans-serif]">
                  Technical Specializations
                </h2>
              </div>

              <div className="space-y-2.5">
                {coreSkills.map((skill) => (
                  <div key={skill} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#3482b9] shrink-0 mt-0.5" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
                <MapPin className="w-4 h-4 text-[#3482b9]" />
                <span>Headquarters: Ahmedabad, India &bull; Global Delivery</span>
              </div>
            </div>
          </div>

          {/* Right: Cumulative Client Reviews */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2.5">
                <Briefcase className="w-5 h-5 text-[#3482b9]" />
                <h2 className="text-base font-extrabold text-[#0b1b3d] uppercase tracking-wider font-['Montserrat',sans-serif]">
                  Client Feedback &amp; Cumulative Ratings
                </h2>
              </div>
              <div className="inline-flex items-center gap-1 px-3 py-1 bg-[#f0fdf4] border border-[#bbf7d0] text-xs font-bold text-[#15803d] rounded-none">
                <Star className="w-3.5 h-3.5 fill-[#15803d]" />
                <span>5.0 Average Rating</span>
              </div>
            </div>

            <div className="space-y-4">
              {clientHighlights.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 border-l-4 border-l-[#0b1b3d] hover:border-l-[#3482b9] p-6 rounded-none shadow-sm space-y-3 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-[#0b1b3d] font-['Montserrat',sans-serif]">
                        {item.title}
                      </h3>
                      <span className="text-xs font-semibold text-[#3482b9]">{item.region}</span>
                    </div>
                    <div className="flex items-center gap-0.5 text-[#f59e0b]">
                      {Array.from({ length: item.rating }).map((_, sIdx) => (
                        <Star key={sIdx} className="w-4 h-4 fill-[#f59e0b]" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    &ldquo;{item.feedback}&rdquo;
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/about/leadership"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#3482b9] hover:text-[#0b1b3d] transition-colors font-['Montserrat',sans-serif]"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Leadership Overview</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
