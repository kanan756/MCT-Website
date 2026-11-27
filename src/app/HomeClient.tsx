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
  Calendar
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  // Hero text slider: Only the text slides automatically, keeping all background, layout, & CTAs unchanged
  const heroSlides = [
    {
      badge: "Customer Engagement",
      heading: "Empower Your Business with Dynamics 365 CRM",
      description: "Delivering customized Microsoft Dynamics 365 CRM solutions to streamline your sales, service, and marketing processes effortlessly."
    },
    {
      badge: "PowerApps Innovation",
      heading: "Tailored PowerApps Solutions",
      description: "Create custom apps to automate processes and enhance business efficiency with expert PowerApps development."
    },
    {
      badge: "ERP Transformation",
      heading: "Transform with Business Central",
      description: "Delivering tailored Microsoft Dynamics 365 Business Central solutions to optimize your business processes seamlessly."
    }
  ];
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const [slideMounted, setSlideMounted] = useState(false);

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
                
                {/* Strategic Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 border border-white/40 text-[10px] sm:text-xs font-bold tracking-wider text-white uppercase backdrop-blur-md shadow-md">
                  <span className="w-2 h-2 rounded-full bg-sky-300 animate-pulse" />
                  <span className="drop-shadow-sm transition-all duration-500">
                    {heroSlides[currentHeroSlide].badge}
                  </span>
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
                    className="group inline-flex items-center gap-2.5 bg-white text-[#0053ce] hover:bg-slate-100 px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl font-black text-xs sm:text-sm tracking-wider uppercase shadow-2xl transition-all hover:scale-105 font-['Montserrat',sans-serif]"
                  >
                    <span>Get Started Now</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#0053ce]" />
                  </Link>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-[#00388c]/70 hover:bg-[#00388c]/90 border-2 border-white/60 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl font-black text-xs sm:text-sm tracking-wider uppercase transition-all backdrop-blur-md font-['Montserrat',sans-serif] shadow-md"
                  >
                    <Users className="w-4 h-4 text-sky-200" />
                    <span>Talk to Our Experts</span>
                  </Link>
                </div>

                {/* Responsive Trust Indicators */}
                <div className="pt-3 border-t border-white/30 grid grid-cols-3 gap-2 sm:gap-4 max-w-sm sm:max-w-md bg-[#002f75]/60 sm:bg-transparent p-2.5 sm:p-0 rounded-2xl sm:rounded-none backdrop-blur-sm sm:backdrop-blur-none border border-white/15 sm:border-0">
                  <div className="text-left">
                    <div className="text-lg sm:text-2xl font-black text-white font-mono tracking-tight leading-none [text-shadow:_0_1px_4px_rgba(0,0,0,0.5)]">10+</div>
                    <div className="text-[10px] sm:text-xs text-white sm:text-blue-100 font-bold tracking-wide mt-1">Years Experience</div>
                  </div>
                  <div className="text-left border-l border-white/25 pl-2 sm:pl-4">
                    <div className="text-lg sm:text-2xl font-black text-white font-mono tracking-tight leading-none [text-shadow:_0_1px_4px_rgba(0,0,0,0.5)]">50+</div>
                    <div className="text-[10px] sm:text-xs text-white sm:text-blue-100 font-bold tracking-wide mt-1">Global Clients</div>
                  </div>
                  <div className="text-left border-l border-white/25 pl-2 sm:pl-4">
                    <div className="text-lg sm:text-2xl font-black text-sky-300 font-mono tracking-tight leading-none [text-shadow:_0_1px_4px_rgba(0,0,0,0.5)]">&lt; 4h</div>
                    <div className="text-[10px] sm:text-xs text-white sm:text-blue-100 font-bold tracking-wide mt-1">P0/P1 SLA</div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 1.2 COMPANY INTRODUCTION (Porto Staggered Overlapping Cards)    */}
      {/* ============================================================== */}
      <section className="w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-100 relative overflow-hidden">
        {/* Soft background puzzle watermark */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-slate-100/60 rounded-full blur-3xl pointer-events-none -z-0" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            
            {/* Left Column: Porto-Style Staggered Overlapping Cards */}
            <div className="lg:col-span-6 relative pb-10 sm:pb-12 lg:pb-0">
              <div className="relative w-full max-w-lg mx-auto lg:max-w-none">
                
                {/* Porto Official Puzzle and Dots Background Image */}
                <div className="absolute -top-16 -left-20 sm:-left-24 w-[380px] sm:w-[480px] h-[380px] sm:h-[480px] pointer-events-none z-0 opacity-80 select-none">
                  <Image
                    src="/puzzle-and-dots.png"
                    alt="Puzzle and dots background"
                    fill
                    className="object-contain object-left-top"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 relative z-10">
                  
                  {/* Card 1: IT Consulting (Elevated higher) */}
                  <ScrollReveal direction="up" delay={150} duration={700}>
                    <div className="porto-staggered-card rounded-2xl bg-white border border-slate-200/90 shadow-xl overflow-hidden flex flex-col sm:-translate-y-4">
                      <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                        <Image
                          src="/solutions-perspective.jpg"
                          alt="IT Consulting & Enterprise Architecture"
                          fill
                          sizes="(max-width: 640px) 100vw, 240px"
                          className="object-cover object-center hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="porto-accent-bar" />
                            <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 font-['Montserrat',sans-serif]">
                              IT Consulting
                            </h4>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed font-['Source_Sans_3',sans-serif]">
                            End-to-end Microsoft Dynamics 365 and Business Central roadmaps, fit-gap analysis, and risk-free miniature POCs.
                          </p>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>

                  {/* Card 2: IT Support (Staggered lower) */}
                  <ScrollReveal direction="up" delay={300} duration={700}>
                    <div className="porto-staggered-card rounded-2xl bg-white border border-slate-200/90 shadow-xl overflow-hidden flex flex-col sm:translate-y-6">
                      <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                        <Image
                          src="/serviceweprovide.png"
                          alt="IT Support & 24/7 Managed Operations"
                          fill
                          sizes="(max-width: 640px) 100vw, 240px"
                          className="object-cover object-center hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="porto-accent-bar" />
                            <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 font-['Montserrat',sans-serif]">
                              IT Support
                            </h4>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed font-['Source_Sans_3',sans-serif]">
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
            <div className="lg:col-span-6 space-y-5">
              <ScrollReveal direction="up" delay={100} duration={650}>
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#3482b9] bg-sky-50 px-4 py-1.5 rounded-full border border-sky-100 inline-block font-['Montserrat',sans-serif]">
                  Who We Are
                </span>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={200} duration={700}>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 leading-tight tracking-tight font-['Montserrat',sans-serif]">
                  We focus on bringing value and solving business challenges through modern IT services and solutions
                </h2>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={300} duration={700}>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-['Source_Sans_3',sans-serif]">
                  MCT IT Solutions Pvt Ltd is a specialized Microsoft technology partner delivering end-to-end consulting, customization, system integration, and 24/7 managed support. We architect robust enterprise workflows across <strong>Microsoft Dynamics 365, Business Central, and the Power Platform</strong>, turning fragmented processes into unified, revenue-generating operations.
                </p>
              </ScrollReveal>

              {/* Concise "What We Do" Grid */}
              <ScrollReveal direction="up" delay={400} duration={750}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {[
                    { title: "Consulting & Fit-Gap", desc: "Business process mapping and architectural roadmaps." },
                    { title: "Turnkey Implementation", desc: "Clean configuration of Dynamics 365 CE and Business Central." },
                    { title: "Custom AppSource Modules", desc: "Tailored AL extensions and proprietary CRM add-ons." },
                    { title: "SLA Managed Support", desc: "Guaranteed P0/P1 emergency triage and telemetry monitoring." }
                  ].map((item, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-900 mb-1 font-['Montserrat',sans-serif]">
                        <CheckCircle2 className="w-4 h-4 text-[#3482b9] shrink-0" />
                        <span>{item.title}</span>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-normal pl-6 font-['Source_Sans_3',sans-serif]">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              {/* "Find Out More" Link */}
              <ScrollReveal direction="up" delay={500} duration={750}>
                <div className="pt-3">
                  <Link
                    href="/about"
                    className="group inline-flex items-center gap-2 text-sm font-extrabold text-[#3482b9] hover:text-[#1f6595] uppercase tracking-wider font-['Montserrat',sans-serif] transition-colors"
                  >
                    <span>Find Out More</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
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
      <section id="mct-assurance" className="w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0b1b3d] via-[#0f244e] to-[#0b1b3d] text-white relative overflow-hidden border-b border-white/10">
        {/* Ambient Glows */}
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-96 h-96 bg-[#3482b9]/20 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">

          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#3482b9]/40 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#5ba6db] mb-4 backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-[#3482b9]" />
              <span>Engineered for Reliability &amp; Speed</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight uppercase tracking-tight">
              Why Forward-Thinking Enterprises <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5ba6db] via-[#3482b9] to-sky-200">
                Choose MCT IT Solutions
              </span>
            </h2>
            <p className="mt-4 text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed font-normal">
              Eliminate software delivery risks, cut procurement delays, and secure high-availability support for your mission-critical Microsoft Dynamics 365 environments.
            </p>
          </div>

          {/* 3 High-Impact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">

            {/* USP 1: Rapid Prototype & Miniature POC */}
            <div className="group relative rounded-3xl bg-white/[0.05] hover:bg-white/[0.08] border border-white/10 hover:border-[#3482b9]/60 p-8 sm:p-9 flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(52,130,185,0.25)] backdrop-blur-xl">
              <div>
                {/* Tech number & metric pill */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#3482b9]/25 to-white/5 border border-white/15 flex items-center justify-center text-[#5ba6db] group-hover:bg-[#3482b9] group-hover:text-white transition-all duration-300 shadow-md">
                      <Rocket className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-400">
                      001
                    </span>
                  </div>
                  <span className="text-[11px] font-black uppercase tracking-wider text-emerald-400 bg-emerald-950/70 border border-emerald-500/40 px-3 py-1 rounded-full">
                    5–7 Day Turnaround
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-white mb-3 tracking-tight font-['Montserrat',sans-serif]">
                  Miniature POC Before Contract
                </h3>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-['Source_Sans_3',sans-serif]">
                  Don’t commit your enterprise budget blindly. We build working, interactive miniature prototypes of your critical workflows first—validating architecture and eliminating financial surprises before formal kickoff.
                </p>

                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 pb-6 border-b border-white/10 font-medium">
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
                  className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#5ba6db] group-hover:text-white transition-colors"
                >
                  <span>Request a 5-Day POC</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </Link>
                <span className="text-[11px] font-bold text-slate-400">Risk-Free</span>
              </div>
            </div>

            {/* USP 2: Industry-Leading Turnaround Time (TAT) */}
            <div className="group relative rounded-3xl bg-white/[0.05] hover:bg-white/[0.08] border border-white/10 hover:border-[#3482b9]/60 p-8 sm:p-9 flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(52,130,185,0.25)] backdrop-blur-xl">
              <div>
                {/* Tech number & metric pill */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#3482b9]/25 to-white/5 border border-white/15 flex items-center justify-center text-[#5ba6db] group-hover:bg-[#3482b9] group-hover:text-white transition-all duration-300 shadow-md">
                      <Clock className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-400">
                      002
                    </span>
                  </div>
                  <span className="text-[11px] font-black uppercase tracking-wider text-[#5ba6db] bg-[#3482b9]/20 border border-[#3482b9]/40 px-3 py-1 rounded-full">
                    2x Faster Delivery
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-white mb-3 tracking-tight font-['Montserrat',sans-serif]">
                  Unmatched Turnaround Time (TAT)
                </h3>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-['Source_Sans_3',sans-serif]">
                  By leveraging proven reusable AL extensions, pre-built API connectors, and agile Microsoft-certified pods, we ship customizations and ERP migrations in weeks rather than dragging on for quarters.
                </p>

                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 pb-6 border-b border-white/10 font-medium">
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
                  className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#5ba6db] group-hover:text-white transition-colors"
                >
                  <span>Explore Sprint Velocity</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </Link>
                <span className="text-[11px] font-bold text-slate-400">Agile Squads</span>
              </div>
            </div>

            {/* USP 3: P0 & P1 Rapid Response within a Few Hours */}
            <div className="group relative rounded-3xl bg-white/[0.05] hover:bg-white/[0.08] border border-white/10 hover:border-[#3482b9]/60 p-8 sm:p-9 flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(52,130,185,0.25)] backdrop-blur-xl">
              <div>
                {/* Tech number & metric pill */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#3482b9]/25 to-white/5 border border-white/15 flex items-center justify-center text-[#5ba6db] group-hover:bg-[#3482b9] group-hover:text-white transition-all duration-300 shadow-md">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-400">
                      003
                    </span>
                  </div>
                  <span className="text-[11px] font-black uppercase tracking-wider text-amber-300 bg-amber-950/70 border border-amber-500/40 px-3 py-1 rounded-full">
                    P0 / P1 &lt; 2-4 Hours
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-white mb-3 tracking-tight font-['Montserrat',sans-serif]">
                  P0 / P1 Rapid Response SLA
                </h3>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-['Source_Sans_3',sans-serif]">
                  When billing breaks, integrations stall, or an ERP sync halts, you can’t afford generic 48-hour help desks. Our technical escalation engineers respond to P0 and P1 severity incidents within hours with live triage.
                </p>

                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 pb-6 border-b border-white/10 font-medium">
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
                  className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#5ba6db] group-hover:text-white transition-colors"
                >
                  <span>View Support Protocols</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </Link>
                <span className="text-[11px] font-bold text-slate-400">Mission-Critical</span>
              </div>
            </div>

          </div>

          {/* Bottom Trust Assurance Banner */}
          <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-md">
            <div className="flex items-center gap-4 text-center md:text-left">
              <div className="w-12 h-12 rounded-xl bg-[#3482b9]/20 text-[#5ba6db] flex items-center justify-center shrink-0 hidden sm:flex">
                <Flame className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-black text-white font-['Montserrat',sans-serif]">
                  Have an urgent requirement or need an architectural review?
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 font-['Source_Sans_3',sans-serif]">
                  Speak directly with our senior Microsoft Dynamics 365 consultants today. No sales pressure.
                </p>
              </div>
            </div>

            <Link
              href="/contact?type=poc"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#3482b9] hover:bg-[#1f6595] text-white font-black text-xs uppercase tracking-wider transition-all duration-300 shadow-md hover:scale-105 shrink-0"
            >
              <span>Get Started in 24 Hours</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. SERVICES SECTION: PORTO 4-COLUMN WORLD-CLASS SOLUTIONS      */}
      {/* ============================================================== */}
      <section className="w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto">

          <ScrollReveal direction="up" delay={100} duration={650}>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-[#3482b9] block mb-2 font-['Montserrat',sans-serif]">
                Our Services
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight mb-4 tracking-tight font-['Montserrat',sans-serif]">
                World-Class Solutions for your Business
              </h2>
            </div>
          </ScrollReveal>

          {/* 4-Column Porto Icon Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 text-center">
            {[
              {
                title: "Cloud Services",
                desc: "Enterprise Microsoft Cloud and Azure infrastructure engineered for high availability and secure data residency.",
                icon: Cloud,
                link: "/services/cloud-solutions"
              },
              {
                title: "Tech Support",
                desc: "Guaranteed P0/P1 emergency response within 2–4 hours with proactive telemetry health monitoring and SLA coverage.",
                icon: Laptop,
                link: "/services/managed-support"
              },
              {
                title: "Data Security",
                desc: "Role-based access controls, Dataverse governance, and compliant cryptographic fiscal e-invoicing pipelines.",
                icon: ShieldCheck,
                link: "/services/dynamics-365"
              },
              {
                title: "Software Dev",
                desc: "Custom AL extensions, Power Platform low-code apps, and bespoke RESTful APIs tailored to your business logic.",
                icon: Code,
                link: "/services/custom-development"
              }
            ].map((srv, idx) => {
              const SrvIcon = srv.icon;
              return (
                <ScrollReveal key={idx} direction="up" delay={idx * 120} duration={700}>
                  <div className="group flex flex-col items-center justify-between h-full p-6 rounded-2xl hover:bg-slate-50 transition-all duration-300">
                    <div className="flex flex-col items-center">
                      <div className="w-18 h-18 mb-6 flex items-center justify-center text-[#3482b9] group-hover:scale-110 transition-transform duration-300">
                        <SrvIcon className="w-12 h-12 stroke-[1.8]" />
                      </div>

                      <h3 className="text-xl font-black text-[#0b1b3d] group-hover:text-[#3482b9] transition-colors mb-3 font-['Montserrat',sans-serif]">
                        {srv.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-['Source_Sans_3',sans-serif] mb-6">
                        {srv.desc}
                      </p>
                    </div>

                    <Link
                      href={srv.link}
                      className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#3482b9] hover:text-[#1f6595] transition-colors font-['Montserrat',sans-serif]"
                    >
                      <span>Read More</span>
                      <span className="font-bold">+</span>
                    </Link>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* PORTO-STYLE 3-STEP METHODOLOGY & FEATURED TESTIMONIAL           */}
      {/* (Check out what our clients are saying + 1. 2. 3. Process)      */}
      {/* ============================================================== */}
      <section className="w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-100 relative overflow-hidden">
        {/* Puzzle and dots subtle watermark */}
        <div className="absolute top-1/2 left-4 -translate-y-1/2 w-80 h-80 opacity-60 pointer-events-none select-none -z-0">
          <Image
            src="/puzzle-and-dots.png"
            alt="Puzzle and dots background"
            fill
            className="object-contain"
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Top Row: Client Testimonial Callout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center mb-16 pb-12 border-b border-gray-100">
            <div className="lg:col-span-5 space-y-3">
              <ScrollReveal direction="up" delay={100} duration={650}>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight font-['Montserrat',sans-serif]">
                  Check out what our clients are saying about us:
                </h3>
              </ScrollReveal>
              <ScrollReveal direction="up" delay={200} duration={650}>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-['Source_Sans_3',sans-serif]">
                  Trusted by enterprise technology directors and CEOs across the USA, UAE, Qatar, Singapore, and Canada for mission-critical Microsoft transformations.
                </p>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7">
              <ScrollReveal direction="up" delay={250} duration={700}>
                <div className="relative pl-8 border-l-4 border-[#3482b9] space-y-3">
                  <p className="text-sm sm:text-base text-slate-800 leading-relaxed italic font-['Source_Sans_3',sans-serif]">
                    &ldquo;{testimonials[currentTestimonial].quote.replace(/[“”]/g, '').trim().substring(0, 240)}...&rdquo;
                  </p>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm font-['Montserrat',sans-serif]">
                      {testimonials[currentTestimonial].name}
                    </h4>
                    <p className="text-xs text-[#3482b9] font-semibold font-['Source_Sans_3',sans-serif]">
                      {testimonials[currentTestimonial].role ? `${testimonials[currentTestimonial].role}, ` : ""}{testimonials[currentTestimonial].company}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* Bottom Row: 1. Brainstorm -> 2. Development -> 3. Delivery */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative text-center">
            {/* Step 1: Brainstorm */}
            <ScrollReveal direction="up" delay={150} duration={700}>
              <div className="group flex flex-col items-center">
                <div className="w-20 h-20 rounded-full border-2 border-slate-200 bg-white group-hover:border-[#3482b9] text-[#3482b9] group-hover:bg-[#3482b9] group-hover:text-white flex items-center justify-center font-black text-2xl mb-5 shadow-sm transition-all duration-300">
                  1
                </div>
                <h4 className="text-sm font-black uppercase tracking-wider text-slate-900 mb-2 font-['Montserrat',sans-serif]">
                  1. Brainstorm
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-['Source_Sans_3',sans-serif] max-w-xs mx-auto">
                  Comprehensive fit-gap analysis, architectural scoping, and 5-day miniature POC prototyping before contract execution.
                </p>
              </div>
            </ScrollReveal>

            {/* Step 2: Development */}
            <ScrollReveal direction="up" delay={300} duration={700}>
              <div className="group flex flex-col items-center">
                <div className="w-20 h-20 rounded-full border-2 border-slate-200 bg-white group-hover:border-[#3482b9] text-[#3482b9] group-hover:bg-[#3482b9] group-hover:text-white flex items-center justify-center font-black text-2xl mb-5 shadow-sm transition-all duration-300">
                  2
                </div>
                <h4 className="text-sm font-black uppercase tracking-wider text-slate-900 mb-2 font-['Montserrat',sans-serif]">
                  2. Development
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-['Source_Sans_3',sans-serif] max-w-xs mx-auto">
                  Iterative sprint releases leveraging pre-built AL extensions, API connectors, automated regression QA, and client feedback.
                </p>
              </div>
            </ScrollReveal>

            {/* Step 3: Delivery */}
            <ScrollReveal direction="up" delay={450} duration={700}>
              <div className="group flex flex-col items-center">
                <div className="w-20 h-20 rounded-full border-2 border-slate-200 bg-white group-hover:border-[#3482b9] text-[#3482b9] group-hover:bg-[#3482b9] group-hover:text-white flex items-center justify-center font-black text-2xl mb-5 shadow-sm transition-all duration-300">
                  3
                </div>
                <h4 className="text-sm font-black uppercase tracking-wider text-slate-900 mb-2 font-['Montserrat',sans-serif]">
                  3. Delivery
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-['Source_Sans_3',sans-serif] max-w-xs mx-auto">
                  Zero-downtime cutover, end-user enablement, and guaranteed P0/P1 emergency response SLAs with telemetry monitoring.
                </p>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* PORTO-STYLE DARK BANNER: "LET'S TALK ABOUT YOUR IT NEEDS"       */}
      {/* ============================================================== */}
      <section className="w-full py-14 px-4 sm:px-6 lg:px-8 bg-[#0b1b3d] text-white border-y border-white/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
          <div className="text-center lg:text-left space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#5ba6db] font-['Montserrat',sans-serif]">
              Let&apos;s Get In Touch
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight font-['Montserrat',sans-serif]">
              Let&apos;s Talk About Your Enterprise IT &amp; Dynamics 365 Needs
            </h2>
            <p className="text-slate-300 text-sm max-w-2xl font-['Source_Sans_3',sans-serif]">
              Connect with our solution architects today for an exploratory consultation and custom roadmap.
            </p>
          </div>
          <Link
            href="/contact"
            className="group px-8 py-4 rounded-xl bg-gradient-to-r from-[#3482b9] to-[#1f6595] hover:from-[#1f6595] hover:to-[#0b1b3d] text-white font-extrabold text-xs uppercase tracking-wider shadow-xl shadow-[#3482b9]/30 transition-all hover:scale-105 inline-flex items-center gap-3 shrink-0 font-['Montserrat',sans-serif] border border-white/20"
          >
            <span>Get Started Now</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </Link>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2.2 STRUCTURED TECHNOLOGY EXPERTISE TILES (Homepage 04 Req)     */}
      {/* ============================================================== */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 border border-[#3482b9]/25 text-[#3482b9] text-xs font-bold uppercase tracking-wider mb-4 shadow-sm font-['Montserrat',sans-serif]">
              <Layers className="w-3.5 h-3.5" />
              <span>Technology Ecosystem</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight mb-4 tracking-tight uppercase font-['Montserrat',sans-serif]">
              Grouped Technology Expertise
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-['Source_Sans_3',sans-serif]">
              MCT delivers certified engineering across three clear technology pillars — ensuring resilient architecture from front-office customer engagement to backend enterprise ERP and secure cloud integrations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Category 1: Business Applications */}
            <div className="p-8 rounded-3xl bg-slate-50/80 border border-slate-200 hover:border-[#3482b9] transition-all duration-300 flex flex-col justify-between hover:shadow-xl group">
              <div>
                <div className="w-13 h-13 rounded-2xl bg-[#0b1b3d] text-[#5ba6db] flex items-center justify-center mb-6 shadow-sm">
                  <Laptop className="w-6 h-6" />
                </div>
                <div className="text-xs font-bold text-[#3482b9] uppercase tracking-wider mb-1 font-['Montserrat',sans-serif]">
                  Pillar 01
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-3 font-['Montserrat',sans-serif]">
                  Business Applications
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6 font-['Source_Sans_3',sans-serif]">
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
                    <span key={i} className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-800 shadow-2xs">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-slate-500">
                <span className="font-['Montserrat',sans-serif]">Dynamics 365 &amp; Business Central</span>
                <CheckCircle2 className="w-4 h-4 text-[#3482b9]" />
              </div>
            </div>

            {/* Category 2: Automation & AI */}
            <div className="p-8 rounded-3xl bg-slate-50/80 border border-slate-200 hover:border-[#3482b9] transition-all duration-300 flex flex-col justify-between hover:shadow-xl group">
              <div>
                <div className="w-13 h-13 rounded-2xl bg-[#3482b9] text-white flex items-center justify-center mb-6 shadow-sm">
                  <Zap className="w-6 h-6" />
                </div>
                <div className="text-xs font-bold text-[#3482b9] uppercase tracking-wider mb-1 font-['Montserrat',sans-serif]">
                  Pillar 02
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-3 font-['Montserrat',sans-serif]">
                  Automation &amp; AI
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6 font-['Source_Sans_3',sans-serif]">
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
                    <span key={i} className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-800 shadow-2xs">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-slate-500">
                <span className="font-['Montserrat',sans-serif]">Power Platform &amp; Copilot Studio</span>
                <CheckCircle2 className="w-4 h-4 text-[#3482b9]" />
              </div>
            </div>

            {/* Category 3: Cloud & Integration */}
            <div className="p-8 rounded-3xl bg-slate-50/80 border border-slate-200 hover:border-[#3482b9] transition-all duration-300 flex flex-col justify-between hover:shadow-xl group">
              <div>
                <div className="w-13 h-13 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mb-6 shadow-sm">
                  <Cloud className="w-6 h-6" />
                </div>
                <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1 font-['Montserrat',sans-serif]">
                  Pillar 03
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-3 font-['Montserrat',sans-serif]">
                  Cloud &amp; Integration
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6 font-['Source_Sans_3',sans-serif]">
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
                    <span key={i} className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-800 shadow-2xs">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-slate-500">
                <span className="font-['Montserrat',sans-serif]">Azure, Microsoft 365 &amp; APIs</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2.5 CREDIBILITY STATS STRIP */}
      <section className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white border-y border-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#3482b9_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-200 to-[#5ba6db] font-mono mb-1">
                10+
              </div>
              <div className="text-xs sm:text-sm text-slate-400 font-bold uppercase tracking-wider">
                Years of Dynamics Expertise
              </div>
            </div>

            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-200 to-[#5ba6db] font-mono mb-1">
                50+
              </div>
              <div className="text-xs sm:text-sm text-slate-400 font-bold uppercase tracking-wider">
                Global Clients Served
              </div>
            </div>

            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-200 to-[#5ba6db] font-mono mb-1">
                5-Day
              </div>
              <div className="text-xs sm:text-sm text-slate-400 font-bold uppercase tracking-wider">
                Rapid Miniature POC TAT
              </div>
            </div>

            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-200 to-[#5ba6db] font-mono mb-1">
                &lt; 2-4h
              </div>
              <div className="text-xs sm:text-sm text-slate-400 font-bold uppercase tracking-wider">
                P0 / P1 Severity SLA
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY US? - MODERN HIGH-TECH REDESIGN */}
      <section className="w-full py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0b1b3d] via-[#0d224d] to-[#081530] text-white relative overflow-hidden border-b border-white/10">
        {/* Ambient Glows */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#3482b9]/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-80 h-80 bg-[#e74c3c]/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">

          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#3482b9]/40 text-xs font-bold uppercase tracking-widest text-[#5ba6db] mb-4 shadow-sm backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#3482b9] animate-pulse"></span>
              Core Strengths
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight uppercase tracking-tight">
              Why <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5ba6db] via-[#3482b9] to-sky-200">Us?</span>
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-[#3482b9] to-[#e74c3c] mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {whyUs.map((card, idx) => (
              <div
                key={idx}
                className="group relative rounded-3xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#3482b9]/60 p-8 flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(52,130,185,0.25)] backdrop-blur-xl"
              >
                {/* Glow Corner */}
                <div className="absolute top-0 right-0 w-28 h-28 bg-[#3482b9]/10 rounded-full blur-2xl group-hover:bg-[#3482b9]/25 transition-all duration-500 pointer-events-none" />

                <div>
                  {/* Modern Icon Bubble */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#3482b9]/20 to-white/5 border border-white/15 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-[#3482b9] transition-all duration-300 shadow-md">
                    <card.icon className="w-8 h-8 text-[#5ba6db] group-hover:text-white transition-colors" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 tracking-wide group-hover:text-[#5ba6db] transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-slate-300 text-sm leading-relaxed mb-8 font-normal">
                    {card.desc}
                  </p>
                </div>

                <div className="pt-5 border-t border-white/10">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#5ba6db] group-hover:text-white transition-colors"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. WE DELIVER SOLUTIONS AND PERSPECTIVE - MODERN DUAL COLUMN WITH VISUAL CARD */}
      <section className="w-full py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#f8fafc] via-white to-slate-50 text-slate-800 relative overflow-hidden border-b border-gray-200">
        <div className="max-w-7xl mx-auto relative z-10">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Left Visual Image & Card */}
            <div className="lg:col-span-5">
              <ScrollReveal direction="left" duration={800}>
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 group">
                  {/* Enterprise Meeting & Dynamics 365 Image */}
                  <div className="relative w-full h-[380px] sm:h-[420px]">
                    <Image
                      src="/solutions-perspective.jpg"
                      alt="MCT IT Solutions and Perspective - Enterprise Meeting with Dynamics 365"
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Subtle gradient overlay to make float metric legible */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1b3d]/90 via-[#0b1b3d]/30 to-transparent" />
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Exact Content */}
            <div className="lg:col-span-7">
              <ScrollReveal direction="right" duration={800}>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-[#3482b9]/20 text-[#3482b9] text-xs font-bold uppercase tracking-widest mb-4">
                  Solutions & Perspective
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight mb-8 tracking-tight">
                  We deliver solutions and perspective
                </h2>

                <div className="space-y-5 text-slate-600 text-base sm:text-lg leading-relaxed">
                  <p>
                    As MCT IT Solutions continues to grow, we are recognized for our focus on delivering innovative solutions, technical excellence, and client-driven success. We’ve consistently delivered measurable results, including a 20% increase in operational efficiency for our clients, along with improved system reliability and seamless integrations that optimize business processes.
                  </p>
                  <p>
                    We aim to build strong partnerships and nurture talent within our team of experts. Our goal is to empower businesses to thrive by offering solutions that align with their unique goals. Whether you’re a business owner seeking to enhance operations or a potential employee eager to innovate, we’re dedicated to providing the support and resources you need to succeed.
                  </p>
                  <p className="font-semibold text-slate-900 pt-2 border-l-4 border-[#3482b9] pl-4 bg-sky-50/50 py-3 rounded-r-xl">
                    At MCT IT Solutions, we don’t just offer solutions—we offer valuable insights and perspectives that help your business grow and succeed.
                  </p>
                </div>
              </ScrollReveal>
            </div>

          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 4.2 TARGET INDUSTRY SOLUTIONS (Homepage Requirement)            */}
      {/* ============================================================== */}
      <section className="w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-[#3482b9]/25 text-[#3482b9] text-xs font-bold uppercase tracking-wider mb-3 font-['Montserrat',sans-serif]">
                <Building className="w-3.5 h-3.5" />
                <span>Industry Alignment</span>
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight tracking-tight uppercase font-['Montserrat',sans-serif]">
                Solutions Tailored to Your Industry
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-2 max-w-2xl font-['Source_Sans_3',sans-serif]">
                Delivering vertical-specific workflows, compliance modules, and deep domain capabilities across high-impact industry sectors.
              </p>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#3482b9] hover:text-[#1f6595] uppercase tracking-wider shrink-0 font-['Montserrat',sans-serif]"
            >
              <span>Explore All Verticals</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {[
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
              },
              {
                id: "professional-services",
                name: "Professional Services",
                subtitle: "Consulting, Legal & IT",
                icon: Users,
                challenge: "Time tracking, resource allocation, and delayed milestone billing.",
                outcome: "Dynamics 365 Project Operations with automated client invoicing."
              }
            ].map((ind, idx) => {
              const Icon = ind.icon;
              return (
                <Link
                  key={idx}
                  href={`/industries#${ind.id}`}
                  className="group p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-[#3482b9] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-sky-50 group-hover:bg-[#3482b9] text-[#3482b9] group-hover:text-white flex items-center justify-center transition-colors mb-5 shadow-2xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#3482b9] mb-1 font-['Montserrat',sans-serif]">
                      {ind.subtitle}
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-slate-900 group-hover:text-[#3482b9] transition-colors mb-2.5 font-['Montserrat',sans-serif]">
                      {ind.name}
                    </h3>
                    <div className="space-y-2 mb-4 text-xs font-['Source_Sans_3',sans-serif]">
                      <p className="text-slate-600 leading-relaxed">
                        <strong className="text-slate-900 font-semibold">Challenge:</strong> {ind.challenge}
                      </p>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#3482b9]">
                    <span className="truncate text-[11px] text-emerald-700 font-semibold mr-2">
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
      {/* 4.5 FEATURED CASE STUDIES (Porto Style with Category Tabs)     */}
      {/* ============================================================== */}
      <section className="w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          {/* Header row: Left Title/Description vs Right Category Filter Tabs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-14">
            <div className="lg:col-span-6 space-y-4">
              <ScrollReveal direction="up" delay={50}>
                <span className="text-xs font-bold uppercase tracking-widest text-[#3482b9] block font-['Montserrat',sans-serif]">
                  Case Studies
                </span>
              </ScrollReveal>
              <ScrollReveal direction="up" delay={150}>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight font-['Montserrat',sans-serif]">
                  We focus on bringing value and solve business main challenges
                </h2>
              </ScrollReveal>
              <ScrollReveal direction="up" delay={250}>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-['Source_Sans_3',sans-serif]">
                  Real-world project evidence showing how our engineering solves complex enterprise bottlenecks across Microsoft Dynamics 365, Business Central, and custom Power Apps architecture.
                </p>
              </ScrollReveal>
              <ScrollReveal direction="up" delay={350}>
                <Link
                  href="/case-studies"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#3482b9] hover:text-[#0042a5] uppercase tracking-wider group transition-colors pt-2 font-['Montserrat',sans-serif]"
                >
                  <span>Find Out More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </ScrollReveal>
            </div>

            {/* Right category buttons matching Porto pills */}
            <div className="lg:col-span-6 flex flex-wrap gap-2.5 lg:justify-end pt-2">
              {[
                { label: "Cloud Services", slug: "uae-e-invoicing-integration-dynamics-365-business-central" },
                { label: "Tech Support", slug: "pet-import-service-and-delivery-management" },
                { label: "Data Security", slug: "uae-e-invoicing-integration-dynamics-365-business-central" },
                { label: "Software Dev", slug: "real-estate-sales-management-automation" }
              ].map((cat, idx) => (
                <ScrollReveal key={idx} direction="up" delay={100 * (idx + 1)}>
                  <Link
                    href={`/case-studies`}
                    className="inline-block px-5 py-3 border border-slate-200 hover:border-[#3482b9] hover:bg-[#3482b9] hover:text-white text-slate-800 text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-2xs font-['Montserrat',sans-serif]"
                  >
                    {cat.label}
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* 2-Card Featured Case Studies Grid matching Porto layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {[
              {
                slug: "uae-e-invoicing-integration-dynamics-365-business-central",
                title: "UAE E-Invoicing Integration for Business Central",
                category: "Cloud Services",
                image: "/uae-einvoicing-business-central.png",
                description: "Manual tax reporting caused costly filing bottlenecks. We engineered automated cryptographic signing & XML payload validation running natively inside Business Central with zero statutory penalties."
              },
              {
                slug: "pet-import-service-and-delivery-management",
                title: "Pet Import Service & Logistics Operations",
                category: "Tech Support & Workflow",
                image: "/pet-import-inquiry.png",
                description: "Fragmented multi-agency workflows and dispatching solved via unified Dynamics 365 Customer Service with mobile driver apps, barcode scanning, and 100% real-time consignment traceability."
              }
            ].map((cs, idx) => (
              <ScrollReveal key={idx} direction="up" delay={idx * 150 + 100}>
                <div className="bg-white border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <Image
                      src={cs.image}
                      alt={cs.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-[#0b1b3d]/90 backdrop-blur-xs text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 font-['Montserrat',sans-serif]">
                      {cs.category}
                    </div>
                  </div>
                  <div className="p-7 sm:p-8 space-y-3">
                    <h3 className="text-base sm:text-lg font-black uppercase text-slate-900 group-hover:text-[#3482b9] transition-colors leading-snug font-['Montserrat',sans-serif]">
                      <Link href={`/case-studies/${cs.slug}`}>
                        {cs.title}
                      </Link>
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-['Source_Sans_3',sans-serif]">
                      {cs.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Centered Load More button matching Porto */}
          <div className="text-center pt-2">
            <ScrollReveal direction="up" delay={200}>
              <Link
                href="/case-studies"
                className="inline-block text-xs font-black uppercase tracking-widest text-[#3482b9] hover:text-[#0042a5] border-b-2 border-[#3482b9] hover:border-[#0042a5] pb-1 transition-colors font-['Montserrat',sans-serif]"
              >
                LOAD MORE +
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4.8 THE MCT BLOG (Porto-Style 3 Dark Gradient Image Cards)     */}
      {/* ============================================================== */}
      <section className="w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <ScrollReveal direction="up" delay={50}>
              <span className="text-xs font-bold uppercase tracking-widest text-[#3482b9] block font-['Montserrat',sans-serif]">
                Our Blog
              </span>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={150}>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight font-['Montserrat',sans-serif]">
                The MCT Blog
              </h2>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "How to Use HRMS AI Timesheet to Reduce Rework & Improve Accuracy",
                date: "18 Feb 2026",
                slug: "how-to-use-hrms-ai-timesheet-to-reduce-employee-rework-and-improve-accuracy",
                image: "https://www.miracle-cloudtechnology.com/wp-content/uploads/2026/06/crm.jpeg",
                description: "Rework is one of the biggest hidden productivity killers in organizations. Discover how AI timesheet validation catches mistakes early."
              },
              {
                title: "How to Ensure GDPR Compliance with Dynamics CRM",
                date: "15 Jan 2026",
                slug: "how-to-ensure-gdpr-compliance-with-dynamics-crm",
                image: "/blog-business-central.jpg",
                description: "Turn compliance into operational discipline and build customer trust by auditing data collection, enforcing secure access, and lifecycle governance."
              },
              {
                title: "Deliver 24/7 Customer Service Using Intelligent Copilot Agents",
                date: "10 Jan 2026",
                slug: "how-to-deliver-24-7-customer-service-using-intelligent-copilot-agents",
                image: "https://www.miracle-cloudtechnology.com/wp-content/uploads/2026/06/WhatsApp-Image-2026-06-29-at-12.26.13-PM-thegem-post-thumb-large.jpeg",
                description: "Work smarter and empower your service teams with Microsoft Copilot Studio agents that identify and automate common customer questions."
              }
            ].map((post, idx) => (
              <ScrollReveal key={idx} direction="up" delay={idx * 150 + 100}>
                <div className="bg-white border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col justify-between overflow-hidden">
                  <div>
                    {/* Image with dark gradient overlay and title embedded at bottom of image like Porto */}
                    <div className="relative aspect-[16/11] w-full overflow-hidden bg-slate-800">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500 brightness-95"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-5 sm:p-6">
                        <h3 className="text-white font-bold text-base leading-snug group-hover:text-sky-300 transition-colors font-['Montserrat',sans-serif]">
                          <Link href={`/blogs/${post.slug}`}>
                            {post.title}
                          </Link>
                        </h3>
                      </div>
                    </div>

                    {/* Post metadata and short summary */}
                    <div className="p-6 space-y-3">
                      <div className="text-[11px] font-bold text-[#3482b9] uppercase tracking-wider font-mono">
                        {post.date}
                      </div>
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-['Source_Sans_3',sans-serif] line-clamp-3">
                        {post.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-1">
                    <Link
                      href={`/blogs/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 hover:text-[#3482b9] uppercase tracking-wider transition-colors font-['Montserrat',sans-serif]"
                    >
                      <span>Read More...</span>
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CLEANMAIL PRO */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 border-b border-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

            <div className="lg:col-span-5 flex justify-center">
              <ScrollReveal direction="left" duration={800} className="w-full max-w-md">
                <div className="w-full p-4 text-center flex items-center justify-center">
                  <div className="relative w-full max-w-[380px] h-64 sm:h-72 mx-auto flex items-center justify-center">
                    <Image
                      src="/cleanmailpro.png"
                      alt="CleanMail Pro Logo"
                      width={400}
                      height={300}
                      className="object-contain w-full h-full max-h-64 scale-125 transition-transform duration-300 hover:scale-130"
                      priority
                    />
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7">
              <ScrollReveal direction="right" duration={800}>
                <span className="inline-block px-4 py-1.5 rounded-full bg-sky-50 border border-[#3482b9]/25 text-[#3482b9] text-xs font-bold uppercase tracking-wider mb-3">
                  Product
                </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight mb-4">
                CleanMail Pro
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                CleanMail Pro is an easy-to-use email validation tool that integrates directly with Microsoft Dynamics 365. It automatically checks and removes invalid email addresses from your lists, helping you improve email deliverability and reduce bounce rates. With real-time validation and seamless integration, CleanMail Pro ensures your email campaigns are more effective, saving you time and improving marketing results.
              </p>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* 6. THE TEAM BEHIND EXCEPTIONAL DIGITAL EXPERIENCES */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-red-50 border border-[#e74c3c]/25 text-[#e74c3c] text-xs font-bold uppercase tracking-wider mb-3">
            Our Team
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight mb-6">
            The Team Behind Exceptional Digital Experiences
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
            MCT IT Solutions Pvt Ltd is an innovative and rapidly growing company, founded by experienced industry experts. We specialize in providing cutting-edge CRM and ERP solutions through Microsoft Dynamics 365, Business Central, and the Power Platform. Our dedicated team is the cornerstone of our success, driven by a passion for delivering impactful, transformative solutions that empower businesses to excel. With a focus on innovation and client success, we are committed to driving digital transformation and unlocking new opportunities across industries.
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#3482b9] hover:bg-[#1f6595] text-white px-8 py-3.5 rounded-full font-bold text-sm uppercase tracking-wider shadow-md hover:shadow-lg transition-all"
          >
            <span>Become Our Client</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 7. CUSTOMERS ABOUT US - CLEAN TESTIMONIAL CARDS (NO AUTO-ROTATING CAROUSEL) */}
      <section className="w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto">

          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-sky-50 border border-[#3482b9]/25 text-[#3482b9] text-xs font-bold uppercase tracking-wider mb-3 font-['Montserrat',sans-serif]">
              Validated Proof
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight uppercase font-['Montserrat',sans-serif]">
              What Our Clients Say
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-2 font-['Source_Sans_3',sans-serif]">
              Direct feedback from CTOs, Founders, and Technology Directors who trust MCT for their core Microsoft systems.
            </p>
          </div>

          {/* Clean Grid of Curated Validated Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
            {[
              testimonials[0], // Sandra Skairjeh (BlueRidge IT FZE, UAE)
              testimonials[1], // Mr.Rehman (Techspine, Qatar)
              testimonials[2], // Vishal Bhavsar (Mortgage Industry Advisory Corporation, USA)
              testimonials[9], // Jimmy tan (My RFQ PTE Ltd, Singapore)
              testimonials[10], // Alan halabi (Acceinfo, Canada/UAE)
              testimonials[11]  // Joseph edward (Invorg Inc., Canada/USA)
            ].map((t, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200/90 rounded-3xl p-7 sm:p-8 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 mb-4 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  {/* Clean Quote */}
                  <p className="text-slate-700 text-xs sm:text-sm leading-relaxed mb-6 font-['Source_Sans_3',sans-serif] italic">
                    &ldquo;{t.quote.replace(/[“”]/g, '').trim().substring(0, 220)}...&rdquo;
                  </p>
                </div>

                {/* Author Info */}
                <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm font-['Montserrat',sans-serif]">
                      {t.name}
                    </h4>
                    <p className="text-xs text-[#3482b9] font-medium font-['Source_Sans_3',sans-serif]">
                      {t.role ? `${t.role}, ` : ""}{t.company}
                    </p>
                  </div>
                  {t.location && (
                    <span className="text-[10px] font-mono uppercase font-bold text-slate-400 px-2 py-0.5 rounded-md bg-slate-100">
                      {t.location}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Single Testimonial Reader for Full Reviews */}
          <div className="relative bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm max-w-4xl mx-auto text-left">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-['Montserrat',sans-serif]">
                Full Testimonial Archive ({currentTestimonial + 1} of {testimonials.length})
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))}
                  aria-label="Previous testimonial"
                  className="w-9 h-9 rounded-full border border-slate-200 hover:border-[#3482b9] bg-white text-slate-700 hover:text-[#3482b9] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))}
                  aria-label="Next testimonial"
                  className="w-9 h-9 rounded-full bg-[#3482b9] hover:bg-[#1f6595] text-white flex items-center justify-center transition-colors shadow-xs cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-6 font-['Source_Sans_3',sans-serif]">
              {testimonials[currentTestimonial].quote}
            </p>

            <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-slate-900 text-base font-['Montserrat',sans-serif]">
                  {testimonials[currentTestimonial].name}
                </h4>
                <p className="text-xs sm:text-sm text-[#3482b9] font-medium font-['Source_Sans_3',sans-serif]">
                  {testimonials[currentTestimonial].role && `${testimonials[currentTestimonial].role} · `}
                  {testimonials[currentTestimonial].company}
                  {testimonials[currentTestimonial].location && ` (${testimonials[currentTestimonial].location})`}
                </p>
              </div>
            </div>
          </div>

          {/* Exact Trustpilot Card from Original Design */}
          <div className="mt-12 flex justify-center">
            <Link
              href="https://www.trustpilot.com/review/miracle-cloudtechnology.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-white border border-gray-300 hover:border-[#00b67a] rounded-xl p-6 sm:px-10 sm:py-6 shadow-sm hover:shadow-md transition-all text-center"
            >
              <h3 className="text-slate-800 font-extrabold tracking-widest text-xs uppercase mb-3 font-['Montserrat',sans-serif]">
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
              <div className="flex items-center justify-center gap-1.5 text-[#00b67a] font-black text-xs tracking-widest uppercase">
                <svg className="w-4 h-4 fill-[#00b67a]" viewBox="0 0 24 24">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <span className="text-[#005238] group-hover:text-[#00b67a] transition-colors">TRUSTPILOT VERIFIED</span>
              </div>
            </Link>
          </div>

        </div>
      </section>

      {/* 8. OUR CLIENTS - INFINITE MARQUEE */}
      <section className="w-full py-20 bg-white border-b border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-sky-50 border border-[#3482b9]/25 text-[#3482b9] text-xs font-bold uppercase tracking-wider mb-3">
            Clients
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
            OUR CLIENTS
          </h2>
        </div>

        {/* Marquee Container with Gradient Fade Edges */}
        <div className="relative w-full overflow-hidden py-4">
          {/* Left and right fade overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

          {/* Marquee Track */}
          <div className="animate-marquee flex items-center gap-3 sm:gap-4 py-2">
            {/* Duplicated list for seamless infinite loop */}
            {[...clientLogos, ...clientLogos].map((client, idx) => (
              <div
                key={idx}
                className="group relative flex items-center justify-center w-40 sm:w-48 md:w-52 h-28 sm:h-32 px-2 py-2 bg-transparent rounded-xl shadow-none transition-all duration-300 shrink-0"
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  <Image
                    src={client.src}
                    alt={client.alt}
                    width={220}
                    height={110}
                    className="max-h-24 sm:max-h-28 max-w-[170px] sm:max-w-[190px] w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 border-b border-gray-100">
        <div className="max-w-4xl mx-auto">

          <div className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-sky-50 border border-[#3482b9]/25 text-[#3482b9] text-xs font-bold uppercase tracking-wider mb-3">
              FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight mb-3">
              FREQUENTLY ASKED QUESTIONS
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm font-semibold uppercase tracking-wider">
              WE ARE COMMITTED TO SATISFY ALL YOUR QUERIES AND LOOK FORWARDS TO YOUR VALUABLE FEEDBACK.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-gray-200 overflow-hidden shadow-sm transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-slate-900 text-base transition-colors"
                >
                  <span className="no-underline select-none">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-300 text-[#3482b9] ${openFaq === idx ? "rotate-180" : ""
                      }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-6 text-sm text-slate-600 leading-relaxed border-t border-gray-100 pt-4">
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
      <section className="w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#0b1b3d] via-[#102754] to-[#0b1b3d] text-white relative overflow-hidden border-t-2 border-[#3482b9]/40">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#3482b9]/25 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#3482b9]/40 text-xs font-bold uppercase tracking-wider text-[#5ba6db] font-['Montserrat',sans-serif]">
            <Sparkles className="w-4 h-4 text-[#5ba6db]" />
            <span>Ready to Elevate Your Enterprise Architecture?</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight uppercase tracking-tight font-['Montserrat',sans-serif]">
            Ready to Transform Your Business?
          </h2>

          <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-['Source_Sans_3',sans-serif]">
            Partner with proven Microsoft Dynamics 365, Business Central, and Power Platform specialists. Get rapid miniature proof-of-concept turnaround and guaranteed response SLAs.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white text-slate-900 hover:bg-[#3482b9] hover:text-white px-8 py-4 rounded-xl font-black text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 shadow-xl font-['Montserrat',sans-serif] cursor-pointer hover:scale-105 active:scale-95 group text-center"
            >
              <Mail className="w-4 h-4 text-[#3482b9] group-hover:text-white transition-colors shrink-0" />
              <span>Contact Us</span>
            </Link>

            <Link
              href="/contact?type=poc"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#3482b9] hover:bg-[#1f6595] text-white px-8 py-4 rounded-xl font-black text-xs sm:text-sm uppercase tracking-wider shadow-xl shadow-[#3482b9]/30 transition-all duration-300 hover:scale-105 active:scale-95 font-['Montserrat',sans-serif] cursor-pointer text-center"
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
