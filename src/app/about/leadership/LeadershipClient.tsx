"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Mail } from "lucide-react";

export default function LeadershipPage() {
  const leaders = [
    {
      name: "Ravi Brahmbhatt",
      role: "Founder India, Chairman & CEO",
      image: "/ravi-brahmbhatt.png",
      bio: "Ravi is a B.Tech. graduate in computer science and a Microsoft certified with 8+ yrs of experience in providing enterprise level of solutions to various MNC’s across the globe. With his leadership vision he founded India office 4 years ago with only one client on board. With his vision, leadership and guidance MCT IT Solutions Pvt. Ltd. has reached many heights with branches across the globe.",
      email: "rmb@miraclecloud-technology.com",
    },
    {
      name: "Nihal Bhatasna",
      role: "Chief Technology Officer",
      image: "/nihal.png",
      bio: "Nihal is the Chief Technology Officer at MCT IT Solutions. Lead the strategy for technology platforms, partnerships and external relationships. Represent the technological agenda in staff meetings and when making hiring decisions. Identify, compare, select and implement technology solutions to meet current and future needs. Develop, track and control the development of annual operating and capital budgets for purchasing, staffing and operations. Manage and optimize infrastructure assets to satisfy internal financial targets.",
      email: "nbhatasna@miraclecloud-technology.com",
    },
    {
      name: "Sunny Macwan",
      role: "Chief Information Officer",
      image: "/sunny_01.png",
      bio: "Sunny is the Chief Information Officer at MCT IT Solutions. Communicates goals, projects, and timelines of the company to the department; plans ways to execute those goals within the department. Researching new systems to improve infrastructure. Selecting and implementing suitable technology to streamline all internal operations and help optimize their strategic benefits. Designing and customizing technological systems and platforms to improve customer experience. Collaborating with vendors and suppliers to acquire the best business solutions.",
      email: "sunnym@miraclecloud-technology.com",
    },
    {
      name: "Kaushal Lalani",
      role: "Resource Manager",
      image: "/kaushal-scaled-thegem-person.jpg",
      bio: "Kaushal is the Resource Manager at MCT IT Solutions. Assigning available staff to projects based on their skills and experience. Providing project managers with ongoing resource management and related support. Monitoring employee utilization, workload. Collaborating on resource management with internal departments. Documenting processes and maintaining records.",
      email: "klalani@miraclecloud-technology.com",
    },
    {
      name: "Nilesh Kalma",
      role: "Chief Financial Officer",
      image: "/nilesh-scaled-thegem-person.jpg",
      bio: "Nilesh is the Chief Financial Officer at MCT IT Solutions. Manage the company’s financial planning. Plan and perform risk management duties. Analyze and manage the organization’s liabilities and investments. Plan, implement and manage investment strategies. Prepare current reports. Adhere to the law and company’s policies. Driving our company’s financial planning. Deciding on investment strategies by considering cash and liquidity risks.",
      email: "nkalma@miraclecloud-technology.com",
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
            Visionary leaders driving enterprise excellence, Microsoft Dynamics specialization, and forward-thinking engineering.
          </p>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. OUR LEADERS: PORTO SQUARE SHARP CARDS GRID                   */}
      {/* ============================================================== */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">

          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 font-['Montserrat',sans-serif]">
              EXECUTIVE BOARD
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1b3d] tracking-tight uppercase font-['Montserrat',sans-serif]">
              Our Leaders
            </h2>
            <div className="w-12 h-1 bg-[#f1c40f] mx-auto mt-2" />
          </div>

          {/* Leaders Grid: Square Boxed Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
            {leaders.map((leader, idx) => (
              <div
                key={idx}
                className="relative rounded-none bg-white border border-slate-200 shadow-sm hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] hover:border-[#0042a5] p-7 flex flex-col justify-between items-center text-center transition-all duration-300 group"
              >
                <div className="space-y-5 flex flex-col items-center w-full">
                  {/* Executive Portrait with Sharp Border */}
                  <div className="relative w-36 h-36 rounded-none overflow-hidden border-2 border-slate-200 group-hover:border-[#0042a5] shadow-md bg-slate-100 shrink-0 transition-colors duration-300">
                    {leader.image && leader.image !== "/" ? (
                      <Image
                        src={leader.image}
                        alt={leader.name}
                        fill
                        sizes="144px"
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#0b1b3d] flex flex-col items-center justify-center text-white">
                        <span className="text-2xl font-bold tracking-wider font-['Montserrat',sans-serif]">
                          {leader.name.split(" ").map(n => n[0]).join("")}
                        </span>
                        <span className="text-[10px] font-bold text-[#f1c40f] uppercase tracking-widest mt-0.5">MCT</span>
                      </div>
                    )}
                  </div>

                  {/* Name & Role Badge */}
                  <div className="space-y-2 w-full">
                    <h3 className="text-lg font-bold text-[#0b1b3d] uppercase tracking-tight group-hover:text-[#0042a5] transition-colors font-['Montserrat',sans-serif]">
                      {leader.name}
                    </h3>
                    <div className="inline-block px-3 py-1 bg-slate-50 border border-slate-200 text-xs font-bold text-[#0042a5] tracking-wide uppercase font-['Montserrat',sans-serif]">
                      {leader.role}
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed text-center font-normal pt-1">
                    {leader.bio}
                  </p>
                </div>

                {/* Email Footer Link */}
                <div className="pt-6 border-t border-slate-100 w-full flex justify-center mt-6">
                  <a
                    href={`mailto:${leader.email}`}
                    className="w-full py-2.5 px-4 rounded-none bg-slate-50 border border-slate-200 hover:border-[#0042a5] hover:bg-[#0042a5] hover:text-white text-xs font-bold text-[#0042a5] transition-all duration-300 flex items-center justify-center gap-2 group/btn break-all font-['Montserrat',sans-serif]"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span className="truncate">{leader.email}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
