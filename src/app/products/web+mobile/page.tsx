import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Mobile + Web Products | Brand 360° & WorkSphere | MCT IT Solutions",
  description:
    "Discover MCT's smart digital products for web and mobile: Brand 360° E-Commerce Management Platform and WorkSphere Project Management Platform.",
};

export default function WebMobileProductsPage() {
  const products = [
    {
      id: "brand-360",
      badge: "E-Commerce Management Platform",
      title: "Brand 360°",
      subtitle: "Smart E-Commerce Operations and Multi-Marketplace Management",
      logo: "/brand360.png",
      paragraphs: [
        "Brand 360° is a centralized e-commerce management platform designed to simplify and streamline online business operations. It enables businesses to manage orders, inventory, purchasing, returns, settlements, and advertising performance across multiple marketplaces, including Amazon, Flipkart, and Shopify.",
        "With a unified dashboard and intelligent business insights, Brand 360° helps businesses monitor sales performance, maintain accurate inventory, track marketplace operations, and make informed decisions. Accessible through web and mobile experiences, it provides greater visibility, operational efficiency, and control over e-commerce activities.",
      ],
      highlights: [
        "Multi-Marketplace Sync (Amazon, Flipkart, Shopify)",
        "Orders, Inventory, Purchasing & Returns",
        "Settlements & Advertising Performance",
        "Unified Web & Mobile Dashboard",
      ],
    },
    {
      id: "worksphere",
      badge: "Project Management Platform",
      title: "WorkSphere",
      subtitle: "Smart Project Planning and Team Collaboration",
      logo: "/worksphere.png",
      paragraphs: [
        "WorkSphere is a comprehensive project management platform designed to help organizations plan, organize, and manage projects efficiently. It provides a centralized workspace for managing project backlogs, organizing epics, planning sprints, assigning tasks, and tracking team progress throughout the project lifecycle.",
        "With features such as interactive sprint boards, task prioritization, progress tracking, project reports, and sprint reviews, WorkSphere improves team collaboration and project visibility. Accessible through web and mobile experiences, it enables project managers and team members to stay connected, manage responsibilities, and deliver projects more effectively.",
      ],
      highlights: [
        "Backlogs, Epics & Sprint Planning",
        "Interactive Sprint Boards & Task Prioritization",
        "Progress Tracking, Reports & Sprint Reviews",
        "Web & Mobile Team Collaboration",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-24 bg-[#0b1b3d] text-white overflow-hidden border-b-4 border-[#3482b9]">
        <Image
          src="/bg-contact.png"
          alt="Mobile and Web Products"
          fill
          className="object-cover opacity-20"
          priority
        />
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
            <span className="text-[#3482b9]">Mobile + Web</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2">
              <span className="w-6 h-1 bg-[#f1c40f]"></span>
              <span className="text-xs font-black uppercase tracking-widest text-[#3482b9] font-['Montserrat',sans-serif]">
                Digital Products
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase font-['Montserrat',sans-serif]">
              Mobile + Web Solutions
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed font-['Source_Sans_3',sans-serif]">
              Discover MCT&apos;s smart digital products for web and mobile. Explore innovative solutions designed to simplify business operations, enhance productivity, and deliver seamless experiences across devices.
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 sm:py-24 bg-[#fbfcfd] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {products.map((product) => (
              <div
                key={product.id}
                id={product.id}
                className="bg-white border border-slate-200 hover:border-[#0042a5] rounded-none shadow-[0_5px_20px_rgba(0,0,0,0.03)] hover:shadow-xl transition-all duration-300 flex flex-col justify-between p-6 sm:p-8 lg:p-10"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="w-20 h-20 bg-slate-50 border border-slate-200/80 flex items-center justify-center p-2 shrink-0">
                      <Image
                        src={product.logo}
                        alt={product.title}
                        width={64}
                        height={64}
                        className="w-full h-full object-contain"
                      />
                    </div>
                      <span className="px-3 py-1 bg-sky-50 border border-sky-100 text-[#3482b9] text-[10px] font-black uppercase tracking-widest font-['Montserrat',sans-serif]">
                        {product.badge}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-black text-[#0b1b3d] uppercase tracking-tight mb-2 font-['Montserrat',sans-serif]">
                      {product.title}
                    </h2>
                    <p className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#3482b9] mb-5 font-['Montserrat',sans-serif]">
                      {product.subtitle}
                    </p>

                    <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed font-['Source_Sans_3',sans-serif] mb-7">
                      {product.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>

                    <div className="bg-slate-50 border border-slate-200 p-4 sm:p-5 mb-7 space-y-2.5">
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#0b1b3d] font-['Montserrat',sans-serif]">
                        Key Highlights
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {product.highlights.map((item) => (
                          <div key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                            <CheckCircle2 className="w-4 h-4 text-[#3482b9] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Link
                      href={`/contact?product=${product.id}&action=demo`}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#3482b9] hover:bg-[#0b1b3d] text-white text-xs font-extrabold uppercase tracking-wider rounded-none transition-colors shadow-sm w-full sm:w-auto font-['Montserrat',sans-serif]"
                    >
                      <span>Request Demo</span>
                      <ArrowRight className="w-4 h-4" />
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
