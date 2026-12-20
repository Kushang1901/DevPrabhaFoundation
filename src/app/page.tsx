"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  MapPin,
  Heart,
  Stethoscope,
  Users,
  BedDouble,
  Leaf,
  BookOpen,
  GraduationCap,
  HeartPulse,
  Eye,
  Building2,
  HeartHandshake,
  ShieldCheck,
  Scissors,
  Sprout,
  TrendingUp,
  Handshake,
  Plus,
  History,
  CheckCircle2,
  X,
  Maximize2,
} from "lucide-react";

// Components
import QuoteSlider from "@/components/QuoteSlider";
import AnimatedCounter from "@/components/AnimatedCounter";
import PeaceBackground from "@/components/PeaceBackground";

// Data
import {
  PROJECTS,
  WORKING_AREAS,
  GALLERY_IMAGES,
  FOUNDERS,
  BANK_DETAILS,
  VISION_MISSION,
  CORE_VALUES,
  BENEFICIARY_STORIES,
  NEWS_UPDATES,
  IMPACT_COUNTERS,
} from "@/data";
import { getIconWidget } from "@/utils/getIconWidget";

export default function HomePage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxDir, setLightboxDir] = useState<1 | -1>(1);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const heroSlides = [
    {
      image: "/images/slider1.webp",
      alt: "Dev Prabha Foundation Rural Education & Student Retention",
    },
    {
      image: "/images/slider3.webp",
      alt: "Women Skilling and Self-Help Group Livelihood Program",
    },
    {
      image: "/images/slider4.webp",
      alt: "Dev Prabha Foundation Community Outreach & Social Welfare",
    },
    {
      image: "/images/slider5.webp",
      alt: "DevPrabha Memorial 200-Bed Hospital & Rural Empowerment",
    },
  ];

  // Keyboard navigation & scroll lock for full-screen image popup
  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxDir(1);
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % heroSlides.length));
      } else if (e.key === "ArrowLeft") {
        setLightboxDir(-1);
        setLightboxIndex((prev) =>
          prev === null ? null : prev === 0 ? heroSlides.length - 1 : prev - 1
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, heroSlides.length]);

  const openLightbox = (idx: number) => {
    setLightboxDir(1);
    setLightboxIndex(idx);
  };

  const nextLightbox = () => {
    setLightboxDir(1);
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % heroSlides.length));
  };

  const prevLightbox = () => {
    setLightboxDir(-1);
    setLightboxIndex((prev) =>
      prev === null ? null : prev === 0 ? heroSlides.length - 1 : prev - 1
    );
  };

  return (
    <div id="home-page-container" className="space-y-14 sm:space-y-20 bg-[#f8fafc]">
      {/* ========================================================
          1. CORPORATE HERO SECTION (DEAD-CENTERED ON EVERY SCREEN)
      ======================================================== */}
      <section className="relative w-full overflow-hidden bg-[#eaf4ff] py-12 sm:py-16 lg:py-12 min-h-[calc(100dvh-96px)] flex items-center justify-center">
        {/* Scenic Sunrise, Rural Fields, Animated Peace Doves & Bottom Wave */}
        <PeaceBackground />

        <div className="relative z-10 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center gap-4 sm:gap-5 xl:gap-6">
            {/* Trust Pill (Crisp Single-Line on Mobile & Desktop) */}
            <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-white border border-slate-200/90 shadow-2xs rounded-full px-3 sm:px-3.5 py-1.5 max-w-full overflow-hidden">
              <ShieldCheck size={13} className="text-[#26966A] shrink-0 sm:w-[14px] sm:h-[14px]" />
              <span className="text-[9px] min-[375px]:text-[9.5px] sm:text-[11px] font-bold uppercase tracking-[0.05em] sm:tracking-[0.12em] text-[#123B60] whitespace-nowrap">
                80G &amp; 12A Public Trust
              </span>
              <span className="text-slate-300 text-[10px] sm:text-xs shrink-0">|</span>
              <span className="text-[9px] min-[375px]:text-[9.5px] sm:text-[11px] font-extrabold uppercase tracking-[0.05em] sm:tracking-[0.12em] text-[#D5A64A] whitespace-nowrap">
                Empowering to Transform
              </span>
            </div>

          {/* Main Headline (Editorial Serif Display Font — 2 balanced wide lines) */}
          <div className="space-y-2.5 w-full">
            <h1 className="font-hero font-bold text-[28px] sm:text-4xl lg:text-[42px] xl:text-[48px] text-[#123B60] tracking-tight leading-[1.18]">
              Together, Building a{" "}
              <span className="text-[#26966A] italic">Healthier,</span>
              <br className="hidden sm:block" />{" "}
              <span className="text-[#26966A] italic">Educated</span> &amp; Empowered Society
            </h1>

              {/* Tri-Color Corporate Bar (Navy • Gold • Green) */}
              <div className="flex items-center justify-center space-x-1.5 pt-0.5">
                <span className="w-11 h-1 bg-[#123B60] rounded-full" />
                <span className="w-8 h-1 bg-[#D5A64A] rounded-full" />
                <span className="w-6 h-1 bg-[#26966A] rounded-full" />
              </div>
            </div>

            {/* Description (Verified Official Facts) */}
            <p className="text-slate-700 text-xs sm:text-sm xl:text-[15px] leading-relaxed max-w-2xl mx-auto">
              Headquartered in Bangra, Sugauli, East Champaran, Bihar,{" "}
              <strong className="text-[#123B60]">Dev Prabha Foundation</strong>{" "}
              (Reg. No. 2034/2017) advances rural development through its{" "}
              <strong className="text-[#26966A]">H.E.L.P.</strong> framework,
              Sanjeevani Free Medical Camps, and the{" "}
              <strong className="text-[#123B60]">
                200-bed DevPrabha Memorial Hospital
              </strong>
              .
            </p>

            {/* 4 H.E.L.P. Focus Cards (Official Pillar Names & Brand Icon Colors) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 xl:gap-3 pt-0.5 w-full max-w-2xl mx-auto">
              {[
                {
                  href: "/activities",
                  label: "Healthcare",
                  Icon: HeartPulse,
                  barClass: "bg-[#2e7d32]",
                  fillClass: "bg-gradient-to-t from-[#1b5e20] via-[#2e7d32] to-[#43a047]",
                  badgeClass: "bg-gradient-to-br from-[#43a047] to-[#1b5e20]",
                  hoverIconClass: "group-hover:text-[#2e7d32]",
                  hoverBorderClass: "hover:border-[#2e7d32]",
                },
                {
                  href: "/activities",
                  label: "Education",
                  Icon: BookOpen,
                  barClass: "bg-[#1d4ed8]",
                  fillClass: "bg-gradient-to-t from-[#1e3a8a] via-[#1d4ed8] to-[#2563eb]",
                  badgeClass: "bg-gradient-to-br from-[#2563eb] to-[#1e3a8a]",
                  hoverIconClass: "group-hover:text-[#1d4ed8]",
                  hoverBorderClass: "hover:border-[#1d4ed8]",
                },
                {
                  href: "/activities",
                  label: "Livelihood",
                  Icon: TrendingUp,
                  barClass: "bg-[#ea580c]",
                  fillClass: "bg-gradient-to-t from-[#c2410c] via-[#ea580c] to-[#f59e0b]",
                  badgeClass: "bg-gradient-to-br from-[#f59e0b] via-[#ea580c] to-[#c2410c]",
                  hoverIconClass: "group-hover:text-[#ea580c]",
                  hoverBorderClass: "hover:border-[#ea580c]",
                },
                {
                  href: "/join",
                  label: "inPartnership",
                  Icon: Handshake,
                  barClass: "bg-[#6b21a8]",
                  fillClass: "bg-gradient-to-t from-[#4c1d95] via-[#6b21a8] to-[#7e22ce]",
                  badgeClass: "bg-gradient-to-br from-[#7e22ce] to-[#4c1d95]",
                  hoverIconClass: "group-hover:text-[#6b21a8]",
                  hoverBorderClass: "hover:border-[#6b21a8]",
                },
              ].map(({ href, label, Icon, barClass, fillClass, badgeClass, hoverIconClass, hoverBorderClass }) => (
                <Link
                  key={label}
                  href={href}
                  className={`relative overflow-hidden bg-white/95 rounded-2xl p-3.5 border border-slate-200/80 ${hoverBorderClass} shadow-soft hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col items-center text-center gap-2 group`}
                >
                  {/* Resting colored bottom bar */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 bottom-0 h-[3px] ${barClass}`}
                  />
                  {/* Rising full-card color curtain on hover */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 ${fillClass} translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`}
                  />
                  {/* Icon circle: smoothly cross-fades from brand gradient -> white */}
                  <div
                    className={`relative z-10 w-10 h-10 rounded-full ${badgeClass} shadow-sm flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />
                    <Icon
                      size={19}
                      className={`relative z-10 text-white ${hoverIconClass} transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`}
                    />
                  </div>
                  <span className="relative z-10 font-display font-bold text-xs text-[#123B60] group-hover:text-white transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                    {label}
                  </span>
                </Link>
              ))}
            </div>

            {/* 2 Corporate CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-0.5 w-full sm:w-auto">
              <Link
                href="/donate"
                className="inline-flex items-center justify-center space-x-2 bg-[#071A57] hover:bg-[#0a2472] text-white font-bold px-6 py-3 rounded-full shadow-soft-lg transition-all hover:scale-[1.02] active:scale-95 text-xs sm:text-[13px] tracking-wide"
              >
                <Heart size={14} className="fill-white shrink-0" />
                <span>Support Our Mission</span>
              </Link>

              <Link
                href="/activities"
                className="inline-flex items-center justify-center space-x-2 bg-white hover:bg-blue-50 text-[#071A57] border-2 border-[#071A57] font-bold px-6 py-2.5 rounded-full shadow-soft transition-all hover:scale-[1.02] active:scale-95 text-xs sm:text-[13px] tracking-wide"
              >
                <span>Explore Our Work</span>
                <ArrowRight size={14} className="shrink-0" />
              </Link>
            </div>
        </div>

        {/* Bottom Subtle Corporate Blue Wave */}
        <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none leading-none">
          <svg
            viewBox="0 0 1440 56"
            preserveAspectRatio="none"
            className="w-full h-6 sm:h-9 lg:h-10 block"
          >
            <path
              d="M0,48 C480,56 960,12 1440,28 L1440,56 L0,56 Z"
              fill="#168BDE"
              fillOpacity="0.18"
            />
            <path
              d="M960,56 C1160,36 1320,16 1440,12 L1440,56 Z"
              fill="#168BDE"
            />
          </svg>
        </div>
      </section>

      {/* ========================================================
          1B. OPENING STATEMENT & FOUNDATION INTRODUCTION
      ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Compact Featured 4-Image 2×2 Matrix (fits comfortably on any screen) */}
       
       
        {/* Foundation Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#071A57] rounded-3xl p-6 sm:p-10 border border-[#0a2472] shadow-soft-lg">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-[11px] font-mono uppercase tracking-widest text-orange-400 font-bold">
              Foundation Introduction
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
              Dev Prabha Foundation — Serving Rural India Since 2010
            </h2>
            <p className="text-blue-100 text-sm leading-relaxed">
              Dev Prabha Foundation is a Registered Non-Government Public Charitable Trust (Reg. No. 2034/2017, 12A &amp; 80G Certified, NITI Aayog Darpan: BR/2018/0207803) headquartered in Sugauli, East Champaran, Bihar. Guided by our <strong className="text-white">H.E.L.P.</strong> framework—<strong className="text-orange-300">Healthcare, Education, Livelihood, and inPartnership</strong>—we work directly with rural families to build self-reliant communities.
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-orange-300 hover:text-white transition-colors"
              >
                <span>Read Our History, Vision &amp; Values</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <div className="bg-white rounded-2xl p-4 border border-white/20 shadow-soft">
              <span className="font-display font-black text-2xl text-[#071A57] block">2010</span>
              <span className="text-xs text-slate-600">Journey Started in Rural Bihar</span>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-white/20 shadow-soft">
              <span className="font-display font-black text-2xl text-[#EA580C] block">107+</span>
              <span className="text-xs text-slate-600">Health Development Camps</span>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-white/20 shadow-soft">
              <span className="font-display font-black text-2xl text-[#15803D] block">207+</span>
              <span className="text-xs text-slate-600">Children Educated &amp; Supported</span>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-white/20 shadow-soft">
              <span className="font-display font-black text-2xl text-[#071A57] block">200-Bed</span>
              <span className="text-xs text-slate-600">Proposed Charitable Hospital</span>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. HISTORY, FOUNDING PRINCIPLES, VISION, MISSION & OBJECTIVES
      ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="inline-block text-[11px] font-mono uppercase tracking-widest text-[#EA580C] font-bold bg-orange-50 border border-orange-200 px-3.5 py-1 rounded-full">
            Corporate Governance &amp; Charter
          </span>
          <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-[#071A57] tracking-tight">
            History, Founding Principles, Vision, Mission &amp; Objectives
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            Built on grassroots service since 2010, our foundation stands for inclusive healthcare, quality education, and dignified rural self-reliance.
          </p>
        </div>

        {/* History & Founding Principles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* History Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/80 shadow-soft flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-11 h-11 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center text-[#EA580C]">
                  <History size={22} />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#EA580C] font-bold block">
                    Since 2010
                  </span>
                  <h3 className="font-display font-bold text-xl text-[#071A57]">
                    Our History
                  </h3>
                </div>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                Started in <strong className="text-[#071A57]">2010</strong> in East Champaran, Bihar, Dev Prabha Foundation began as a grassroots community effort addressing preventive healthcare and foundational education.
              </p>
              <p className="text-slate-600 text-sm leading-relaxed">
                Formalized as a Public Charitable Trust in <strong className="text-[#071A57]">2017</strong> (Reg. No. 2034/2017) with Section 12A, 80G, and NITI Aayog Darpan recognition, DPF has grown into a multi-pillar movement spanning medical camps, village study centers, women&apos;s self-help groups, environmental drives, and the 200-bed DevPrabha Memorial Hospital in Sugauli.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#15803D]">
              <span>12A &amp; 80G Certified Public Trust</span>
              <ShieldCheck size={16} />
            </div>
          </div>

          {/* Founding Principles Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/80 shadow-soft space-y-5">
            <div className="flex items-center space-x-3">
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#15803D]">
                <ShieldCheck size={22} />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#15803D] font-bold block">
                  Core Philosophy
                </span>
                <h3 className="font-display font-bold text-xl text-[#071A57]">
                  Founding Principles
                </h3>
              </div>
            </div>
            <p className="text-slate-700 text-sm leading-relaxed font-medium">
              Our founders firmly believe that individuals are the vital building blocks of society and the nation at large—lasting progress is only possible when every person is healthy, educated, and self-reliant.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              {CORE_VALUES.map((val, idx) => (
                <div
                  key={val.id}
                  className="rounded-2xl p-4 bg-[#f8fafc] border border-slate-200/80 space-y-1.5"
                >
                  <div className="flex items-center space-x-2">
                    <CheckCircle2
                      size={15}
                      className={idx % 2 === 0 ? "text-[#EA580C] shrink-0" : "text-[#15803D] shrink-0"}
                    />
                    <h4 className="font-display font-bold text-sm text-[#071A57]">
                      {val.title}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Vision Statement (Blue #123B60), Mission Statement (Green #26966A), and All 7 Objectives */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Vision Statement — Blue Background (#123B60) → Smooth White Curtain on Hover */}
          <div className="group relative overflow-hidden lg:col-span-4 bg-[#123B60] text-white rounded-3xl p-8 shadow-soft-lg flex flex-col justify-between hover:-translate-y-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] border border-[#0c2944] hover:border-[#123B60]/40">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
            <div className="relative z-10">
              <div className="relative w-12 h-12 bg-white/10 group-hover:bg-[#123B60] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-105 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                {getIconWidget("Eye", "text-[#D5A64A] group-hover:text-white transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]", 24)}
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#D5A64A] group-hover:text-[#b88b32] font-bold block mb-1 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                Vision Statement
              </span>
              <h3 className="font-display font-bold text-xl tracking-tight mb-3 text-white group-hover:text-[#123B60] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                {VISION_MISSION.vision.title}
              </h3>
              <p className="text-blue-100 group-hover:text-slate-600 text-sm leading-relaxed transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                &ldquo;{VISION_MISSION.vision.description}&rdquo;
              </p>
            </div>
          </div>

          {/* Mission Statement — Foundation Green (#26966A) → Smooth White Curtain on Hover */}
          <div className="group relative overflow-hidden lg:col-span-4 bg-[#26966A] text-white rounded-3xl p-8 shadow-soft-lg flex flex-col justify-between hover:-translate-y-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] border border-[#1d7a55] hover:border-[#26966A]/50">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
            <div className="relative z-10">
              <div className="relative w-12 h-12 bg-white/15 group-hover:bg-[#26966A] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-105 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                {getIconWidget("Compass", "text-white transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]", 24)}
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-100 group-hover:text-[#1d7a55] font-bold block mb-1 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                Mission Statement
              </span>
              <h3 className="font-display font-bold text-xl tracking-tight mb-3 text-white group-hover:text-[#26966A] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                {VISION_MISSION.mission.title}
              </h3>
              <p className="text-emerald-50 group-hover:text-slate-600 text-sm leading-relaxed transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                &ldquo;{VISION_MISSION.mission.description}&rdquo;
              </p>
            </div>
          </div>

          {/* 7 Core Objectives — White with Gold Accent → Smooth Rich Gold Curtain on Hover */}
          <div className="group relative overflow-hidden lg:col-span-4 bg-white text-[#123B60] rounded-3xl p-7 shadow-soft-lg flex flex-col justify-between hover:-translate-y-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] border-2 border-[#D5A64A]/60 hover:border-[#9a6f1e]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#9a6f1e] via-[#b88628] to-[#cfa03d] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
            <div className="relative z-10">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-[#D5A64A]/15 group-hover:bg-white rounded-xl flex items-center justify-center group-hover:scale-105 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  {getIconWidget("Target", "text-[#b88b32] group-hover:text-[#9a6f1e] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]", 22)}
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#b88b32] group-hover:text-amber-100 font-bold block transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                    7 Strategic Pillars
                  </span>
                  <h3 className="font-display font-bold text-lg tracking-tight text-[#123B60] group-hover:text-white transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                    {VISION_MISSION.objectives.title}
                  </h3>
                </div>
              </div>
              <ul className="space-y-2 text-xs text-slate-600 group-hover:text-white/95 leading-relaxed transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                {VISION_MISSION.objectivesList.map((obj, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <CheckCircle2 size={14} className="text-[#26966A] group-hover:text-white shrink-0 mt-0.5 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          4. WELFARE WINGS (WORKING AREAS - BENTO SHOWCASE)
      ======================================================== */}
      <section className="bg-[#eff6ff] py-16 border-y border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
            <div className="max-w-2xl">
              <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-[#071A57] tracking-tight">
                Our Welfare Wings &amp; Initiatives
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">
                Five interconnected grassroots programs working across East Champaran and rural Bihar to build lasting self-reliance.
              </p>
            </div>

            <Link
              href="/activities"
              className="text-xs font-bold uppercase tracking-wider bg-white px-5 py-3 rounded-2xl border border-blue-200 shadow-soft text-[#071A57] hover:bg-[#071A57] hover:text-white transition-all flex items-center space-x-2 shrink-0 group"
            >
              <span>Explore All Activities</span>
              <ArrowRight size={14} className="text-[#EA580C] group-hover:text-orange-300 group-hover:translate-x-0.5 transition-all" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
            {WORKING_AREAS.map((area, idx) => {
              const isFeatured = idx < 2;
              return (
                <Link
                  key={area.id}
                  href="/activities"
                  className={`bg-white rounded-3xl border border-slate-200/80 hover:border-[#071A57]/35 overflow-hidden shadow-soft hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group ${isFeatured ? "lg:col-span-3 sm:flex-row" : "lg:col-span-2"
                    }`}
                >
                  {/* Image Container */}
                  <div
                    className={`relative overflow-hidden shrink-0 ${isFeatured ? "h-48 sm:h-auto sm:w-5/12" : "h-44 w-full"
                      }`}
                  >
                    <img
                      src={area.image}
                      alt={area.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071A57]/80 via-[#071A57]/15 to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#071A57]/90 backdrop-blur-xs text-[10px] font-bold tracking-widest text-orange-300 border border-white/15">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Content Container */}
                  <div className={`p-5 sm:p-6 flex-1 flex flex-col justify-between relative ${isFeatured ? "" : ""}`}>
                    <div>
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-[#168BDE]/10 border border-[#168BDE]/25 flex items-center justify-center shrink-0 group-hover:bg-[#168BDE] transition-colors">
                          {getIconWidget(area.icon, "text-[#168BDE] group-hover:text-white transition-colors", 19)}
                        </div>
                        <h3 className="font-display font-bold text-base sm:text-lg text-[#071A57] leading-snug group-hover:text-[#EA580C] transition-colors">
                          {area.title}
                        </h3>
                      </div>

                      <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed">
                        {area.description}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#EA580C] group-hover:text-[#071A57] transition-colors">
                        {isFeatured ? "Explore Initiative" : "Learn More"}
                      </span>
                      <span className="w-7 h-7 rounded-full bg-blue-50 group-hover:bg-[#071A57] text-[#071A57] group-hover:text-white flex items-center justify-center transition-all">
                        <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================
          5. FLAGSHIP PROJECTS SHOWCASE
      ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-[#071A57] tracking-tight">
            Featured Social Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.slice(0, 2).map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-soft hover:shadow-soft-lg transition-all flex flex-col"
            >
              <div className="relative h-60 overflow-hidden bg-slate-900">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-[#071A57] flex items-center space-x-1 shadow">
                  <MapPin size={11} className="text-[#EA580C]" />
                  <span>{project.location}</span>
                </div>
              </div>

              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-display font-bold text-xl text-[#071A57] tracking-tight mb-2">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-semibold">
                    Beneficiaries:{" "}
                    <strong className="text-[#071A57]">
                      {project.beneficiaries}
                    </strong>
                  </span>
                  <Link
                    href="/projects"
                    className="text-xs font-bold text-[#168BDE] hover:underline flex items-center space-x-1"
                  >
                    <span>Read Details</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================
          6. INSPIRING VOICES & QUOTE SLIDER
      ======================================================== */}
      <QuoteSlider />

      {/* ========================================================
          7. IMPACT PHOTO GALLERY TEASER (EDITORIAL BENTO MOSAIC)
      ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
          <div className="max-w-2xl">
            <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-[#071A57] tracking-tight">
              Moments from Ground Drives
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">
              Field snapshots from our Sugauli hospital foundation ceremony, rural medical camps, and community outreach drives.
            </p>
          </div>

          <Link
            href="/gallery"
            className="text-xs font-bold uppercase tracking-wider bg-blue-50 hover:bg-[#071A57] px-5 py-3 rounded-2xl border border-blue-200 shadow-soft text-[#071A57] hover:text-white transition-all flex items-center space-x-2 shrink-0 group"
          >
            <span>View All Photos ({GALLERY_IMAGES.length})</span>
            <ArrowRight size={14} className="text-[#EA580C] group-hover:text-orange-300 group-hover:translate-x-0.5 transition-all" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-3.5 sm:gap-4 lg:h-[420px]">
          {GALLERY_IMAGES.slice(0, 5).map((img, index) => {
            const isHeroTile = index === 0;
            const isMoreTile = index === 4 && GALLERY_IMAGES.length > 5;
            return (
              <Link
                href="/gallery"
                key={index}
                className={`relative rounded-3xl overflow-hidden bg-slate-100 group border border-slate-200 hover:border-[#168BDE] shadow-soft hover:shadow-soft-lg transition-all duration-300 ${isHeroTile
                  ? "col-span-2 lg:row-span-2 min-h-[240px] sm:min-h-[300px] lg:min-h-0"
                  : "col-span-1 aspect-[4/3] lg:aspect-auto"
                  }`}
              >
                <img
                  src={img.src}
                  alt={img.caption}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {isHeroTile ? (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071A57]/90 via-[#071A57]/20 to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#EA580C] text-white text-[10px] font-bold uppercase tracking-wider shadow">
                      Featured Moment
                    </span>
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                      <p className="text-xs sm:text-sm text-white font-semibold leading-snug line-clamp-2 drop-shadow">
                        {img.caption}
                      </p>
                      <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-xs border border-white/25 text-white flex items-center justify-center shrink-0 group-hover:bg-[#EA580C] group-hover:border-[#EA580C] transition-colors">
                        <ArrowRight size={14} />
                      </span>
                    </div>
                  </>
                ) : isMoreTile ? (
                  <div className="absolute inset-0 bg-[#071A57]/80 group-hover:bg-[#071A57]/90 backdrop-blur-[1px] transition-colors flex flex-col items-center justify-center text-center p-3">
                    <span className="font-display font-black text-2xl sm:text-3xl text-orange-300">
                      +{GALLERY_IMAGES.length - 5}
                    </span>
                    <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white mt-1">
                      More Field Photos
                    </span>
                    <span className="mt-2 inline-flex items-center space-x-1 text-[10px] font-semibold text-orange-200 group-hover:translate-x-0.5 transition-transform">
                      <span>Open Gallery</span>
                      <ChevronRight size={12} />
                    </span>
                  </div>
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071A57]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3.5">
                    <span className="text-[11px] text-white font-semibold line-clamp-2 leading-snug drop-shadow">
                      {img.caption}
                    </span>
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </section>

      {/* ========================================================
          8. LEADERSHIP & FOUNDERS
      ======================================================== */}
      <section className="bg-[#eff6ff] py-16 border-t border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#071A57] tracking-tight">
              Guiding Leadership of Dev Prabha Foundation
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FOUNDERS.map((member) => (
              <Link
                key={member.slug}
                href={`/leadership/${member.slug}`}
                className="group bg-white rounded-3xl p-6 border border-slate-200/80 hover:border-[#071A57]/40 shadow-soft hover:shadow-soft-lg transition-all flex flex-col items-center text-center justify-between space-y-4"
              >
                <div className="flex flex-col items-center space-y-4">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#EA580C]/35 shadow-inner">
                    <img
                      src={member.image}
                      alt={member.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div>
                    <h4 className="font-display font-bold text-lg text-[#071A57] group-hover:text-[#EA580C] transition-colors">
                      {member.name}
                    </h4>
                    <span className="text-[11px] font-semibold text-[#15803D] block leading-tight mt-0.5">
                      {member.role}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {member.bio}
                  </p>
                </div>

                <span className="inline-flex items-center space-x-1 text-xs font-bold uppercase tracking-wider text-[#123B60] group-hover:text-[#D5A64A] pt-2">
                  <span>View Full Profile</span>
                  <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          9. IMPACT COUNTERS & CORPORATE CSR PARTNERSHIP
      ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Impact Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {IMPACT_COUNTERS.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft text-center space-y-1.5"
            >
              <div className="font-display font-black text-3xl sm:text-4xl text-[#123B60]">
                <AnimatedCounter target={item.count} suffix={item.suffix} />
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-600">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Corporate CSR Partnership Banner */}
        <div className="bg-[#123B60] text-white rounded-3xl p-8 sm:p-10 md:p-12 border border-[#0c2944] shadow-soft-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="inline-block text-[11px] font-mono uppercase tracking-widest text-[#D5A64A] font-bold bg-white/10 border border-[#D5A64A]/30 px-3.5 py-1 rounded-full">
              Corporate Social Responsibility (CSR)
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl tracking-tight">
              Partner With DevPrabha Foundation for High-Impact CSR Initiatives
            </h2>
            <p className="text-blue-100 text-sm leading-relaxed">
              We collaborate with corporations, PSUs, and institutional donors to deliver measurable, transparent grassroots programs in rural healthcare, girl-child education, and women&apos;s livelihoods—backed by Section 12A, Section 80G, and NITI Aayog Darpan (<code className="text-[#D5A64A]">BR/2018/0207803</code>) compliance.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <Link
              href="/join"
              className="inline-flex items-center justify-center space-x-2 bg-[#D5A64A] hover:bg-[#b88b32] text-[#123B60] font-bold px-6 py-3.5 rounded-full shadow-soft transition-all text-xs uppercase tracking-wider"
            >
              <Handshake size={15} />
              <span>Partner With Us (CSR)</span>
            </Link>
            <Link
              href="/donate"
              className="inline-flex items-center justify-center space-x-2 bg-[#26966A] hover:bg-[#1d7a55] text-white font-bold px-6 py-3.5 rounded-full shadow-soft transition-all text-xs uppercase tracking-wider"
            >
              <Heart size={15} className="fill-white" />
              <span>Donate Direct (80G)</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================
          10. BENEFICIARY STORIES & LATEST NEWS PREVIEW
      ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 space-y-12">
        {/* Beneficiary Stories */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3">
            <div>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-[#123B60] tracking-tight">
                Voices of Impact &amp; Beneficiary Stories
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm mt-1">
                Real outcomes from families across East Champaran and rural Bihar.
              </p>
            </div>
            <Link
              href="/impact"
              className="text-xs font-bold uppercase tracking-wider text-[#123B60] hover:text-[#26966A] flex items-center space-x-1.5"
            >
              <span>All Impact Stories</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BENEFICIARY_STORIES.slice(0, 3).map((story) => (
              <div
                key={story.id}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-[#26966A] border border-emerald-200">
                    {story.pillar}
                  </span>
                  <p className="text-xs italic text-slate-700 leading-relaxed">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100">
                  <div className="font-display font-bold text-sm text-[#123B60]">
                    {story.name}
                  </div>
                  <div className="text-[11px] text-slate-500">{story.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Latest News & Announcements */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3">
            <div>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-[#123B60] tracking-tight">
                Latest News &amp; Field Updates
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm mt-1">
                Recent milestones, medical camps, and hospital progress announcements.
              </p>
            </div>
            <Link
              href="/news"
              className="text-xs font-bold uppercase tracking-wider text-[#123B60] hover:text-[#26966A] flex items-center space-x-1.5"
            >
              <span>View All Updates</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {NEWS_UPDATES.slice(0, 3).map((news) => (
              <Link
                key={news.id}
                href="/news"
                className="bg-white rounded-3xl p-6 border border-slate-200 hover:border-[#123B60]/40 shadow-soft hover:shadow-soft-lg transition-all flex flex-col justify-between space-y-3 group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-slate-500">
                    <span className="font-bold text-[#26966A]">{news.tag}</span>
                    <span>{news.date}</span>
                  </div>
                  <h3 className="font-display font-bold text-base text-[#123B60] group-hover:text-[#26966A] transition-colors leading-snug">
                    {news.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {news.summary}
                  </p>
                </div>
                <span className="inline-flex items-center space-x-1 text-xs font-bold text-[#123B60] pt-1">
                  <span>Read More</span>
                  <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
