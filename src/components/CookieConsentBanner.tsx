"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck, X } from "lucide-react";
import { COOKIE_CONSENT_EVENT, COOKIE_CONSENT_KEY } from "./AnalyticsScripts";

export default function CookieConsentBanner() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(COOKIE_CONSENT_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible || pathname?.startsWith("/admin")) {
    return null;
  }

  const handleChoice = (choice: "accepted" | "essential") => {
    try {
      localStorage.setItem(COOKIE_CONSENT_KEY, choice);
      window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
    } catch {
      // Ignore storage failures
    }
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Cookie Consent"
      className="fixed bottom-0 left-0 right-0 z-[8000] bg-[#0b1b3d] text-white border-t-4 border-[#3482b9] shadow-2xl rounded-none"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3 max-w-3xl">
          <div className="w-9 h-9 bg-[#3482b9]/20 border border-[#3482b9] flex items-center justify-center shrink-0 rounded-none mt-0.5">
            <ShieldCheck className="w-4 h-4 text-[#7dd3fc]" />
          </div>
          <div className="space-y-1">
            <div className="text-xs font-extrabold uppercase tracking-wider text-white font-['Montserrat',sans-serif]">
              Privacy &amp; Cookie Preferences
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-['Source_Sans_3',sans-serif]">
              MCT IT Solutions uses essential cookies for security (reCAPTCHA) and optional analytics cookies (GA4 / Microsoft Clarity) to improve site performance across EU, UK, UAE, and global regions. Read our{" "}
              <Link
                href="/privacy-policy"
                className="text-[#7dd3fc] underline hover:text-white font-semibold"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto justify-end shrink-0 font-['Montserrat',sans-serif]">
          <button
            type="button"
            onClick={() => handleChoice("essential")}
            className="px-4 py-2.5 rounded-none border border-slate-500 bg-transparent hover:bg-white/10 text-slate-200 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => handleChoice("accepted")}
            className="px-5 py-2.5 rounded-none bg-[#3482b9] hover:bg-[#1f6595] border border-[#3482b9] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            Accept All Cookies
          </button>
          <button
            type="button"
            onClick={() => handleChoice("essential")}
            aria-label="Dismiss cookie notice"
            className="p-2 rounded-none text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
