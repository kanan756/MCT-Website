"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronDown, Star, ChevronLeft, ChevronRight,
  MapPin, Phone, Mail, Globe, ArrowRight,
  ShieldCheck, Laptop, BarChart2, Users, Search,
  Code, Settings, Cloud, Database, Zap,
  Sparkles, Clock, CheckCircle2, AlertTriangle,
  Flame, ShieldAlert, Rocket, Layers, Workflow,
  Factory, Landmark, ShoppingCart, Truck, HeartPulse, Building,
  Calendar, Smartphone, LayoutGrid, MousePointer, Play
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import type { BlogPost } from "@/data/blogs";

export default function Home({ latestBlogs }: { latestBlogs: BlogPost[] }) {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  // Hero text slider: Only the text slides automatically, keeping all background, layout, & CTAs unchanged
  const heroSlides = [
    {
      badge: "Microsoft Dynamics 365 CRM",
      heading: "Microsoft Dynamics 365 CRM Consulting & Solutions",
      description: "Improve customer engagement and streamline sales, service, and marketing operations with tailored Microsoft Dynamics 365 CRM solutions."
    },
    {
      badge: "Microsoft Power Platform",
      heading: "Custom Power Apps & Power Platform Development",
      description: "Automate business processes and improve productivity with custom Power Apps and Microsoft Power Platform solutions."
    },
    {
      badge: "Microsoft Dynamics 365 ERP",
      heading: "Microsoft Dynamics 365 Business Central Solutions",
      description: "Simplify finance, operations, inventory, and business management with Microsoft Dynamics 365 Business Central solutions."
    }
  ];
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const [slideMounted, setSlideMounted] = useState(false);
  const [activeCaseTab, setActiveCaseTab] = useState("ALL");

  useEffect(() => {
    // Trigger entrance animation for the first slide immediately on mount
    setSlideMounted(true);

    const heroTimer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(heroTimer);
  }, [heroSlides.length]);

  // Testimonials strictly using user's exact provided texts & order
  const testimonials = [
    {
      name: "Sandra Skairjeh",
      company: "BlueRidge IT FZE",
      role: "Vice President",
      location: "UAE",
      quote: "“We have had a very positive experience working with MCT IT Solutions PVT Ltd. They have supported our company on several Application Development and DevOps projects, and demonstrated reliability, commitment, responsiveness, and the willingness to go the extra mile.\n\nThe MCT team is easy to work with, professional, and genuinely invested in helping us. Whenever support is needed, they respond quickly and do their best to find solutions.\n\nWe truly value the partnership and appreciate the consistent service and dedication they bring to every project. Highly recommended.”"
    },
    {
      name: "Mr.Rehman",
      company: "Techspine Business Solutions WLL",
      role: "Founder",
      location: "qatar",
      quote: "“I recommend MCT to everyone looking for app development. The developers at the company were prompt in developing the seamless mobile applications that not only fit my specifications but also exceeded my expectations. The app is not just attractive in the looks but also offers enhanced engagement to the users. I am really impressed by their talent and professionalism.”"
    },
    {
      name: "Vishal Bhavsar",
      company: "Mortgage Industry Advisory Corporation",
      role: "Director, Technology Strategies & Security",
      location: "USA",
      quote: "“MCT has been a valuable technical partner for 6+ years. On behalf of Technology Strategies Group, we thank you for your sincere & dedicated efforts with timely deliverables on each projects. We highly recommend your services.”"
    },
    {
      name: "Damjan Krivosija",
      company: "US",
      role: "",
      location: "",
      quote: "“We’re extremely satisfied with the MCT IT Solution we’ve been working with. They consistently meet deadlines, communicate clearly, and deliver high-quality code. Their proactive approach to problem-solving and willingness to accommodate our requests have made the entire process smooth and efficient. We highly recommend them to anyone seeking a reliable, knowledgeable, and dedicated development team.”"
    },
    {
      name: "liroy chauhan",
      company: "India",
      role: "",
      location: "",
      quote: "“I appreciate the professionalism and dedication your team consistently demonstrates. We are surely having a great feedback for you. Reliability: The staff you provided were punctual and dependable, which ensured our operations ran smoothly. Skills and Expertise: Their proficiency in greatly contributed to the success of the project and task. Flexibility: Team’s ability to accommodate last-minute requests or changes is commendable and greatly valued.“"
    },
    {
      name: "Smkumar Gurubarar",
      company: "India",
      role: "",
      location: "",
      quote: "“We had a fantastic engagement with MCT on our Dynamics CRM which deliverables were done presisely within the stipulated timelines. Appreciate the delivery team for their timely delivery which enables us to nurture the leads to augment the sales pipeline in quick turnover.”"
    },
    {
      name: "Mahesh Shah",
      company: "Aincloud Inc.",
      role: "Founder",
      location: "USA",
      quote: "Advanced in cloud (AIC) based in Connecticut has retain Miracle Cloud Technology (MCT) for the development of AIC’s proprietary software to manage the business of merchants of one of the biggest retailers of the USA. AIC is very happy with this development and maintaining the systems. MCT has good developer who can handle the task provided by AIC for this software development and it is using Microsoft CRM platform. AIC is very satisfied with the project development and commitments of MCT MCT also has worked for AIC clients to convert old version of Microsoft CRM system to current version of Microsoft CRM 2016/365. AIC ‘s client includes in the financial area. MCT has good knowledge of Microsoft CRM system"
    },
    {
      name: "Vincent Valentino",
      company: "CDM Inc.",
      role: "President",
      location: "USA",
      quote: "“We have been using MCT through AIC in USA, developing our automation application of the proprietary software of AIC which is developed by MCT, India since 2015. We are fine with the deliverables received from MCT/AIC for our application and business. With this efforts of MCT we have become very efficient in our operation.”"
    },
    {
      name: "D Viera",
      company: "Minuteflyer",
      role: "CEO",
      location: "France",
      quote: "“There is in MCT services, a rare dedication for work value and methodology, an understanding for client needs. A solid internal synergy that reflect into strong results. I highly recommend”"
    },
    {
      name: "Jimmy tan",
      company: "My RFQ PTE Ltd.",
      role: "Director",
      location: "singapore",
      quote: "“I am writing to thank you for the quality of service provided by your company. We sincerely appreciate your efficient, gracious customer service, the level of detail and accountability you have demonstrated on each project, and the way you conduct business as a whole. We have, and will continue to, recommend your service to other companies and contacts. Our team could not be more satisfied with your work, and we look forward to continuing this relationship.”"
    },
    {
      name: "Alan halabi",
      company: "Acceinfo",
      role: "GM",
      location: "canada,UAE",
      quote: "“When it comes to CRM solutions there’s no one better than MCT, we are very happy with our association and would like to carry it forever, thanks again for your support.”"
    },
    {
      name: "Joseph edward",
      company: "Invorg Inc.",
      role: "CIO",
      location: "canada,USA",
      quote: "“It’s great to have MCT as our technical partner, we are associated since last 4 years with them and it’s been a very good relationship in every sense.”"
    },
    {
      name: "Jack liang",
      company: "The Broom App Pte Ltd",
      role: "Project Manager",
      location: "singapore",
      quote: "“On behalf of our client and the team in Singapore, we would like to extend our appreciation to acknowledge your team hard work to materialize the broom app availability in the stores today.\n\n1st milestone cleared and let’s work together closely for V2 and eventually to finalize our vision to become the “global broadcasting platform connecting everyone”.\n\nThanks to team once again for a fabulous job done!”"
    }
  ];
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Exact FAQ
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const faqs = [
    {
      q: "What is the typical timeline for getting started with a Dynamics 365 project?",
      a: "Our team can start your Dynamics 365 project within 1-2 weeks, depending on project scope and requirements. We’ll work with you to establish the timeline."
    },
    {
      q: "How do you determine the cost of a Dynamics 365 solution, and what factors impact the budget?",
      a: "Pricing varies based on your specific needs. We assess project scope, complexity, and any additional customizations to provide a tailored budget."
    },
    {
      q: "What are the available payment options and terms for your services?",
      a: "We offer flexible payment plans, including upfront payments and installment options. Specific terms are discussed during the project scoping phase."
    },
    {
      q: "Are your solutions optimized for mobile and responsive across different devices?",
      a: "Yes, all our solutions are fully optimized for mobile, ensuring seamless performance across devices like smartphones, tablets, and desktops."
    },
    {
      q: "What ongoing support and marketing services do you offer after the app or system is launched?",
      a: "We provide ongoing support, including marketing, system updates, and performance optimization to ensure your solution continues to meet business goals."
    }
  ];

  // Structured Uniform 6 Core Services
  const uniformServices = [
    {
      title: "Microsoft Dynamics 365",
      subtitle: "CRM & Customer Experience",
      description: "Customized Sales, Customer Service, and Field Service implementations engineered to streamline end-to-end customer lifecycles and pipeline visibility.",
      icon: Search,
      badge: "CRM Platform",
      link: "/services/dynamics-365"
    },
    {
      title: "Business Central / ERP",
      subtitle: "Finance & Supply Chain",
      description: "Tailored Business Central AL development, warehouse automation, lot tracking, and regulatory financial governance for mid-market and enterprise scale.",
      icon: BarChart2,
      badge: "ERP Architecture",
      link: "/services/business-central"
    },
    {
      title: "Power Platform",
      subtitle: "Low-Code & Rapid Apps",
      description: "Enterprise Power Apps, Power Automate cloud/desktop RPA, and Power Pages customer portals delivering rapid process digitization without technical debt.",
      icon: Zap,
      badge: "Low-Code / RPA",
      link: "/services/power-apps"
    },
    {
      title: "AI & Automation",
      subtitle: "Copilot & Intelligent Workflows",
      description: "Intelligent agent architectures, Microsoft Copilot Studio integration, and cognitive automated document extraction to supercharge workforce productivity.",
      icon: Sparkles,
      badge: "Cognitive AI",
      link: "/services/ai-solutions"
    },
    {
      title: "Custom Development",
      subtitle: "Full-Stack & Cloud Integration",
      description: "Custom web applications, RESTful microservices, Azure cloud functions, and mobile apps seamlessly connected to enterprise Microsoft Dataverse backends.",
      icon: Code,
      badge: "Cloud & APIs",
      link: "/services/custom-development"
    },
    {
      title: "Support & SLA",
      subtitle: "24/7 Managed Operations",
      description: "Dedicated pod monitoring, guaranteed P0/P1 emergency response SLAs, proactive telemetry checks, and continuous platform optimization.",
      icon: ShieldCheck,
      badge: "Guaranteed SLA",
      link: "/services/managed-support"
    }
  ];

  // 4 Why us cards
  const whyUs = [
    {
      title: "PowerApps",
      desc: "Build custom business apps quickly with low-code tools to improve productivity and streamline processes.",
      icon: Laptop
    },
    {
      title: "PowerPages",
      desc: "Easily create secure, professional websites with minimal coding and intuitive design tools.",
      icon: Globe
    },
    {
      title: "Customer Engagement",
      desc: "Foster lasting relationships with your audience through personalized communication and targeted interactions.",
      icon: Users
    },
    {
      title: "BusinessCentral",
      desc: "Optimize business operations by integrating finance, sales, and supply chain management in one platform.",
      icon: BarChart2
    }
  ];

  // Clients: Client 1 to 15 + CleanMail Pro
  const clientLogos = [
    { src: "/client1.jpg", alt: "Sensiple" },
    { src: "/client2.png", alt: "BlueRidge IT" },
    { src: "/client3.png", alt: "Cygnet One" },
    { src: "/client4.png", alt: "Magic Bus" },
    { src: "/client5.png", alt: "Vistas" },
    { src: "/client6.png", alt: "Avangrid" },
    { src: "/client7.png", alt: "Intelegain Technologies" },
    { src: "/client8.png", alt: "Invorg" },
    { src: "/client9.png", alt: "Minuteflyer" },
    { src: "/client10.png", alt: "AccelInfo" },
    { src: "/client11.png", alt: "Advanced In-Cloud" },
    { src: "/client12.png", alt: "CDM Inc." },
    { src: "/client13.png", alt: "Techspine" },
    { src: "/client14.png", alt: "myRFQ" },
    { src: "/client15.png", alt: "MIAC Analytics" },
    { src: "/cleanmailpro.png", alt: "CleanMail Pro" }
  ];

  // Clients: Client 1 to 15 + CleanMail Pro

  return (
    <div id="page" className="flex flex-col w-full bg-[#fbfcfd] text-slate-800 antialiased selection:bg-[#3482b9] selection:text-white">

      {/* 1. HERO / BANNER SECTION - EXACT PORTO IT SERVICES JIGSAW CUTOUT HERO */}
      <section className="relative w-full overflow-hidden bg-[#0042a5]">
        <div className="porto-hero-svg-wrapper relative w-full flex items-center justify-center">
          {/* SVG with background image & precision jigsaw puzzle mask path */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 481.54166 222.25"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-[720px] sm:h-[760px] md:h-[800px] lg:h-[860px] xl:h-[900px] object-cover pointer-events-none"
            style={{
              backgroundImage: "url(/solutions-perspective.jpg)",
              backgroundSize: "cover",
              backgroundPosition: "center"
            }}
          >
            <g transform="translate(0,-74.749984)">
              {/* Deeper Rich Royal Blue (#0042a5) with Puzzle Cutout revealing the tech visual underneath */}
              <path
                fill="#0042a5"
                fillOpacity="0.91"
                strokeWidth="0.26458332"
                d="M -37.41942,65.027063 V 297.04648 h 555.625 V 65.027063 Z m 385.24418,26.073343 c 5.16568,-0.06559 10.30682,1.828283 14.17588,5.697327 l 22.51077,22.510767 c 2.81369,2.8137 7.10706,1.33438 7.86464,-2.23708 2.21908,-6.43973 5.15977,-13.60111 8.76741,-17.208757 10.10198,-10.101963 25.7768,-10.300582 35.62522,-0.452167 9.84843,9.848414 9.64978,25.523244 -0.45217,35.625204 -3.60765,3.60766 -10.76936,6.54852 -17.20929,8.76743 -3.57201,0.75699 -4.34764,5.75355 -2.23655,7.86463 l 29.54549,29.54549 c 7.73808,7.73808 7.57481,20.56352 -0.36227,28.50058 l -17.31727,17.31729 c -4.32922,4.32922 -12.15765,3.7166 -14.93552,-1.94717 -2.07338,-4.96117 -4.86992,-9.19938 -6.98047,-11.3099 -9.8484,-9.84841 -25.52375,-9.64979 -35.62572,0.45217 -10.10177,10.10177 -10.3006,25.77732 -0.45218,35.62573 2.11053,2.11053 6.34937,4.90595 11.30941,6.98045 4.94276,3.49888 6.27689,10.60629 1.94767,14.93552 l -17.31729,17.31729 c -7.93724,7.93726 -20.76249,8.09984 -28.50057,0.36174 l -84.41553,-84.41552 c -7.7381,-7.7381 -7.57482,-20.56301 0.36225,-28.50007 l 79.37139,-79.371375 v -5.16e-4 c 3.96862,-3.968627 9.15901,-5.993473 14.3247,-6.059063 z"
              />
              {/* Bottom White Cutout Path */}
              <path
                fill="#ffffff"
                fillOpacity="1"
                stroke="none"
                d="m 314.90636,266.1817 0.0512,0.0512 h 71.61114 v 0 c -23.89724,-0.003 -47.7139,0.007 -71.61114,0 z m 71.66229,0.0512 c 0,0 -0.0376,2.36455 -1.54522,4.09644 -5.94783,6.83282 -18.34141,18.62228 -18.34141,18.62228 -7.93727,7.93727 -20.76199,8.23348 -28.50007,0.49537 L 314.95751,266.23286 H -43.089358 v 31.34279 H 521.98518 v -31.34279 z"
              />
            </g>
          </svg>

          {/* Mobile Backplate */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#002d73]/95 via-[#0042a5]/80 to-transparent sm:hidden pointer-events-none z-1" />

          {/* Foreground Hero Content: Centered safely in the blue zone */}
          <div className="absolute inset-0 flex items-center z-10 pointer-events-none py-6 sm:py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pointer-events-auto">
              <div className="max-w-xl lg:max-w-2xl text-left space-y-3.5 sm:space-y-5">
                
                {/* Microsoft Partner Badges */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href="#microsoft-mpn-products"
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-white/95 hover:bg-white border border-white text-[10px] sm:text-xs font-bold tracking-wider text-[#0b1b3d] uppercase shadow-md hover:scale-105 transition-all cursor-pointer"
                    title="View our Microsoft Marketplace products"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 21" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
                      <rect x="1" y="1" width="9" height="9" fill="#F25022" />
                      <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
                      <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
                      <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
                    </svg>
                    <span>Microsoft Solutions Partner</span>
                  </a>
                  <a
                    href="#microsoft-mpn-products"
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-white/95 hover:bg-white border border-white text-[10px] sm:text-xs font-bold tracking-wider text-[#0b1b3d] uppercase shadow-md hover:scale-105 transition-all cursor-pointer"
                    title="View our Microsoft Marketplace products"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 21" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
                      <rect x="1" y="1" width="9" height="9" fill="#F25022" />
                      <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
                      <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
                      <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
                    </svg>
                    <span>Microsoft Partner Network</span>
                  </a>
                </div>

                {/* Animated Text Slider: Bottom-to-Top Text Reveal Animation on Mount & Slide Change */}
                <div className="min-h-[140px] sm:min-h-[170px] md:min-h-[190px] flex flex-col justify-center overflow-hidden">
                  <div
                    key={`hero-slide-${currentHeroSlide}-${slideMounted}`}
                    className="animate-fade-in-up"
                  >
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white leading-[1.12] tracking-tight font-['Montserrat',sans-serif] uppercase [text-shadow:_0_2px_10px_rgba(0,0,0,0.5)]">
                      {heroSlides[currentHeroSlide].heading}
                    </h1>

                    <p className="mt-3 text-xs sm:text-sm md:text-base text-white sm:text-blue-100 leading-relaxed font-medium font-['Source_Sans_3',sans-serif] max-w-lg [text-shadow:_0_1px_6px_rgba(0,0,0,0.55)]">
                      {heroSlides[currentHeroSlide].description}
                    </p>
                  </div>
                </div>

                {/* Slider Dot Indicators */}
                <div className="flex items-center gap-2 pt-1">
                  {heroSlides.map((_, dotIdx) => (
                    <button
                      key={dotIdx}
                      onClick={() => setCurrentHeroSlide(dotIdx)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        currentHeroSlide === dotIdx ? "w-7 bg-white shadow-md" : "w-2 bg-white/40 hover:bg-white/70"
                      }`}
                      aria-label={`Slide ${dotIdx + 1}`}
                    />
                  ))}
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/services"
                    className="group inline-flex items-center gap-2.5 bg-white text-[#0053ce] hover:bg-slate-100 px-6 sm:px-7 py-3 sm:py-3.5 rounded-none font-black text-xs sm:text-sm tracking-wider uppercase shadow-2xl transition-all hover:scale-105 font-['Montserrat',sans-serif]"
                  >
                    <span>Get Started Now</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#0053ce]" />
                  </Link>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-[#00388c]/70 hover:bg-[#00388c]/90 border-2 border-white/60 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-none font-black text-xs sm:text-sm tracking-wider uppercase transition-all backdrop-blur-md font-['Montserrat',sans-serif] shadow-md"
                  >
                    <Users className="w-4 h-4 text-sky-200" />
                    <span>Talk to Our Experts</span>
                  </Link>
                </div>

                {/* Responsive Trust Indicators */}
                <div className="pt-4 border-t border-white/30 grid grid-cols-3 gap-4 sm:gap-8 max-w-md sm:max-w-xl bg-[#002f75]/60 sm:bg-transparent p-3 sm:p-0 rounded-none backdrop-blur-sm sm:backdrop-blur-none border border-white/15 sm:border-0">
                  <div className="text-left pr-2 sm:pr-4">
                    <div className="text-lg sm:text-2xl font-black text-white font-mono tracking-normal leading-none [text-shadow:_0_1px_4px_rgba(0,0,0,0.5)]">10 +</div>
                    <div className="text-[10px] sm:text-xs text-white sm:text-blue-100 font-bold tracking-wide mt-1.5">Years Experience</div>
                  </div>
                  <div className="text-left border-l border-white/25 pl-4 sm:pl-8 pr-2 sm:pr-4">
                    <div className="text-lg sm:text-2xl font-black text-white font-mono tracking-normal leading-none [text-shadow:_0_1px_4px_rgba(0,0,0,0.5)]">50 +</div>
                    <div className="text-[10px] sm:text-xs text-white sm:text-blue-100 font-bold tracking-wide mt-1.5">Global Clients</div>
                  </div>
                  <div className="text-left border-l border-white/25 pl-4 sm:pl-8">
                    <div className="text-lg sm:text-2xl font-black text-sky-300 font-mono tracking-normal leading-none [text-shadow:_0_1px_4px_rgba(0,0,0,0.5)]">&lt; 4h</div>
                    <div className="text-[10px] sm:text-xs text-white sm:text-blue-100 font-bold tracking-wide mt-1.5">P0/P1 SLA</div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 1.1 OUR PARTNERS & CUSTOMERS - B2B & B2C SHOWCASE              */}
      {/* ============================================================== */}
      <section className="mct-showcase" aria-labelledby="mct-heading">
        <style>{`
          .mct-showcase, .mct-showcase * { box-sizing: border-box; }
          .mct-showcase {
            --line: #dce4ef;
            background: #ffffff;
            color: #061637;
            font-family: 'Montserrat', 'Segoe UI', Arial, sans-serif;
            padding: clamp(32px, 4vw, 64px) 5%;
          }
          .mct-showcase .mct-wrap { max-width: 1240px; margin: auto; }
          .mct-showcase h2 {
            font-size: clamp(30px, 3.5vw, 48px);
            font-weight: 800;
            line-height: 1.12;
            letter-spacing: -0.035em;
            text-align: center;
            margin: 0;
            text-wrap: balance;
          }
          .mct-showcase p {
            text-align: center;
            font: 400 clamp(16px, 1.45vw, 20px)/1.5 'Source Sans 3', 'Segoe UI', Arial, sans-serif;
            margin: 14px auto 0;
            color: #394e68;
            text-wrap: balance;
          }
          .mct-showcase section {
            border-top: 1px solid var(--line);
            margin-top: clamp(24px, 3vw, 40px);
            padding-top: clamp(20px, 2vw, 30px);
          }
          .mct-showcase h3 {
            margin: 0 0 20px;
            border-left: 5px solid #0783dc;
            padding-left: 16px;
            font-size: clamp(22px, 2.2vw, 30px);
            font-weight: 800;
            line-height: 1.24;
            letter-spacing: -0.025em;
          }
          .mct-showcase ul {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            list-style: none;
            margin: 0;
            padding: 0;
            --cols: 5;
          }
          .mct-showcase .mct-customers { --cols: 3; }
          .mct-showcase li {
            width: calc(100% / var(--cols));
            height: clamp(118px, 11vw, 148px);
            display: grid;
            place-items: center;
            overflow: hidden;
            outline: 1px solid var(--line);
            outline-offset: -0.5px;
            position: relative;
            background: #ffffff;
          }
          .mct-showcase .mct-flag {
            position: absolute;
            bottom: 8px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 2;
            display: inline-flex;
            align-items: center;
            border-radius: 2px;
            overflow: hidden;
            box-shadow: 0 1px 2px rgba(15, 23, 42, 0.16);
          }
          .mct-showcase img {
            position: absolute;
            top: calc(50% - 10px);
            left: 50%;
            transform: translate(-50%, -50%);
            width: min(80%, var(--size, 180px));
            height: auto;
            max-width: calc(100% - 20px);
            max-height: calc(100% - 36px);
            object-fit: contain;
            filter: grayscale(1);
            transition: filter 0.25s ease;
          }
          .mct-showcase li:hover img { filter: none; }
          @media (max-width: 950px) {
            .mct-showcase ul { --cols: 3; }
          }
          @media (max-width: 600px) {
            .mct-showcase ul, .mct-showcase .mct-customers { --cols: 2; }
            .mct-showcase li { height: 100px; }
          }
          @media (hover: none) {
            .mct-showcase img { filter: none; }
          }
          @media (prefers-reduced-motion: reduce) {
            .mct-showcase img { transition: none; }
          }
        `}</style>
        <div className="mct-wrap">
          <h2 id="mct-heading">Our Partners &amp; Customers</h2>
          <p>We work with technology partners and customers to implement Microsoft Dynamics 365 and Power Platform.</p>

          <section>
            <h3>B2B Partners</h3>
            <ul className="mct-partners" role="list">
              {[
                { src: "/client1.jpg", alt: "Sensiple", size: "184px", country: "US", countryName: "USA" },
                { src: "/client2.png", alt: "BlueRidge IT", size: "122px", country: "AE", countryName: "UAE" },
                { src: "/client3.png", alt: "Cygnet.One", size: "90px", country: "IN", countryName: "India" },
                { src: "/client7.png", alt: "Intelegain Technologies", size: "184px", country: "IN", countryName: "India" },
                { src: "/client8.png", alt: "Invorg", size: "116px", country: "CA", countryName: "Canada" },
                { src: "/client10.png", alt: "AccelInfo", size: "176px", country: "CA", countryName: "Canada" },
                { src: "/client11.png", alt: "Advanced In-Cloud", size: "179px", country: "US", countryName: "USA" },
                { src: "/client13.png", alt: "Techspine", size: "178px", country: "QA", countryName: "Qatar" },
                { src: "/client15.png", alt: "MIAC Analytics", size: "180px", country: "US", countryName: "USA" },
                { src: "/abrus-logo-main.svg", alt: "Abrus Digital", size: "180px", country: "AE", countryName: "UAE" },
                { src: "/beyondkey logo.webp", alt: "Beyond Key", size: "200px", country: "US", countryName: "USA" },
                { src: "/codevision-logo.svg", alt: "The Code Vision", size: "180px", country: "IN", countryName: "India" },
              ].map((client) => (
                <li key={client.alt}>
                  <span className="mct-flag" title={client.countryName} aria-label={client.countryName}>
                    {client.country === "US" && (
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 16" width="20" height="14" aria-hidden="true">
                        <rect width="24" height="16" fill="#B22234" />
                        <path d="M0 2h24M0 4.5h24M0 7h24M0 9.5h24M0 12h24M0 14.5h24" stroke="#FFF" strokeWidth="1.2" />
                        <rect width="10" height="8.5" fill="#3C3B6E" />
                      </svg>
                    )}
                    {client.country === "AE" && (
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 16" width="20" height="14" aria-hidden="true">
                        <rect width="24" height="5.33" y="0" fill="#00732F" />
                        <rect width="24" height="5.33" y="5.33" fill="#FFF" />
                        <rect width="24" height="5.34" y="10.66" fill="#000" />
                        <rect width="6" height="16" x="0" fill="#FF0000" />
                      </svg>
                    )}
                    {client.country === "IN" && (
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 16" width="20" height="14" aria-hidden="true">
                        <rect width="24" height="5.33" y="0" fill="#FF9933" />
                        <rect width="24" height="5.33" y="5.33" fill="#FFF" />
                        <rect width="24" height="5.34" y="10.66" fill="#138808" />
                        <circle cx="12" cy="8" r="2" fill="none" stroke="#000080" strokeWidth="0.6" />
                      </svg>
                    )}
                    {client.country === "CA" && (
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 16" width="20" height="14" aria-hidden="true">
                        <rect width="6" height="16" x="0" fill="#D80621" />
                        <rect width="12" height="16" x="6" fill="#FFF" />
                        <rect width="6" height="16" x="18" fill="#D80621" />
                        <path d="M12 3.5l1 2.2 2.2-.5-.8 2 1.8 1.2-2 .7.3 1.9-2.5-.6-2.5.6.3-1.9-2-.7 1.8-1.2-.8-2 2.2.5z" fill="#D80621" />
                      </svg>
                    )}
                    {client.country === "QA" && (
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 16" width="20" height="14" aria-hidden="true">
                        <rect width="24" height="16" fill="#8A1538" />
                        <path d="M0 0h7.5l2 1.6-2 1.6 2 1.6-2 1.6 2 1.6-2 1.6 2 1.6-2 1.6 2 1.6-2 1.6H0z" fill="#FFF" />
                      </svg>
                    )}
                  </span>
                  <Image
                    src={client.src}
                    alt={client.alt}
                    width={288}
                    height={144}
                    style={{ ["--size" as string]: client.size }}
                  />
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3>Our Customers</h3>
            <ul className="mct-customers" role="list">
              {[
                { src: "/client4.png", alt: "Magic Bus", size: "90px", country: "IN", countryName: "India" },
                { src: "/client5.png", alt: "Vistas", size: "288px", country: "US", countryName: "USA" },
                { src: "/client6.png", alt: "Avangrid", size: "208px", country: "US", countryName: "USA" },
                { src: "/client9.png", alt: "Minuteflyer", size: "215px", country: "FR", countryName: "France" },
                { src: "/client12.png", alt: "CDM Inc.", size: "215px", country: "US", countryName: "USA" },
                { src: "/client14.png", alt: "myRFQ", size: "200px", country: "SG", countryName: "Singapore" },
                { src: "/Bayonet Ventures logo.png", alt: "Bayonet Ventures", size: "165px", country: "GB", countryName: "UK", invertFilter: "invert(1) grayscale(1) contrast(1.4) brightness(1.1) opacity(0.78)" },
                { src: "/superior harness logo.png", alt: "Superior Harness", size: "240px", country: "US", countryName: "USA", invertFilter: "invert(1) grayscale(1) opacity(0.78)" },
                { src: "/Preevol-Tech-Logo.png", alt: "Prevol Technics", size: "82px", country: "IN", countryName: "India" },
                { src: "/logo-aksh-white.webp", alt: "Aksh Engineering", size: "100px", country: "IN", countryName: "India" },
                { src: "/bmme-logo.png", alt: "BMM Engineering", size: "165px", country: "IN", countryName: "India" },
              ].map((client) => (
                <li key={client.alt}>
                  {client.country && (
                    <span className="mct-flag" title={client.countryName} aria-label={client.countryName}>
                      {client.country === "US" && (
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 16" width="20" height="14" aria-hidden="true">
                          <rect width="24" height="16" fill="#B22234" />
                          <path d="M0 2h24M0 4.5h24M0 7h24M0 9.5h24M0 12h24M0 14.5h24" stroke="#FFF" strokeWidth="1.2" />
                          <rect width="10" height="8.5" fill="#3C3B6E" />
                        </svg>
                      )}
                      {client.country === "IN" && (
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 16" width="20" height="14" aria-hidden="true">
                          <rect width="24" height="5.33" y="0" fill="#FF9933" />
                          <rect width="24" height="5.33" y="5.33" fill="#FFF" />
                          <rect width="24" height="5.34" y="10.66" fill="#138808" />
                          <circle cx="12" cy="8" r="2" fill="none" stroke="#000080" strokeWidth="0.6" />
                        </svg>
                      )}
                      {client.country === "FR" && (
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 16" width="20" height="14" aria-hidden="true">
                          <rect width="8" height="16" x="0" fill="#002395" />
                          <rect width="8" height="16" x="8" fill="#FFF" />
                          <rect width="8" height="16" x="16" fill="#ED2939" />
                        </svg>
                      )}
                      {client.country === "SG" && (
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 16" width="20" height="14" aria-hidden="true">
                          <rect width="24" height="8" y="0" fill="#EF3340" />
                          <rect width="24" height="8" y="8" fill="#FFF" />
                          <circle cx="5.5" cy="4" r="2.3" fill="#FFF" />
                          <circle cx="6.5" cy="4" r="2" fill="#EF3340" />
                        </svg>
                      )}
                      {client.country === "GB" && (
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 16" width="20" height="14" aria-hidden="true">
                          <rect width="24" height="16" fill="#012169" />
                          <path d="M0 0l24 16M24 0L0 16" stroke="#FFF" strokeWidth="2.6" />
                          <path d="M0 0l24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.4" />
                          <path d="M12 0v16M0 8h24" stroke="#FFF" strokeWidth="4.2" />
                          <path d="M12 0v16M0 8h24" stroke="#C8102E" strokeWidth="2.4" />
                        </svg>
                      )}
                    </span>
                  )}
                  {client.src ? (
                    <Image
                      src={client.src}
                      alt={client.alt}
                      width={288}
                      height={144}
                      style={{
                        ["--size" as string]: client.size,
                        ...(client.invertFilter ? { filter: client.invertFilter, mixBlendMode: "multiply" } : {}),
                      }}
                    />
                  ) : (
                    <span className="px-4 text-center text-sm sm:text-base font-bold tracking-tight text-slate-600">
                      {client.alt}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 1.15 EXPERT VIDEO SHOWCASE (Ravi Brahmbhatt - YouTube)        */}
      {/* ============================================================== */}
      <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#F7F8FA] border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-[#0070e0] mb-3">
              Meet Our Microsoft Dynamics Expert
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#101E3D] tracking-tight mb-3">
              Expertise That Drives Business Transformation
            </h2>
            <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto">
              Watch Ravi Brahmbhatt share insights on Microsoft Dynamics 365 &amp; Power Platform consulting.
            </p>
          </div>

          <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-900">
            {isVideoPlaying ? (
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/YoIfaNWRXpk?autoplay=1&rel=0"
                title="Ravi Brahmbhatt - Microsoft Dynamics 365 & Power Platform Expert"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setIsVideoPlaying(true)}
                aria-label="Play Ravi Brahmbhatt YouTube Video"
                className="group relative w-full h-full block cursor-pointer focus:outline-none"
              >
                <Image
                  src="/ravi-video-thumbnail.png"
                  alt="Dynamics 365 & Power Platform Expert - Ravi Brahmbhatt"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  priority
                />
                <div className="absolute inset-0 bg-slate-900/15 group-hover:bg-slate-900/25 transition-colors flex items-center justify-center">
                  <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-red-600 group-hover:bg-red-700 text-white flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-110">
                    <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-white ml-1" />
                  </span>
                </div>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 1.2 COMPANY INTRODUCTION (Porto Staggered Overlapping Cards)    */}
      {/* ============================================================== */}
      <section className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
        {/* Soft background puzzle watermark */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 sm:w-96 h-72 sm:h-96 bg-slate-100/60 rounded-full blur-3xl pointer-events-none -z-0" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Column: Porto-Style Staggered Overlapping Cards */}
            <div className="lg:col-span-6 relative pb-6 sm:pb-16 lg:pb-0">
              <div className="relative w-full max-w-lg mx-auto lg:max-w-none">
                
                {/* Porto Official Puzzle and Dots Background Image */}
                <div className="absolute -top-12 sm:-top-16 -left-12 sm:-left-20 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] pointer-events-none z-0 opacity-60 sm:opacity-75 select-none overflow-hidden">
                  <Image
                    src="/puzzle-and-dots.png"
                    alt="Puzzle and dots background"
                    fill
                    className="object-contain object-left-top"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-7 relative z-10">
                  
                  {/* Card 1: IT Consulting (Elevated higher, Sharp Box Corners) */}
                  <ScrollReveal direction="up" delay={150} duration={700}>
                    <div className="bg-white border border-slate-100 shadow-[0_15px_45px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col sm:-translate-y-6">
                      <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-slate-100">
                        <Image
                          src="/The MCT IT Solutions Culture.png"
                          alt="IT Consulting"
                          fill
                          sizes="(max-width: 640px) 100vw, 260px"
                          className="object-cover object-center hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between">
                        <div>
                          {/* Yellow accent bar on the left of title */}
                          <div className="flex items-center gap-2.5 mb-3">
                            <span className="w-6 h-1 bg-[#f1c40f] rounded-none inline-block shrink-0" />
                            <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 font-['Montserrat',sans-serif]">
                              IT CONSULTING
                            </h4>
                          </div>
                          <p className="text-xs text-slate-500 leading-relaxed font-['Source_Sans_3',sans-serif]">
                            End-to-end Microsoft Dynamics 365 and Business Central roadmaps, fit-gap analysis, and risk-free miniature POCs.
                          </p>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>

                  {/* Card 2: IT Support (Staggered lower, Right-aligned yellow accent bar) */}
                  <ScrollReveal direction="up" delay={300} duration={700}>
                    <div className="bg-white border border-slate-100 shadow-[0_15px_45px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col sm:translate-y-12">
                      <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-slate-100">
                        <Image
                          src="/solutions-perspective.jpg"
                          alt="IT Support"
                          fill
                          sizes="(max-width: 640px) 100vw, 260px"
                          className="object-cover object-center hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between text-left sm:text-right">
                        <div>
                          {/* Yellow accent bar on the right of title (left on mobile, right on sm+) */}
                          <div className="flex items-center justify-start sm:justify-end gap-2.5 mb-3">
                            <span className="w-6 h-1 bg-[#f1c40f] rounded-none inline-block shrink-0 sm:hidden" />
                            <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 font-['Montserrat',sans-serif]">
                              IT SUPPORT
                            </h4>
                            <span className="w-6 h-1 bg-[#f1c40f] rounded-none inline-block shrink-0 hidden sm:inline-block" />
                          </div>
                          <p className="text-xs text-slate-500 leading-relaxed font-['Source_Sans_3',sans-serif]">
                            Guaranteed P0/P1 emergency response within 2–4 hours with proactive telemetry health monitoring and SLA pod coverage.
                          </p>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>

                </div>

              </div>
            </div>

            {/* Right Column: Strategic Text Content */}
            <div className="lg:col-span-6 space-y-6 lg:pl-4">
              <ScrollReveal direction="up" delay={100} duration={650}>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block font-['Montserrat',sans-serif]">
                  WHO WE ARE
                </span>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={200} duration={700}>
                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black text-slate-900 leading-[1.2] font-['Montserrat',sans-serif]">
                  Microsoft Dynamics 365, ERP &amp; Power Platform Solutions for Businesses
                </h2>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={300} duration={700}>
                <p className="text-slate-500 text-sm sm:text-base leading-relaxed font-['Source_Sans_3',sans-serif]">
                  MCT IT Solutions Pvt Ltd helps businesses plan, implement, customize, and integrate Microsoft Dynamics 365, Dynamics 365 Business Central, and Microsoft Power Platform solutions. We support organizations with CRM, ERP, business process automation, custom development, and managed IT support.
                </p>
              </ScrollReveal>

              {/* What We Do 4 Capabilities Grid */}
              <ScrollReveal direction="up" delay={350} duration={700}>
                <div className="pt-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3 font-['Montserrat',sans-serif]">
                    What We Do
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-3.5 bg-slate-50 border border-slate-100">
                      <div className="text-xs font-bold text-slate-900 font-['Montserrat',sans-serif] mb-1">
                        Consulting &amp; Fit-Gap
                      </div>
                      <div className="text-[11px] text-slate-500 leading-snug font-['Source_Sans_3',sans-serif]">
                        Business process mapping and architectural roadmaps.
                      </div>
                    </div>

                    <div className="p-3.5 bg-slate-50 border border-slate-100">
                      <div className="text-xs font-bold text-slate-900 font-['Montserrat',sans-serif] mb-1">
                        Turnkey Implementation
                      </div>
                      <div className="text-[11px] text-slate-500 leading-snug font-['Source_Sans_3',sans-serif]">
                        Clean configuration of Dynamics 365 CE and Business Central.
                      </div>
                    </div>

                    <div className="p-3.5 bg-slate-50 border border-slate-100">
                      <div className="text-xs font-bold text-slate-900 font-['Montserrat',sans-serif] mb-1">
                        Custom AppSource Modules
                      </div>
                      <div className="text-[11px] text-slate-500 leading-snug font-['Source_Sans_3',sans-serif]">
                        Tailored AL extensions and proprietary CRM add-ons.
                      </div>
                    </div>

                    <div className="p-3.5 bg-slate-50 border border-slate-100">
                      <div className="text-xs font-bold text-slate-900 font-['Montserrat',sans-serif] mb-1">
                        SLA Managed Support
                      </div>
                      <div className="text-[11px] text-slate-500 leading-snug font-['Source_Sans_3',sans-serif]">
                        Guaranteed P0/P1 emergency triage and telemetry monitoring.
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Action Links */}
              <ScrollReveal direction="up" delay={400} duration={700}>
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0042a5] hover:text-[#3482b9] uppercase tracking-wider group transition-colors font-['Montserrat',sans-serif]"
                  >
                    <span>Learn About Us</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <span className="text-slate-300">|</span>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-700 hover:text-[#0042a5] uppercase tracking-wider group transition-colors font-['Montserrat',sans-serif]"
                  >
                    <span>View All Capabilities</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 1.5 THE MCT ASSURANCE: OUR CORE DIFFERENTIATORS / USPS         */}
      {/* ============================================================== */}
      <section id="mct-assurance" className="w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0b1b3d] via-[#0f244e] to-[#0b1b3d] text-white relative overflow-hidden">
        {/* Ambient Glows */}
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-96 h-96 bg-[#3482b9]/20 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">

          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#5ba6db] block mb-2 font-['Montserrat',sans-serif]">
              OUR COMMITMENT
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight uppercase tracking-tight font-['Montserrat',sans-serif]">
              Why Forward-Thinking Enterprises Choose MCT
            </h2>
            <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed font-['Source_Sans_3',sans-serif]">
              Eliminate software delivery risks, cut procurement delays, and secure high-availability support for your mission-critical Microsoft Dynamics 365 environments.
            </p>
          </div>

          {/* 3 High-Impact Cards - Porto Sharp Edge & Minimalist Styling */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">

            {/* USP 1: Rapid Prototype & Miniature POC */}
            <div className="group relative bg-[#0d224d]/80 hover:bg-[#112a5e] border border-white/10 hover:border-[#3482b9] p-8 sm:p-9 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl">
              <div>
                {/* Tech number & metric pill */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#3482b9]/20 border border-[#3482b9]/40 flex items-center justify-center text-[#5ba6db] group-hover:bg-[#3482b9] group-hover:text-white transition-all duration-300">
                      <Rocket className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-400">
                      001
                    </span>
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 border border-emerald-500/40 px-2.5 py-0.5">
                    5–7 Day Turnaround
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 tracking-tight font-['Montserrat',sans-serif]">
                  Miniature POC Before Contract
                </h3>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 font-['Source_Sans_3',sans-serif]">
                  Don’t commit your enterprise budget blindly. We build working, interactive miniature prototypes of your critical workflows first—validating architecture and eliminating financial surprises before formal kickoff.
                </p>

                <ul className="space-y-2.5 text-xs text-slate-300 pb-6 border-b border-white/10 font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#3482b9] shrink-0" />
                    <span>Real working demo with test data</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#3482b9] shrink-0" />
                    <span>Zero architectural guesswork</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#3482b9] shrink-0" />
                    <span>Executive stakeholder alignment</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 flex items-center justify-between">
                <Link
                  href="/contact?type=poc"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#5ba6db] group-hover:text-white transition-colors font-['Montserrat',sans-serif]"
                >
                  <span>Request a 5-Day POC</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </Link>
                <span className="text-[11px] font-bold text-slate-400">Risk-Free</span>
              </div>
            </div>

            {/* USP 2: Industry-Leading Turnaround Time (TAT) */}
            <div className="group relative bg-[#0d224d]/80 hover:bg-[#112a5e] border border-white/10 hover:border-[#3482b9] p-8 sm:p-9 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl">
              <div>
                {/* Tech number & metric pill */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#3482b9]/20 border border-[#3482b9]/40 flex items-center justify-center text-[#5ba6db] group-hover:bg-[#3482b9] group-hover:text-white transition-all duration-300">
                      <Clock className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-400">
                      002
                    </span>
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#5ba6db] border border-[#3482b9]/40 px-2.5 py-0.5">
                    2x Faster Delivery
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 tracking-tight font-['Montserrat',sans-serif]">
                  Unmatched Turnaround Time (TAT)
                </h3>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 font-['Source_Sans_3',sans-serif]">
                  By leveraging proven reusable AL extensions, pre-built API connectors, and agile Microsoft-certified pods, we ship customizations and ERP migrations in weeks rather than dragging on for quarters.
                </p>

                <ul className="space-y-2.5 text-xs text-slate-300 pb-6 border-b border-white/10 font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#3482b9] shrink-0" />
                    <span>Pre-engineered AppSource modules</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#3482b9] shrink-0" />
                    <span>Automated CI/CD release pipelines</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#3482b9] shrink-0" />
                    <span>Direct access to senior developers</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 flex items-center justify-between">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#5ba6db] group-hover:text-white transition-colors font-['Montserrat',sans-serif]"
                >
                  <span>Explore Sprint Velocity</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </Link>
                <span className="text-[11px] font-bold text-slate-400">Agile Squads</span>
              </div>
            </div>

            {/* USP 3: P0 & P1 Rapid Response within a Few Hours */}
            <div className="group relative bg-[#0d224d]/80 hover:bg-[#112a5e] border border-white/10 hover:border-[#3482b9] p-8 sm:p-9 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl">
              <div>
                {/* Tech number & metric pill */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#3482b9]/20 border border-[#3482b9]/40 flex items-center justify-center text-[#5ba6db] group-hover:bg-[#3482b9] group-hover:text-white transition-all duration-300">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-400">
                      003
                    </span>
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300 border border-amber-500/40 px-2.5 py-0.5">
                    P0 / P1 &lt; 2-4 Hours
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 tracking-tight font-['Montserrat',sans-serif]">
                  P0 / P1 Rapid Response SLA
                </h3>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 font-['Source_Sans_3',sans-serif]">
                  When billing breaks, integrations stall, or an ERP sync halts, you can’t afford generic 48-hour help desks. Our technical escalation engineers respond to P0 and P1 severity incidents within hours with live triage.
                </p>

                <ul className="space-y-2.5 text-xs text-slate-300 pb-6 border-b border-white/10 font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#3482b9] shrink-0" />
                    <span>Guaranteed rapid engineer assignment</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#3482b9] shrink-0" />
                    <span>Real-time bridge &amp; root-cause analysis</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#3482b9] shrink-0" />
                    <span>Proactive health &amp; telemetry monitoring</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 flex items-center justify-between">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#5ba6db] group-hover:text-white transition-colors font-['Montserrat',sans-serif]"
                >
                  <span>View Support Protocols</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </Link>
                <span className="text-[11px] font-bold text-slate-400">Mission-Critical</span>
              </div>
            </div>

          </div>

          {/* Bottom Trust Assurance Banner */}
          <div className="mt-12 p-6 sm:p-8 bg-white/[0.04] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-center md:text-left">
              <div className="w-12 h-12 bg-[#3482b9]/20 text-[#5ba6db] flex items-center justify-center shrink-0 hidden sm:flex">
                <Flame className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-bold text-white font-['Montserrat',sans-serif]">
                  Have an urgent requirement or need an architectural review?
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 font-['Source_Sans_3',sans-serif]">
                  Speak directly with our senior Microsoft Dynamics 365 consultants today. No sales pressure.
                </p>
              </div>
            </div>

            <Link
              href="/contact?type=poc"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0042a5] hover:bg-[#3482b9] text-white font-bold text-xs uppercase tracking-wider transition-colors shrink-0 font-['Montserrat',sans-serif]"
            >
              <span>Get Started in 24 Hours</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 2.2 STRUCTURED TECHNOLOGY EXPERTISE TILES                      */}
      {/* ============================================================== */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 block mb-2 font-['Montserrat',sans-serif]">
              TECHNOLOGY ECOSYSTEM
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 leading-tight mb-4 tracking-tight uppercase font-['Montserrat',sans-serif]">
              Grouped Technology Expertise
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed font-['Source_Sans_3',sans-serif]">
              MCT delivers certified engineering across three clear technology pillars — ensuring resilient architecture from front-office customer engagement to backend enterprise ERP and secure cloud integrations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Category 1: Business Applications */}
            <div className="p-8 bg-white border border-slate-200 hover:border-[#0042a5] shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 bg-[#0b1b3d] text-[#5ba6db] flex items-center justify-center mb-6">
                  <Laptop className="w-6 h-6" />
                </div>
                <div className="text-[11px] font-bold text-[#0042a5] uppercase tracking-wider mb-1 font-['Montserrat',sans-serif]">
                  Pillar 01
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3 font-['Montserrat',sans-serif]">
                  Business Applications
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-6 font-['Source_Sans_3',sans-serif]">
                  Unified enterprise CRM and ERP platforms delivering real-time fiscal control, inventory visibility, and high-conversion customer engagement.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {[
                    "Dynamics 365 Sales",
                    "Dynamics 365 Customer Service",
                    "Dynamics 365 Field Service",
                    "Business Central (ERP)",
                    "Financial Management",
                    "Supply Chain & Lot Tracking"
                  ].map((item, i) => (
                    <span key={i} className="text-xs font-medium px-2.5 py-1 bg-slate-50 border border-slate-200 text-slate-700">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-500">
                <span className="font-['Montserrat',sans-serif]">Dynamics 365 &amp; Business Central</span>
                <CheckCircle2 className="w-4 h-4 text-[#0042a5]" />
              </div>
            </div>

            {/* Category 2: Automation & AI */}
            <div className="p-8 bg-white border border-slate-200 hover:border-[#0042a5] shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 bg-[#0042a5] text-white flex items-center justify-center mb-6">
                  <Zap className="w-6 h-6" />
                </div>
                <div className="text-[11px] font-bold text-[#0042a5] uppercase tracking-wider mb-1 font-['Montserrat',sans-serif]">
                  Pillar 02
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3 font-['Montserrat',sans-serif]">
                  Automation &amp; AI
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-6 font-['Source_Sans_3',sans-serif]">
                  Accelerating operational throughput with low-code process digitization, intelligent document parsing, and enterprise Copilot AI agents.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {[
                    "Power Platform",
                    "Power Apps (Canvas & Model)",
                    "Power Automate Cloud/Desktop RPA",
                    "Copilot Studio & Custom Agents",
                    "Power Pages Secure Portals",
                    "Power BI Executive Analytics"
                  ].map((item, i) => (
                    <span key={i} className="text-xs font-medium px-2.5 py-1 bg-slate-50 border border-slate-200 text-slate-700">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-500">
                <span className="font-['Montserrat',sans-serif]">Power Platform &amp; Copilot Studio</span>
                <CheckCircle2 className="w-4 h-4 text-[#0042a5]" />
              </div>
            </div>

            {/* Category 3: Cloud & Integration */}
            <div className="p-8 bg-white border border-slate-200 hover:border-[#0042a5] shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 bg-emerald-600 text-white flex items-center justify-center mb-6">
                  <Cloud className="w-6 h-6" />
                </div>
                <div className="text-[11px] font-bold text-emerald-600 uppercase tracking-wider mb-1 font-['Montserrat',sans-serif]">
                  Pillar 03
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3 font-['Montserrat',sans-serif]">
                  Cloud &amp; Integration
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-6 font-['Source_Sans_3',sans-serif]">
                  Connecting core Microsoft systems with custom enterprise applications, third-party payment gateways, tax authorities, and cloud services.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {[
                    "Microsoft Azure & Functions",
                    "Microsoft 365 Architecture",
                    "RESTful Web APIs & Webhooks",
                    "E-Invoicing (UAE / India Compliance)",
                    "Custom React / Node.js Apps",
                    "Mobile Endpoints (iOS & Android)"
                  ].map((item, i) => (
                    <span key={i} className="text-xs font-medium px-2.5 py-1 bg-slate-50 border border-slate-200 text-slate-700">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-500">
                <span className="font-['Montserrat',sans-serif]">Azure, Microsoft 365 &amp; APIs</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* 3. WHY US? - PORTO STYLED MINIMALIST DARK GRID */}
      <section className="w-full py-24 px-4 sm:px-6 lg:px-8 bg-[#0b1b3d] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">

          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#5ba6db] block mb-2 font-['Montserrat',sans-serif]">
              CORE STRENGTHS
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white leading-tight uppercase tracking-tight font-['Montserrat',sans-serif]">
              Why Choose MCT
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((card, idx) => (
              <div
                key={idx}
                className="group bg-[#0d224d]/70 hover:bg-[#112a5e] border border-white/10 hover:border-[#3482b9] p-8 flex flex-col justify-between transition-all duration-300"
              >
                <div>
                  {/* Icon */}
                  <div className="w-14 h-14 bg-[#3482b9]/20 border border-[#3482b9]/30 flex items-center justify-center mb-6 group-hover:bg-[#0042a5] group-hover:border-[#0042a5] transition-all duration-300">
                    <card.icon className="w-7 h-7 text-[#5ba6db] group-hover:text-white transition-colors" />
                  </div>

                  <h3 className="text-lg font-bold text-white mb-3 tracking-wide font-['Montserrat',sans-serif]">
                    {card.title}
                  </h3>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 font-['Source_Sans_3',sans-serif]">
                    {card.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5ba6db] group-hover:text-white transition-colors font-['Montserrat',sans-serif]"
                  >
                    <span>Read More</span>
                    <span className="font-bold">+</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. WE DELIVER SOLUTIONS AND PERSPECTIVE - PORTO CLEAN SPLIT */}
      <section className="w-full py-24 px-4 sm:px-6 lg:px-8 bg-white text-slate-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Left Visual Image & Card */}
            <div className="lg:col-span-5">
              <ScrollReveal direction="left" duration={800}>
                <div className="relative shadow-[0_15px_45px_rgba(0,0,0,0.08)] border border-slate-100 group overflow-hidden">
                  <div className="relative w-full h-[380px] sm:h-[420px]">
                    <Image
                      src="/solutions-perspective.jpg"
                      alt="MCT IT Solutions and Perspective - Enterprise Meeting with Dynamics 365"
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Exact Content */}
            <div className="lg:col-span-7">
              <ScrollReveal direction="right" duration={800}>
                <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 block mb-2 font-['Montserrat',sans-serif]">
                  SOLUTIONS &amp; PERSPECTIVE
                </span>

                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 leading-tight mb-6 tracking-tight font-['Montserrat',sans-serif]">
                  Microsoft Technology Consulting for Business Growth
                </h2>

                <div className="space-y-4 text-slate-500 text-sm sm:text-base leading-relaxed font-['Source_Sans_3',sans-serif]">
                  <p>
                    MCT IT Solutions works with businesses to address technology and operational challenges through Microsoft business applications, custom software development, system integration, and ongoing support. Our focus is on practical solutions that improve workflows, connect business systems, and support business growth.
                  </p>
                  <p>
                    We aim to build long-term client partnerships by understanding each organization’s goals and recommending technology solutions that fit its business processes. Our services support organizations seeking to modernize operations, improve customer engagement, and make better use of their business data.
                  </p>
                  <p className="font-semibold text-slate-900 pt-3 border-l-2 border-[#0042a5] pl-4 bg-slate-50 py-3">
                    At MCT IT Solutions, we combine technology expertise with a business-focused approach to help organizations make informed decisions about their digital transformation.
                  </p>
                </div>
              </ScrollReveal>
            </div>

          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 4.2 TARGET INDUSTRY SOLUTIONS                                  */}
      {/* ============================================================== */}
      <section className="w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 block mb-2 font-['Montserrat',sans-serif]">
                INDUSTRY ALIGNMENT
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 leading-tight tracking-tight uppercase font-['Montserrat',sans-serif]">
                Solutions Tailored to Your Industry
              </h2>
              <p className="text-slate-500 text-sm sm:text-base leading-relaxed mt-2 max-w-2xl font-['Source_Sans_3',sans-serif]">
                Delivering vertical-specific workflows, compliance modules, and deep domain capabilities across high-impact industry sectors.
              </p>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0042a5] hover:text-[#3482b9] uppercase tracking-wider shrink-0 font-['Montserrat',sans-serif]"
            >
              <span>Explore All Verticals</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {[
              {
                id: "real-estate",
                name: "Real Estate",
                subtitle: "Property & Lease ERP",
                icon: Landmark,
                challenge: "Disconnected property records, lease renewals, and construction costing.",
                outcome: "Centralized Business Central ERP for billing, costing, and profitability."
              },
              {
                id: "manufacturing",
                name: "Manufacturing",
                subtitle: "Production & Supply Chain",
                icon: Factory,
                challenge: "Shop-floor scheduling, bill of materials (BOM), and inventory bottlenecks.",
                outcome: "Unified Dynamics 365 Business Central ERP with live lot tracking."
              },
              {
                id: "financial-services",
                name: "Financial Services",
                subtitle: "Banking & Compliance",
                icon: Landmark,
                challenge: "Statutory e-invoicing, strict audit trails, and KYC verification.",
                outcome: "Compliant Dynamics 365 CRM + automated India/UAE e-invoicing."
              },
              {
                id: "healthcare-lifesciences",
                name: "Healthcare",
                subtitle: "Patient Engagement & Clinics",
                icon: HeartPulse,
                challenge: "Fragmented clinical coordination and medical equipment maintenance.",
                outcome: "Secure Power Pages portals and automated scheduling workflows."
              },
              {
                id: "retail-ecommerce",
                name: "Retail & Distribution",
                subtitle: "Omnichannel Commerce",
                icon: ShoppingCart,
                challenge: "Inventory drift across store POS, high cart abandonment, and sync lag.",
                outcome: "Real-time multi-warehouse stock sync with high-deliverability messaging."
              }
            ].map((ind, idx) => {
              const Icon = ind.icon;
              return (
                <Link
                  key={idx}
                  href={`/industries#${ind.id}`}
                  className="group p-6 bg-white border border-slate-200 hover:border-[#0042a5] shadow-[0_5px_20px_rgba(0,0,0,0.03)] hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 bg-slate-50 group-hover:bg-[#0042a5] text-[#0042a5] group-hover:text-white flex items-center justify-center transition-colors mb-5">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1 font-['Montserrat',sans-serif]">
                      {ind.subtitle}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0042a5] transition-colors mb-2.5 font-['Montserrat',sans-serif]">
                      {ind.name}
                    </h3>
                    <div className="space-y-2 mb-4 text-xs font-['Source_Sans_3',sans-serif]">
                      <p className="text-slate-500 leading-relaxed">
                        <strong className="text-slate-800 font-semibold">Challenge:</strong> {ind.challenge}
                      </p>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#0042a5]">
                    <span className="truncate text-[11px] text-slate-700 font-semibold mr-2 font-['Source_Sans_3',sans-serif]">
                      {ind.outcome}
                    </span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4.5 FEATURED CASE STUDIES (Hidden for now)                     */}
      {/* ============================================================== */}
      {/* <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white">
        ...Case Studies section hidden for now...
      </section> */}

      {/* ============================================================== */}
      {/* 4.8 THE PORTO BLOG (Exact Porto Staggered Overlaid Cards)      */}
      {/* ============================================================== */}
      <section className="w-full py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered Header */}
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <ScrollReveal direction="up" delay={50}>
              <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 block font-['Montserrat',sans-serif]">
                RESOURCES
              </span>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={150}>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-slate-900 leading-tight font-['Montserrat',sans-serif]">
                The MCT Blog
              </h2>
            </ScrollReveal>
          </div>

          {/* Latest three published posts, sorted by date on the server */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 items-start">
            {latestBlogs.map((post, idx) => (
              <ScrollReveal key={post.slug} direction="up" delay={idx * 120 + 80}>
                <div className="bg-white group flex flex-col justify-between h-full">
                  <div>
                    <div className={`relative w-full overflow-hidden bg-[#0b1b3d] shadow-sm ${
                      idx === 1 ? "aspect-[16/14] md:aspect-[16/14]" : "aspect-[16/11]"
                    }`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={post.image || ["/solutions-perspective.jpg", "/The MCT IT Solutions Culture.png", "/aboutsusbanner.png"][idx % 3]}
                        alt={post.title}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-60 contrast-110 group-hover:brightness-100"
                      />
                      <div className="absolute inset-0 bg-[#0b1b3d]/65 group-hover:opacity-0 transition-opacity duration-500 pointer-events-none" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent flex flex-col justify-end p-6 sm:p-7 group-hover:from-black/85 transition-all duration-300">
                        <h3 className="text-white font-extrabold text-lg sm:text-xl leading-snug tracking-tight font-['Montserrat',sans-serif]">
                          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                        </h3>
                      </div>
                    </div>

                    <div className="pt-6 pb-3 px-5 sm:px-7">
                      <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-['Montserrat',sans-serif] mb-3">
                        {post.date} &nbsp;|&nbsp; {post.author}
                      </div>
                      <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-['Source_Sans_3',sans-serif] mb-4 line-clamp-3">
                        {post.summary}
                      </p>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-block text-xs font-bold text-[#0042a5] hover:text-[#3482b9] underline transition-colors font-['Montserrat',sans-serif]"
                      >
                        Read More...
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {latestBlogs.length > 0 && (
            <div className="text-center pt-10">
              <ScrollReveal direction="up" delay={200}>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 bg-[#3482b9] hover:bg-[#1f6595] text-white px-7 py-3.5 text-xs font-black uppercase tracking-widest transition-colors shadow-md font-['Montserrat',sans-serif]"
                >
                  LOAD MORE BLOG POSTS
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </ScrollReveal>
            </div>
          )}
        </div>
      </section>

      {/* 5. MICROSOFT MARKETPLACE PRODUCTS (SALESPRO & CLEANMAIL PRO) */}
      <section id="microsoft-mpn-products" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#3482b9] block mb-2 font-['Montserrat',sans-serif]">
              MICROSOFT MARKETPLACE PRODUCTS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1b3d] tracking-tight font-['Montserrat',sans-serif]">
              Our Flagship Dynamics 365 Apps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* SalesPro Card */}
            <div className="group bg-white border border-slate-200 hover:border-[#0042a5] rounded-none p-6 sm:p-8 lg:p-10 flex flex-col justify-between items-center text-center shadow-[0_5px_20px_rgba(0,0,0,0.03)] hover:shadow-xl transition-all duration-300">
              <div>
                <div className="w-32 h-32 sm:w-36 sm:h-36 mx-auto bg-slate-50 border border-slate-200/80 flex items-center justify-center p-3 mb-6">
                  <Image
                    src="/salespro.png"
                    alt="SalesPro Logo"
                    width={128}
                    height={128}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 group-hover:text-[#0042a5] transition-colors mb-3 font-['Montserrat',sans-serif]">
                  SalesPro
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-['Source_Sans_3',sans-serif] mb-7">
                  Accelerate Dynamics 365 CRM data entry, email validation, and lead quality. Built for sales and marketing teams to maintain clean, actionable CRM records effortlessly.
                </p>
              </div>
              <div>
                <a
                  href="https://marketplace.microsoft.com/en-us/product/mctitsolutionspvtltd1702303332334.salesprooffer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#3482b9] hover:bg-[#1f6595] text-white text-xs font-bold uppercase tracking-wider rounded-none transition-colors shadow-sm w-full sm:w-auto font-['Montserrat',sans-serif]"
                >
                  <span>Free Trial on Microsoft Marketplace</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            {/* CleanMail Pro Card */}
            <div className="group bg-white border border-slate-200 hover:border-[#0042a5] rounded-none p-6 sm:p-8 lg:p-10 flex flex-col justify-between items-center text-center shadow-[0_5px_20px_rgba(0,0,0,0.03)] hover:shadow-xl transition-all duration-300">
              <div>
                <div className="w-32 h-32 sm:w-36 sm:h-36 mx-auto bg-slate-50 border border-slate-200/80 flex items-center justify-center p-3 mb-6">
                  <Image
                    src="/cleanmailpro.png"
                    alt="CleanMail Pro Logo"
                    width={128}
                    height={128}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 group-hover:text-[#0042a5] transition-colors mb-3 font-['Montserrat',sans-serif]">
                  CleanMail Pro
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-['Source_Sans_3',sans-serif] mb-7">
                  CleanMail Pro is an easy-to-use email validation tool that integrates directly with Microsoft Dynamics 365. It automatically checks and removes invalid email addresses from your lists, helping you improve email deliverability and reduce bounce rates.
                </p>
              </div>
              <div>
                <a
                  href="https://marketplace.microsoft.com/en-us/product/mctitsolutionspvtltd1702303332334.cmpofferid1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#3482b9] hover:bg-[#1f6595] text-white text-xs font-bold uppercase tracking-wider rounded-none transition-colors shadow-sm w-full sm:w-auto font-['Montserrat',sans-serif]"
                >
                  <span>Free Trial on Microsoft Marketplace</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. THE TEAM BEHIND EXCEPTIONAL DIGITAL EXPERIENCES - PORTO STYLE */}
      <section className="w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#0b1b3d] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <ScrollReveal direction="up" delay={50}>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#5ba6db] block font-['Montserrat',sans-serif]">
                  ABOUT OUR EXPERTS
                </span>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={150}>
                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white leading-tight font-['Montserrat',sans-serif]">
                  The Team Behind Exceptional Digital Experiences
                </h2>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={250}>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-['Source_Sans_3',sans-serif]">
                  MCT IT Solutions Pvt Ltd is an innovative and rapidly growing company, founded by experienced industry experts. We specialize in providing cutting-edge CRM and ERP solutions through Microsoft Dynamics 365, Business Central, and the Power Platform. Our dedicated team is the cornerstone of our success, driven by a passion for delivering impactful, transformative solutions that empower businesses to excel. With a focus on innovation and client success, we are committed to driving digital transformation and unlocking new opportunities across industries.
                </p>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={350}>
                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-[#0042a5] hover:bg-[#3482b9] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-md font-['Montserrat',sans-serif]"
                  >
                    <span>Become Our Client</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-5">
              <ScrollReveal direction="left" duration={800}>
                <div className="relative shadow-2xl border border-white/10 overflow-hidden">
                  <div className="relative w-full h-[360px] sm:h-[400px]">
                    <Image
                      src="/The MCT IT Solutions Culture.png"
                      alt="The Team Behind Exceptional Digital Experiences"
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover object-center"
                    />
                  </div>
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* 7. CUSTOMERS ABOUT US - INTERACTIVE TESTIMONIAL SLIDER ARCHIVE */}
      <section className="w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">

          <div className="text-center max-w-3xl mx-auto mb-14">
            <ScrollReveal direction="up" delay={50}>
              <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 block mb-2 font-['Montserrat',sans-serif]">
                VALIDATED PROOF
              </span>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={150}>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 leading-tight uppercase font-['Montserrat',sans-serif]">
                What Our Clients Say
              </h2>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={250}>
              <p className="text-slate-500 text-sm sm:text-base leading-relaxed mt-2 font-['Source_Sans_3',sans-serif]">
                Direct feedback from CTOs, Founders, and Technology Directors who trust MCT for their core Microsoft systems.
              </p>
            </ScrollReveal>
          </div>

          {/* Interactive Single Testimonial Reader Card matching reference screenshot */}
          <ScrollReveal direction="up" delay={200} duration={700}>
            <div className="relative bg-white border border-slate-200 p-8 sm:p-12 shadow-[0_10px_35px_rgba(0,0,0,0.04)] max-w-4xl mx-auto text-left">
              <div className="flex items-center justify-between mb-6">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-['Montserrat',sans-serif]">
                  Full Testimonial Archive ({currentTestimonial + 1} of {testimonials.length})
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCurrentTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))}
                    aria-label="Previous testimonial"
                    className="w-9 h-9 border border-slate-200 hover:border-[#0042a5] bg-white text-slate-700 hover:text-[#0042a5] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))}
                    aria-label="Next testimonial"
                    className="w-9 h-9 bg-[#0042a5] hover:bg-[#3482b9] text-white flex items-center justify-center transition-colors shadow-xs cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8 font-['Source_Sans_3',sans-serif]">
                {testimonials[currentTestimonial].quote}
              </p>

              <div className="border-t border-slate-100 pt-5">
                <h4 className="font-bold text-slate-900 text-base font-['Montserrat',sans-serif]">
                  {testimonials[currentTestimonial].name}
                </h4>
                <p className="text-xs sm:text-sm text-[#0042a5] font-medium font-['Source_Sans_3',sans-serif] mt-0.5">
                  {testimonials[currentTestimonial].role && `${testimonials[currentTestimonial].role} · `}
                  {testimonials[currentTestimonial].company}
                  {testimonials[currentTestimonial].location && ` (${testimonials[currentTestimonial].location})`}
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Exact Trustpilot Card from Original Design */}
          <div className="mt-12 flex justify-center">
            <Link
              href="https://www.trustpilot.com/review/miracle-cloudtechnology.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-white border border-gray-300 hover:border-[#00b67a] p-6 sm:px-10 sm:py-6 shadow-xs hover:shadow-md transition-all text-center"
            >
              <h3 className="text-slate-800 font-bold tracking-widest text-xs uppercase mb-3 font-['Montserrat',sans-serif]">
                EXCELLENT ON TRUSTPILOT
              </h3>

              {/* 5 Green Square Stars */}
              <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-3">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="w-7 h-7 sm:w-8 sm:h-8 bg-[#00b67a] flex items-center justify-center rounded-[2px] transition-transform group-hover:scale-105"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 fill-white text-white" viewBox="0 0 24 24">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </div>
                ))}
              </div>

              {/* Trustpilot Brand Label */}
              <div className="flex items-center justify-center gap-1.5 text-[#00b67a] font-bold text-xs tracking-widest uppercase">
                <svg className="w-4 h-4 fill-[#00b67a]" viewBox="0 0 24 24">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <span className="text-[#005238] group-hover:text-[#00b67a] transition-colors">TRUSTPILOT VERIFIED</span>
              </div>
            </Link>
          </div>

        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-4xl mx-auto">

          <div className="text-center mb-14">
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 block mb-2 font-['Montserrat',sans-serif]">
              FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 leading-tight mb-3 uppercase font-['Montserrat',sans-serif]">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm font-semibold uppercase tracking-wider font-['Source_Sans_3',sans-serif]">
              WE ARE COMMITTED TO SATISFY ALL YOUR QUERIES AND LOOK FORWARDS TO YOUR VALUABLE FEEDBACK.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 overflow-hidden shadow-xs transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-slate-900 text-base transition-colors font-['Montserrat',sans-serif] cursor-pointer"
                >
                  <span className="no-underline select-none">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-300 text-[#0042a5] ${openFaq === idx ? "rotate-180" : ""
                      }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-6 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4 font-['Source_Sans_3',sans-serif]">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 10. FINAL STRATEGIC CTA (Crisp Conversion Banner)              */}
      {/* ============================================================== */}
      <section className="w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#0b1b3d] text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#5ba6db] block font-['Montserrat',sans-serif]">
            READY TO ELEVATE YOUR ENTERPRISE ARCHITECTURE?
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight uppercase tracking-tight font-['Montserrat',sans-serif]">
            Ready to Transform Your Business?
          </h2>

          <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-['Source_Sans_3',sans-serif]">
            Partner with proven Microsoft Dynamics 365, Business Central, and Power Platform specialists. Get rapid miniature proof-of-concept turnaround and guaranteed response SLAs.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white text-slate-900 hover:bg-[#0042a5] hover:text-white px-8 py-4 font-bold text-xs sm:text-sm uppercase tracking-wider transition-colors shadow-md font-['Montserrat',sans-serif] cursor-pointer text-center"
            >
              <Mail className="w-4 h-4 text-[#0042a5] group-hover:text-white transition-colors shrink-0" />
              <span>Contact Us</span>
            </Link>

            <Link
              href="/contact?type=poc"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#0042a5] hover:bg-[#3482b9] text-white px-8 py-4 font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md transition-colors font-['Montserrat',sans-serif] cursor-pointer text-center"
            >
              <Calendar className="w-4 h-4 text-sky-200 shrink-0" />
              <span>Schedule a Consultation</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>

          <div className="pt-4 flex items-center justify-center gap-6 text-xs text-slate-400 font-mono">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              5-Day Miniature POC
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Microsoft Certified Pods
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Global SLA Support
            </span>
          </div>

        </div>
      </section>

    </div>
  );
}
