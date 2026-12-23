"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ArrowRight, CheckCircle2, ChevronDown, Target, Users, ShieldCheck, Layers, Play, X } from "lucide-react";

export default function CartLumeClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showDemo, setShowDemo] = useState(false);

  const features = [
    {
      title: "1. Branded Online Storefront",
      desc: "Launch a clean, responsive, and branded online storefront tailored to showcase your products across web and mobile.",
    },
    {
      title: "2. Product Catalog & Showcase",
      desc: "Display product collections, specifications, pricing, and rich media in an intuitive browsing experience.",
    },
    {
      title: "3. Shopping Cart & Checkout",
      desc: "Provide a fast, frictionless shopping cart and checkout flow that converts visitors into customers.",
    },
    {
      title: "4. Customer Order Management",
      desc: "Process customer orders, manage fulfillment statuses, and keep shoppers updated at every step.",
    },
    {
      title: "5. Live Order Tracking",
      desc: "Keep shoppers informed with real-time order tracking and status updates from dispatch to delivery.",
    },
    {
      title: "6. Interactive Product Guides",
      desc: "Help customers get the most out of their purchases with built-in interactive product guides and documentation.",
    },
    {
      title: "7. Warranty Registration",
      desc: "Enable seamless post-purchase warranty registration directly inside the unified shopping experience.",
    },
  ];

  const useCases = [
    {
      num: "001",
      title: "Branded D2C Storefronts",
      desc: "Launch a lightweight, fast-loading storefront that reflects your brand identity without heavy platform overhead.",
      icon: Target,
    },
    {
      num: "002",
      title: "Post-Purchase Customer Care",
      desc: "Reduce support tickets by giving shoppers self-service order tracking, interactive guides, and warranty registration.",
      icon: ShieldCheck,
    },
    {
      num: "003",
      title: "Streamlined Cart & Order Flow",
      desc: "Manage shopping carts, process customer orders, and maintain smooth fulfillment from one unified workspace.",
      icon: Layers,
    },
    {
      num: "004",
      title: "Responsive Web & Mobile Shopping",
      desc: "Deliver a consistent, seamless shopping experience across desktop, tablet, and mobile devices.",
      icon: Users,
    },
  ];

  const faqs = [
    {
      q: "WHAT IS CARTLUME?",
      a: "CartLume is a lightweight e-commerce platform designed to help businesses create branded online storefronts and deliver seamless shopping experiences.",
    },
    {
      q: "DOES CARTLUME INCLUDE ORDER TRACKING AND WARRANTY REGISTRATION?",
      a: "Yes. CartLume keeps shoppers informed with order tracking, interactive product guides, and warranty registration through a unified shopping experience.",
    },
    {
      q: "CAN WE CUSTOMIZE THE STOREFRONT FOR OUR BRAND?",
      a: "Yes. CartLume is built to showcase your products in a clean, branded online storefront tailored to your business.",
    },
    {
      q: "IS CARTLUME MOBILE-RESPONSIVE?",
      a: "Yes. CartLume delivers a seamless shopping experience across both web and mobile devices.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* 1. Hero Banner */}
      <section className="relative py-20 sm:py-24 bg-[#0b1b3d] text-white overflow-hidden border-b-4 border-[#3482b9]">
        <div className="absolute inset-0 z-0">
          <Image src="/bg-contact.png" alt="CartLume Background" fill priority className="object-cover opacity-20" />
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
            <span className="text-[#3482b9]">CartLume</span>
          </nav>

          <div className="inline-block px-3.5 py-1 border border-[#f1c40f]/60 text-[#f1c40f] text-[10px] font-black uppercase tracking-widest mb-4 font-['Montserrat',sans-serif]">
            MCT IT Solutions (P) Ltd.
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase font-['Montserrat',sans-serif]">
            CartLume <span className="text-[#3482b9]">Storefront</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base lg:text-lg text-slate-300 max-w-2xl mx-auto font-['Source_Sans_3',sans-serif]">
            Lightweight E-Commerce Platform — Branded online storefronts with order tracking, interactive product guides, and warranty registration.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact?product=cartlume&action=demo"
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
              CartLume is a lightweight e-commerce platform designed to help businesses create branded online storefronts and deliver seamless shopping experiences. Showcase products, manage shopping carts, process customer orders, and keep shoppers informed with order tracking, interactive product guides, and warranty registration through a unified shopping experience.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-slate-50 border border-slate-200 p-8 sm:p-10 flex items-center justify-center">
                <Image src="/cartlume.png" alt="CartLume Logo" width={260} height={260} className="w-48 h-48 sm:w-56 sm:h-56 object-contain" priority />
              </div>
              <div className="bg-[#fbfcfd] border border-slate-200 p-6 text-xs sm:text-sm text-slate-600 leading-relaxed font-['Source_Sans_3',sans-serif]">
                <strong className="text-[#0b1b3d] block mb-1.5 font-['Montserrat',sans-serif]">Unified Shopping Experience:</strong>
                From product discovery and cart checkout to live order tracking, interactive product guides, and warranty registration — CartLume keeps your customers engaged before and after purchase.
              </div>
              <button
                type="button"
                onClick={() => setShowDemo(true)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#3482b9] hover:bg-[#0b1b3d] text-white text-xs font-extrabold uppercase tracking-wider transition-colors shadow-sm cursor-pointer font-['Montserrat',sans-serif]"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Try Yourself →</span>
              </button>
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-5 h-1 bg-[#f1c40f]"></span>
                <h2 className="text-lg sm:text-xl font-black text-[#0b1b3d] font-['Montserrat',sans-serif]">
                  Features of CartLume:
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
              Where CartLume Delivers Real Impact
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
            Ready to Launch Your Branded Storefront?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-['Source_Sans_3',sans-serif]">
            Schedule a live walkthrough of CartLume with our team and see how it delivers seamless shopping experiences.
          </p>
          <div>
            <Link
              href="/contact?product=cartlume&action=demo"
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
              Everything you need to know about CartLume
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

      {/* Interactive CartLume Demo Modal */}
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
                  CartLume — Interactive Storefront Demo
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
              src="/cartlume-demo.html"
              title="CartLume Interactive Storefront Demo"
              className="w-full flex-1 border-0 bg-white"
            />
          </div>
        </div>
      )}
    </div>
  );
}
