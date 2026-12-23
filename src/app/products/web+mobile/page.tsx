import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Mobile + Web Products | Brand 360° & WorkSphere | MCT IT Solutions",
  description:
    "Discover MCT's smart digital products for web and mobile: Brand 360° E-Commerce Management Platform and WorkSphere Project Management Platform.",
};

export default function WebMobileProductsPage() {
  const products = [
    {
      id: "brand-360",
      title: "Brand 360°",
      logo: "/brand360.png",
      description:
        "Brand 360° is a centralized e-commerce management platform designed to simplify and streamline online business operations across Amazon, Flipkart, and Shopify. Manage orders, inventory, purchasing, returns, settlements, and advertising performance from unified web and mobile experiences.",
    },
    {
      id: "worksphere",
      title: "WorkSphere",
      logo: "/worksphere.png",
      description:
        "WorkSphere is a comprehensive project management platform for managing backlogs, epics, sprints, tasks, and team progress. With interactive sprint boards, task prioritization, progress reports, and sprint reviews across web and mobile, teams stay connected and deliver projects effectively.",
    },
    {
      id: "cartlume",
      title: "CartLume",
      logo: "/cartlume.png",
      description:
        "CartLume is a lightweight e-commerce platform designed to help businesses create branded online storefronts and deliver seamless shopping experiences. Showcase products, manage shopping carts, process customer orders, and keep shoppers informed with order tracking, interactive product guides, and warranty registration through a unified shopping experience.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* 1. Centered Hero Banner matching /products/crm */}
      <section className="relative py-20 sm:py-24 bg-[#0b1b3d] text-white overflow-hidden border-b-4 border-[#3482b9]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/bg-product.png"
            alt="Mobile + Web Background"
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
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300 mb-5 font-['Montserrat',sans-serif]">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#3482b9]" />
            <Link href="/products" className="hover:text-white transition-colors">
              Products
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#3482b9]" />
            <span className="text-[#3482b9]">Mobile + Web</span>
          </nav>

          <div className="inline-block px-3.5 py-1 border border-[#f1c40f]/60 text-[#f1c40f] text-[10px] font-black uppercase tracking-widest mb-4 font-['Montserrat',sans-serif]">
            MCT IT Solutions (P) Ltd.
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase font-['Montserrat',sans-serif]">
            Mobile + Web
          </h1>
        </div>
      </section>

      {/* 2. Centered Intro Section matching /products/crm */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 block font-['Montserrat',sans-serif]">
            SMART DIGITAL PRODUCTS FOR WEB AND MOBILE
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#0b1b3d] uppercase tracking-tight font-['Montserrat',sans-serif]">
            INNOVATIVE WEB &amp; MOBILE BUSINESS SOLUTIONS
          </h2>
          <div className="w-12 h-1 bg-[#f1c40f] mx-auto" />
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-['Source_Sans_3',sans-serif] pt-2">
            Discover MCT&apos;s smart digital products for web and mobile. Explore innovative solutions designed to simplify business operations, enhance productivity, and deliver seamless experiences across devices.
          </p>
        </div>
      </section>

      {/* 3. Centered 3-Card Product Grid matching /products/crm */}
      <section className="py-16 sm:py-20 bg-[#fbfcfd] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-center">
            {products.map((product) => (
              <div
                key={product.id}
                id={product.id}
                className="group bg-white border border-slate-200 hover:border-[#0042a5] rounded-none shadow-[0_5px_20px_rgba(0,0,0,0.03)] hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="h-48 bg-slate-50 border-b border-slate-200 flex items-center justify-center p-6">
                    <Image
                      src={product.logo}
                      alt={product.title}
                      width={160}
                      height={160}
                      className="max-h-32 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-7 text-center">
                    <h3 className="text-lg sm:text-xl font-black text-[#0b1b3d] uppercase tracking-tight mb-3 font-['Montserrat',sans-serif]">
                      {product.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-['Source_Sans_3',sans-serif]">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="pb-8 pt-2 px-7 flex justify-center font-['Montserrat',sans-serif]">
                  <Link
                    href={`/products/web+mobile/${product.id}`}
                    className="inline-flex items-center gap-2 px-6 py-2.5 border-2 border-[#0b1b3d] text-[#0b1b3d] hover:bg-[#0b1b3d] hover:text-white text-xs font-extrabold uppercase tracking-widest rounded-none transition-colors"
                  >
                    <span>MORE INFO</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
