import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  FileText,
  ShieldCheck,
  Building2,
  Mail,
  MapPin,
  ChevronRight,
  AlertCircle,
  ArrowRight
} from "lucide-react";

export const metadata: Metadata = {
  title: "Legal Disclaimer | MCT IT Solutions Private Limited",
  description:
    "Read the corporate website disclaimer, limitation of liability, trademark notices, and external link disclosures for MCT IT Solutions Private Limited.",
};

const DISCLAIMER_SECTIONS = [
  {
    id: "general-information",
    number: "01",
    title: "GENERAL INFORMATION ONLY",
    tag: "Content Accuracy",
    paragraphs: [
      "The information provided by MCT IT Solutions Private Limited (“we”, “us”, or “our”) on this website (www.miracle-cloudtechnology.com) is for general informational and enterprise technology consultation purposes only.",
      "While we strive to keep technical specifications, regulatory guides (including ZATCA and UAE E-Invoicing updates), and product documentation accurate and current, we make no representation or warranty of any kind, express or implied, regarding the completeness, reliability, suitability, or availability of any content on this website."
    ]
  },
  {
    id: "no-professional-advice",
    number: "02",
    title: "NO LEGAL, TAX, OR AUDIT ADVICE",
    tag: "Advisory Scope",
    paragraphs: [
      "Articles, case studies, compliance whitepapers, and product descriptions—including those covering GDPR governance, UAE/KSA tax invoicing, or Microsoft Dynamics 365 configurations—do not constitute formal legal, accounting, or statutory tax advice.",
      "Enterprises should consult qualified legal or tax compliance advisors before making statutory or regulatory decisions."
    ]
  },
  {
    id: "trademarks",
    number: "03",
    title: "THIRD-PARTY TRADEMARKS & MICROSOFT PRODUCTS",
    tag: "Intellectual Property",
    paragraphs: [
      "Microsoft, Microsoft Dynamics 365, Dynamics 365 Business Central, Power Platform, Copilot, and Azure are trademarks or registered trademarks of Microsoft Corporation.",
      "All other product names, company logos, and client brands referenced across case studies and partner integrations belong to their respective owners and are used strictly for identification and portfolio illustration."
    ]
  },
  {
    id: "external-links",
    number: "04",
    title: "EXTERNAL LINKS & THIRD-PARTY PLATFORMS",
    tag: "Third-Party Sites",
    paragraphs: [
      "This website may contain links to external websites, Microsoft AppSource listings, client portals, or third-party resources that are not provided, maintained, or controlled by MCT IT Solutions Private Limited.",
      "We do not warrant, endorse, or assume responsibility for the accuracy, privacy practices, or content of any third-party website linked from our pages."
    ]
  },
  {
    id: "limitation-of-liability",
    number: "05",
    title: "LIMITATION OF LIABILITY",
    tag: "Liability",
    paragraphs: [
      "Under no circumstance shall MCT IT Solutions Private Limited, its directors, employees, or technical consultants have any liability to you for any loss or damage of any kind incurred as a result of the use of the website or reliance on any information provided on the website, except as governed by an executed Master Services Agreement (MSA) or Statement of Work (SOW)."
    ]
  }
];

export default function DisclaimerPage() {
  return (
    <div id="page" className="flex flex-col w-full bg-[#f8fafc] text-slate-800 antialiased selection:bg-[#3482b9] selection:text-white">
      {/* ============================================================== */}
      {/* 1. HERO / BANNER SECTION                                       */}
      {/* ============================================================== */}
      <section className="relative w-full py-20 sm:py-24 lg:py-28 text-white overflow-hidden border-b-4 border-[#3482b9] bg-[#0b1b3d]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/bg-aboutus.png"
            alt="Disclaimer Background"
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
            <span className="text-[#3482b9] font-bold">Disclaimer</span>
          </nav>

          <div className="inline-block px-5 py-2 rounded-none bg-white/10 border-l-4 border-[#f0624a] text-xs sm:text-sm font-bold tracking-widest text-slate-100 uppercase mb-6 backdrop-blur-md shadow-sm font-['Montserrat',sans-serif]">
            MCT IT Solutions Private Limited
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight max-w-4xl mx-auto mb-6 tracking-tight font-['Montserrat',sans-serif] uppercase">
            Website{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3482b9] via-[#5ba6db] to-sky-300">
              Disclaimer
            </span>
          </h1>

          <p className="text-slate-200 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-8 font-['Source_Sans_3',sans-serif]">
            Important legal disclosures regarding informational materials, intellectual property, third-party trademarks, and limitation of liability.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-slate-300 font-medium font-['Montserrat',sans-serif]">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-white/5 border border-white/10 backdrop-blur-sm">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Corporate Disclosure</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-white/5 border border-white/10 backdrop-blur-sm">
              <FileText className="w-4 h-4 text-[#3482b9]" />
              <span>5 Key Sections</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. MAIN CONTENT AREA                                           */}
      {/* ============================================================== */}
      <section className="py-12 sm:py-16 lg:py-20 relative bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">

            {/* LEFT SIDEBAR */}
            <aside className="lg:col-span-4 xl:col-span-3">
              <div className="lg:sticky lg:top-28 space-y-6">
                <div className="bg-white rounded-none p-5 sm:p-6 border border-slate-200 shadow-sm">
                  <div className="flex items-center gap-2 pb-4 mb-4 border-b border-slate-100">
                    <span className="w-4 h-1 bg-[#f0624a]" />
                    <FileText className="w-5 h-5 text-[#3482b9]" />
                    <h2 className="text-base font-extrabold text-slate-900 tracking-wide font-['Montserrat',sans-serif] uppercase">
                      Contents
                    </h2>
                  </div>

                  <nav className="space-y-1 text-xs sm:text-sm font-['Montserrat',sans-serif]">
                    {DISCLAIMER_SECTIONS.map((sec) => (
                      <a
                        key={sec.id}
                        href={`#${sec.id}`}
                        className="group flex items-center justify-between py-2 px-2.5 rounded-none text-slate-600 hover:text-[#3482b9] hover:bg-slate-50 transition-colors"
                      >
                        <span className="truncate font-medium group-hover:font-semibold">
                          {sec.number}. {sec.title}
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#3482b9] shrink-0" />
                      </a>
                    ))}
                  </nav>
                </div>

                <div className="bg-[#0b1b3d] rounded-none p-6 text-white shadow-lg border-t-4 border-[#3482b9]">
                  <div className="flex items-center gap-2.5 mb-3">
                    <Building2 className="w-5 h-5 text-[#3482b9]" />
                    <h3 className="font-bold text-sm tracking-wide uppercase font-['Montserrat',sans-serif]">
                      Legal &amp; Compliance
                    </h3>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4 font-['Source_Sans_3',sans-serif]">
                    Need contractual terms or SLA documentation for an enterprise project?
                  </p>
                  <div className="space-y-2.5 text-xs text-slate-200 font-['Source_Sans_3',sans-serif]">
                    <div className="flex items-start gap-2">
                      <Mail className="w-4 h-4 text-[#3482b9] shrink-0 mt-0.5" />
                      <a href="mailto:mct@miraclecloud-technology.com" className="hover:text-[#3482b9] break-all">
                        mct@miraclecloud-technology.com
                      </a>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#3482b9] shrink-0 mt-0.5" />
                      <span>306-307 Radhe Kishan Arista, Maninagar, Ahmedabad, Gujarat, India</span>
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            {/* RIGHT MAIN CONTENT */}
            <div className="lg:col-span-8 xl:col-span-9 space-y-6 sm:space-y-8">
              <div className="bg-[#0b1b3d] border-l-4 border-[#f0624a] rounded-none p-5 sm:p-6 flex items-start gap-4 text-white">
                <AlertCircle className="w-6 h-6 text-[#f0624a] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm leading-relaxed font-['Source_Sans_3',sans-serif]">
                  <strong className="block text-sm sm:text-base font-bold text-white mb-1 font-['Montserrat',sans-serif] uppercase">
                    Related Policies
                  </strong>
                  Please also review our{" "}
                  <Link href="/terms-and-conditions" className="text-[#3482b9] font-bold underline">
                    Terms &amp; Conditions
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy-policy" className="text-[#3482b9] font-bold underline">
                    Privacy Policy
                  </Link>
                  .
                </div>
              </div>

              {DISCLAIMER_SECTIONS.map((section) => (
                <article
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 bg-white rounded-none p-6 sm:p-8 lg:p-10 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-none bg-[#0b1b3d] text-white font-bold text-xs font-['Montserrat',sans-serif] shrink-0">
                        {section.number}
                      </span>
                      <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight font-['Montserrat',sans-serif] uppercase">
                        {section.title}
                      </h2>
                    </div>
                    <span className="px-3 py-1 rounded-none bg-slate-100 text-slate-600 text-[11px] font-bold tracking-wider uppercase font-['Montserrat',sans-serif]">
                      {section.tag}
                    </span>
                  </div>

                  <div className="space-y-4 text-slate-600 text-sm sm:text-[15px] leading-relaxed font-['Source_Sans_3',sans-serif]">
                    {section.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>
                </article>
              ))}

              <div className="bg-gradient-to-r from-[#0b1b3d] via-[#102652] to-[#0b1b3d] rounded-none p-8 sm:p-10 text-white shadow-lg border-t-4 border-[#3482b9]">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold mb-2 font-['Montserrat',sans-serif] uppercase">
                      Questions About Legal or Support Terms?
                    </h3>
                    <p className="text-slate-300 text-sm font-['Source_Sans_3',sans-serif]">
                      Reach our team directly for contract clarifications or enterprise SLA details.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href="/support"
                      className="inline-flex items-center gap-2 bg-[#3482b9] hover:bg-[#1f6595] text-white px-5 py-3 rounded-none font-bold text-xs uppercase tracking-wider transition-colors font-['Montserrat',sans-serif]"
                    >
                      <span>Enterprise Support</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-5 py-3 rounded-none font-bold text-xs uppercase tracking-wider transition-colors font-['Montserrat',sans-serif]"
                    >
                      <span>Contact Us</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
