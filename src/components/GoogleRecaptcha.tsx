"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    grecaptcha?: {
      ready?: (cb: () => void) => void;
      render: (
        container: HTMLElement,
        parameters: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback": () => void;
          "error-callback": () => void;
          theme?: "light" | "dark";
          size?: "normal" | "compact";
        }
      ) => number;
      reset: (widgetId?: number) => void;
    };
    __mctRecaptchaOnLoad?: () => void;
  }
}

const recaptchaLoadListeners = new Set<() => void>();

function ensureRecaptchaScript(onReady: () => void) {
  if (typeof window === "undefined") return;

  if (window.grecaptcha?.render) {
    onReady();
    return;
  }

  if (window.grecaptcha?.ready) {
    window.grecaptcha.ready(onReady);
    return;
  }

  recaptchaLoadListeners.add(onReady);

  window.__mctRecaptchaOnLoad = () => {
    recaptchaLoadListeners.forEach((cb) => cb());
    recaptchaLoadListeners.clear();
  };

  const existingScript = document.querySelector<HTMLScriptElement>(
    'script[src*="google.com/recaptcha/api.js"]'
  );
  if (!existingScript) {
    const script = document.createElement("script");
    script.src =
      "https://www.google.com/recaptcha/api.js?onload=__mctRecaptchaOnLoad&render=explicit";
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
  }
}

interface GoogleRecaptchaProps {
  onVerify: (token: string) => void;
  onExpire?: () => void;
  onError?: () => void;
  theme?: "light" | "dark";
  size?: "normal" | "compact";
  resetTrigger?: number;
  fallbackChecked?: boolean;
  onFallbackChange?: (checked: boolean) => void;
  className?: string;
}

/**
 * Shared Google reCAPTCHA v2 widget supporting multiple independent instances on the same page
 * (e.g. /contact form and Footer quick inquiry form) with a local-dev fallback when unset.
 */
export default function GoogleRecaptcha({
  onVerify,
  onExpire,
  onError,
  theme = "light",
  size = "normal",
  resetTrigger = 0,
  fallbackChecked = false,
  onFallbackChange,
  className = "",
}: GoogleRecaptchaProps) {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "";
  const containerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<number | null>(null);

  const callbacksRef = useRef({ onVerify, onExpire, onError });
  callbacksRef.current = { onVerify, onExpire, onError };

  useEffect(() => {
    if (!siteKey) {
      widgetIdRef.current = null;
      return;
    }

    let cancelled = false;

    const renderWidget = () => {
      if (
        cancelled ||
        !containerRef.current ||
        !window.grecaptcha?.render ||
        widgetIdRef.current !== null
      ) {
        return;
      }
      containerRef.current.innerHTML = "";
      widgetIdRef.current = window.grecaptcha.render(containerRef.current, {
        sitekey: siteKey,
        theme,
        size,
        callback: (token: string) => callbacksRef.current.onVerify(token),
        "expired-callback": () => callbacksRef.current.onExpire?.(),
        "error-callback": () => callbacksRef.current.onError?.(),
      });
    };

    ensureRecaptchaScript(renderWidget);

    return () => {
      cancelled = true;
      recaptchaLoadListeners.delete(renderWidget);
      widgetIdRef.current = null;
    };
  }, [siteKey, theme, size]);

  useEffect(() => {
    if (resetTrigger > 0 && widgetIdRef.current !== null) {
      window.grecaptcha?.reset(widgetIdRef.current);
    }
  }, [resetTrigger]);

  if (!siteKey) {
    return (
      <div
        className={`w-full max-w-[304px] border rounded-none shadow-sm p-3 flex items-center justify-between select-none ${
          theme === "dark"
            ? "bg-[#131927] border-slate-700 text-slate-200"
            : "bg-[#f9f9f9] border-[#d3d3d3] text-[#222222]"
        } ${className}`}
      >
        <label className="flex items-center gap-3 cursor-pointer flex-grow">
          <input
            type="checkbox"
            checked={fallbackChecked}
            onChange={(e) => onFallbackChange?.(e.target.checked)}
            className="w-5 h-5 rounded-none border-2 border-[#c1c1c1] bg-white checked:bg-[#3482b9] checked:border-[#3482b9] focus:ring-0 cursor-pointer"
          />
          <span className="text-[13px] font-normal font-sans">
            I&apos;m not a robot
          </span>
        </label>
        <span className="text-[9px] opacity-70 font-sans pl-2">reCAPTCHA</span>
      </div>
    );
  }

  return (
    <div className={`min-h-[78px] w-full overflow-hidden ${className}`}>
      <div
        ref={containerRef}
        className="origin-top-left scale-[0.88] min-[390px]:scale-100"
      />
    </div>
  );
}
