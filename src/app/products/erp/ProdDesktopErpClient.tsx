"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ArrowRight } from "lucide-react";

export default function ProdDesktopErpClient() {
  return (
    <div id="page" className="flex flex-col min-h-screen w-full bg-white text-slate-800 antialiased selection:bg-[#0042a5] selection:text-white font-['Source_Sans_3',sans-serif]">

      {/* ============================================================== */}
      {/* 1. HERO SECTION - PORTO STYLE                                   */}
      {/* ============================================================== */}
      <section className="relative w-full py-20 sm:py-24 lg:py-28 text-white overflow-hidden bg-[#0b1b3d] border-b-4 border-[#0042a5]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/bg-product.png"
            alt="ERP Background"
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
            <span className="text-[#3482b9]">ERP</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-none bg-white/10 border border-white/20 text-xs font-bold tracking-widest text-[#f1c40f] uppercase mb-6 font-['Montserrat',sans-serif]">
            <span>MCT IT Solutions (P) Ltd.</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-tight max-w-4xl mx-auto mb-4 uppercase font-['Montserrat',sans-serif]">
            ERP
          </h1>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. ERP PRODUCT SHOWCASE: INTX                                  */}
      {/* ============================================================== */}
      <section className="py-20 sm:py-24 bg-white flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
          
          {/* INTX Product Card */}
          <div className="w-full max-w-md rounded-none bg-white border border-slate-200 shadow-sm hover:shadow-[0_15px_45px_rgba(0,0,0,0.08)] hover:border-[#0042a5] transition-all duration-300 flex flex-col justify-between overflow-hidden group">
            
            <div>
              {/* Product Visual Header / Logo Banner */}
              <div className="w-full bg-slate-50 border-b border-slate-200 p-8 sm:p-10 flex flex-col items-center justify-center min-h-[220px] relative overflow-hidden group-hover:bg-slate-100 transition-colors">
                
                <div className="flex flex-col items-center justify-center space-y-2 select-none group-hover:scale-105 transition-transform duration-300">
                  <div className="relative">
                    <div className="w-20 h-20 bg-[#4a3b7c] rounded-none flex items-center justify-center shadow-md transform -rotate-6 border-2 border-[#52b788]">
                      <span className="text-white font-black text-4xl tracking-tighter italic">IX</span>
                    </div>
                  </div>
                  
                  <div className="text-center pt-2">
                    <span className="text-2xl font-bold tracking-widest text-[#0b1b3d] block font-['Montserrat',sans-serif]">
                      I N T X
                    </span>
                    <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold block">
                      TaxInvoicePro
                    </span>
                  </div>
                </div>

              </div>

              {/* Card Body */}
              <div className="p-8 text-center flex flex-col items-center">
                <h2 className="text-2xl font-bold text-[#0b1b3d] tracking-tight uppercase mb-3 group-hover:text-[#0042a5] transition-colors font-['Montserrat',sans-serif]">
                  INTX
                </h2>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
                  In many states and countries, in all business forms, a tax invoice is a must. Currently in Business Central there is no standard report for Tax Invoices. TaxInvoicePro (INTX) is an Indian localized extension specifically designed for Business Central to solve this problem.
                </p>
              </div>
            </div>

            {/* Bottom MORE INFO Button */}
            <div className="pb-8 pt-2 px-8 flex justify-center font-['Montserrat',sans-serif]">
              <Link
                href="/products/erp/taxinvoicepro"
                className="px-8 py-3 rounded-none border-2 border-[#0042a5] text-[#0042a5] hover:bg-[#0042a5] hover:text-white font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-sm inline-flex items-center gap-2"
              >
                <span>MORE INFO</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
