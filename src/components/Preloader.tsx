"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function Preloader() {
  const pathname = usePathname();
  const prevPathnameRef = useRef<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let isMounted = true;
    // Initial site open: keep fast so page opens quickly
    if (prevPathnameRef.current === null || prevPathnameRef.current === pathname) {
      prevPathnameRef.current = pathname;

      if (typeof window !== "undefined" && sessionStorage.getItem("dpf_preloaded")) {
        const hideTimer = setTimeout(() => {
          if (!isMounted) return;
          setLoading(false);
          setVisible(false);
        }, 0);
        return () => {
          isMounted = false;
          clearTimeout(hideTimer);
        };
      }

      const timer = setTimeout(() => {
        if (!isMounted) return;
        setLoading(false);
        try {
          sessionStorage.setItem("dpf_preloaded", "1");
        } catch { }
      }, 120);

      const unmountTimer = setTimeout(() => {
        if (!isMounted) return;
        setVisible(false);
      }, 420);

      return () => {
        isMounted = false;
        clearTimeout(timer);
        clearTimeout(unmountTimer);
      };
    }

    prevPathnameRef.current = pathname;

    // Page-to-page navigation: show loader for ~1.4 seconds before revealing the new page
    const showTimer = setTimeout(() => {
      if (!isMounted) return;
      setVisible(true);
      setLoading(true);
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    }, 0);

    const fadeTimer = setTimeout(() => {
      if (!isMounted) return;
      setLoading(false);
    }, 1050);

    const unmountTimer = setTimeout(() => {
      if (!isMounted) return;
      setVisible(false);
    }, 1400);

    return () => {
      isMounted = false;
      clearTimeout(showTimer);
      clearTimeout(fadeTimer);
      clearTimeout(unmountTimer);
    };
  }, [pathname]);

  if (!visible) return null;

  return (
    <div
      aria-hidden={!loading}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#f8fafc] select-none transition-all duration-300 ease-out ${loading
        ? "opacity-100 pointer-events-auto"
        : "opacity-0 pointer-events-none scale-105"
        }`}
    >
      <div className="relative flex flex-col items-center">
        {/* Animated Emblem Badge */}
        <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center">
          {/* Subtle slow dashed ring */}
          <div
            className="absolute inset-0 rounded-full border-2 border-dashed border-emerald-700/25 animate-spin"
            style={{ animationDuration: "8s" }}
          />

          {/* Smooth accent spinning arc */}
          <div
            className="absolute inset-0 rounded-full border-t-2 border-r-2 border-[#EA580C] animate-spin"
            style={{ animationDuration: "1.6s" }}
          />

          {/* Central White Badge with logo.png */}
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white shadow-soft-lg flex items-center justify-center p-2.5 border border-stone-200/90 transition-transform">
            <img
              src="/images/logo.webp"
              alt="Dev Prabha Foundation"
              className="w-14 h-14 sm:w-16 sm:h-16 object-contain animate-pulse"
            />
          </div>
        </div>

        {/* Brand Text */}
        <div className="text-center mt-5 space-y-1">
          <h2 className="font-display font-black text-lg sm:text-xl text-[#071A57] tracking-wider uppercase">
            Dev Prabha Foundation
          </h2>
          <p className="text-[11px] sm:text-xs text-slate-500 font-medium tracking-widest uppercase">
            Transforming Lives • 80G Certified Trust
          </p>
        </div>

        {/* Minimal Progress Bar */}
        <div className="w-32 sm:w-40 h-1 bg-slate-200/80 rounded-full overflow-hidden mt-4 relative">
          <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#071A57] via-[#EA580C] to-[#15803D] w-full animate-pulse" />
        </div>
      </div>
    </div>
  );
}
