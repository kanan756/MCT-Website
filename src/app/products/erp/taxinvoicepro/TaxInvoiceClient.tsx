"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ArrowLeft, ArrowRight, CheckCircle2, ChevronDown, X, ZoomIn, Play, Target, Users, ShieldCheck, Sparkles } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

export default function TaxInvoiceProProductPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedImage, setSelectedImage] = useState<{ src: string; title: string } | null>(null);
  const [activeScreen, setActiveScreen] = useState(0);
  const [showDemo, setShowDemo] = useState(false);

  const screens = [
    {
      src: "/intx1.png",
      title: "Dashboard & Stock Overview",
      desc: "Monitor real-time stock levels, pending invoices, and key ERP metrics from one unified dashboard.",
      capabilities: [
        "Live Stock Valuation",
        "Pending Invoice Alerts",
        "Multi-Warehouse Summary",
        "Quick Action Shortcuts",
      ],
      steps: ["Open INTX Dashboard", "Review stock & tax KPIs", "Drill down into any module"],
    },
    {
      src: "/intx2.png",
      title: "Invoicing & Billing Engine",
      desc: "Generate GST-compliant tax invoices, credit/debit notes, and automated recurring bills in seconds.",
      capabilities: [
        "One-Click GST Invoices",
        "E-Invoice & IRN Ready",
        "Auto HSN/SAC Tax Rules",
        "PDF Export & Email Dispatch",
      ],
      steps: ["Select customer & items", "Auto-calculate GST & totals", "Generate & send invoice"],
    },
    {
      src: "/intx3.png",
      title: "Inventory & Material Flow",
      desc: "Track raw materials, finished goods, batch numbers, and stock transfers across locations.",
      capabilities: [
        "Batch & Lot Tracking",
        "Low-Stock Reorder Alerts",
        "Inter-Warehouse Transfers",
        "BOM & Consumption Logs",
      ],
      steps: ["Log inward/outward stock", "Track batch movement", "Sync with sales & purchase"],
    },
    {
      src: "/intx4.png",
      title: "Purchase & Order Tracking",
      desc: "Manage vendor purchase orders, GRNs, and supplier bill reconciliation with full audit trails.",
      capabilities: [
        "Vendor PO Management",
        "GRN & Quality Checks",
        "Supplier Bill Matching",
        "Payables Aging Reports",
      ],
      steps: ["Create purchase order", "Record goods receipt (GRN)", "Match & approve vendor bill"],
    },
    {
      src: "/intx5.png",
      title: "GST & Taxation Computation",
      desc: "Automate CGST, SGST, IGST calculations, input tax credit matching, and return-ready summaries.",
      capabilities: [
        "Auto CGST / SGST / IGST",
        "GSTR-1 & GSTR-3B Ready",
        "Input Tax Credit (ITC) Sync",
        "Zero Manual Calculation Errors",
      ],
      steps: ["Review tax breakdown", "Verify ITC & HSN summary", "Export return-ready reports"],
    },
    {
      src: "/intx6.png",
      title: "Financial & Ledger Analytics",
      desc: "Get real-time P&L, balance sheet, party ledgers, and cash-flow visibility across your business.",
      capabilities: [
        "Party-Wise Ledgers",
        "Real-Time P&L & Cash Flow",
        "Receivables & Payables",
        "Audit-Ready Financial Exports",
      ],
      steps: ["Open Financial Analytics", "Filter by date or party", "Export ledger or statement"],
    },
  ];

  const useCases = [
    {
      title: "Manufacturing & Raw Material Inventory",
      desc: "Maintain multi-stage stock inward, production material consumption, and real-time finished goods tracking with automated reorder levels."
    },
    {
      title: "Wholesale & Multi-State Distribution",
      desc: "Manage high-volume purchase and sales pipelines with automated multi-tier state and central GST calculation and customized invoice layouts."
    },
    {
      title: "Commercial Retail & Trade Accounting",
      desc: "Issue immediate GST-ready POS receipts, customer debit/credit notes, and automate ledger reconciliation without external accounting tools."
    },
    {
      title: "Taxation Compliance & Audit Preparedness",
      desc: "Export validated GST returns, monthly purchase registers, and customer statement summaries directly compliant with government tax mandates."
    }
  ];

  const faqs = [
    {
      q: "WHAT TECHNOLOGY HAS BEEN USED?",
      a: "PHP, JavaScript"
    },
    {
      q: "WHAT DELIVERABLE WILL BE PROVIDED?",
      a: "Complete setup of web app. On the servers provided, functional document, user guide"
    },
    {
      q: "CAN WE GET OUR OWN BRANDINGS DONE?",
      a: "Yes, you can provide your brandings and they can be incorporated for you."
    },
    {
      q: "BY WHAT TIME THE SYSTEM CAN BE PROVIDED?",
      a: "Within one week’s time"
    },
    {
      q: "CAN WE DO CUSTOMIZATION OVER THIS PRODUCT?",
      a: "Yes, customization can be done based on the request"
    }
  ];

  return (
    <div id="page" className="flex flex-col w-full bg-[#fbfcfd] text-slate-800 antialiased selection:bg-[#3482b9] selection:text-white">

      {/* ============================================================== */}
      {/* 1. HERO BANNER                                                 */}
      {/* ============================================================== */}
      <section className="relative w-full py-20 sm:py-24 lg:py-28 text-white overflow-hidden border-b-4 border-[#3482b9]">
        {/* Background Image: public/bg-contact.png with dark corporate gradient */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/bg-contact.png"
            alt="TaxInvoicePro Background"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b1b3d]/95 via-[#0b1b3d]/88 to-[#0b1b3d]/75" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1b3d]/95 via-transparent to-[#0b1b3d]/40" />
        </div>

        {/* Puzzle watermark */}
        <div
          className="absolute -top-10 -right-10 w-[500px] h-[500px] opacity-15 pointer-events-none z-0 bg-no-repeat bg-contain"
          style={{ backgroundImage: `url('/puzzle-and-dots.png')` }}
        />

        {/* Structured Schema for Search Engines */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "TaxInvoicePro INTX",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Windows, Cloud, Enterprise ERP",
              description: "All-in-One ERP with Integrated Inventory, Real-Time Accounting & GST-Ready E-Invoicing compliance.",
              offers: {
                "@type": "Offer",
                price: "Contact for pricing",
                priceCurrency: "USD",
              },
              provider: {
                "@type": "Organization",
                name: "MCT IT Solutions Pvt. Ltd.",
                url: "https://mctwebsite-theta.vercel.app",
              },
            }),
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          {/* Breadcrumb Navigation: Home -> Products -> ERP -> TaxInvoicePro */}
          <nav className="flex items-center justify-center flex-wrap gap-2 text-xs sm:text-sm font-semibold text-slate-300 mb-6 font-['Montserrat',sans-serif]">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#3482b9]" />
            <Link href="/products" className="hover:text-white transition-colors">Products</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#3482b9]" />
            <Link href="/products#erp" className="hover:text-white transition-colors">ERP</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#3482b9]" />
            <span className="text-[#3482b9] font-bold">TaxInvoicePro</span>
          </nav>

          <div className="inline-block px-5 py-2 rounded-none bg-white/10 border-l-4 border-[#f1c40f] text-xs sm:text-sm font-bold tracking-widest text-slate-100 uppercase mb-8 backdrop-blur-md shadow-sm font-['Montserrat',sans-serif]">
            MCT IT Solutions (P) Ltd.
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight max-w-4xl mx-auto mb-4 font-['Montserrat',sans-serif]">
            TaxInvoicePro{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5ba6db] to-[#3482b9]">
              INTX
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-200 font-medium max-w-3xl mx-auto mb-8 font-['Source_Sans_3',sans-serif] leading-relaxed">
            All-in-One ERP with Integrated Inventory, Real-Time Accounting &amp; GST-Ready Invoicing
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-8 font-['Montserrat',sans-serif]">
            <Link
              href="/contact?product=taxinvoicepro&action=demo"
              className="bg-[#3482b9] hover:bg-[#1f6595] text-white px-8 py-3.5 rounded-none font-bold text-xs sm:text-sm tracking-wider uppercase shadow-md transition-all hover:-translate-y-0.5 flex items-center gap-2"
            >
              <span>Request a Demo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#overview"
              className="px-8 py-3.5 rounded-none font-bold text-xs sm:text-sm tracking-wider uppercase bg-white/10 hover:bg-white/20 text-white border border-white/30 transition-all hover:-translate-y-0.5"
            >
              Explore Features
            </a>
          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. OVERVIEW & FEATURES                                         */}
      {/* ============================================================== */}
      <section id="overview" className="py-16 sm:py-20 lg:py-24 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Opening Paragraph Verbatim */}
          <div className="max-w-4xl mx-auto text-center space-y-3">
            <div className="inline-flex items-center gap-2 justify-center">
              <span className="w-6 h-1 bg-[#f1c40f]"></span>
              <span className="text-xs font-black uppercase tracking-widest text-[#3482b9] font-['Montserrat',sans-serif]">
                Architecture Overview
              </span>
              <span className="w-6 h-1 bg-[#f1c40f]"></span>
            </div>
            <p className="text-base sm:text-lg lg:text-xl text-slate-700 leading-relaxed font-normal font-['Source_Sans_3',sans-serif]">
              INTX2018 is a ahead of time ERP application which is a application which is combined with Inventory, Accounts and Taxation. The application is GST ready with calculation based on State, Central GST.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-start max-w-6xl mx-auto">
            
            {/* Left Column: Image & Overview Paragraph with Left Entry */}
            <ScrollReveal direction="left" duration={800} className="space-y-6">
              {/* Product Image: intx.png */}
              <div className="p-6 sm:p-8 rounded-none bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
                <div className="relative w-full max-w-sm aspect-[16/10] flex items-center justify-center">
                  <Image
                    src="/intx.png"
                    alt="INTX ERP Application"
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                </div>
              </div>

              {/* Second Paragraph Verbatim */}
              <div className="p-6 sm:p-7 rounded-none bg-sky-50/70 border-l-4 border-[#3482b9] border-t border-r border-b border-sky-200/80 space-y-3">
                <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-normal font-['Source_Sans_3',sans-serif]">
                  INTX2018 is an advanced ERP application designed to streamline inventory, accounting, and taxation processes, with full GST compliance based on state and central tax calculations. It offers features like real-time stock tracking, purchase and sales management, automated reports, and customizable document printing, making it an ideal solution for efficient business operations.
                </p>
              </div>
            </ScrollReveal>

            {/* Right Column: Features of INTX with Right Entry */}
            <ScrollReveal direction="right" duration={800} className="bg-white p-8 sm:p-10 rounded-none border border-slate-200 shadow-sm space-y-6">
              
              <div className="inline-flex items-center gap-2">
                <span className="w-6 h-1 bg-[#f1c40f]"></span>
                <h3 className="text-2xl font-black text-slate-900 font-['Montserrat',sans-serif]">
                  Features of INTX:
                </h3>
              </div>

              <div className="space-y-3.5">
                {/* Feature 1 */}
                <div className="flex items-start gap-3.5 p-4 rounded-none bg-[#f8fafc] border border-slate-200">
                  <div className="w-7 h-7 rounded-none bg-[#3482b9]/15 text-[#3482b9] flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <p className="font-semibold text-slate-800 text-xs sm:text-sm leading-relaxed font-['Source_Sans_3',sans-serif]">
                    Store Stock Inward, Outward, Return
                  </p>
                </div>

                {/* Feature 2 */}
                <div className="flex items-start gap-3.5 p-4 rounded-none bg-[#f8fafc] border border-slate-200">
                  <div className="w-7 h-7 rounded-none bg-[#3482b9]/15 text-[#3482b9] flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <p className="font-semibold text-slate-800 text-xs sm:text-sm leading-relaxed font-['Source_Sans_3',sans-serif]">
                    Purchase Order, Purchase, Purchase Return, Quotation, Sales Invoice, Sales Return
                  </p>
                </div>

                {/* Feature 3 */}
                <div className="flex items-start gap-3.5 p-4 rounded-none bg-[#f8fafc] border border-slate-200">
                  <div className="w-7 h-7 rounded-none bg-[#3482b9]/15 text-[#3482b9] flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <p className="font-semibold text-slate-800 text-xs sm:text-sm leading-relaxed font-['Source_Sans_3',sans-serif]">
                    Online current stock of the products and raw materials in manufacturing unit
                  </p>
                </div>

                {/* Feature 4 */}
                <div className="flex items-start gap-3.5 p-4 rounded-none bg-[#f8fafc] border border-slate-200">
                  <div className="w-7 h-7 rounded-none bg-[#3482b9]/15 text-[#3482b9] flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <p className="font-semibold text-slate-800 text-xs sm:text-sm leading-relaxed font-['Source_Sans_3',sans-serif]">
                    Reorder level for the stocks
                  </p>
                </div>

                {/* Feature 5 */}
                <div className="flex items-start gap-3.5 p-4 rounded-none bg-[#f8fafc] border border-slate-200">
                  <div className="w-7 h-7 rounded-none bg-[#3482b9]/15 text-[#3482b9] flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <p className="font-semibold text-slate-800 text-xs sm:text-sm leading-relaxed font-['Source_Sans_3',sans-serif]">
                    Multiple GST ready printing of PO, Invoices, Quotations etc. with and without letterhead
                  </p>
                </div>

                {/* Feature 6 */}
                <div className="flex items-start gap-3.5 p-4 rounded-none bg-[#f8fafc] border border-slate-200">
                  <div className="w-7 h-7 rounded-none bg-[#3482b9]/15 text-[#3482b9] flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <p className="font-semibold text-slate-800 text-xs sm:text-sm leading-relaxed font-['Source_Sans_3',sans-serif]">
                    Various statistical &amp; analytical reports based on Accounts, Contacts &amp; Customers
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider font-['Montserrat',sans-serif]">
                  ERP &amp; GST Ready
                </span>
                <Link
                  href="/contact"
                  className="text-xs font-bold text-[#3482b9] hover:text-[#1f6595] uppercase tracking-wider inline-flex items-center gap-1 font-['Montserrat',sans-serif]"
                >
                  <span>Request Solution</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </ScrollReveal>

          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 2.5 CHECK OUR INTX ERP APPLICATION IN ACTION                   */}
      {/* ============================================================== */}
      {/* 2.5 EXPLORE INTX ERP IN ACTION (Interactive Screen Walkthrough) */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-24 bg-[#fbfcfd] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 justify-center">
              <span className="w-6 h-1 bg-[#f1c40f]"></span>
              <span className="text-xs font-black uppercase tracking-widest text-[#3482b9] font-['Montserrat',sans-serif]">
                Screen Walkthroughs
              </span>
              <span className="w-6 h-1 bg-[#f1c40f]"></span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-[#0b1b3d] tracking-tight font-['Montserrat',sans-serif]">
              Explore <span className="text-[#3482b9]">TaxInvoicePro</span> in Action
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-['Source_Sans_3',sans-serif]">
              Browse through all working screens of TaxInvoicePro (INTX ERP) and see how it works.
            </p>
          </div>

          <div className="bg-white border border-slate-200 shadow-[0_12px_35px_rgba(11,27,61,0.06)] p-4 sm:p-6 lg:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              {/* Left: Screen Selector List */}
              <div className="lg:col-span-4 space-y-2 order-2 lg:order-1">
                {screens.map((screen, idx) => {
                  const isActive = activeScreen === idx;
                  return (
                    <button
                      key={screen.src}
                      type="button"
                      onClick={() => setActiveScreen(idx)}
                      className={`relative w-full text-left p-2.5 sm:p-3 border transition-all flex items-center gap-3 cursor-pointer ${
                        isActive
                          ? "bg-[#3482b9]/10 border-[#3482b9] shadow-sm"
                          : "bg-white border-slate-200 hover:border-[#3482b9]/50 hover:bg-slate-50"
                      }`}
                    >
                      <div
                        className={`relative w-14 h-10 shrink-0 bg-slate-100 overflow-hidden ${
                          isActive ? "border-2 border-[#3482b9]" : "border border-slate-200"
                        }`}
                      >
                        <Image
                          src={screen.src}
                          alt={screen.title}
                          fill
                          className="object-cover"
                          sizes="56px"
                        />
                      </div>
                      <span
                        className={`text-xs sm:text-sm font-bold leading-snug font-['Montserrat',sans-serif] ${
                          isActive ? "text-[#0b1b3d]" : "text-slate-700"
                        }`}
                      >
                        0{idx + 1}. {screen.title}
                      </span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="hidden lg:flex items-center absolute -right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                        >
                          <span className="w-0 h-0 border-y-[6px] border-y-transparent border-l-[7px] border-l-[#3482b9]" />
                          <span className="w-2.5 h-[2px] bg-[#3482b9]" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Center: Active Screen Preview Frame */}
              <div className="lg:col-span-5 order-1 lg:order-2">
                <div
                  onClick={() => setSelectedImage(screens[activeScreen])}
                  className="group relative border-2 border-[#0b1b3d] bg-[#0b1b3d] shadow-xl cursor-pointer overflow-hidden"
                >
                  <div className="flex items-center gap-1.5 px-3 py-2 bg-[#0b1b3d] border-b border-white/10">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                    <span className="ml-2 text-[10px] font-semibold text-slate-300 truncate">
                      TaxInvoicePro — {screens[activeScreen].title}
                    </span>
                  </div>
                  <div className="relative w-full aspect-[16/10] bg-white">
                    <Image
                      src={screens[activeScreen].src}
                      alt={screens[activeScreen].title}
                      fill
                      className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      priority
                    />
                    <div className="absolute inset-0 bg-[#0b1b3d]/15 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white text-[#0b1b3d] text-xs font-bold uppercase tracking-wider shadow-md">
                        <ZoomIn className="w-4 h-4 text-[#3482b9]" />
                        Click to Zoom
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Active Screen Details, Capabilities & How It Works */}
              <div className="lg:col-span-3 order-3 flex flex-col justify-center space-y-4 text-left">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block px-3 py-1 bg-[#3482b9]/10 border border-[#3482b9]/30 text-[#3482b9] text-xs font-black tracking-widest font-['Montserrat',sans-serif]">
                    0{activeScreen + 1} / 0{screens.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveScreen((prev) => (prev === 0 ? screens.length - 1 : prev - 1))
                      }
                      aria-label="Previous screen"
                      className="w-8 h-8 border border-slate-300 bg-white hover:border-[#3482b9] hover:text-[#3482b9] text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveScreen((prev) => (prev === screens.length - 1 ? 0 : prev + 1))
                      }
                      aria-label="Next screen"
                      className="w-8 h-8 bg-[#3482b9] hover:bg-[#0b1b3d] text-white flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <h3 className="text-lg sm:text-xl font-extrabold text-[#0b1b3d] leading-tight font-['Montserrat',sans-serif]">
                  {screens[activeScreen].title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-['Source_Sans_3',sans-serif]">
                  {screens[activeScreen].desc}
                </p>

                <div className="bg-slate-50 border border-slate-200 p-3 space-y-2">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#0b1b3d] font-['Montserrat',sans-serif]">
                    Key Capabilities
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5">
                    {screens[activeScreen].capabilities.map((cap) => (
                      <div key={cap} className="flex items-center gap-1.5 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#3482b9] shrink-0" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#0b1b3d] font-['Montserrat',sans-serif]">
                    How It Works
                  </div>
                  <div className="space-y-1">
                    {screens[activeScreen].steps.map((step, sIdx) => (
                      <div key={step} className="flex items-center gap-2 text-xs text-slate-600">
                        <span className="w-4 h-4 bg-[#0b1b3d] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                          {sIdx + 1}
                        </span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Try Yourself CTA */}
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setShowDemo(true)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#3482b9] hover:bg-[#0b1b3d] text-white text-xs font-extrabold uppercase tracking-wider transition-colors shadow-sm cursor-pointer font-['Montserrat',sans-serif]"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Try Yourself →</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive TaxInvoicePro Demo Modal */}
            {showDemo && (
              <div
                className="fixed inset-0 z-50 bg-[#0b1b3d]/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 md:p-6"
                onClick={() => setShowDemo(false)}
              >
                <div
                  className="relative w-full max-w-6xl h-[90vh] bg-white border-2 border-[#3482b9] shadow-2xl flex flex-col overflow-hidden"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-between gap-4 px-4 py-3 bg-[#0b1b3d] text-white border-b border-white/10">
                    <div className="flex items-center gap-3 min-w-0">
                      <Image
                        src="/mct_icon.png"
                        alt="MCT IT Solutions"
                        width={40}
                        height={40}
                        className="w-10 h-10 object-contain shrink-0"
                      />
                      <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider truncate font-['Montserrat',sans-serif]">
                        TaxInvoicePro — Interactive E-Invoicing Demo
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowDemo(false)}
                      aria-label="Close demo"
                      className="w-8 h-8 bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <iframe
                    src="/taxinvoicepro-demo.html"
                    title="TaxInvoicePro Interactive E-Invoicing Demo"
                    className="w-full flex-1 border-0 bg-white"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2.8 INDUSTRY USE CASES & APPLICABILITY                         */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 justify-center">
              <span className="w-6 h-1 bg-[#f1c40f]"></span>
              <span className="text-xs font-black uppercase tracking-widest text-[#3482b9] font-['Montserrat',sans-serif]">
                Operational Value
              </span>
              <span className="w-6 h-1 bg-[#f1c40f]"></span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight font-['Montserrat',sans-serif]">
              Where INTX Delivers Immediate ROI
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-['Source_Sans_3',sans-serif]">
              Built for commercial operations requiring unified inventory, billing automation, and tax audit security.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {useCases.map((uc, idx) => (
              <div
                key={idx}
                className="p-8 rounded-none bg-white border border-slate-200 hover:border-[#3482b9] shadow-sm hover:shadow-[0_15px_30px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-none bg-[#3482b9]/10 text-[#3482b9] flex items-center justify-center font-bold">
                      <Target className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-400">00{idx + 1}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 font-['Montserrat',sans-serif]">
                    {uc.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-['Source_Sans_3',sans-serif]">
                    {uc.desc}
                  </p>
                </div>
                <div className="pt-6 border-t border-slate-100 mt-6 flex items-center gap-2 text-xs font-bold text-[#3482b9] font-['Montserrat',sans-serif]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>GST Ready</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. INTERESTED IN SEEING HOW IT WORKS? CTA BANNER               */}
      {/* ============================================================== */}
      <section className="relative py-20 bg-[#0b1b3d] text-white overflow-hidden border-t-4 border-[#3482b9]">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1b3d] via-[#112347] to-[#0b1b3d]" />
        
        {/* Puzzle watermark */}
        <div
          className="absolute -bottom-10 -right-10 w-96 h-96 opacity-15 pointer-events-none z-0 bg-no-repeat bg-contain"
          style={{ backgroundImage: `url('/puzzle-and-dots.png')` }}
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 justify-center">
            <span className="w-6 h-1 bg-[#f1c40f]"></span>
            <span className="text-xs font-black uppercase tracking-widest text-[#5ba6db] font-['Montserrat',sans-serif]">
              Live Demonstration
            </span>
            <span className="w-6 h-1 bg-[#f1c40f]"></span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight font-['Montserrat',sans-serif]">
            Interested in seeing how it works?
          </h2>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed font-['Source_Sans_3',sans-serif]">
            INTX is a comprehensive ERP solution that integrates Inventory, Accounts, and Taxation, offering GST-compliant features for seamless stock management, purchasing, and invoicing.
          </p>

          <p className="text-lg sm:text-xl font-bold text-[#5ba6db] max-w-3xl mx-auto font-['Source_Sans_3',sans-serif]">
            Discover how INTX2018 can streamline your operations with GST-ready invoicing and real-time stock insights—book your demo today!
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4 font-['Montserrat',sans-serif]">
            <Link
              href="/contact?product=taxinvoicepro&action=demo"
              className="bg-[#3482b9] hover:bg-[#1f6595] text-white px-8 py-3.5 rounded-none font-bold text-xs sm:text-sm tracking-wider uppercase shadow-md transition-all hover:-translate-y-0.5 inline-flex items-center gap-2"
            >
              <span>Request a Demo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-none font-bold text-xs sm:text-sm tracking-wider uppercase bg-white/10 hover:bg-white/20 text-white border border-white/30 transition-all hover:-translate-y-0.5 inline-flex items-center gap-2"
            >
              <span>Let&apos;s Connect</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. FREQUENTLY ASKED QUESTIONS ACCORDION                        */}
      {/* ============================================================== */}
      <section className="py-20 sm:py-24 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 justify-center">
              <span className="w-6 h-1 bg-[#f1c40f]"></span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight uppercase font-['Montserrat',sans-serif]">
                FREQUENTLY ASKED QUESTIONS
              </h2>
              <span className="w-6 h-1 bg-[#f1c40f]"></span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 font-semibold uppercase tracking-wider max-w-2xl mx-auto font-['Montserrat',sans-serif]">
              WE ARE COMMITTED TO SATISFY ALL YOUR QUERIES AND LOOK FORWARDS TO YOUR VALUABLE FEEDBACK.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-none bg-white border border-slate-200 overflow-hidden shadow-sm transition-colors hover:border-[#3482b9]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-slate-900 text-sm sm:text-base transition-colors font-['Montserrat',sans-serif]"
                >
                  <span className="no-underline select-none uppercase tracking-wide">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-300 text-[#3482b9] ${openFaq === idx ? "rotate-180" : ""}`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-6 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100 pt-4 font-normal font-['Source_Sans_3',sans-serif]">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 5. LIGHTBOX / FULLSCREEN IMAGE MODAL                          */}
      {/* ============================================================== */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 transition-all duration-200 animate-in fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl bg-slate-900 border border-white/10 rounded-none shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-slate-950/80 text-white">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-none bg-[#3482b9] animate-pulse" />
                <h3 className="text-sm sm:text-base font-bold tracking-wide text-slate-100">
                  {selectedImage.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                aria-label="Close modal"
                className="p-1.5 sm:p-2 rounded-none bg-white/10 hover:bg-white/20 text-white hover:text-red-400 transition-all focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Big Image Viewer Container */}
            <div className="relative w-full h-[65vh] sm:h-[75vh] bg-slate-950/60 p-2 sm:p-4 flex items-center justify-center">
              <Image
                src={selectedImage.src}
                alt={selectedImage.title}
                fill
                className="object-contain"
                sizes="(max-width: 1280px) 95vw, 1200px"
                priority
              />
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-3 border-t border-white/10 bg-slate-950/80 flex items-center justify-between text-xs text-slate-400">
              <span>Click outside or the close icon to dismiss</span>
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="px-4 py-1.5 bg-[#3482b9] hover:bg-[#1f6595] text-white font-bold rounded-none transition-colors text-xs uppercase tracking-wider"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
