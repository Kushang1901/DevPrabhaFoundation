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
  BENEFICIARY_STORIES,
  NEWS_UPDATES,
  IMPACT_COUNTERS,
} from "@/data";
import { getIconWidget } from "@/utils/getIconWidget";

export default function HomePage() {
  const [sliderIndex, setSliderIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const heroSlides = [
    {
      image: "/images/slider1.jpg",
      alt: "Dev Prabha Foundation Rural Education & Student Retention",
    },
    {
      image: "/images/slider3.png?v=2",
      alt: "Women Skilling and Self-Help Group Livelihood Program",
    },
    {
      image: "/images/slider4.png",
      alt: "Dev Prabha Foundation Community Outreach & Social Welfare",
    },
    {
      image: "/images/slider5.png",
      alt: "DevPrabha Memorial 200-Bed Hospital & Rural Empowerment",
    },
  ];

  // Auto-slide smoothly through all 4 images every 4.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setSliderIndex((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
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

  return (
    <div id="home-page-container" className="space-y-14 sm:space-y-20 bg-[#f8fafc]">
      {/* ========================================================
          1. CORPORATE HERO SECTION (FITS EVERY LAPTOP & MOBILE SCREEN)
      ======================================================== */}
      <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#eaf2ff] via-[#f7faff] to-[#ffffff] pt-5 sm:pt-7 lg:pt-8 xl:pt-10 pb-14 sm:pb-16 lg:pb-20 lg:min-h-[calc(100dvh-90px)] flex flex-col justify-start">
        {/* Moving Shaded Background Designs (Hardware-Accelerated) */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden"
        >
          {/* Subtle Architectural Micro-Dot Grid */}
          <div
            className="absolute inset-0 opacity-[0.28]"
            style={{
              backgroundImage:
                "radial-gradient(#168BDE 1px, transparent 1px)",
              backgroundSize: "28px 28px",
              maskImage:
                "radial-gradient(ellipse 80% 70% at 50% 40%, #000 30%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 80% 70% at 50% 40%, #000 30%, transparent 100%)",
            }}
          />

          {/* Diagonal Sweeping Shading Ribbon 1 (Top-Left to Center) */}
          <div className="animate-hero-ribbon absolute -top-24 -left-32 w-[680px] h-[240px] rounded-full bg-gradient-to-r from-[#168BDE]/14 via-[#071A57]/6 to-transparent blur-2xl" />

          {/* Diagonal Sweeping Shading Ribbon 2 (Center-Right) */}
          <div
            className="animate-hero-ribbon absolute top-1/3 -right-24 w-[620px] h-[220px] rounded-full bg-gradient-to-l from-[#168BDE]/14 via-[#15803D]/8 to-transparent blur-2xl"
            style={{ animationDelay: "-6s" }}
          />

          {/* Moving Soft Blue Shading Orb (Top-Left) */}
          <div className="animate-hero-float-slow absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full bg-[#168BDE]/[0.11] blur-3xl" />

          {/* Moving Warm Orange Shading Halo (Behind Featured Photo) */}
          <div className="animate-hero-float-reverse absolute top-10 right-6 w-[440px] h-[440px] rounded-full bg-[#EA580C]/[0.08] blur-3xl" />

          {/* Moving Emerald Green Shading Glow (Bottom-Left) */}
          <div
            className="animate-hero-float-slow absolute -bottom-24 left-1/4 w-[420px] h-[340px] rounded-full bg-[#15803D]/[0.08] blur-3xl"
            style={{ animationDelay: "-5s" }}
          />

          {/* Subtle Rotating Geometric Ring Behind Right Showcase */}
          <div
            className="hidden lg:block absolute top-12 right-12 w-[480px] h-[480px] rounded-full border border-dashed border-[#168BDE]/15 animate-spin"
            style={{ animationDuration: "45s" }}
          />
        </div>

        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
            {/* LEFT COLUMN: Trust Pill, Headline, 4 Cards, 2 CTAs, 3 Stats */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-5 xl:space-y-6 text-left">
              {/* Trust Pill */}
              <div className="inline-flex flex-wrap items-center gap-2 bg-white border border-slate-200/90 shadow-2xs rounded-full px-3.5 py-1.5">
                <ShieldCheck size={14} className="text-[#26966A] shrink-0" />
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-[#123B60]">
                  80G &amp; 12A Public Trust
                </span>
                <span className="text-slate-300">|</span>
                <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#D5A64A]">
                  Empowering to Transform
                </span>
              </div>

              {/* Main Headline */}
              <div className="space-y-2.5">
                <h1 className="font-display font-black text-[28px] sm:text-4xl lg:text-[34px] xl:text-[42px] text-[#123B60] tracking-tight leading-[1.12]">
                  Together, Building a
                  <br />
                  <span className="text-[#26966A]">Healthier, Educated</span>
                  <br />
                  &amp; Empowered Society
                </h1>

                {/* Tri-Color Corporate Bar (Navy • Gold • Green) */}
                <div className="flex items-center space-x-1.5 pt-0.5">
                  <span className="w-11 h-1 bg-[#123B60] rounded-full" />
                  <span className="w-8 h-1 bg-[#D5A64A] rounded-full" />
                  <span className="w-6 h-1 bg-[#26966A] rounded-full" />
                </div>
              </div>

              {/* Description (Verified Official Facts) */}
              <p className="text-slate-600 text-xs sm:text-sm xl:text-[15px] leading-relaxed max-w-xl">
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
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 xl:gap-3 pt-0.5">
                <Link
                  href="/activities"
                  className="bg-white rounded-2xl p-3.5 border border-slate-200/80 border-b-[3px] border-b-[#2e7d32] shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5 transition-all flex flex-col items-center text-center space-y-2 group"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#43a047] to-[#1b5e20] text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                    <HeartPulse size={19} />
                  </div>
                  <span className="font-display font-bold text-xs text-[#123B60]">
                    Healthcare
                  </span>
                </Link>

                <Link
                  href="/activities"
                  className="bg-white rounded-2xl p-3.5 border border-slate-200/80 border-b-[3px] border-b-[#1d4ed8] shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5 transition-all flex flex-col items-center text-center space-y-2 group"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2563eb] to-[#1e3a8a] text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                    <BookOpen size={19} />
                  </div>
                  <span className="font-display font-bold text-xs text-[#123B60]">
                    Education
                  </span>
                </Link>

                <Link
                  href="/activities"
                  className="bg-white rounded-2xl p-3.5 border border-slate-200/80 border-b-[3px] border-b-[#ea580c] shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5 transition-all flex flex-col items-center text-center space-y-2 group"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#f59e0b] via-[#ea580c] to-[#c2410c] text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                    <TrendingUp size={19} />
                  </div>
                  <span className="font-display font-bold text-xs text-[#123B60]">
                    Livelihood
                  </span>
                </Link>

                <Link
                  href="/join"
                  className="bg-white rounded-2xl p-3.5 border border-slate-200/80 border-b-[3px] border-b-[#6b21a8] shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5 transition-all flex flex-col items-center text-center space-y-2 group"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7e22ce] to-[#4c1d95] text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                    <Handshake size={19} />
                  </div>
                  <span className="font-display font-bold text-xs text-[#123B60]">
                    inPartnership
                  </span>
                </Link>
              </div>

              {/* 2 Corporate CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-0.5">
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

              {/* Bottom Impact Stats Strip */}
              <div className="pt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600 border-t border-slate-200/80">
                <span className="flex items-center space-x-1.5">
                  <HeartPulse size={15} className="text-[#EA580C] shrink-0" />
                  <span>
                    <strong className="text-[#071A57]">107+</strong> Health Camps
                  </span>
                </span>
                <span className="hidden sm:inline text-slate-300">|</span>
                <span className="flex items-center space-x-1.5">
                  <GraduationCap size={15} className="text-[#168BDE] shrink-0" />
                  <span>
                    <strong className="text-[#071A57]">207+</strong> Children Educated
                  </span>
                </span>
                <span className="hidden sm:inline text-slate-300">|</span>
                <span className="flex items-center space-x-1.5">
                  <Building2 size={15} className="text-[#168BDE] shrink-0" />
                  <span>
                    <strong className="text-[#071A57]">200-Bed</strong> Hospital Project
                  </span>
                </span>
              </div>
            </div>

            {/* RIGHT COLUMN: Main Featured Photo + Arrows + 4 Thumbnails + Dots */}
            <div className="lg:col-span-6">
              <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="space-y-3"
              >
                {/* Main Organic Rounded Photo with Smooth Horizontal Auto-Slider & Arrows */}
                <div className="relative">
                  <div className="relative aspect-[16/10] w-full max-h-[380px] lg:max-h-[410px] xl:max-h-[450px] rounded-tl-[48px] sm:rounded-tl-[64px] rounded-tr-[20px] rounded-br-[48px] sm:rounded-br-[64px] rounded-bl-[20px] overflow-hidden border-[3.5px] border-[#EA580C] shadow-soft-xl bg-slate-200">
                    <div
                      className="flex w-full h-full transition-transform duration-700 ease-out"
                      style={{
                        transform: `translateX(-${sliderIndex * 100}%)`,
                      }}
                    >
                      {heroSlides.map((slide, idx) => (
                        <div
                          key={slide.image}
                          className="relative flex-none w-full h-full overflow-hidden"
                        >
                          <Image
                            src={slide.image}
                            alt={slide.alt}
                            fill
                            priority={idx === 0}
                            loading="eager"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover object-center"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Left Arrow Button */}
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous featured image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-[#071A57] text-[#071A57] hover:text-white border border-slate-200 shadow-xl flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <ChevronLeft size={20} />
                  </button>

                  {/* Right Arrow Button */}
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next featured image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-[#071A57] text-[#071A57] hover:text-white border border-slate-200 shadow-xl flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>

                {/* 4 Clickable Thumbnail Cards Row (slider1, slider3, slider4, slider5) */}
                <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
                  {heroSlides.map((thumb, idx) => {
                    const isSelected = sliderIndex === idx;
                    return (
                      <button
                        key={thumb.image}
                        type="button"
                        onClick={() => setSliderIndex(idx)}
                        aria-label={`View ${thumb.alt}`}
                        className={`relative h-14 sm:h-18 lg:h-[68px] xl:h-20 rounded-xl overflow-hidden transition-all cursor-pointer bg-slate-100 ${
                          isSelected
                            ? "border-2 border-[#168BDE] ring-2 ring-[#168BDE]/25 shadow-md scale-[1.02]"
                            : "border-2 border-white shadow-soft opacity-85 hover:opacity-100 hover:border-[#168BDE]/50"
                        }`}
                      >
                        <Image
                          src={thumb.image}
                          alt={thumb.alt}
                          fill
                          loading="eager"
                          sizes="(max-width: 1024px) 25vw, 13vw"
                          className="object-cover object-center"
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Indicator Dots Below Thumbnails */}
                <div className="flex items-center justify-center space-x-2 pt-1">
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
                            ? "w-6 bg-[#071A57]"
                            : "w-2 bg-slate-300 hover:bg-[#168BDE]"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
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
        {/* Opening Statement */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 md:p-12 border border-slate-200/80 shadow-soft text-center space-y-5">
          <span className="inline-block text-[11px] font-mono uppercase tracking-widest text-[#EA580C] font-bold bg-orange-50 border border-orange-200 px-3.5 py-1 rounded-full">
            Opening Statement
          </span>
          <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-[#123B60] tracking-tight leading-snug max-w-4xl mx-auto">
            Together, Building a Healthier, Educated and Empowered Society.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto">
            Working towards a healthier, educated, and economically empowered society through sustainable development, meaningful partnerships, and community participation.
          </p>
          {/* 3 Inline CTAs */}
          <div className="pt-2 flex flex-row flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link
              href="/activities"
              className="inline-flex items-center justify-center space-x-2 bg-[#26966A] hover:bg-[#1d7a55] text-white font-bold px-6 py-3 rounded-full shadow-soft hover:scale-[1.02] transition-all text-xs uppercase tracking-wider whitespace-nowrap"
            >
              <span>Explore Our Work</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/join"
              className="inline-flex items-center justify-center space-x-2 bg-blue-50 hover:bg-blue-100 text-[#123B60] font-bold px-6 py-3 rounded-full border border-blue-200 hover:scale-[1.02] transition-all text-xs uppercase tracking-wider whitespace-nowrap"
            >
              <Handshake size={14} className="text-[#D5A64A]" />
              <span>Partner With Us</span>
            </Link>
            <Link
              href="/donate"
              className="inline-flex items-center justify-center space-x-2 bg-[#123B60] hover:bg-[#0c2944] text-white font-bold px-6 py-3 rounded-full shadow-soft hover:scale-[1.02] transition-all text-xs uppercase tracking-wider whitespace-nowrap"
            >
              <Heart size={14} className="fill-[#D5A64A] text-[#D5A64A]" />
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

        {/* Vision Statement (Blue #123B60), Mission Statement (Green #26966A), and All 7 Objectives */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Vision Statement — Blue Background (#123B60) */}
          <div className="lg:col-span-4 bg-[#123B60] text-white rounded-3xl p-8 shadow-soft-lg flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300 border border-[#0c2944]">
            <div>
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 text-[#D5A64A]">
                {getIconWidget("Eye", "text-[#D5A64A]", 24)}
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#D5A64A] font-bold block mb-1">
                Vision Statement
              </span>
              <h3 className="font-display font-bold text-xl tracking-tight mb-3">
                {VISION_MISSION.vision.title}
              </h3>
              <p className="text-blue-100 text-sm leading-relaxed">
                &ldquo;{VISION_MISSION.vision.description}&rdquo;
              </p>
            </div>
          </div>

          {/* Mission Statement — Foundation Green (#26966A) */}
          <div className="lg:col-span-4 bg-[#26966A] text-white rounded-3xl p-8 shadow-soft-lg flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300 border border-[#1d7a55]">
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
                &ldquo;{VISION_MISSION.mission.description}&rdquo;
              </p>
            </div>
          </div>

          {/* 7 Core Objectives — White with Gold (#D5A64A) & Navy (#123B60) Accent */}
          <div className="lg:col-span-4 bg-white text-[#123B60] rounded-3xl p-7 shadow-soft-lg flex flex-col justify-between border-2 border-[#D5A64A]/60">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-[#D5A64A]/15 rounded-xl flex items-center justify-center text-[#b88b32]">
                  {getIconWidget("Target", "text-[#b88b32]", 22)}
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#b88b32] font-bold block">
                    7 Strategic Pillars
                  </span>
                  <h3 className="font-display font-bold text-lg tracking-tight text-[#123B60]">
                    {VISION_MISSION.objectives.title}
                  </h3>
                </div>
              </div>
              <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
                {VISION_MISSION.objectivesList.map((obj, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <CheckCircle2 size={14} className="text-[#26966A] shrink-0 mt-0.5" />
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
