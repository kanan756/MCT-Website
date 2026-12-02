"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Mail, User } from "lucide-react";

export default function LeadershipPage() {
  const leaders = [
    {
      name: "Ravi Brahmbhatt",
      role: "Founder India, Chairman & CEO",
      image: "/ravi-brahmbhatt.png",
      bio: "Ravi is a B.Tech. graduate in computer science and a Microsoft certified with 16+ years of experience in providing enterprise level of solutions to various MNC’s across the globe. With his leadership vision he founded India office 4 years ago with only one client on board. With his vision, leadership and guidance MCT IT Solutions Pvt. Ltd. has reached many heights with branches across the globe.",
      email: "rmb@miraclecloud-technology.com",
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
            alt="Leadership Background"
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
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#f1c40f]" />
            <Link href="/about" className="hover:text-white transition-colors">About Us</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#f1c40f]" />
            <span className="text-[#3482b9]">Leadership</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-none bg-white/10 border border-white/20 text-xs font-bold tracking-widest text-[#f1c40f] uppercase mb-6 font-['Montserrat',sans-serif]">
            <span>MCT IT Solutions (P) Ltd.</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight max-w-4xl mx-auto mb-4 tracking-tight font-['Montserrat',sans-serif]">
            Our <span className="text-[#3482b9]">Leadership</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl mx-auto font-normal">
            Visionary leadership driving enterprise excellence, Microsoft Dynamics specialization, and forward-thinking engineering.
          </p>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. OUR LEADER: CENTERED EXECUTIVE PROFILE                      */}
      {/* ============================================================== */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">

          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 font-['Montserrat',sans-serif]">
              EXECUTIVE LEADERSHIP
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1b3d] tracking-tight uppercase font-['Montserrat',sans-serif]">
              Our Leader
            </h2>
            <div className="w-12 h-1 bg-[#f1c40f] mx-auto mt-2" />
          </div>

          {/* Centered Executive Split Card */}
          <div className="max-w-4xl mx-auto">
            {leaders.map((leader, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-12 rounded-none bg-white border border-slate-200 border-t-4 border-t-[#3482b9] shadow-[0_12px_36px_rgba(11,27,61,0.06)] overflow-hidden transition-all duration-300 group"
              >
                {/* Left Portrait Column */}
                <div className="md:col-span-4 bg-[#f8fafc] border-b md:border-b-0 md:border-r border-slate-200 p-8 flex flex-col items-center justify-center">
                  <div className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-none overflow-hidden border-2 border-[#0b1b3d]/15 group-hover:border-[#3482b9] shadow-md bg-white shrink-0 transition-colors duration-300">
                    {leader.image && leader.image !== "/" ? (
                      <Image
                        src={leader.image}
                        alt={leader.name}
                        fill
                        sizes="192px"
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#0b1b3d] flex flex-col items-center justify-center text-white">
                        <span className="text-2xl font-bold tracking-wider font-['Montserrat',sans-serif]">
                          {leader.name.split(" ").map((n) => n[0]).join("")}
                        </span>
                        <span className="text-[10px] font-bold text-[#f1c40f] uppercase tracking-widest mt-0.5">MCT</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Bio & Contact Column */}
                <div className="md:col-span-8 p-7 sm:p-10 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#0b1b3d] uppercase tracking-tight font-['Montserrat',sans-serif]">
                        {leader.name}
                      </h3>
                      <div className="inline-block px-3.5 py-1.5 bg-[#f0f9ff] border border-[#bae6fd] border-l-4 border-l-[#3482b9] text-xs font-bold text-[#0b1b3d] tracking-wide uppercase font-['Montserrat',sans-serif]">
                        {leader.role}
                      </div>
                    </div>

                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
                      {leader.bio}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                    <a
                      href={`mailto:${leader.email}`}
                      className="inline-flex items-center justify-center gap-2.5 py-3 px-5 rounded-none bg-[#0b1b3d] hover:bg-[#3482b9] text-white text-xs font-bold transition-all duration-300 font-['Montserrat',sans-serif]"
                    >
                      <Mail className="w-4 h-4 shrink-0" />
                      <span>{leader.email}</span>
                    </a>
                    <Link
                      href="/about/leadership/ravi-brahmbhatt"
                      className="inline-flex items-center justify-center gap-2.5 py-3 px-5 rounded-none bg-[#0b1b3d] hover:bg-[#3482b9] text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 font-['Montserrat',sans-serif]"
                    >
                      <User className="w-4 h-4 text-[#7dd3fc] shrink-0" />
                      <span>View Professional Profile</span>
                      <ChevronRight className="w-4 h-4 shrink-0" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
