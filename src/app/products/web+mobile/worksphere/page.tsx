import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ArrowRight, CheckCircle2, Target, Users, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "WorkSphere — Project Management Platform | MCT IT Solutions",
  description:
    "WorkSphere is a comprehensive project management platform for backlogs, epics, sprint planning, task tracking, and team collaboration across web and mobile.",
};

export default function WorkSpherePage() {
  const features = [
    {
      title: "Backlog & Epic Organization",
      desc: "Structure product roadmaps, organize epics, and prioritize backlogs in one centralized workspace.",
    },
    {
      title: "Interactive Sprint Boards",
      desc: "Plan sprints, assign tasks, and track real-time progress across every stage of the project lifecycle.",
    },
    {
      title: "Progress Tracking & Reports",
      desc: "Monitor sprint velocity, workload distribution, and milestone completion with actionable project reports.",
    },
    {
      title: "Sprint Reviews & Accountability",
      desc: "Conduct structured sprint reviews and keep project managers and team members aligned on deliverables.",
    },
    {
      title: "Web & Mobile Collaboration",
      desc: "Stay connected, manage responsibilities, and update tasks seamlessly from both web and mobile.",
    },
  ];

  const useCases = [
    {
      title: "Software & Engineering Teams",
      desc: "Run agile sprints, manage technical backlogs, and ship releases on schedule with full visibility.",
      icon: Target,
    },
    {
      title: "Project Managers & Leads",
      desc: "Track team capacity, spot bottlenecks early, and generate executive-ready sprint reports.",
      icon: ShieldCheck,
    },
    {
      title: "Cross-Functional Operations",
      desc: "Keep distributed teams aligned on tasks, deadlines, and priorities across web and mobile.",
      icon: Users,
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* 1. Hero Banner */}
      <section className="relative py-20 sm:py-24 bg-[#0b1b3d] text-white overflow-hidden border-b-4 border-[#3482b9]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/bg-contact.png"
            alt="WorkSphere Background"
            fill
            priority
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b1b3d] via-[#0b1b3d]/90 to-[#0b1b3d]/80" />
        </div>
        <div
          className="absolute inset-0 opacity-10 pointer-events-none bg-repeat"
          style={{ backgroundImage: "url('/puzzle-and-dots.png')" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300 mb-6 font-['Montserrat',sans-serif]">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#3482b9]" />
            <Link href="/products" className="hover:text-white transition-colors">
              Products
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#3482b9]" />
            <Link href="/products/web+mobile" className="hover:text-white transition-colors">
              Mobile + Web
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#3482b9]" />
            <span className="text-[#3482b9] font-bold">WorkSphere</span>
          </nav>

          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2">
              <span className="w-6 h-1 bg-[#f1c40f]"></span>
              <span className="text-xs font-black uppercase tracking-widest text-[#3482b9] font-['Montserrat',sans-serif]">
                Project Management Platform
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase font-['Montserrat',sans-serif]">
              WorkSphere{" "}
              <span className="text-[#3482b9]">Smart Project Planning</span>
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed font-['Source_Sans_3',sans-serif]">
              Plan, organize, and deliver projects efficiently with interactive sprint boards, backlog management, and web &amp; mobile team collaboration.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/contact?product=worksphere&action=demo"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#3482b9] hover:bg-[#1f6595] text-white text-xs font-extrabold uppercase tracking-wider rounded-none transition-colors shadow-md font-['Montserrat',sans-serif]"
              >
                <span>Request Live Demo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Product Overview & Features */}
      <section className="py-16 sm:py-24 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-md bg-slate-50 border border-slate-200 p-8 sm:p-10 flex items-center justify-center">
                <Image
                  src="/worksphere.png"
                  alt="WorkSphere Logo"
                  width={280}
                  height={280}
                  className="w-48 h-48 sm:w-56 sm:h-56 object-contain"
                  priority
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-[#3482b9] block mb-2 font-['Montserrat',sans-serif]">
                  SMART PROJECT PLANNING AND TEAM COLLABORATION
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#0b1b3d] tracking-tight font-['Montserrat',sans-serif]">
                  Features of WorkSphere
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed font-['Source_Sans_3',sans-serif]">
                <p>
                  WorkSphere is a comprehensive project management platform designed to help organizations plan, organize, and manage projects efficiently. It provides a centralized workspace for managing project backlogs, organizing epics, planning sprints, assigning tasks, and tracking team progress throughout the project lifecycle.
                </p>
                <p>
                  With features such as interactive sprint boards, task prioritization, progress tracking, project reports, and sprint reviews, WorkSphere improves team collaboration and project visibility across web and mobile experiences.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                {features.map((feat) => (
                  <div
                    key={feat.title}
                    className="flex items-start gap-3 p-3.5 bg-slate-50 border border-slate-200"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#3482b9] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-[#0b1b3d] font-['Montserrat',sans-serif]">
                        {feat.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5 font-['Source_Sans_3',sans-serif]">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Enterprise Use Cases */}
      <section className="py-16 sm:py-24 bg-[#fbfcfd] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 justify-center">
              <span className="w-6 h-1 bg-[#f1c40f]"></span>
              <span className="text-xs font-black uppercase tracking-widest text-[#3482b9] font-['Montserrat',sans-serif]">
                Use Cases
              </span>
              <span className="w-6 h-1 bg-[#f1c40f]"></span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0b1b3d] tracking-tight font-['Montserrat',sans-serif]">
              Where WorkSphere Delivers Impact
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {useCases.map((uc) => {
              const Icon = uc.icon;
              return (
                <div
                  key={uc.title}
                  className="bg-white border border-slate-200 hover:border-[#3482b9] p-6 sm:p-8 shadow-sm transition-all"
                >
                  <div className="w-12 h-12 bg-[#0b1b3d] text-[#f1c40f] flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0b1b3d] mb-2 font-['Montserrat',sans-serif]">
                    {uc.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-['Source_Sans_3',sans-serif]">
                    {uc.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CTA Banner */}
      <section className="relative py-20 bg-[#0b1b3d] text-white overflow-hidden border-t-4 border-[#3482b9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-tight font-['Montserrat',sans-serif]">
            Ready to Empower Your Project Teams?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-['Source_Sans_3',sans-serif]">
            Schedule a live walkthrough of WorkSphere with our team and see how it streamlines sprints, backlogs, and delivery.
          </p>
          <div>
            <Link
              href="/contact?product=worksphere&action=demo"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#3482b9] hover:bg-[#1f6595] text-white text-xs font-extrabold uppercase tracking-wider rounded-none transition-colors shadow-lg font-['Montserrat',sans-serif]"
            >
              <span>Book a Demo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
