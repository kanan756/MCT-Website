import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  LifeBuoy,
  ShieldCheck,
  Clock,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  Headphones,
  ServerCog,
  AlertTriangle
} from "lucide-react";

export const metadata: Metadata = {
  title: "Enterprise Support & SLA Helpdesk | MCT IT Solutions Private Limited",
  description:
    "24/7 Managed SLA Support, P0/P1 emergency response (< 4 hours), and dedicated Dynamics 365 & Business Central support channels from MCT IT Solutions.",
};

const SLA_TIERS = [
  {
    priority: "P0 / P1 — Critical Outage",
    response: "< 2 – 4 Hours",
    accent: "border-t-4 border-t-[#f0624a]",
    badge: "Emergency SLA",
    description:
      "Production ERP/CRM downtime, e-invoicing API blockers, or critical security incidents affecting live enterprise operations.",
  },
  {
    priority: "P2 — High Impact",
    response: "< 8 Business Hours",
    accent: "border-t-4 border-t-[#3482b9]",
    badge: "Priority SLA",
    description:
      "Functional workflow disruptions, integration sync delays, or degraded module performance with workaround available.",
  },
  {
    priority: "P3 — Standard Enhancement",
    response: "1 – 2 Business Days",
    accent: "border-t-4 border-t-[#0b1b3d]",
    badge: "Managed Care",
    description:
      "Configuration updates, AL/plugin adjustments, user permission changes, and scheduled Business Central / CRM optimization.",
  },
];

const SUPPORT_CHANNELS = [
  {
    title: "Dedicated Support Desk",
    detail: "Direct email routing to certified Dynamics 365 & Business Central specialists.",
    value: "mct@miraclecloud-technology.com",
    href: "mailto:mct@miraclecloud-technology.com?subject=Support%20Ticket%20-%20MCT%20Enterprise%20Helpdesk",
    cta: "Email Support Team",
  },
  {
    title: "Direct Hotline (India HQ)",
    detail: "Speak directly with our technical coordination desk during business & emergency hours.",
    value: "+91 9510879991",
    href: "tel:+919510879991",
    cta: "Call Support Line",
  },
  {
    title: "Raise Online Support Ticket",
    detail: "Submit project details, environment region, and priority level through our protected portal.",
    value: "Online Intake Form",
    href: "/contact",
    cta: "Open Contact Portal",
  },
];

export default function SupportPage() {
  return (
    <div id="page" className="flex flex-col w-full bg-[#f8fafc] text-slate-800 antialiased selection:bg-[#3482b9] selection:text-white">
      {/* ============================================================== */}
      {/* 1. HERO / BANNER SECTION                                       */}
      {/* ============================================================== */}
      <section className="relative w-full py-20 sm:py-24 lg:py-28 text-white overflow-hidden border-b-4 border-[#3482b9] bg-[#0b1b3d]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/bg-aboutus.png"
            alt="MCT IT Solutions Enterprise Support"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b1b3d]/95 via-[#0b1b3d]/85 to-[#0b1b3d]/75" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1b3d] via-transparent to-[#0b1b3d]/50" />
        </div>

        {/* Puzzle watermark */}
        <div
          className="absolute -top-10 -right-10 w-[500px] h-[500px] opacity-15 pointer-events-none z-0 bg-no-repeat bg-contain"
          style={{ backgroundImage: `url('/puzzle-and-dots.png')` }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <nav className="flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-slate-300 mb-6 font-['Montserrat',sans-serif]">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#3482b9]" />
            <span className="text-[#3482b9] font-bold">Enterprise Support</span>
          </nav>

          <div className="inline-block px-5 py-2 rounded-none bg-white/10 border-l-4 border-[#f0624a] text-xs sm:text-sm font-bold tracking-widest text-slate-100 uppercase mb-6 backdrop-blur-md shadow-sm font-['Montserrat',sans-serif]">
            MCT Managed SLA &amp; Technical Helpdesk
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight max-w-4xl mx-auto mb-6 tracking-tight font-['Montserrat',sans-serif] uppercase">
            Enterprise{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3482b9] via-[#5ba6db] to-sky-300">
              Support
            </span>
          </h1>

          <p className="text-slate-200 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-8 font-['Source_Sans_3',sans-serif]">
            Guaranteed P0/P1 emergency SLA response, proactive telemetry monitoring, and dedicated Microsoft Dynamics 365 &amp; AppSource product assistance.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-slate-300 font-medium font-['Montserrat',sans-serif]">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-white/5 border border-white/10 backdrop-blur-sm">
              <Clock className="w-4 h-4 text-[#f0624a]" />
              <span>&lt; 4h P0/P1 Emergency SLA</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-white/5 border border-white/10 backdrop-blur-sm">
              <ShieldCheck className="w-4 h-4 text-[#3482b9]" />
              <span>Dynamics 365 &amp; Business Central</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-white/5 border border-white/10 backdrop-blur-sm">
              <Headphones className="w-4 h-4 text-emerald-400" />
              <span>Global Multi-Region Pods</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. SLA RESPONSE MATRIX                                         */}
      {/* ============================================================== */}
      <section className="py-14 sm:py-20 bg-[#f8fafc] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#3482b9] font-['Montserrat',sans-serif]">
              SERVICE LEVEL COMMITMENTS
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0b1b3d] uppercase tracking-tight font-['Montserrat',sans-serif]">
              Managed Support SLA Tiers
            </h2>
            <p className="text-sm text-slate-600 font-['Source_Sans_3',sans-serif]">
              Structured response and resolution windows engineered to keep mission-critical ERP and CRM workloads uninterrupted.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {SLA_TIERS.map((tier, idx) => (
              <div
                key={idx}
                className={`bg-white rounded-none p-7 border border-slate-200 shadow-sm hover:shadow-md transition-all ${tier.accent}`}
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-2.5 py-1 bg-slate-100 border border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-700 font-['Montserrat',sans-serif]">
                    {tier.badge}
                  </span>
                  <span className="text-xs font-black text-[#3482b9] font-mono">
                    {tier.response}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-[#0b1b3d] uppercase tracking-tight mb-3 font-['Montserrat',sans-serif]">
                  {tier.priority}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-['Source_Sans_3',sans-serif]">
                  {tier.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. SUPPORT CHANNELS & PRODUCT COVERAGE                         */}
      {/* ============================================================== */}
      <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {SUPPORT_CHANNELS.map((ch, idx) => (
              <div
                key={idx}
                className="p-7 rounded-none bg-[#f8fafc] border border-slate-200 flex flex-col justify-between space-y-5 hover:border-[#3482b9] transition-colors"
              >
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-none bg-[#0b1b3d] text-white flex items-center justify-center">
                    {idx === 0 ? (
                      <Mail className="w-5 h-5 text-[#3482b9]" />
                    ) : idx === 1 ? (
                      <Phone className="w-5 h-5 text-[#f0624a]" />
                    ) : (
                      <LifeBuoy className="w-5 h-5 text-sky-300" />
                    )}
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-[#0b1b3d] uppercase font-['Montserrat',sans-serif]">
                    {ch.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-['Source_Sans_3',sans-serif]">
                    {ch.detail}
                  </p>
                  <p className="text-xs font-bold text-[#3482b9] break-all font-['Montserrat',sans-serif]">
                    {ch.value}
                  </p>
                </div>

                <Link
                  href={ch.href}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-none bg-[#0b1b3d] hover:bg-[#3482b9] text-white text-xs font-bold uppercase tracking-wider transition-colors font-['Montserrat',sans-serif]"
                >
                  <span>{ch.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>

          {/* Supported Systems Box */}
          <div className="p-8 sm:p-10 rounded-none bg-[#0b1b3d] text-white border-l-4 border-[#3482b9] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#f0624a] font-['Montserrat',sans-serif]">
                <ServerCog className="w-4 h-4" />
                <span>Covered Platforms &amp; AppSource Products</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight font-['Montserrat',sans-serif]">
                Full-Stack Microsoft &amp; Add-On Coverage
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-200 font-['Source_Sans_3',sans-serif]">
                {[
                  "Microsoft Dynamics 365 CRM / CE",
                  "Dynamics 365 Business Central (AL)",
                  "CleanMail Pro & SalesPro",
                  "Multiselect Option Set & TaxInvoicePro",
                  "IntelliKB Enterprise Knowledge AI",
                  "ZATCA / UAE E-Invoicing Gateways",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#3482b9] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 bg-white/5 border border-white/15 p-6 space-y-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-[#f0624a] shrink-0 mt-0.5" />
                <div className="text-xs text-slate-200 leading-relaxed font-['Source_Sans_3',sans-serif]">
                  <strong className="block text-white uppercase font-['Montserrat',sans-serif] mb-1">
                    Before Submitting a Critical Ticket
                  </strong>
                  Include your Environment URL, AppSource Product version, steps to reproduce, and any correlation IDs for fastest triage.
                </div>
              </div>
              <div className="flex items-start gap-3 pt-2 border-t border-white/10 text-xs text-slate-300">
                <MapPin className="w-4 h-4 text-[#3482b9] shrink-0 mt-0.5" />
                <span>306-307 Radhe Kishan Arista, Maninagar, Ahmedabad, Gujarat, India</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
