"use client";

import React, { useState, useEffect, useRef } from "react";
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
} from "lucide-react";

// Components
import QuoteSlider from "@/components/QuoteSlider";
import AnimatedCounter from "@/components/AnimatedCounter";

// Data
import {
  PROJECTS,
  WORKING_AREAS,
  GALLERY_IMAGES,
  FOUNDERS,
  BANK_DETAILS,
  VISION_MISSION,
  CORE_VALUES,
} from "@/data";
import { getIconWidget } from "@/utils/getIconWidget";

export default function HomePage() {
  const [sliderIndex, setSliderIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const heroSlides = [
    {
      image: "/images/medicalcamp.jpg",
      alt: "Dev Prabha Foundation Free Medical Camp in East Champaran",
      title: "Free Medical Camps",
      subtitle: "Healthcare at your doorstep",
    },
    {
      image: "/images/slider1.jpg",
      alt: "Dev Prabha Foundation Rural Education & Student Retention",
      title: "Quality Education",
      subtitle: "Empowering young rural minds",
    },
    {
      image: "/images/Aboutus.jpeg",
      alt: "DevPrabha Memorial 200-Bed Hospital Project in Sugauli",
      title: "200-Bed Hospital",
      subtitle: "Multispecialty care in Sugauli",
    },
    {
      image: "/images/slider3.png",
      alt: "Women Skilling and Self-Help Group Livelihood Program",
      title: "Women Livelihood",
      subtitle: "Self-reliance & SHG networks",
    },
    {
      image: "/images/gal1.jpg",
      alt: "Dev Prabha Foundation Community Outreach in Bihar",
      title: "Community Welfare",
      subtitle: "Serving Bihar since 2010",
    },
  ];

  // Auto-slide only the right-side featured image every 5.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setSliderIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [sliderIndex, heroSlides.length]);

  const nextSlide = () => {
    setSliderIndex((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setSliderIndex((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 50) {
      nextSlide();
    } else if (diff < -50) {
      prevSlide();
    }
    touchStartX.current = null;
  };

  const activeSlide = heroSlides[sliderIndex];
  const slideCounter = `${String(sliderIndex + 1).padStart(2, "0")} / ${String(
    heroSlides.length
  ).padStart(2, "0")}`;

  return (
    <div id="home-page-container" className="space-y-16 sm:space-y-24 bg-[#f8fafc]">
      {/* ========================================================
          1. CORPORATE HERO SECTION: EXECUTIVE 2-COLUMN LAYOUT
      ======================================================== */}
      <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#eef5ff] via-[#ffffff] to-[#f2faf5] pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 lg:pb-24 border-b border-slate-200/70">
        {/* Subtle Corporate Geometric Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#071A57]/[0.04] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-0 w-[560px] h-[560px] rounded-full bg-[#15803D]/[0.06] blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* LEFT COLUMN: Executive Mission, H.E.L.P. Pillars & CTAs */}
            <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-left">
              {/* Corporate Trust Eyebrow */}
              <div className="inline-flex flex-wrap items-center gap-2 bg-white border border-slate-200/90 shadow-2xs rounded-full px-3.5 py-1.5">
                <span className="w-2 h-2 rounded-full bg-[#15803D] animate-pulse shrink-0" />
                <span className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#071A57]">
                  80G &amp; 12A Public Trust
                </span>
                <span className="text-slate-300">•</span>
                <span className="text-[10.5px] sm:text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#EA580C]">
                  Empowering to Transform
                </span>
              </div>

              {/* Main Headline */}
              <div className="space-y-3">
                <h1 className="font-display font-black text-3xl sm:text-4xl xl:text-[46px] text-[#071A57] tracking-tight leading-[1.1]">
                  Transforming Rural Lives
                  <br />
                  Through <span className="text-[#EA580C]">Healthcare,</span>
                  <br />
                  Education &amp; Self-Reliance
                </h1>

                {/* Tri-Color Corporate Brand Bar (Navy • Orange • Green) */}
                <div className="flex items-center space-x-1.5 pt-0.5">
                  <span className="w-12 h-1 bg-[#071A57] rounded-full" />
                  <span className="w-8 h-1 bg-[#EA580C] rounded-full" />
                  <span className="w-6 h-1 bg-[#15803D] rounded-full" />
                </div>
              </div>

              {/* Description */}
              <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed max-w-xl">
                Headquartered in Sugauli, East Champaran, Bihar,{" "}
                <strong className="text-[#071A57]">Dev Prabha Foundation</strong>{" "}
                delivers free diagnostic medical camps, rural child education,
                women&apos;s skill centers, and is building a{" "}
                <strong className="text-[#15803D]">200-bed Multispecialty Hospital</strong>.
              </p>

              {/* 4 Corporate H.E.L.P. Focus Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                <Link
                  href="/activities"
                  className="bg-white rounded-2xl p-3.5 border border-slate-200/80 border-t-[3px] border-t-[#15803D] shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5 transition-all flex flex-col items-center text-center space-y-1.5 group"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#15803D] flex items-center justify-center group-hover:bg-[#15803D] group-hover:text-white transition-colors">
                    <Stethoscope size={18} />
                  </div>
                  <span className="font-display font-bold text-xs text-[#071A57]">
                    Healthcare
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium">
                    Medical Care
                  </span>
                </Link>

                <Link
                  href="/activities"
                  className="bg-white rounded-2xl p-3.5 border border-slate-200/80 border-t-[3px] border-t-[#071A57] shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5 transition-all flex flex-col items-center text-center space-y-1.5 group"
                >
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#071A57] flex items-center justify-center group-hover:bg-[#071A57] group-hover:text-white transition-colors">
                    <BookOpen size={18} />
                  </div>
                  <span className="font-display font-bold text-xs text-[#071A57]">
                    Education
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium">
                    Rural Schools
                  </span>
                </Link>

                <Link
                  href="/activities"
                  className="bg-white rounded-2xl p-3.5 border border-slate-200/80 border-t-[3px] border-t-[#EA580C] shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5 transition-all flex flex-col items-center text-center space-y-1.5 group"
                >
                  <div className="w-9 h-9 rounded-xl bg-orange-50 text-[#EA580C] flex items-center justify-center group-hover:bg-[#EA580C] group-hover:text-white transition-colors">
                    <Sprout size={18} />
                  </div>
                  <span className="font-display font-bold text-xs text-[#071A57]">
                    Livelihood
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium">
                    Women SHGs
                  </span>
                </Link>

                <Link
                  href="/join"
                  className="bg-white rounded-2xl p-3.5 border border-slate-200/80 border-t-[3px] border-t-[#168BDE] shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5 transition-all flex flex-col items-center text-center space-y-1.5 group"
                >
                  <div className="w-9 h-9 rounded-xl bg-sky-50 text-[#168BDE] flex items-center justify-center group-hover:bg-[#168BDE] group-hover:text-white transition-colors">
                    <Users size={18} />
                  </div>
                  <span className="font-display font-bold text-xs text-[#071A57]">
                    inPartnership
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium">
                    CSR &amp; NGOs
                  </span>
                </Link>
              </div>

              {/* 2 Corporate CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <Link
                  href="/donate"
                  className="inline-flex items-center justify-center space-x-2 bg-[#071A57] hover:bg-[#0a2472] text-white font-bold px-6 py-3.5 rounded-full shadow-soft-lg transition-all hover:scale-[1.02] active:scale-95 text-xs sm:text-[13px] tracking-wide"
                >
                  <Heart size={15} className="fill-[#EA580C] text-[#EA580C] shrink-0" />
                  <span>Support Medical Camps</span>
                </Link>

                <Link
                  href="/activities"
                  className="inline-flex items-center justify-center space-x-2 bg-white hover:bg-blue-50 text-[#071A57] border-2 border-[#071A57] font-bold px-6 py-3 rounded-full shadow-soft transition-all hover:scale-[1.02] active:scale-95 text-xs sm:text-[13px] tracking-wide"
                >
                  <span>Explore Health Initiatives</span>
                  <ArrowRight size={15} className="shrink-0" />
                </Link>
              </div>

              {/* Compact Verified Impact Strip */}
              <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-semibold text-slate-600 border-t border-slate-200/80">
                <span className="flex items-center space-x-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EA580C]" />
                  <span><strong className="text-[#071A57]">107+</strong> Health Camps</span>
                </span>
                <span className="flex items-center space-x-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]" />
                  <span><strong className="text-[#071A57]">207+</strong> Children Educated</span>
                </span>
                <span className="flex items-center space-x-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#071A57]" />
                  <span><strong className="text-[#071A57]">200-Bed</strong> Hospital Project</span>
                </span>
              </div>
            </div>

            {/* RIGHT COLUMN: Layered Corporate Featured Photo Slider */}
            <div className="lg:col-span-6">
              <div
                className="relative"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                {/* Subtle Offset Corporate Accent Frame */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -inset-2 translate-x-2 translate-y-2 rounded-tl-[64px] sm:rounded-tl-[88px] rounded-tr-[24px] rounded-br-[64px] sm:rounded-br-[88px] rounded-bl-[24px] bg-gradient-to-br from-[#071A57]/12 via-[#15803D]/10 to-[#EA580C]/15 -z-10"
                />

                {/* Organic Rounded Image Frame with High-Res Orange Border */}
                <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full rounded-tl-[56px] sm:rounded-tl-[84px] rounded-tr-[20px] rounded-br-[56px] sm:rounded-br-[84px] rounded-bl-[20px] overflow-hidden border-[3.5px] border-[#EA580C] shadow-soft-xl bg-slate-200">
                  {heroSlides.map((slide, idx) => {
                    const isActive = sliderIndex === idx;
                    return (
                      <div
                        key={slide.image}
                        className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                          isActive
                            ? "opacity-100 z-10"
                            : "opacity-0 z-0 pointer-events-none"
                        }`}
                      >
                        <Image
                          src={slide.image}
                          alt={slide.alt}
                          fill
                          priority={idx === 0}
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#071A57]/45 via-transparent to-transparent" />
                      </div>
                    );
                  })}

                  {/* Top-right Verified Trust Pill */}
                  <div className="hidden sm:flex absolute top-4 right-4 z-20 bg-white/95 backdrop-blur-md text-[#071A57] text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-md border border-slate-100 items-center space-x-1.5">
                    <ShieldCheck size={13} className="text-[#15803D]" />
                    <span>Reg: 2034/2017</span>
                  </div>

                  {/* Bottom-left Floating Caption Pill */}
                  <div className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 z-20 max-w-[68%] sm:max-w-xs bg-white/95 backdrop-blur-md rounded-2xl p-2.5 sm:p-3.5 shadow-lg border border-slate-100 flex items-center space-x-2.5 sm:space-x-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#15803D] text-white flex items-center justify-center shrink-0 shadow-sm">
                      <Plus size={18} strokeWidth={3} />
                    </div>
                    <div className="min-w-0">
                      <div className="font-display font-bold text-xs sm:text-sm text-[#071A57] truncate">
                        {activeSlide.title}
                      </div>
                      <div className="text-[10px] sm:text-xs text-slate-600 truncate">
                        {activeSlide.subtitle}
                      </div>
                    </div>
                  </div>

                  {/* Bottom-right Slide Counter */}
                  <div className="absolute bottom-3 right-3 sm:bottom-5 sm:right-6 z-20 bg-[#071A57]/90 backdrop-blur-md text-white text-[11px] sm:text-xs font-bold px-3 py-1.5 rounded-full shadow-md border border-white/15">
                    {slideCounter}
                  </div>
                </div>

                {/* Left Arrow Button */}
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous featured image"
                  className="absolute left-2 sm:-left-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white hover:bg-[#071A57] text-[#071A57] hover:text-white border border-slate-200 shadow-lg flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <ChevronLeft size={20} />
                </button>

                {/* Right Arrow Button */}
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next featured image"
                  className="absolute right-2 sm:-right-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white hover:bg-[#071A57] text-[#071A57] hover:text-white border border-slate-200 shadow-lg flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* Indicator Dots Below Image */}
              <div className="flex items-center justify-center space-x-2 mt-4 sm:mt-5">
                {heroSlides.map((_, idx) => {
                  const isActive = sliderIndex === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSliderIndex(idx)}
                      aria-label={`Show featured photo ${idx + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "w-7 bg-[#EA580C]"
                          : "w-2 bg-slate-300 hover:bg-[#071A57]"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Corporate Dual-Tone Wave */}
        <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none leading-none">
          <svg
            viewBox="0 0 1440 64"
            preserveAspectRatio="none"
            className="w-full h-7 sm:h-10 lg:h-12 block"
          >
            <path
              d="M0,26 C380,64 1060,-6 1440,32 L1440,64 L0,64 Z"
              fill="#071A57"
            />
            <path
              d="M0,26 C380,64 1060,-6 1440,32"
              fill="none"
              stroke="#15803D"
              strokeWidth="4"
            />
          </svg>
        </div>
      </section>

      {/* ========================================================
          1B. OPENING STATEMENT & FOUNDATION INTRODUCTION
      ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Opening Statement */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 md:p-12 border border-slate-200/80 shadow-soft text-center space-y-5">
          <span className="inline-block text-[11px] font-mono uppercase tracking-widest text-[#EA580C] font-bold bg-orange-50 border border-orange-200 px-3.5 py-1 rounded-full">
            Opening Statement
          </span>
          <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-[#071A57] tracking-tight leading-snug max-w-4xl mx-auto">
            Transforming Lives. Empowering Communities. Building a Better Tomorrow.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto">
            Committed to creating an inclusive and empowered society through accessible healthcare,
            quality education, sustainable livelihood opportunities and meaningful partnership that
            drives lasting social transformation.
          </p>
          {/* 3 Inline CTAs */}
          <div className="pt-2 flex flex-row flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link
              href="/activities"
              className="inline-flex items-center justify-center space-x-2 bg-[#15803D] hover:bg-[#166534] text-white font-bold px-6 py-3 rounded-full shadow-soft hover:scale-[1.02] transition-all text-xs uppercase tracking-wider whitespace-nowrap"
            >
              <span>Explore Our Work</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/join"
              className="inline-flex items-center justify-center space-x-2 bg-blue-50 hover:bg-blue-100 text-[#071A57] font-bold px-6 py-3 rounded-full border border-blue-200 hover:scale-[1.02] transition-all text-xs uppercase tracking-wider whitespace-nowrap"
            >
              <Handshake size={14} className="text-[#EA580C]" />
              <span>Partner With Us</span>
            </Link>
            <Link
              href="/donate"
              className="inline-flex items-center justify-center space-x-2 bg-[#071A57] hover:bg-[#0a2472] text-white font-bold px-6 py-3 rounded-full shadow-soft hover:scale-[1.02] transition-all text-xs uppercase tracking-wider whitespace-nowrap"
            >
              <Heart size={14} className="fill-white" />
              <span>Support Our Mission</span>
            </Link>
          </div>
        </div>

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

        {/* Vision Statement, Mission Statement, and Objectives */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Vision Statement */}
          <div className="bg-[#071A57] text-white rounded-3xl p-8 shadow-soft-lg flex flex-col justify-between hover:-translate-y-1.5 transition-transform duration-300 border border-[#0a2472]">
            <div>
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 text-orange-400">
                {getIconWidget("Eye", "text-orange-400", 24)}
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-orange-300 font-bold block mb-1">
                Vision Statement
              </span>
              <h3 className="font-display font-bold text-xl tracking-tight mb-3">
                {VISION_MISSION.vision.title}
              </h3>
              <p className="text-blue-100 text-sm leading-relaxed">
                {VISION_MISSION.vision.description}
              </p>
            </div>
          </div>

          {/* Mission Statement */}
          <div className="bg-[#15803D] text-white rounded-3xl p-8 shadow-soft-lg flex flex-col justify-between hover:-translate-y-1.5 transition-transform duration-300 border border-emerald-600">
            <div>
              <div className="w-12 h-12 bg-white/15 rounded-2xl flex items-center justify-center mb-6 text-white">
                {getIconWidget("Compass", "text-white", 24)}
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-100 font-bold block mb-1">
                Mission Statement
              </span>
              <h3 className="font-display font-bold text-xl tracking-tight mb-3">
                {VISION_MISSION.mission.title}
              </h3>
              <p className="text-emerald-50 text-sm leading-relaxed">
                {VISION_MISSION.mission.description}
              </p>
            </div>
          </div>

          {/* Objectives */}
          <div className="bg-[#EA580C] text-white rounded-3xl p-8 shadow-soft-lg flex flex-col justify-between hover:-translate-y-1.5 transition-transform duration-300 border border-orange-500">
            <div>
              <div className="w-12 h-12 bg-white/15 rounded-2xl flex items-center justify-center mb-6 text-white">
                {getIconWidget("Target", "text-white", 24)}
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-orange-100 font-bold block mb-1">
                Core Objectives
              </span>
              <h3 className="font-display font-bold text-xl tracking-tight mb-3">
                {VISION_MISSION.objectives.title}
              </h3>
              <p className="text-orange-50 text-sm leading-relaxed">
                {VISION_MISSION.objectives.description}
              </p>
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

                <span className="inline-flex items-center space-x-1 text-xs font-bold uppercase tracking-wider text-[#071A57] group-hover:text-[#EA580C] pt-2">
                  <span>View Full Profile</span>
                  <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
