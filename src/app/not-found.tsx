import Link from "next/link";
import { ArrowRight, Home, Layers, Box, BookOpen, Mail, Search } from "lucide-react";

export default function NotFound() {
  const quickLinks = [
    { label: "Enterprise Services", href: "/services", icon: Layers },
    { label: "Software Products", href: "/products", icon: Box },
    { label: "Case Studies", href: "/case-studies", icon: Search },
    { label: "Blog & Insights", href: "/blog", icon: BookOpen },
    { label: "Contact Us", href: "/contact", icon: Mail },
  ];

  return (
    <div className="flex flex-col w-full bg-[#fbfcfd] text-slate-800 antialiased">
      <section className="relative w-full py-20 sm:py-28 bg-[#0b1b3d] text-white overflow-hidden border-b-4 border-[#3482b9]">
        <div
          className="absolute -top-10 -right-10 w-[420px] h-[420px] opacity-15 pointer-events-none z-0 bg-no-repeat bg-contain"
          style={{ backgroundImage: `url('/puzzle-and-dots.png')` }}
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-block px-4 py-1.5 rounded-none bg-white/10 border-l-4 border-[#f0624a] text-xs font-bold uppercase tracking-widest text-slate-200 mb-6 font-['Montserrat',sans-serif]">
            Error 404 — Page Not Found
          </div>

          <h1 className="text-6xl sm:text-7xl md:text-8xl font-black tracking-tight text-white mb-4 font-['Montserrat',sans-serif]">
            4<span className="text-[#3482b9]">0</span>4
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-8 font-['Source_Sans_3',sans-serif] leading-relaxed">
            The page you requested may have moved, been renamed, or does not exist. Explore our Microsoft Dynamics 365 services, enterprise products, or return to the homepage.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 font-['Montserrat',sans-serif]">
            <Link
              href="/"
              className="bg-[#3482b9] hover:bg-[#1f6595] text-white px-7 py-3.5 rounded-none font-bold text-xs sm:text-sm uppercase tracking-wider transition-all inline-flex items-center gap-2 shadow-md"
            >
              <Home className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <Link
              href="/contact"
              className="px-7 py-3.5 rounded-none font-bold text-xs sm:text-sm uppercase tracking-wider bg-white/10 hover:bg-white/20 text-white border border-white/30 transition-all inline-flex items-center gap-2"
            >
              <span>Contact Support</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-lg sm:text-xl font-black text-slate-900 uppercase tracking-tight font-['Montserrat',sans-serif]">
              Popular <span className="text-[#3482b9]">Destinations</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {quickLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="p-5 bg-[#f8fafc] border border-slate-200 hover:border-[#3482b9] hover:bg-sky-50/40 rounded-none transition-all group flex flex-col justify-between gap-3"
                >
                  <div className="w-9 h-9 bg-[#0b1b3d] text-white group-hover:bg-[#3482b9] transition-colors flex items-center justify-center rounded-none">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-900 group-hover:text-[#3482b9] font-['Montserrat',sans-serif]">
                    <span>{item.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
