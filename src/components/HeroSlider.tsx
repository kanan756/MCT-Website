"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { X } from "lucide-react";

interface SlideItem {
  id: string;
  label: string;
  desktopImg: string;
  mobileImg: string;
  alt: string;
  byMct?: boolean;
  appSource?: boolean;
  demoFile?: string;
  ctaStyle?: Record<string, string>;
}

const SLIDES: SlideItem[] = [
  {
    id: "d365-ce",
    label: "Dynamics 365 Customer Engagement",
    desktopImg: "/sliders/desktop/01-d365-ce.webp",
    mobileImg: "/sliders/mobile/01-d365-ce.webp",
    alt: "Dynamics 365 Customer Engagement — Connect every customer interaction.",
  },
  {
    id: "business-central",
    label: "Dynamics 365 Business Central",
    desktopImg: "/sliders/desktop/02-business-central.webp",
    mobileImg: "/sliders/mobile/02-business-central.webp",
    alt: "Dynamics 365 Business Central — Run your entire business, together.",
  },
  {
    id: "power-apps",
    label: "Microsoft Power Apps",
    desktopImg: "/sliders/desktop/03-power-apps.webp",
    mobileImg: "/sliders/mobile/03-power-apps.webp",
    alt: "Microsoft Power Apps — Build smarter. Move faster.",
  },
  {
    id: "taxinvoicepro",
    label: "TaxInvoicePro",
    desktopImg: "/sliders/desktop/04-taxinvoicepro.webp",
    mobileImg: "/sliders/mobile/04-taxinvoicepro.webp",
    alt: "TaxInvoicePro — Run your entire business. ERP · Billing · E-invoicing",
    byMct: true,
    demoFile: "/sliders/demos/TaxInvoicePro-Enterprise-EInvoicing.html",
    ctaStyle: {
      "--cta": "#008f85",
      "--ctafg": "#ffffff",
      "--ml": "7%",
      "--mt": "41%",
      "--mw": "46%",
      "--mh": "8%",
      "--dl": "5.5%",
      "--dt": "72%",
    },
  },
  {
    id: "intellikb",
    label: "IntelliKB",
    desktopImg: "/sliders/desktop/05-intellikb.webp",
    mobileImg: "/sliders/mobile/05-intellikb.webp",
    alt: "IntelliKB — Knowledge, on demand. AI knowledge assistant & document generation",
    byMct: true,
    demoFile: "/sliders/demos/IntelliKB-SLM-Demo.html",
    ctaStyle: {
      "--cta": "#0757ff",
      "--ctafg": "#ffffff",
      "--ml": "7%",
      "--mt": "41%",
      "--mw": "46%",
      "--mh": "8%",
      "--dl": "4.7%",
      "--dt": "66%",
    },
  },
  {
    id: "salespro",
    label: "SalesPro",
    desktopImg: "/sliders/desktop/06-salespro.webp",
    mobileImg: "/sliders/mobile/06-salespro.webp",
    alt: "SalesPro — Cleaner leads. Less typing. CleanMail Pro · FillEasy",
    byMct: true,
    appSource: true,
    demoFile: "/sliders/demos/SalesPro-Interactive-Demo.html",
    ctaStyle: {
      "--cta": "#087bbd",
      "--ctafg": "#ffffff",
      "--ml": "7%",
      "--mt": "42%",
      "--mw": "46%",
      "--mh": "8%",
      "--dl": "4.4%",
      "--dt": "77%",
    },
  },
  {
    id: "peoplearc",
    label: "PeopleArc",
    desktopImg: "/sliders/desktop/07-peoplearc.webp",
    mobileImg: "/sliders/mobile/07-peoplearc.webp",
    alt: "PeopleArc — Put your people first. Human resources management",
    byMct: true,
    demoFile: "/sliders/demos/PeopleArc-HRMS.html",
    ctaStyle: {
      "--cta": "#6732ee",
      "--ctafg": "#ffffff",
      "--ml": "7%",
      "--mt": "41%",
      "--mw": "46%",
      "--mh": "8%",
      "--dl": "5.5%",
      "--dt": "75%",
    },
  },
  {
    id: "worksphere",
    label: "WorkSphere",
    desktopImg: "/sliders/desktop/08-worksphere.webp",
    mobileImg: "/sliders/mobile/08-worksphere.webp",
    alt: "WorkSphere — Make every project count. Project & work management",
    byMct: true,
    demoFile: "/sliders/demos/WorkSphere-Interactive-Demo.html",
    ctaStyle: {
      "--cta": "#0759fa",
      "--ctafg": "#ffffff",
      "--ml": "7%",
      "--mt": "41%",
      "--mw": "46%",
      "--mh": "8%",
      "--dl": "5.5%",
      "--dt": "70%",
    },
  },
  {
    id: "brand360",
    label: "Brand 360°",
    desktopImg: "/sliders/desktop/09-brand360.webp",
    mobileImg: "/sliders/mobile/09-brand360.webp",
    alt: "Brand 360° — Every channel. One view. Ecommerce command center",
    byMct: true,
    demoFile: "/sliders/demos/Brand360-Command-Center.html",
    ctaStyle: {
      "--cta": "#1760d5",
      "--ctafg": "#ffffff",
      "--ml": "7%",
      "--mt": "41%",
      "--mw": "46%",
      "--mh": "8%",
      "--dl": "4.2%",
      "--dt": "65%",
    },
  },
  {
    id: "cartlume",
    label: "CartLume",
    desktopImg: "/sliders/desktop/10-cartlume.webp",
    mobileImg: "/sliders/mobile/10-cartlume.webp",
    alt: "CartLume — Launch your store. Your way. Lightweight ecommerce platform",
    byMct: true,
    demoFile: "/sliders/demos/CartLume-Interactive-Demo.html",
    ctaStyle: {
      "--cta": "#ff6508",
      "--ctafg": "#ffffff",
      "--ml": "7%",
      "--mt": "41%",
      "--mw": "46%",
      "--mh": "8%",
      "--dl": "6.1%",
      "--dt": "69%",
    },
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [activeDemo, setActiveDemo] = useState<{ label: string; src: string } | null>(null);
  const [liveText, setLiveText] = useState("");
  const touchStartX = useRef<number | null>(null);
  const wasPausedBeforeDemo = useRef(false);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPaused(true);
    }
  }, []);

  const selectSlide = useCallback((n: number, announce = true) => {
    const nextIdx = (n + SLIDES.length) % SLIDES.length;
    setIndex(nextIdx);
    if (announce) {
      setLiveText(`Slide ${nextIdx + 1} of ${SLIDES.length}: ${SLIDES[nextIdx].label}`);
    }
  }, []);

  useEffect(() => {
    if (paused || activeDemo) return;
    const timer = setInterval(() => {
      if (!document.hidden) {
        setIndex((prev) => (prev + 1) % SLIDES.length);
      }
    }, 7000);
    return () => clearInterval(timer);
  }, [paused, activeDemo]);

  const openDemo = (slide: SlideItem) => {
    if (!slide.demoFile) return;
    wasPausedBeforeDemo.current = paused;
    setPaused(true);
    setActiveDemo({ label: slide.label, src: slide.demoFile });
  };

  const closeDemo = () => {
    setActiveDemo(null);
    setPaused(wasPausedBeforeDemo.current);
  };

  return (
    <section
      className="mct-slider"
      aria-label="MCT IT Solutions services and products"
      aria-roledescription="carousel"
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).tagName === "SELECT") return;
        if (e.key === "ArrowRight") {
          e.preventDefault();
          selectSlide(index + 1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          selectSlide(index - 1);
        }
      }}
    >
      <style jsx>{`
        .mct-slider {
          --brandbar-h: 62px;
          position: relative;
          width: 100%;
          max-width: 100%;
          margin: 0 auto;
          background: #f4f7fb;
          color: #101d32;
        }
        .mct-stage {
          position: relative;
          overflow: hidden;
          padding-bottom: var(--brandbar-h);
        }
        .mct-stage::before {
          content: "";
          display: block;
          aspect-ratio: 12 / 5;
        }
        .mct-slide {
          position: absolute;
          inset: 0;
          visibility: hidden;
          opacity: 0;
          pointer-events: none;
          transform: translateX(10px);
          transition: opacity 0.45s ease, transform 0.45s ease;
          isolation: isolate;
        }
        .mct-slide.active {
          visibility: visible;
          opacity: 1;
          pointer-events: auto;
          transform: none;
        }
        .mct-artwork {
          height: calc(100% - var(--brandbar-h));
          width: 100%;
          position: relative;
          overflow: hidden;
        }
        .mct-artwork picture,
        .mct-artwork picture img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .mct-ms-banner-logo {
          position: absolute;
          left: 18%;
          top: 14%;
          transform: translateX(-50%);
          height: clamp(24px, 2.8vw, 44px);
          width: auto;
          object-fit: contain;
          pointer-events: none;
          z-index: 2;
        }
        @media (max-width: 700px) {
          .mct-ms-banner-logo {
            left: 50%;
            top: 5.5%;
            height: clamp(20px, 5.5vw, 30px);
          }
        }
        .mct-brand360-phone {
          position: absolute;
          right: 2.5%;
          bottom: 4%;
          height: 64%;
          width: auto;
          object-fit: contain;
          filter: drop-shadow(0 12px 24px rgba(11, 27, 61, 0.22));
          pointer-events: none;
          z-index: 2;
        }
        @media (max-width: 700px) {
          .mct-brand360-phone {
            right: 4%;
            bottom: 3%;
            height: 34%;
          }
        }
        .mct-try {
          position: absolute;
          left: var(--dl, 5.5%);
          top: var(--dt, 72%);
          transform: translateY(-50%);
          background: var(--cta);
          color: var(--ctafg);
          border: 0;
          border-radius: 0;
          padding: 0.75em 1.4em;
          line-height: 1.05;
          white-space: nowrap;
          font-family: "Montserrat", sans-serif;
          font-size: clamp(14px, 1.4vw, 24px);
          font-weight: 800;
          letter-spacing: 0.03em;
          box-shadow: 0 5px 15px rgba(11, 27, 61, 0.2);
          transition: filter 0.2s ease, box-shadow 0.2s ease;
          min-height: 44px;
          cursor: pointer;
        }
        .mct-try:hover {
          filter: brightness(1.06);
          box-shadow: 0 7px 20px rgba(20, 44, 84, 0.25);
        }
        .mct-try span {
          margin-left: 0.65em;
        }
        .mct-brandbar {
          height: var(--brandbar-h);
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 10px clamp(20px, 5.1vw, 98px);
          border-top: 1px solid #e2e8f0;
        }
        .mct-by-mct {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 14px;
          border-radius: 0;
          background: #f8fafc;
          border: 1px solid #cbd5e1;
          border-left: 3px solid #f1c40f;
          color: #0b1b3d;
          white-space: nowrap;
          font-family: "Montserrat", sans-serif;
          font-size: 12px;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          font-weight: 700;
        }
        .mct-by-mct strong {
          font-size: 13px;
          font-weight: 900;
          letter-spacing: 0.02em;
          color: #3482b9;
        }
        .mct-ms-partner {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #263c53;
          font-size: 15px;
          font-weight: 600;
          white-space: nowrap;
        }
        .mct-ms-mark {
          display: grid;
          grid-template-columns: repeat(2, 9px);
          grid-template-rows: repeat(2, 9px);
          gap: 2px;
          flex: none;
        }
        .mct-ms-mark i:nth-child(1) { background: #f25022; }
        .mct-ms-mark i:nth-child(2) { background: #7fba00; }
        .mct-ms-mark i:nth-child(3) { background: #00a4ef; }
        .mct-ms-mark i:nth-child(4) { background: #ffb900; }
        .mct-ms-partner small {
          display: block;
          font-weight: 500;
          font-size: 10px;
          color: #6b7d94;
          margin-top: 2px;
        }
        .mct-brand-spacer {
          flex: 1;
        }
        .mct-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          padding: 12px clamp(15px, 4vw, 65px);
          background: #fbfcfd;
          border-top: 1px solid #e2e8f0;
        }
        .mct-dots {
          display: flex;
          align-items: center;
          gap: 5px;
          flex-wrap: nowrap;
        }
        .mct-dot {
          border: 0;
          background: #b8cadf;
          width: 25px;
          height: 7px;
          cursor: pointer;
          border-radius: 20px;
          padding: 0;
          min-width: 8px;
          transition: width 0.2s ease, background 0.2s ease;
        }
        .mct-dot.active {
          background: #1471e8;
          width: 38px;
          box-shadow: 0 0 13px rgba(65, 159, 255, 0.44);
        }
        .mct-controls {
          display: flex;
          gap: 8px;
          align-items: center;
        }
        .mct-control {
          display: grid;
          place-items: center;
          width: 40px;
          height: 40px;
          color: #0b1b3d;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          border-radius: 0;
          font-size: 20px;
          padding: 0;
          cursor: pointer;
          transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
        }
        .mct-control:hover {
          background: #0b1b3d;
          color: #ffffff;
          border-color: #0b1b3d;
        }
        .mct-control.pause {
          font-size: 14px;
        }
        .mct-menu {
          color: #163955;
          background: #fff;
          border: 1px solid #b8cadf;
          border-radius: 8px;
          padding: 10px 12px;
          max-width: 100%;
          font-size: 13px;
          font-weight: 600;
          min-width: 0;
        }
        @media (max-width: 700px) {
          .mct-slider {
            --brandbar-h: 55px;
          }
          .mct-stage::before {
            aspect-ratio: 4 / 5;
          }
          .mct-ms-banner-logo {
          position: absolute;
          left: 18%;
          top: 14%;
          transform: translateX(-50%);
          height: clamp(24px, 2.8vw, 44px);
          width: auto;
          object-fit: contain;
          pointer-events: none;
          z-index: 2;
        }
        @media (max-width: 700px) {
          .mct-ms-banner-logo {
            left: 50%;
            top: 5.5%;
            height: clamp(20px, 5.5vw, 30px);
          }
        }
        .mct-brand360-phone {
          position: absolute;
          right: 2.5%;
          bottom: 4%;
          height: 64%;
          width: auto;
          object-fit: contain;
          filter: drop-shadow(0 12px 24px rgba(11, 27, 61, 0.22));
          pointer-events: none;
          z-index: 2;
        }
        @media (max-width: 700px) {
          .mct-brand360-phone {
            right: 4%;
            bottom: 3%;
            height: 34%;
          }
        }
        .mct-try {
            left: var(--ml);
            top: var(--mt);
            width: var(--mw);
            height: var(--mh);
            transform: none;
            border-radius: clamp(6px, 1.5vw, 12px);
            font-size: clamp(12px, 3.8vw, 23px);
            padding: 0;
            min-height: 42px;
          }
          .mct-try span {
            margin-left: 0.3em;
          }
          .mct-brandbar {
            padding: 8px 14px;
            gap: 8px;
          }
          .mct-by-mct {
            padding: 6px 10px;
            font-size: 11px;
          }
          .mct-by-mct strong {
            font-size: 16px;
          }
          .mct-ms-partner {
            font-size: 12px;
            gap: 6px;
          }
          .mct-ms-mark {
            grid-template-columns: repeat(2, 8px);
            grid-template-rows: repeat(2, 8px);
          }
          .mct-ms-partner small {
            font-size: 9px;
          }
          .mct-nav {
            flex-wrap: wrap;
            padding: 11px 13px 14px;
            gap: 10px;
          }
          .mct-nav .mct-dots {
            order: 3;
            justify-content: center;
            width: 100%;
          }
          .mct-dot {
            width: 12px;
          }
          .mct-dot.active {
            width: 25px;
          }
          .mct-menu {
            flex: 1;
            min-width: 0;
            max-width: calc(100% - 140px);
          }
          .mct-controls {
            margin: 0 auto;
          }
          .mct-control {
            width: 40px;
            height: 40px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .mct-slide {
            transition: none;
          }
        }
      `}</style>

      <div
        className="mct-stage"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(dx) > 50) {
            selectSlide(index + (dx < 0 ? 1 : -1));
          }
        }}
      >
        {SLIDES.map((slide, idx) => {
          const isActive = idx === index;
          return (
            <article
              key={slide.id}
              className={`mct-slide ${isActive ? "active" : ""}`}
              aria-label={slide.label}
              aria-hidden={!isActive}
              style={slide.ctaStyle as React.CSSProperties | undefined}
            >
              <div className="mct-artwork">
                <picture>
                  <source media="(max-width:700px)" srcSet={slide.mobileImg} />
                  <img
                    src={slide.desktopImg}
                    alt={slide.alt}
                    loading={idx === 0 ? "eager" : "lazy"}
                    fetchPriority={idx === 0 ? "high" : "auto"}
                  />
                </picture>
                {!slide.byMct && (
                  <img
                    src="/sliders/logos/microsoft-logo.png"
                    alt="Microsoft"
                    className="mct-ms-banner-logo"
                  />
                )}
                {slide.id === "brand360" && (
                  <img
                    src="/sliders/brand360-mobile-mockup.png"
                    alt="Brand 360° Mobile App"
                    className="mct-brand360-phone"
                  />
                )}
                {slide.demoFile && (
                  <button
                    type="button"
                    className="mct-try"
                    onClick={() => openDemo(slide)}
                  >
                    Try yourself <span aria-hidden="true">↗</span>
                  </button>
                )}
              </div>
              <div className="mct-brandbar" aria-label="Company and partner branding" style={{ justifyContent: "center", gap: "16px" }}>
                {slide.byMct ? (
                  <>
                    <span className="mct-by-mct" aria-label={`${slide.label} by MCT`}>
                      {slide.label} · by <strong>MCT</strong>
                    </span>
                    {slide.appSource && (
                      <img
                        src="/appsource logo.png"
                        alt="Microsoft AppSource"
                        className="h-7 sm:h-8 w-auto object-contain"
                      />
                    )}
                  </>
                ) : (
                  <span className="mct-ms-partner" aria-label="MCT IT Solutions, Microsoft Partner">
                    <span className="mct-ms-mark" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                    <span>
                      Microsoft Partner
                      <small>MCT IT Solutions</small>
                    </span>
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <div className="mct-nav" style={{ justifyContent: "center" }}>
        {/* Commented out per request: slider dashes/dots
        <div className="mct-dots" aria-label="Choose slider">
          {SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              className={`mct-dot ${idx === index ? "active" : ""}`}
              aria-label={slide.label}
              aria-current={idx === index ? "true" : undefined}
              onClick={() => selectSlide(idx)}
            />
          ))}
        </div>
        */}

        {/* Commented out per request: slider dropdown
        <select
          className="mct-menu"
          aria-label="Select slider"
          value={index}
          onChange={(e) => selectSlide(Number(e.target.value))}
        >
          {SLIDES.map((slide, idx) => (
            <option key={slide.id} value={idx}>
              {slide.label}
            </option>
          ))}
        </select>
        */}

        <div className="mct-controls">
          <button
            type="button"
            className="mct-control"
            aria-label="Previous slide"
            onClick={() => selectSlide(index - 1)}
          >
            ‹
          </button>
          <button
            type="button"
            className="mct-control pause"
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? "▶" : "Ⅱ"}
          </button>
          <button
            type="button"
            className="mct-control"
            aria-label="Next slide"
            onClick={() => selectSlide(index + 1)}
          >
            ›
          </button>
        </div>
      </div>

      <div className="sr-only" aria-live="polite">
        {liveText}
      </div>

      {activeDemo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#020611]/85 backdrop-blur-sm p-0 sm:p-4">
          <div className="relative w-full max-w-[1400px] h-[100dvh] sm:h-[94dvh] bg-[#071226] sm:border sm:border-[#5e84be] sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden">
            <div className="flex items-center justify-between gap-2 px-4 py-3 bg-[#112a49] text-white min-h-[52px] shrink-0">
              <strong className="text-sm sm:text-base font-bold truncate">
                {activeDemo.label} — Interactive demo
              </strong>
              <button
                type="button"
                onClick={closeDemo}
                className="inline-flex items-center gap-1.5 bg-[#294769] hover:bg-[#355a85] text-white border border-[#7594bd] rounded-md px-3 py-1.5 text-xs font-extrabold cursor-pointer"
              >
                <span>Close</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <iframe
              src={activeDemo.src}
              title={`${activeDemo.label} interactive demo`}
              sandbox="allow-scripts allow-downloads allow-forms allow-popups"
              className="w-full flex-1 border-0 bg-white min-h-0"
            />
          </div>
        </div>
      )}
    </section>
  );
}
