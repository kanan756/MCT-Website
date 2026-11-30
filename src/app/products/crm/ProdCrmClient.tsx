"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ArrowRight } from "lucide-react";

export default function ProdCrmClient() {
  return (
    <div id="page" className="flex flex-col min-h-screen w-full bg-white text-slate-800 antialiased selection:bg-[#0042a5] selection:text-white font-['Source_Sans_3',sans-serif]">

      {/* ============================================================== */}
      {/* 1. HERO SECTION - PORTO STYLE                                   */}
      {/* ============================================================== */}
      <section className="relative w-full py-20 sm:py-24 lg:py-28 text-white overflow-hidden bg-[#0b1b3d] border-b-4 border-[#0042a5]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/bg-product.png"
            alt="CRM Background"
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
          <nav className="flex items-center justify-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-300 mb-6 font-['Montserrat',sans-serif]">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#f1c40f]" />
            <Link href="/products" className="hover:text-white transition-colors">Products</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#f1c40f]" />
            <span className="text-[#3482b9]">CRM</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-none bg-white/10 border border-white/20 text-xs font-bold tracking-widest text-[#f1c40f] uppercase mb-6 font-['Montserrat',sans-serif]">
            <span>MCT IT Solutions (P) Ltd.</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-tight max-w-4xl mx-auto mb-4 uppercase font-['Montserrat',sans-serif]">
            CRM
          </h1>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. OVERVIEW                                                    */}
      {/* ============================================================== */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 font-['Montserrat',sans-serif]">
            CUSTOM CRM AND ERP ENHANCEMENTS FOR MICROSOFT DYNAMICS
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0b1b3d] tracking-tight leading-tight uppercase font-['Montserrat',sans-serif]">
            Custom CRM and ERP Enhancements for Microsoft Dynamics
          </h2>
          <div className="w-12 h-1 bg-[#f1c40f] mx-auto mt-2" />

          <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed text-left sm:text-center max-w-4xl mx-auto font-normal pt-4">
            <p>
              Our company specializes in enhancing CRM and ERP systems, with a primary focus on Microsoft Dynamics. We offer a range of solutions designed to optimize the performance, efficiency, and functionality of Dynamics 365. From custom integrations to advanced automation, our tools help businesses streamline their operations, improve customer relationships, and drive better decision making.
            </p>

            <p>
              With a deep understanding of Dynamics&apos; capabilities, we deliver tailored solutions that meet the unique needs of each organization, ensuring a seamless and productive experience. Whether you&apos;re looking to enhance sales processes, improve financial management, or integrate third party tools, our solutions empower your business to achieve its goals with greater ease and efficiency.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. PRODUCT SHOWCASE: MULTISELECT & CLEANMAIL PRO               */}
      {/* ============================================================== */}
      <section className="py-20 sm:py-24 bg-[#f8fafc] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">

            {/* PRODUCT 1: MULTISELECT */}
            <div className="rounded-none bg-white border border-slate-200 shadow-sm hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] hover:border-[#0042a5] transition-all duration-300 flex flex-col justify-between overflow-hidden group">
              <div>
                <div className="w-full bg-[#0078d4] text-white p-8 sm:p-10 flex flex-col items-center justify-center min-h-[220px] relative overflow-hidden group-hover:bg-[#006bbd] transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="grid grid-cols-2 gap-1 w-8 h-8">
                      <div className="w-3.5 h-3.5 bg-[#f25022]" />
                      <div className="w-3.5 h-3.5 bg-[#7fba00]" />
                      <div className="w-3.5 h-3.5 bg-[#00a4ef]" />
                      <div className="w-3.5 h-3.5 bg-[#ffb900]" />
                    </div>
                    <div className="text-left leading-tight">
                      <div className="text-[10px] uppercase tracking-widest font-semibold text-white/80">Available on</div>
                      <div className="text-xl sm:text-2xl font-bold tracking-tight">Microsoft AppSource</div>
                    </div>
                  </div>
                </div>

                <div className="p-7 sm:p-8 text-center flex flex-col items-center">
                  <h3 className="text-xl font-bold text-[#0b1b3d] uppercase tracking-tight mb-3 group-hover:text-[#0042a5] transition-colors font-['Montserrat',sans-serif]">
                    MULTISELECT
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
                    For all versions of Microsoft Dynamics CRM, the option set field doesn&apos;t allow users to select multiple values. This product has solution to this problem. This product is completely developed to apply wherever you need to use multiselect in your application development.
                  </p>
                </div>
              </div>

              <div className="pb-8 pt-2 px-8 flex justify-center font-['Montserrat',sans-serif]">
                <Link
                  href="/products/crm/multiselect"
                  className="px-8 py-3 rounded-none border-2 border-[#0042a5] text-[#0042a5] hover:bg-[#0042a5] hover:text-white font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-sm inline-flex items-center gap-2"
                >
                  <span>MORE INFO</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* PRODUCT 2: CLEANMAIL PRO */}
            <div className="rounded-none bg-white border border-slate-200 shadow-sm hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] hover:border-[#0042a5] transition-all duration-300 flex flex-col justify-between overflow-hidden group">
              <div>
                <div className="w-full bg-slate-50 border-b border-slate-200 p-8 sm:p-10 flex flex-col items-center justify-center min-h-[220px] relative overflow-hidden group-hover:bg-slate-100 transition-colors">
                  <div className="relative w-48 h-28 flex items-center justify-center">
                    <Image
                      src="/cleanmailpro.png"
                      alt="CleanMailPro"
                      width={180}
                      height={90}
                      className="object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                <div className="p-7 sm:p-8 text-center flex flex-col items-center">
                  <h3 className="text-xl font-bold text-[#0b1b3d] uppercase tracking-tight mb-3 group-hover:text-[#0042a5] transition-colors font-['Montserrat',sans-serif]">
                    CLEANMAIL PRO
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
                    CleanMail Pro is a simple email validation tool that integrates with Microsoft Dynamics 365. It automatically removes invalid email addresses, boosting deliverability and reducing bounce rates. With real time validation, CleanMail Pro enhances your email campaigns, saving time and improving results.
                  </p>
                </div>
              </div>

              <div className="pb-8 pt-2 px-8 flex justify-center font-['Montserrat',sans-serif]">
                <Link
                  href="/products/crm/cleanmail-pro"
                  className="px-8 py-3 rounded-none border-2 border-[#0042a5] text-[#0042a5] hover:bg-[#0042a5] hover:text-white font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-sm inline-flex items-center gap-2"
                >
                  <span>MORE INFO</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* PRODUCT 3: SALESPRO */}
            <div className="rounded-none bg-white border border-slate-200 shadow-sm hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] hover:border-[#0042a5] transition-all duration-300 flex flex-col justify-between overflow-hidden group">
              <div>
                <div className="w-full bg-slate-900 text-white p-8 sm:p-10 flex flex-col items-center justify-center min-h-[220px] relative overflow-hidden group-hover:bg-slate-800 transition-colors">
                  <div className="flex flex-col items-center justify-center space-y-2">
                    <span className="text-2xl font-black tracking-widest text-[#f1c40f] uppercase font-['Montserrat',sans-serif]">
                      SalesPro
                    </span>
                    <span className="text-xs uppercase tracking-widest font-semibold text-slate-300">
                      CRM Sales Acceleration
                    </span>
                  </div>
                </div>

                <div className="p-7 sm:p-8 text-center flex flex-col items-center">
                  <h3 className="text-xl font-bold text-[#0b1b3d] uppercase tracking-tight mb-3 group-hover:text-[#0042a5] transition-colors font-['Montserrat',sans-serif]">
                    SALESPRO
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
                    SalesPro simplifies Microsoft Dynamics 365 Sales processes by accelerating pipeline visibility, automated lead nurturing, and intelligent quote tracking for enterprise sales squads.
                  </p>
                </div>
              </div>

              <div className="pb-8 pt-2 px-8 flex justify-center font-['Montserrat',sans-serif]">
                <Link
                  href="/products/crm/salespro"
                  className="px-8 py-3 rounded-none border-2 border-[#0042a5] text-[#0042a5] hover:bg-[#0042a5] hover:text-white font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-sm inline-flex items-center gap-2"
                >
                  <span>MORE INFO</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
