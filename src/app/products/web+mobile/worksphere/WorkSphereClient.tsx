"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ArrowRight, CheckCircle2, ChevronDown, Target, Users, ShieldCheck, Layers, Play, X } from "lucide-react";

export default function WorkSphereClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  const features = [
    {
      title: "1. Overview Dashboard",
      desc: "View project summaries, monitor total and completed tasks, track sprint progress, check completion percentages, and switch between projects.",
    },
    {
      title: "2. Backlog Management",
      desc: "Create new tasks, maintain pending backlog items, edit titles and descriptions, set priorities, assign team members, and estimate with story points.",
    },
    {
      title: "3. Epics Management",
      desc: "Create and organize project epics, group related tasks under larger features, and track work by feature or module.",
    },
    {
      title: "4. Sprint Planning",
      desc: "Create and plan sprints, define sprint goals, select tasks from the backlog, and balance workload using story points.",
    },
    {
      title: "5. Active Sprint / Kanban Board",
      desc: "Drag and drop tasks across To Do, In Progress, In Review, and Done, filter by epic/assignee/priority, and track remaining story points.",
    },
    {
      title: "6. Sprint Reports",
      desc: "Analyze completed vs. pending tasks, sprint completion percentage, story points completed, team workload, and export task reports.",
    },
    {
      title: "7. Review & Retrospective",
      desc: "Review completed sprint work, record outcomes, add retrospective notes, and document team feedback for continuous improvement.",
    },
    {
      title: "8. Sprint History",
      desc: "Access archived sprints, review completed tasks, check historical sprint performance, and revisit past goals and retrospectives.",
    },
  ];

  const useCases = [
    {
      num: "001",
      title: "Agile & Scrum Sprint Execution",
      desc: "Create projects, organize epics like UI Design and Backend Integration, plan Sprint 1, and move tasks smoothly across the Kanban board.",
      icon: Target,
    },
    {
      num: "002",
      title: "Backlog & Story Point Planning",
      desc: "Prioritize tasks, assign owners, and estimate effort with story points before committing work to an active sprint.",
      icon: Layers,
    },
    {
      num: "003",
      title: "Executive Sprint Reports & Velocity",
      desc: "Monitor completion percentages, team workload, and exportable task reports to keep delivery predictable.",
      icon: ShieldCheck,
    },
    {
      num: "004",
      title: "Retrospectives & Sprint History",
      desc: "Capture sprint outcomes and retrospective notes, then archive completed sprints for full historical visibility.",
      icon: Users,
    },
  ];

  const faqs = [
    {
      q: "DOES WORKSPHERE SUPPORT AGILE AND SCRUM WORKFLOWS?",
      a: "Yes. WorkSphere is built around Agile and Scrum workflows with Backlogs, Epics, Sprint Planning, Kanban Boards, Sprint Reports, Retrospectives, and Sprint History.",
    },
    {
      q: "CAN TEAMS DRAG AND DROP TASKS ON THE KANBAN BOARD?",
      a: "Yes. Team members can drag and drop tasks across To Do, In Progress, In Review, and Done, and filter by epic, assignee, priority, or search.",
    },
    {
      q: "CAN WE MANAGE MULTIPLE PROJECTS IN WORKSPHERE?",
      a: "Yes. Project managers can create multiple projects with dedicated sprint goals and switch between project workspaces anytime.",
    },
    {
      q: "IS WORKSPHERE AVAILABLE ON WEB AND MOBILE?",
      a: "Yes. WorkSphere is a web-based project management platform with mobile accessibility so teams stay connected from anywhere.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* 1. Hero Banner matching IntelliKB */}
      <section className="relative py-20 sm:py-24 bg-[#0b1b3d] text-white overflow-hidden border-b-4 border-[#3482b9]">
        <div className="absolute inset-0 z-0">
          <Image src="/bg-contact.png" alt="WorkSphere Background" fill priority className="object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b1b3d] via-[#0b1b3d]/90 to-[#0b1b3d]/80" />
        </div>
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-repeat" style={{ backgroundImage: "url('/puzzle-and-dots.png')" }} />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300 mb-5 font-['Montserrat',sans-serif]">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#3482b9]" />
            <Link href="/products" className="hover:text-white transition-colors">Products</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#3482b9]" />
            <Link href="/products/web+mobile" className="hover:text-white transition-colors">Mobile + Web</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#3482b9]" />
            <span className="text-[#3482b9]">WorkSphere</span>
          </nav>

          <div className="inline-block px-3.5 py-1 border border-[#f1c40f]/60 text-[#f1c40f] text-[10px] font-black uppercase tracking-widest mb-4 font-['Montserrat',sans-serif]">
            MCT IT Solutions (P) Ltd.
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase font-['Montserrat',sans-serif]">
            WorkSphere <span className="text-[#3482b9]">Agile PM</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base lg:text-lg text-slate-300 max-w-2xl mx-auto font-['Source_Sans_3',sans-serif]">
            Project Management &amp; Sprint Execution — Plan, organize, assign, execute, and track project tasks with Agile and Scrum workflows.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact?product=worksphere&action=demo"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#3482b9] hover:bg-[#1f6595] text-white text-xs font-extrabold uppercase tracking-wider rounded-none transition-colors shadow-md font-['Montserrat',sans-serif]"
            >
              <span>Request a Demo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#features"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/40 hover:border-white text-white text-xs font-extrabold uppercase tracking-wider rounded-none transition-colors font-['Montserrat',sans-serif]"
            >
              <span>Explore Features</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Architecture Overview + Logo & Features List */}
      <section id="features" className="py-16 sm:py-24 bg-white border-b border-gray-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 justify-center">
              <span className="w-6 h-1 bg-[#f1c40f]"></span>
              <span className="text-xs font-black uppercase tracking-widest text-[#3482b9] font-['Montserrat',sans-serif]">
                Architecture Overview
              </span>
              <span className="w-6 h-1 bg-[#f1c40f]"></span>
            </div>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-['Source_Sans_3',sans-serif]">
              WorkSphere is a project management platform designed to help teams plan, organize, assign, execute, and track their project tasks using Agile and Scrum workflows. Manage multiple projects, organize work into epics, plan sprints, track progress on a Kanban board, and review completed work.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-slate-50 border border-slate-200 p-8 sm:p-10 flex items-center justify-center">
                <Image src="/worksphere.png" alt="WorkSphere Logo" width={260} height={260} className="w-48 h-48 sm:w-56 sm:h-56 object-contain" priority />
              </div>
              <div className="bg-[#fbfcfd] border border-slate-200 p-6 text-xs sm:text-sm text-slate-600 leading-relaxed font-['Source_Sans_3',sans-serif]">
                <strong className="text-[#0b1b3d] block mb-1.5 font-['Montserrat',sans-serif]">Example Workflow:</strong>
                Create a Website Development project → add epics (UI Design, Authentication, Backend) → add tasks to backlog → plan Sprint 1 → assign to developers → move tasks across Kanban → review sprint reports &amp; archive retrospective.
              </div>
              <button
                type="button"
                onClick={() => setIsDemoOpen(true)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#3482b9] hover:bg-[#0b1b3d] text-white text-xs font-extrabold uppercase tracking-wider transition-colors shadow-sm font-['Montserrat',sans-serif] cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Try Yourself →</span>
              </button>
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-5 h-1 bg-[#f1c40f]"></span>
                <h2 className="text-lg sm:text-xl font-black text-[#0b1b3d] font-['Montserrat',sans-serif]">
                  Features of WorkSphere:
                </h2>
              </div>
              <div className="space-y-3">
                {features.map((feat) => (
                  <div key={feat.title} className="flex items-start gap-3 p-3.5 bg-slate-50 border border-slate-200">
                    <CheckCircle2 className="w-5 h-5 text-[#3482b9] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-[#0b1b3d] font-['Montserrat',sans-serif]">{feat.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5 font-['Source_Sans_3',sans-serif]">{feat.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Operational Value 2x2 Grid */}
      <section className="py-16 sm:py-24 bg-[#fbfcfd] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 justify-center">
              <span className="w-6 h-1 bg-[#f1c40f]"></span>
              <span className="text-xs font-black uppercase tracking-widest text-[#3482b9] font-['Montserrat',sans-serif]">
                Operational Value
              </span>
              <span className="w-6 h-1 bg-[#f1c40f]"></span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0b1b3d] tracking-tight font-['Montserrat',sans-serif]">
              Where WorkSphere Delivers Real Impact
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {useCases.map((uc) => {
              const Icon = uc.icon;
              return (
                <div key={uc.num} className="bg-white border border-slate-200 hover:border-[#3482b9] p-6 sm:p-8 shadow-sm transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 bg-[#0b1b3d] text-[#f1c40f] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-black text-slate-300 font-['Montserrat',sans-serif]">{uc.num}</span>
                    </div>
                    <h3 className="text-lg font-extrabold text-[#0b1b3d] mb-2 font-['Montserrat',sans-serif]">{uc.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed font-['Source_Sans_3',sans-serif]">{uc.desc}</p>
                  </div>
                  <div className="pt-4 mt-5 border-t border-slate-100 flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Enterprise Ready</span>
                  </div>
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
              <span>Request a Demo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Frequently Asked Questions */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0b1b3d] uppercase tracking-tight font-['Montserrat',sans-serif]">
              Frequently Asked Questions
            </h2>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400 font-['Montserrat',sans-serif]">
              Everything you need to know about WorkSphere
            </p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div key={faq.q} className="border border-slate-200 bg-white">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-['Montserrat',sans-serif] cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-extrabold text-[#0b1b3d]">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-[#3482b9] shrink-0 transition-transform ${openFaq === idx ? "rotate-180" : ""}`} />
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3 font-['Source_Sans_3',sans-serif]">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {isDemoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b1b3d]/80 backdrop-blur-sm p-2 sm:p-4 md:p-6">
          <div className="relative w-full max-w-6xl h-[92vh] sm:h-[88vh] bg-white border border-slate-200 shadow-2xl flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#0b1b3d] text-white shrink-0">
              <div className="flex items-center gap-2.5">
                <Image src="/mct_icon.png" alt="MCT Logo" width={20} height={20} className="w-5 h-5 object-contain" />
                <span className="text-xs font-extrabold uppercase tracking-wider font-['Montserrat',sans-serif]">
                  WorkSphere — Interactive Project Management Demo
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsDemoOpen(false)}
                aria-label="Close demo"
                className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <iframe
              src="/worksphere-demo.html"
              title="WorkSphere Interactive Project Management Demo"
              className="w-full flex-1 border-0 bg-white"
            />
          </div>
        </div>
      )}
    </div>
  );
}
