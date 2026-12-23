"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ArrowLeft, ArrowRight, CheckCircle2, X, ZoomIn, Play, ChevronDown, Sparkles, Target, Users, ShieldCheck } from "lucide-react";

export default function IntelliKBProductPage() {
  const [selectedImage, setSelectedImage] = useState<{ src: string; title: string } | null>(null);
  const [activeScreen, setActiveScreen] = useState(0);
  const [showDemo, setShowDemo] = useState(false);
  const [demoInput, setDemoInput] = useState("");
  const [demoMessages, setDemoMessages] = useState<{ role: "user" | "bot"; text: string }[]>([
    {
      role: "user",
      text: "What is IntelliKB?",
    },
    {
      role: "bot",
      text: "IntelliKB is an AI-powered enterprise knowledge base that lets teams upload documents, enforce role-based access, and get instant, cited answers using natural-language queries.",
    },
  ]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const sampleQa: Record<string, string> = {
    "What is IntelliKB?":
      "IntelliKB is an AI-powered enterprise knowledge base that lets teams upload documents, enforce role-based access, and get instant, cited answers using natural-language queries.",
    "Summarize a document.":
      "Document Summary: Key points extracted in 3 bullets — (1) Q4 compliance policy updated for all departments, (2) Role-based approval required for external sharing, (3) Automated audit logs enabled.",
    "How does IntelliKB work?":
      "1) Upload your PDFs, DOCX, or XLSX files → 2) IntelliKB indexes them securely with role-based permissions → 3) Employees ask questions and receive verified, document-grounded answers.",
    "What are its key features?":
      "Key features include AI Chatbot with RAG, Document Summarization & Tone Analysis, Role-Based Access Control, Admin Approval Portal, and Dynamics 365 / Teams integration.",
  };

  const handleDemoAsk = (questionText: string) => {
    const q = questionText.trim();
    if (!q) return;
    const matchedKey = Object.keys(sampleQa).find((k) =>
      q.toLowerCase().includes(k.toLowerCase().replace("?", "").split(" ")[0])
    );
    const reply =
      sampleQa[q] ||
      (matchedKey ? sampleQa[matchedKey] : null) ||
      `Based on your indexed enterprise documents for "${q}": IntelliKB retrieves verified policy sections with role-based access control and zero external data leakage.`;
    setDemoMessages((prev) => [...prev, { role: "user", text: q }, { role: "bot", text: reply }]);
    setDemoInput("");
  };

  const screens = [
    {
      src: "/IntelliKB1.png",
      title: "Admin Panel & User Overview",
      desc: "Manage users, monitor activity, and control access to the organizational knowledge base.",
      capabilities: [
        "Centralized User Directory",
        "Activity & Usage Analytics",
        "Quick Document Shortcuts",
        "System Health Overview",
      ],
      steps: ["Open Admin Dashboard", "Review user & doc stats", "Manage access in 1 click"],
    },
    {
      src: "/IntelliKB2.png",
      title: "Knowledge Base Management",
      desc: "Upload, organize, and maintain enterprise documents, PDFs, and templates in one place.",
      capabilities: [
        "Multi-Format Upload (PDF/DOCX)",
        "Automated Vector Indexing",
        "Version & Category Control",
        "Instant Search & Filtering",
      ],
      steps: ["Upload company files", "Assign department tags", "AI indexes content instantly"],
    },
    {
      src: "/IntelliKB3.png",
      title: "Role-Based Document Permissions",
      desc: "Enforce granular role-based access so teams only see documents they are authorized for.",
      capabilities: [
        "Department-Level Permissions",
        "Read / Edit / Admin Roles",
        "Zero Unauthorized Leakage",
        "Audit-Ready Access Logs",
      ],
      steps: ["Select user or role", "Toggle document folders", "Save & enforce immediately"],
    },
    {
      src: "/IntelliKB4.png",
      title: "AI Chatbot & Query Interface",
      desc: "Ask natural-language questions and get instant, accurate answers from your verified documents.",
      capabilities: [
        "Natural Language Queries",
        "Document-Based Answers",
        "Context-Aware Responses",
        "Instant Information Retrieval",
      ],
      steps: ["Enter your question.", "AI processes your query.", "Get a relevant answer."],
    },
    {
      src: "/IntelliKB5.png",
      title: "Document Summarization & Tone Analysis",
      desc: "Generate concise AI summaries and analyze or adjust document tone in seconds.",
      capabilities: [
        "One-Click AI Summaries",
        "Tone Detection & Scoring",
        "Formal / Casual Rewriting",
        "Key Action Item Extraction",
      ],
      steps: ["Select any document", "Choose summary or tone", "Copy or export results"],
    },
    {
      src: "/IntelliKB6.png",
      title: "User Registration & Approval Portal",
      desc: "Streamline employee onboarding with admin-controlled registration and approval workflows.",
      capabilities: [
        "Self-Service Sign-Up",
        "Admin Approve / Reject",
        "Role Assignment on Entry",
        "Email Status Alerts",
      ],
      steps: ["Employee requests access", "Admin reviews profile", "Approve & assign role"],
    },
    {
      src: "/IntelliKB7.png",
      title: "System Settings & Configuration",
      desc: "Configure AI model parameters, security policies, and workspace preferences.",
      capabilities: [
        "AI Model & RAG Tuning",
        "Security & Retention Rules",
        "REST API & Webhook Keys",
        "Workspace Branding",
      ],
      steps: ["Open System Settings", "Adjust AI & security rules", "Save configuration"],
    },
  ];

  const features = [
    { title: "Admin Panel", desc: "Manage users, approve registrations, and control access to organizational resources." },
    { title: "Knowledge Base Management", desc: "Upload, update, and organize essential documents and templates." },
    { title: "Role-Based Access", desc: "Ensure secure document access based on user roles and permissions." },
    { title: "AI Chatbot", desc: "Process user queries with NLP for accurate information retrieval." },
    { title: "Document Summarization & Tone Analysis", desc: "Generate AI-driven summaries and analyze language tone." },
    { title: "Tone Adjustment", desc: "Modify document tone (formal, casual, etc.) as per user needs." },
    { title: "User Registration & Approval", desc: "Secure onboarding with admin-controlled access." }
  ];

  const useCases = [
    {
      title: "Enterprise Knowledge Retrieval",
      desc: "Enable employees across departments to instantly query policies, technical standard operating procedures, and product documentation in natural language without manual search overhead."
    },
    {
      title: "Automated Customer Support Enablement",
      desc: "Arm customer support agents with instant, highly accurate response generation and automatic tone alignment to answer complex customer tickets faster."
    },
    {
      title: "Secure Policy & Compliance Governance",
      desc: "Enforce strict role-based access to proprietary intellectual property, financial documents, and internal compliance guidelines with complete admin audit trails."
    },
    {
      title: "Document Synthesis & Executive Summaries",
      desc: "Transform extensive multi-page reports, project briefs, and technical proposals into concise, actionable summaries tailored to executive stakeholders."
    }
  ];

  const faqs = [
    {
      q: "WHAT AI MODEL AND TECHNOLOGY POWERS INTELLIKB?",
      a: "IntelliKB utilizes state-of-the-art NLP and Large Language Model architectures combined with enterprise Retrieval-Augmented Generation (RAG). This ensures answers are generated strictly from your organization's verified documents with zero external hallucinations."
    },
    {
      q: "HOW DOES INTELLIKB ENSURE DATA PRIVACY AND SECURITY?",
      a: "Your organization's documents are protected with role-based access controls and encrypted storage. Data uploaded to IntelliKB is never used to train public models, guaranteeing complete confidentiality and regulatory compliance."
    },
    {
      q: "WHAT FILE FORMATS CAN BE UPLOADED TO THE KNOWLEDGE BASE?",
      a: "IntelliKB supports all standard enterprise formats including PDF, Microsoft Word (.docx), Excel spreadsheets (.xlsx), text files, and standard markdown documents."
    },
    {
      q: "CAN INTELLIKB BE INTEGRATED WITH EXISTING CRM OR ERP SYSTEMS?",
      a: "Yes. IntelliKB features open RESTful APIs and pre-built connectors designed to integrate seamlessly into Microsoft Dynamics 365, Power Platform, Teams, and custom enterprise portals."
    },
    {
      q: "CAN WE REQUEST A LIVE DEMONSTRATION OF INTELLIKB?",
      a: "Absolutely. Click 'Request a Demo' to schedule a live, interactive session with our AI engineering team tailored to your organization's specific document workflows."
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
            alt="IntelliKB Background"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b1b3d]/95 via-[#0b1b3d]/88 to-[#0b1b3d]/75" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1b3d]/95 via-transparent to-[#0b1b3d]/40" />
        </div>

        {/* Puzzle watermark */}
      <div className="absolute -top-10 -right-10 w-[500px] h-[500px] opacity-15 pointer-events-none z-0 bg-no-repeat bg-contain"
          style={{ backgroundImage: `url('/puzzle-and-dots.png')` }}
        />

        {/* Structured Schema for Search Engines */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "IntelliKB AI — Enterprise Knowledge Base",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Cloud, Web, Microsoft Azure / Dynamics 365",
              description: "AI-Powered Enterprise Knowledge Base & Secure Document Intelligence built for enterprise search and citation-backed answers.",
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
          
          {/* Breadcrumb Navigation: Home -> Products -> AI -> IntelliKB */}
          <nav className="flex items-center justify-center flex-wrap gap-2 text-xs sm:text-sm font-semibold text-slate-300 mb-6 font-['Montserrat',sans-serif]">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#3482b9]" />
            <Link href="/products" className="hover:text-white transition-colors">Products</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#3482b9]" />
            <Link href="/products#ai" className="hover:text-white transition-colors">AI</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#3482b9]" />
            <span className="text-[#3482b9] font-bold">IntelliKB</span>
          </nav>

          <div className="inline-block px-5 py-2 rounded-none bg-white/10 border-l-4 border-[#f1c40f] text-xs sm:text-sm font-bold tracking-widest text-slate-100 uppercase mb-8 backdrop-blur-md shadow-sm font-['Montserrat',sans-serif]">
            MCT IT Solutions (P) Ltd.
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight max-w-4xl mx-auto mb-4 font-['Montserrat',sans-serif]">
            IntelliKB{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5ba6db] to-[#3482b9]">
              AI
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-200 font-medium max-w-3xl mx-auto mb-8 font-['Source_Sans_3',sans-serif] leading-relaxed">
            AI-Powered Enterprise Knowledge Base &amp; Secure Document Intelligence
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-8 font-['Montserrat',sans-serif]">
            <Link
              href="/contact?product=intellikb&action=demo"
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
              The AI-powered chatbot with an integrated admin panel is a comprehensive solution designed to streamline access to an organization’s knowledge base and critical resources. This innovative platform combines the power of artificial intelligence with robust administrative controls to enhance user engagement, improve productivity, and ensure secure access to sensitive information. The product addresses the need for efficient document management, user interaction, and content personalization, making it ideal for organizations of all sizes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-start max-w-6xl mx-auto">
            
            {/* Left Column: Image & Overview Paragraph */}
            <div className="space-y-6">
              
              {/* Product Image: intelikb.jpg */}
              <div className="p-6 sm:p-8 rounded-none bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
                <div className="relative w-full max-w-sm aspect-square flex items-center justify-center">
                  <Image
                    src="/intelikb.jpg"
                    alt="IntelliKB AI Solution"
                    fill
                    className="object-contain p-2"
                    sizes="(max-width: 768px) 100vw, 400px"
                    priority
                  />
                </div>
              </div>

              {/* Second Paragraph Verbatim */}
              <div className="p-6 sm:p-7 rounded-none bg-sky-50/70 border-l-4 border-[#3482b9] border-t border-r border-b border-sky-200/80 space-y-3">
                <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-normal font-['Source_Sans_3',sans-serif]">
                  The chatbot empowers users to retrieve precise information and documents based on their queries, leveraging natural language processing (NLP) capabilities for better understanding and responsiveness. It also allows users to access documents in a secure, role-based manner and provides options to interact with these documents, such as summarizing content and adjusting the tone of language to meet specific needs. The admin panel serves as the backbone of the system, providing administrators with the tools to manage users, oversee content, and ensure compliance with organizational policies.
                </p>
              </div>

            </div>

            {/* Right Column: Features of IntelliKB */}
            <div className="bg-white p-8 sm:p-10 rounded-none border border-slate-200 shadow-sm space-y-6">
              
              <div className="inline-flex items-center gap-2">
                <span className="w-6 h-1 bg-[#f1c40f]"></span>
                <h3 className="text-2xl font-black text-slate-900 font-['Montserrat',sans-serif]">
                  Features of IntelliKB:
                </h3>
              </div>

              <div className="space-y-3.5">
                {features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-3.5 p-4 rounded-none bg-[#f8fafc] border border-slate-200">
                    <div className="w-7 h-7 rounded-none bg-[#3482b9]/15 text-[#3482b9] flex items-center justify-center shrink-0 mt-0.5 font-bold">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-slate-900 text-xs sm:text-sm leading-snug font-['Montserrat',sans-serif]">
                        {feat.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal font-['Source_Sans_3',sans-serif]">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider font-['Montserrat',sans-serif]">
                  AI &amp; Knowledge Ready
                </span>
                <Link
                  href="/contact"
                  className="text-xs font-bold text-[#3482b9] hover:text-[#1f6595] uppercase tracking-wider inline-flex items-center gap-1 font-['Montserrat',sans-serif]"
                >
                  <span>Request Solution</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 2.5 EXPLORE INTELLIKB IN ACTION (Interactive Screen Walkthrough) */}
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
              Explore <span className="text-[#3482b9]">IntelliKB</span> in Action
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-['Source_Sans_3',sans-serif]">
              Browse through all working screens of IntelliKB and see how it works.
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
                  {/* Window Top Bar */}
                  <div className="flex items-center gap-1.5 px-3 py-2 bg-[#0b1b3d] border-b border-white/10">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                    <span className="ml-2 text-[10px] font-semibold text-slate-300 truncate">
                      IntelliKB — {screens[activeScreen].title}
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

              {/* Right: Active Screen Details, Capabilities, How It Works & Try Yourself */}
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

                {/* Key Capabilities */}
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

                {/* How It Works */}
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
                    onClick={() => setShowDemo((prev) => !prev)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#3482b9] hover:bg-[#0b1b3d] text-white text-xs font-extrabold uppercase tracking-wider transition-colors shadow-sm cursor-pointer font-['Montserrat',sans-serif]"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{showDemo ? "Hide Interactive Demo" : "Try Yourself →"}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive Simulated Demo Panel */}
            {showDemo && (
              <div className="mt-8 border-2 border-[#3482b9] bg-[#fbfcfd] p-4 sm:p-6 shadow-md">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200 mb-4">
                  <div className="flex items-center gap-2.5">
                    <Sparkles className="w-5 h-5 text-[#3482b9]" />
                    <div>
                      <h4 className="text-sm sm:text-base font-extrabold text-[#0b1b3d] font-['Montserrat',sans-serif]">
                        Try IntelliKB — AI Chatbot (Interactive Demo)
                      </h4>
                      <p className="text-xs text-slate-500">
                        Simulated demo with predefined enterprise responses.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowDemo(false)}
                    aria-label="Close demo"
                    className="w-8 h-8 border border-slate-300 bg-white hover:border-[#0b1b3d] text-slate-600 flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Chat Window */}
                  <div className="lg:col-span-8 flex flex-col justify-between bg-white border border-slate-200 p-4 min-h-[220px]">
                    <div className="space-y-3 max-h-60 overflow-y-auto pr-1 mb-4">
                      {demoMessages.map((msg, mIdx) => (
                        <div
                          key={mIdx}
                          className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-[85%] px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                              msg.role === "user"
                                ? "bg-[#0b1b3d] text-white font-semibold"
                                : "bg-slate-100 text-slate-800 border border-slate-200"
                            }`}
                          >
                            {msg.text}
                          </div>
                        </div>
                      ))}
                    </div>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleDemoAsk(demoInput);
                      }}
                      className="flex gap-2"
                    >
                      <input
                        type="text"
                        value={demoInput}
                        onChange={(e) => setDemoInput(e.target.value)}
                        placeholder="Ask a question about IntelliKB..."
                        className="flex-1 px-3 py-2 text-xs sm:text-sm border border-slate-300 focus:outline-none focus:border-[#3482b9]"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 bg-[#3482b9] hover:bg-[#0b1b3d] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        Send
                      </button>
                    </form>
                  </div>

                  {/* Sample Questions */}
                  <div className="lg:col-span-4 space-y-2">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#0b1b3d] mb-2 font-['Montserrat',sans-serif]">
                      Try Sample Questions
                    </div>
                    {Object.keys(sampleQa).map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => handleDemoAsk(q)}
                        className="w-full text-left px-3 py-2.5 bg-white border border-slate-200 hover:border-[#3482b9] hover:text-[#3482b9] text-xs font-semibold text-slate-700 flex items-center justify-between transition-colors cursor-pointer"
                      >
                        <span>{q}</span>
                        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. ENTERPRISE USE CASES                                        */}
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
              Where IntelliKB Delivers Real Impact
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-['Source_Sans_3',sans-serif]">
              Transform unstructured company records and manuals into secure, interactive intelligence.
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
                  <span>Enterprise Ready</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. CALL TO ACTION: REQUEST A DEMO                              */}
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
              Get Started
            </span>
            <span className="w-6 h-1 bg-[#f1c40f]"></span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight font-['Montserrat',sans-serif]">
            Ready to Unlock AI on Your Company Documents?
          </h2>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed font-['Source_Sans_3',sans-serif]">
            Schedule an interactive product walkthrough with our AI architects. See how IntelliKB connects to your repositories with zero data leakage.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4 font-['Montserrat',sans-serif]">
            <Link
              href="/contact?product=intellikb&action=demo"
              className="bg-[#3482b9] hover:bg-[#1f6595] text-white px-8 py-4 rounded-none font-bold text-xs sm:text-sm tracking-wider uppercase shadow-xl transition-all hover:-translate-y-0.5 inline-flex items-center gap-2"
            >
              <span>Request a Demo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 rounded-none font-bold text-xs sm:text-sm tracking-wider uppercase bg-white/10 hover:bg-white/20 text-white border border-white/30 transition-all hover:-translate-y-0.5"
            >
              Consult an AI Specialist
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 5. FREQUENTLY ASKED QUESTIONS                                  */}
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
              EVERYTHING YOU NEED TO KNOW ABOUT DEPLOYING INTELLIKB IN YOUR ENVIRONMENT.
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
      {/* 6. LIGHTBOX / FULLSCREEN IMAGE MODAL                          */}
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
                <h3 className="text-sm sm:text-base font-bold tracking-wide text-slate-100 font-['Montserrat',sans-serif]">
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
                className="px-4 py-1.5 bg-[#3482b9] hover:bg-[#1f6595] text-white font-bold rounded-none transition-colors text-xs uppercase tracking-wider font-['Montserrat',sans-serif]"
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
