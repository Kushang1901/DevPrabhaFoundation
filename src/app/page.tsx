"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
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
} from "@/data";
import { getIconWidget } from "@/utils/getIconWidget";

export default function HomePage() {
  const [sliderIndex, setSliderIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const heroSlides = [
    {
      image: "/images/slider1.jpg",

      desktopHeadline: (
        <>
          Igniting Young Minds<br />
          Through <span className="text-[#f59e0b]">Quality</span><br />
          Education & Retention Hubs
        </>
      ),
      mobileHeadline: (
        <>
          Igniting Young Minds<br />
          Through <span className="text-[#f59e0b]">Quality</span><br />
          Education & Retention Hubs
        </>
      ),
      description:
        "Supplying textbooks, smart educational modules, school retention scholarships, and village study centers to eliminate rural drop-out rates.",
      features: [
        { icon: "BookOpen", line1: "Education", line2: "Support" },
        { icon: "GraduationCap", line1: "Student", line2: "Retention" },
        { icon: "Users", line1: "Rural Study", line2: "Centers" },
      ],
      primaryCtaText: "SPONSOR A CHILD'S EDUCATION",
      primaryCtaLink: "/donate",
      secondaryCtaText: "VIEW IMPACT GALLERY",
      secondaryCtaLink: "/gallery",
    },
    {
      image: "/images/medicalcamp.jpg",

      desktopHeadline: (
        <>
          Delivering Free Healthcare<br />
          to <span className="text-[#f59e0b]">Bihar's Most</span><br />
          Underserved Remote Villages
        </>
      ),
      mobileHeadline: (
        <>
          Delivering Free Healthcare to<br />
          <span className="text-[#f59e0b]">Bihar's Most Underserved</span><br />
          Remote Villages
        </>
      ),
      description:
        "Conducting diagnosis, pediatric screenings, distributing free medicines and eyeglasses across remote rural blocks in East Champaran and adjoining districts.",
      features: [
        { icon: "Stethoscope", line1: "Free Medical", line2: "Checkups" },
        { icon: "HeartPulse", line1: "Essential", line2: "Medicines" },
        { icon: "Eye", line1: "Vision &", line2: "Eyeglasses" },
      ],
      primaryCtaText: "SUPPORT MEDICAL CAMPS",
      primaryCtaLink: "/donate",
      secondaryCtaText: "EXPLORE HEALTH INITIATIVES",
      secondaryCtaLink: "/activities",
    },
    {
      image: "/images/Aboutus.jpeg",
      tag: "200-Bed Hospital Project • Sugauli, Bihar",
      desktopHeadline: (
        <>
          Constructing A Modern<br />
          <span className="text-[#f59e0b]">200-Bed Multispecialty</span><br />
          Hospital in Champaran
        </>
      ),
      mobileHeadline: (
        <>
          Constructing A Modern<br />
          <span className="text-[#f59e0b]">200-Bed Multispecialty</span><br />
          Hospital in Champaran
        </>
      ),
      description:
        "Bringing high-grade ICU, emergency care, maternity wings, and affordable surgery to millions of underprivileged families in North Bihar.",
      features: [
        { icon: "Building2", line1: "200-Bed", line2: "Hospital" },
        { icon: "HeartHandshake", line1: "Specialist", line2: "Care" },
        { icon: "ShieldCheck", line1: "80G Tax", line2: "Exempt" },
      ],
      primaryCtaText: "DONATE TO HOSPITAL FUND",
      primaryCtaLink: "/donate",
      secondaryCtaText: "OUR 200-BED HOSPITAL",
      secondaryCtaLink: "/projects",
    },
    {
      image: "/images/slider3.png",

      desktopHeadline: (
        <>
          Fostering Self-Reliance<br />
          Through <span className="text-[#f59e0b]">Women Skilling</span><br />
          & Micro-Enterprises
        </>
      ),
      mobileHeadline: (
        <>
          Fostering Self-Reliance<br />
          Through <span className="text-[#f59e0b]">Women Skilling</span><br />
          & Micro-Enterprises
        </>
      ),
      description:
        "Empowering rural women with vocational tailoring, organic composting training, and financial self-reliance through active Self-Help Groups (SHGs).",
      features: [
        { icon: "Scissors", line1: "Vocational", line2: "Tailoring" },
        { icon: "Sprout", line1: "Organic", line2: "Composting" },
        { icon: "Users", line1: "Active SHG", line2: "Networks" },
      ],
      primaryCtaText: "SPONSOR WOMEN LIVELIHOOD",
      primaryCtaLink: "/donate",
      secondaryCtaText: "OUR WELFARE ACTIVITIES",
      secondaryCtaLink: "/activities",
    },
    {
      image: "/images/Aboutus.jpeg",

      desktopHeadline: (
        <>
          Transforming Lives Through<br />
          <span className="text-[#f59e0b]">Healthcare, Education</span><br />
          & Social Dignity
        </>
      ),
      mobileHeadline: (
        <>
          Transforming Lives Through<br />
          <span className="text-[#f59e0b]">Healthcare, Education</span><br />
          & Social Dignity
        </>
      ),
      description:
        "Dev Prabha Foundation (DPF) is actively constructing a 200-bed Multispecialty Hospital in Sugauli, Bihar, bringing high-quality medical facilities and girl-child retention schools to underprivileged families.",
      features: [
        { icon: "Users", line1: "Grassroots", line2: "Movement" },
        { icon: "Heart", line1: "100% Direct", line2: "Impact" },
        { icon: "ShieldCheck", line1: "Section 80G", line2: "Exempt" },
      ],
      primaryCtaText: "DONATE DIRECT (80G TAX EXEMPT)",
      primaryCtaLink: "/donate",
      secondaryCtaText: "OUR CORE VALUES",
      secondaryCtaLink: "/about",
    },
  ];

  const renderFeatureIcon = (name: string) => {
    switch (name) {
      case "BookOpen":
        return <BookOpen size={24} className="text-amber-400 shrink-0" />;
      case "GraduationCap":
        return <GraduationCap size={24} className="text-emerald-400 shrink-0" />;
      case "Users":
        return <Users size={24} className="text-amber-400 shrink-0" />;
      case "Stethoscope":
        return <Stethoscope size={24} className="text-amber-400 shrink-0" />;
      case "HeartPulse":
        return <HeartPulse size={24} className="text-amber-400 shrink-0" />;
      case "Eye":
        return <Eye size={24} className="text-amber-400 shrink-0" />;
      case "Building2":
        return <Building2 size={24} className="text-amber-400 shrink-0" />;
      case "HeartHandshake":
        return <HeartHandshake size={24} className="text-amber-400 shrink-0" />;
      case "ShieldCheck":
        return <ShieldCheck size={24} className="text-amber-400 shrink-0" />;
      case "Scissors":
        return <Scissors size={24} className="text-amber-400 shrink-0" />;
      case "Sprout":
        return <Sprout size={24} className="text-amber-400 shrink-0" />;
      default:
        return <Leaf size={24} className="text-amber-400 shrink-0" />;
    }
  };

  // Auto-slide every 4.5 seconds (restarting timer on interaction so each slide gets full duration)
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
    <div id="home-page-container" className="space-y-16 sm:space-y-24">
      {/* ========================================================
          1. FULL-WIDTH HERO SECTION: ASYMMETRIC CINEMATIC SLIDER
          (Matching Provided Desktop & Mobile Reference Mockups)
      ======================================================== */}
      <section className="relative w-full overflow-hidden">
        <div
          className="relative w-full overflow-hidden bg-stone-950"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Horizontal sliding track: Silky smooth quintic easing curve */}
          <div
            className="flex w-full transition-transform duration-1000"
            style={{
              transform: `translateX(-${sliderIndex * 100}%)`,
              transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            {heroSlides.map((slide, idx) => {
              const isActive = sliderIndex === idx;
              return (
                <div
                  key={idx}
                  className="w-full shrink-0 relative flex flex-col justify-center min-h-[calc(100vh-64px)] min-h-[calc(100svh-64px)] min-h-[calc(100dvh-64px)] sm:min-h-[calc(100dvh-82px)] lg:min-h-[660px]"
                >
                  {/* Full-bleed background image with responsive focal positioning */}
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img
                      src={slide.image}
                      alt="Dev Prabha Foundation"
                      loading={idx === 0 ? "eager" : "lazy"}
                      decoding={idx === 0 ? "sync" : "async"}
                      fetchPriority={idx === 0 ? "high" : "low"}
                      className={`w-full h-full object-cover object-[center_12%] sm:object-center lg:object-[82%_center] transition-transform duration-[7000ms] ease-out ${isActive ? "scale-105" : "scale-100"
                        }`}
                    />
                    {/* Desktop Gradient: Rich Dark Forest Green on left, clear on right to reveal children */}
                    <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#051c13]/98 via-[#062419]/88 via-48% to-[#051c13]/15" />

                    {/* Mobile Gradient: Balanced green tint so children background image is visible while centered text remains crisp */}
                    <div className="lg:hidden absolute inset-0 bg-gradient-to-b from-[#051c13]/60 via-[#062419]/55 to-[#04160f]/75" />
                  </div>

                  {/* ==================== DESKTOP CONTENT (Left-Aligned Split Layout) ==================== */}
                  <div className="hidden lg:block relative z-10 max-w-7xl w-full mx-auto px-6 lg:px-8 pt-14 pb-18 xl:pt-16 xl:pb-20 -translate-y-1.5 xl:-translate-y-2">
                    <div className="max-w-2xl text-left space-y-4 xl:space-y-5">


                      {/* Main Headline */}
                      <h1
                        className={`font-display font-black text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] text-white tracking-tight leading-[1.14] drop-shadow-md transition-all duration-700 delay-200 ease-out ${isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                          }`}
                      >
                        {slide.desktopHeadline}
                      </h1>

                      {/* Golden Curved Decorative Underline (Desktop: Left-Aligned under Headline) */}
                      <div
                        className={`transition-all duration-700 delay-250 ease-out py-0.5 ${isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
                          }`}
                      >
                        <img
                          src="/images/underline.png"
                          alt=""
                          className="w-44 sm:w-52 h-auto object-contain select-none pointer-events-none drop-shadow"
                        />
                      </div>

                      {/* Description */}
                      <p
                        className={`text-stone-200 text-sm lg:text-[15px] leading-relaxed max-w-xl font-normal drop-shadow transition-all duration-700 delay-300 ease-out ${isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                          }`}
                      >
                        {slide.description}
                      </p>

                      {/* 4 Core Pillars: H.E.L.P. (Healthcare, Education, Livelihood, inPartnership) */}
                      <div
                        className={`flex items-center space-x-2.5 sm:space-x-3.5 xl:space-x-5 pt-2 pb-1 transition-all duration-700 delay-350 ease-out ${isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                          }`}
                      >
                        {/* Healthcare - Green */}
                        <div className="flex flex-col items-center group text-center min-w-[70px] sm:min-w-[80px]">
                          <div className="w-10 h-10 xl:w-11 xl:h-11 rounded-full bg-[#15803d] text-white flex items-center justify-center shadow-lg shadow-green-950/40 ring-2 ring-white/20 transition-transform group-hover:scale-110">
                            <HeartPulse size={20} className="text-white" />
                          </div>
                          <span className="mt-1.5 font-display font-black text-[10px] xl:text-[11.5px] uppercase tracking-wider text-white drop-shadow">
                            Healthcare
                          </span>
                        </div>

                        <div className="h-8 w-[1px] bg-white/30 shrink-0" />

                        {/* Education - Blue */}
                        <div className="flex flex-col items-center group text-center min-w-[70px] sm:min-w-[80px]">
                          <div className="w-10 h-10 xl:w-11 xl:h-11 rounded-full bg-[#1d4ed8] text-white flex items-center justify-center shadow-lg shadow-blue-950/40 ring-2 ring-white/20 transition-transform group-hover:scale-110">
                            <BookOpen size={20} className="text-white" />
                          </div>
                          <span className="mt-1.5 font-display font-black text-[10px] xl:text-[11.5px] uppercase tracking-wider text-white drop-shadow">
                            Education
                          </span>
                        </div>

                        <div className="h-8 w-[1px] bg-white/30 shrink-0" />

                        {/* Livelihood - Orange */}
                        <div className="flex flex-col items-center group text-center min-w-[70px] sm:min-w-[80px]">
                          <div className="w-10 h-10 xl:w-11 xl:h-11 rounded-full bg-[#d97706] text-white flex items-center justify-center shadow-lg shadow-amber-950/40 ring-2 ring-white/20 transition-transform group-hover:scale-110">
                            <TrendingUp size={20} className="text-white" />
                          </div>
                          <span className="mt-1.5 font-display font-black text-[10px] xl:text-[11.5px] uppercase tracking-wider text-white drop-shadow">
                            Livelihood
                          </span>
                        </div>

                        <div className="h-8 w-[1px] bg-white/30 shrink-0" />

                        {/* Partnership - Purple */}
                        <div className="flex flex-col items-center group text-center min-w-[70px] sm:min-w-[80px]">
                          <div className="w-10 h-10 xl:w-11 xl:h-11 rounded-full bg-[#7e22ce] text-white flex items-center justify-center shadow-lg shadow-purple-950/40 ring-2 ring-white/20 transition-transform group-hover:scale-110">
                            <Handshake size={20} className="text-white" />
                          </div>
                          <span className="mt-1.5 font-display font-black text-[10px] xl:text-[11.5px] tracking-wider text-white drop-shadow">
                            inPartnership
                          </span>
                        </div>
                      </div>

                      {/* CTA Buttons */}
                      <div
                        className={`flex items-center gap-4 pt-2.5 transition-all duration-700 delay-400 ease-out ${isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                          }`}
                      >
                        <Link
                          href={slide.primaryCtaLink}
                          className="inline-flex items-center justify-center space-x-2 bg-[#b45309] hover:bg-[#92400e] text-white font-bold px-7 py-3.5 rounded-full shadow-lg transition-all hover:scale-105 active:scale-95 text-xs uppercase tracking-wider"
                        >
                          <Heart size={14} className="fill-white" />
                          <span>{slide.primaryCtaText}</span>
                        </Link>
                        <Link
                          href={slide.secondaryCtaLink}
                          className="inline-flex items-center justify-center space-x-2 border border-white/60 hover:bg-white/10 text-white font-bold px-7 py-3.5 rounded-full backdrop-blur-sm transition-all hover:scale-105 active:scale-95 text-xs uppercase tracking-wider"
                        >
                          <span>{slide.secondaryCtaText}</span>
                          <ArrowRight size={14} className="text-white" />
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* ==================== MOBILE CONTENT (Centered Full-Cover Hero Stack) ==================== */}
                  <div className="lg:hidden relative z-10 w-full flex-1 flex flex-col justify-center items-center text-center px-4 sm:px-6 py-10 sm:py-14 pb-14 sm:pb-18 space-y-3.5 sm:space-y-4 my-auto">
                    {/* Main Headline */}
                    <h1
                      className={`font-display font-black text-2xl sm:text-3xl md:text-4xl text-white tracking-tight leading-[1.2] drop-shadow-md transition-all duration-700 delay-200 ease-out px-1 max-w-sm sm:max-w-md`}
                    >
                      {slide.mobileHeadline}
                    </h1>

                    {/* Golden Curved Decorative Underline */}
                    <div
                      className={`transition-all duration-700 delay-250 ease-out py-0.5 ${isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
                        }`}
                    >
                      <img
                        src="/images/underline.png"
                        alt=""
                        className="w-32 sm:w-40 h-auto mx-auto object-contain select-none pointer-events-none drop-shadow"
                      />
                    </div>

                    {/* Subtitle / Description */}
                    <p
                      className={`text-stone-100 text-xs sm:text-[13px] leading-relaxed max-w-sm sm:max-w-md font-normal drop-shadow-md transition-all duration-700 delay-300 ease-out px-2 ${isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                        }`}
                    >
                      {slide.description}
                    </p>

                    {/* 4 Core Pillars: H.E.L.P. (Mobile) */}
                    <div
                      className={`flex items-center justify-center space-x-2 sm:space-x-3 py-1 transition-all duration-700 delay-350 ease-out ${isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
                        }`}
                    >
                      {/* Healthcare - Green */}
                      <div className="flex flex-col items-center min-w-[58px]">
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#15803d] text-white flex items-center justify-center shadow ring-1 ring-white/25">
                          <HeartPulse size={14} className="text-white" />
                        </div>
                        <span className="mt-1 font-display font-bold text-[8.5px] sm:text-[9.5px] uppercase tracking-wider text-white">
                          Healthcare
                        </span>
                      </div>

                      <div className="h-5 w-[1px] bg-white/25 shrink-0" />

                      {/* Education - Blue */}
                      <div className="flex flex-col items-center min-w-[58px]">
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#1d4ed8] text-white flex items-center justify-center shadow ring-1 ring-white/25">
                          <BookOpen size={14} className="text-white" />
                        </div>
                        <span className="mt-1 font-display font-bold text-[8.5px] sm:text-[9.5px] uppercase tracking-wider text-white">
                          Education
                        </span>
                      </div>

                      <div className="h-5 w-[1px] bg-white/25 shrink-0" />

                      {/* Livelihood - Orange */}
                      <div className="flex flex-col items-center min-w-[58px]">
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#d97706] text-white flex items-center justify-center shadow ring-1 ring-white/25">
                          <TrendingUp size={14} className="text-white" />
                        </div>
                        <span className="mt-1 font-display font-bold text-[8.5px] sm:text-[9.5px] uppercase tracking-wider text-white">
                          Livelihood
                        </span>
                      </div>

                      <div className="h-5 w-[1px] bg-white/25 shrink-0" />

                      {/* Partnership - Purple */}
                      <div className="flex flex-col items-center min-w-[58px]">
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#7e22ce] text-white flex items-center justify-center shadow ring-1 ring-white/25">
                          <Handshake size={14} className="text-white" />
                        </div>
                        <span className="mt-1 font-display font-bold text-[8.5px] sm:text-[9.5px] tracking-wider text-white">
                          inPartnership
                        </span>
                      </div>
                    </div>

                    {/* CTA Buttons (Stacked Full-Width on Mobile) */}
                    <div
                      className={`flex flex-col w-full max-w-xs sm:max-w-sm gap-2.5 pt-1.5 transition-all duration-700 delay-400 ease-out ${isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                        }`}
                    >
                      <Link
                        href={slide.primaryCtaLink}
                        className="w-full inline-flex items-center justify-center space-x-2 bg-[#b45309] hover:bg-[#92400e] text-white font-bold py-3 px-5 rounded-full shadow-md text-xs uppercase tracking-wider active:scale-95 transition-transform"
                      >
                        <Heart size={14} className="fill-white" />
                        <span>{slide.primaryCtaText}</span>
                      </Link>
                      <Link
                        href={slide.secondaryCtaLink}
                        className="w-full inline-flex items-center justify-center space-x-2 border border-white/60 bg-black/30 hover:bg-black/50 text-white font-bold py-3 px-5 rounded-full backdrop-blur-sm text-xs uppercase tracking-wider active:scale-95 transition-transform"
                      >
                        <span>{slide.secondaryCtaText}</span>
                        <ArrowRight size={14} className="text-white" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Left Arrow Button */}
          <button
            onClick={prevSlide}
            className="absolute left-3 sm:left-6 md:left-10 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/40 bg-black/30 hover:bg-black/60 text-white backdrop-blur-md flex items-center justify-center transition-all hover:scale-110 active:scale-95 shadow-lg"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={22} />
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={nextSlide}
            className="absolute right-3 sm:right-6 md:right-10 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/40 bg-black/30 hover:bg-black/60 text-white backdrop-blur-md flex items-center justify-center transition-all hover:scale-110 active:scale-95 shadow-lg"
            aria-label="Next Slide"
          >
            <ChevronRight size={22} />
          </button>

          {/* Indicator Dots */}
          <div className="absolute bottom-7 sm:bottom-8 lg:bottom-12 inset-x-0 flex justify-center items-center space-x-2 z-20">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setSliderIndex(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${sliderIndex === i
                  ? "w-7 bg-[#f59e0b] shadow-sm"
                  : "w-2.5 bg-white/50 hover:bg-white/80"
                  }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>

          {/* Subtle Organic Forest Green Waves Framing Bottom (Matching Reference Images) */}
          <div className="absolute -bottom-1 left-0 z-10 pointer-events-none w-[52%] sm:w-[48%] md:w-[44%] max-w-[580px] h-[95px] sm:h-[135px] md:h-[175px] lg:h-[200px] overflow-visible">
            <svg
              viewBox="0 0 700 240"
              preserveAspectRatio="none"
              className="w-full h-full drop-shadow-xl"
            >
              <defs>
                <linearGradient id="waveGradLeftGreen" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#082b1d" stopOpacity="0.98" />
                  <stop offset="55%" stopColor="#051c13" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#02100a" stopOpacity="1" />
                </linearGradient>
                <linearGradient id="crestGradLeftGreen" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#86efac" stopOpacity="1" />
                  <stop offset="60%" stopColor="#4ade80" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#15803d" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              <path
                d="M0,90 C220,110 440,170 700,230 L700,240 L0,240 Z"
                fill="url(#waveGradLeftGreen)"
              />
              <path
                d="M0,90 C220,110 440,170 700,230"
                fill="none"
                stroke="url(#crestGradLeftGreen)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="absolute -bottom-1 right-0 z-10 pointer-events-none w-[52%] sm:w-[48%] md:w-[44%] max-w-[580px] h-[95px] sm:h-[135px] md:h-[175px] lg:h-[200px] overflow-visible">
            <svg
              viewBox="0 0 700 240"
              preserveAspectRatio="none"
              className="w-full h-full drop-shadow-xl"
            >
              <defs>
                <linearGradient id="waveGradRightGreen" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#082b1d" stopOpacity="0.98" />
                  <stop offset="55%" stopColor="#051c13" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#02100a" stopOpacity="1" />
                </linearGradient>
                <linearGradient id="crestGradRightGreen" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#86efac" stopOpacity="1" />
                  <stop offset="60%" stopColor="#4ade80" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#15803d" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              <path
                d="M700,90 C480,110 260,170 0,230 L0,240 L700,240 Z"
                fill="url(#waveGradRightGreen)"
              />
              <path
                d="M700,90 C480,110 260,170 0,230"
                fill="none"
                stroke="url(#crestGradRightGreen)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* ========================================================
          1B. OPENING STATEMENT & FOUNDATION INTRODUCTION
      ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Opening Statement */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 md:p-12 border border-[#e7e5e4] shadow-soft text-center space-y-5">
          <span className="inline-block text-[11px] font-mono uppercase tracking-widest text-[#b45309] font-bold bg-amber-50 border border-amber-200 px-3.5 py-1 rounded-full">
            Opening Statement
          </span>
          <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-[#1b4332] tracking-tight leading-snug max-w-4xl mx-auto">
            Transforming Lives. Empowering Communities. Building a Better Tomorrow.
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto">
            Committed to creating an inclusive and empowered society through accessible healthcare,
            quality education, sustainable livelihood opportunities and meaningful partnership that
            drives lasting social transformation.
          </p>
          {/* 3 Inline CTAs */}
          <div className="pt-2 flex flex-row flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link
              href="/activities"
              className="inline-flex items-center justify-center space-x-2 bg-[#1b4332] hover:bg-[#143527] text-white font-bold px-6 py-3 rounded-full shadow-soft hover:scale-[1.02] transition-all text-xs uppercase tracking-wider whitespace-nowrap"
            >
              <span>Explore Our Work</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/join"
              className="inline-flex items-center justify-center space-x-2 bg-[#f5f2eb] hover:bg-[#e7e5e4] text-[#1b4332] font-bold px-6 py-3 rounded-full border border-[#e7e5e4] hover:scale-[1.02] transition-all text-xs uppercase tracking-wider whitespace-nowrap"
            >
              <Handshake size={14} className="text-[#b45309]" />
              <span>Partner With Us</span>
            </Link>
            <Link
              href="/donate"
              className="inline-flex items-center justify-center space-x-2 bg-[#b45309] hover:bg-[#92400e] text-white font-bold px-6 py-3 rounded-full shadow-soft hover:scale-[1.02] transition-all text-xs uppercase tracking-wider whitespace-nowrap"
            >
              <Heart size={14} className="fill-white" />
              <span>Support Our Mission</span>
            </Link>
          </div>
        </div>

        {/* Foundation Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#f5f2eb]/70 rounded-3xl p-6 sm:p-10 border border-[#e7e5e4]">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#b45309] font-bold">
              Foundation Introduction
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1b4332] tracking-tight">
              Dev Prabha Foundation — Serving Rural India Since 2010
            </h2>
            <p className="text-stone-700 text-sm leading-relaxed">
              Dev Prabha Foundation is a Registered Non-Government Public Charitable Trust (Reg. No. 2034/2017, 12A &amp; 80G Certified, NITI Aayog Darpan: BR/2018/0207803) headquartered in Sugauli, East Champaran, Bihar. Guided by our <strong>H.E.L.P.</strong> framework—<strong>Healthcare, Education, Livelihood, and inPartnership</strong>—we work directly with rural families to build self-reliant communities.
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-[#1b4332] hover:text-[#b45309] transition-colors"
              >
                <span>Read Our History, Vision &amp; Values</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <div className="bg-white rounded-2xl p-4 border border-[#e7e5e4] shadow-soft">
              <span className="font-display font-black text-2xl text-[#1b4332] block">2010</span>
              <span className="text-xs text-stone-600">Journey Started in Rural Bihar</span>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-[#e7e5e4] shadow-soft">
              <span className="font-display font-black text-2xl text-[#b45309] block">107+</span>
              <span className="text-xs text-stone-600">Health Development Camps</span>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-[#e7e5e4] shadow-soft">
              <span className="font-display font-black text-2xl text-[#1b4332] block">207+</span>
              <span className="text-xs text-stone-600">Children Educated &amp; Supported</span>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-[#e7e5e4] shadow-soft">
              <span className="font-display font-black text-2xl text-[#b45309] block">200-Bed</span>
              <span className="text-xs text-stone-600">Proposed Charitable Hospital</span>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. CORE VALUES: VISION, MISSION, AND FOUNDING OBJECTIVES
      ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-[#1b4332] tracking-tight">
            Building An Inclusive & Self-Reliant Society
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Vision */}
          <div className="bg-[#1b4332] text-white rounded-3xl p-8 shadow-soft-lg flex flex-col justify-between hover:-translate-y-1.5 transition-transform duration-300 border border-[#143527]">
            <div>
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 text-amber-300">
                {getIconWidget("Eye", "text-amber-300", 24)}
              </div>
              <h3 className="font-display font-bold text-xl tracking-tight mb-3">
                Our Vision
              </h3>
              <p className="text-stone-200 text-sm leading-relaxed">
                To transform the horizon of health and education systems,
                creating viable avenues for sustainable livelihoods and
                widespread prosperity for every human being regardless of origin.
              </p>
            </div>
          </div>

          {/* Mission */}
          <div className="bg-[#166534] text-white rounded-3xl p-8 shadow-soft-lg flex flex-col justify-between hover:-translate-y-1.5 transition-transform duration-300 border border-[#14532d]">
            <div>
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 text-white">
                {getIconWidget("Compass", "text-white", 24)}
              </div>
              <h3 className="font-display font-bold text-xl tracking-tight mb-3">
                Our Mission
              </h3>
              <p className="text-emerald-100 text-sm leading-relaxed">
                To provide every individual access to modern diagnostic
                healthcare, foundational and career-oriented schooling, women
                vocational empowerment, and environmental preservation.
              </p>
            </div>
          </div>

          {/* Objectives */}
          <div className="bg-[#b45309] text-white rounded-3xl p-8 shadow-soft-lg flex flex-col justify-between hover:-translate-y-1.5 transition-transform duration-300 border border-[#92400e]">
            <div>
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 text-white">
                {getIconWidget("Target", "text-white", 24)}
              </div>
              <h3 className="font-display font-bold text-xl tracking-tight mb-3">
                Our Objectives
              </h3>
              <p className="text-amber-100 text-sm leading-relaxed">
                Rooted in “Health & Education for All”, DPF establishes medical
                camps, secondary school study shelters, tree plantation
                ecosystems, and disaster-relief emergency networks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          4. WELFARE WINGS (WORKING AREAS - BENTO SHOWCASE)
      ======================================================== */}
      <section className="bg-[#f5f2eb]/70 py-16 border-y border-[#e7e5e4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
            <div className="max-w-2xl">
              <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-[#1b4332] tracking-tight">
                Our Welfare Wings & Initiatives
              </h2>
              <p className="text-stone-600 text-xs sm:text-sm mt-2 leading-relaxed">
                Five interconnected grassroots programs working across East Champaran and rural Bihar to build lasting self-reliance.
              </p>
            </div>

            <Link
              href="/activities"
              className="text-xs font-bold uppercase tracking-wider bg-white px-5 py-3 rounded-2xl border border-[#e7e5e4] shadow-soft text-[#1b4332] hover:bg-[#1b4332] hover:text-white transition-all flex items-center space-x-2 shrink-0 group"
            >
              <span>Explore All Activities</span>
              <ArrowRight size={14} className="text-[#b45309] group-hover:text-amber-300 group-hover:translate-x-0.5 transition-all" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
            {WORKING_AREAS.map((area, idx) => {
              const isFeatured = idx < 2;
              return (
                <Link
                  key={area.id}
                  href="/activities"
                  className={`bg-white rounded-3xl border border-[#e7e5e4] hover:border-[#1b4332]/35 overflow-hidden shadow-soft hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group ${
                    isFeatured ? "lg:col-span-3 sm:flex-row" : "lg:col-span-2"
                  }`}
                >
                  {/* Image Container */}
                  <div
                    className={`relative overflow-hidden shrink-0 ${
                      isFeatured ? "h-48 sm:h-auto sm:w-5/12" : "h-44 w-full"
                    }`}
                  >
                    <img
                      src={area.image}
                      alt={area.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#143527]/75 via-[#143527]/15 to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#143527]/85 backdrop-blur-xs text-[10px] font-bold tracking-widest text-amber-300 border border-white/15">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Content Container */}
                  <div className={`p-5 sm:p-6 flex-1 flex flex-col justify-between relative ${isFeatured ? "" : ""}`}>
                    <div>
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-[#fef3c7] border border-[#b45309]/20 flex items-center justify-center shrink-0 group-hover:bg-[#1b4332] transition-colors">
                          {getIconWidget(area.icon, "text-[#b45309] group-hover:text-amber-300 transition-colors", 19)}
                        </div>
                        <h3 className="font-display font-bold text-base sm:text-lg text-[#1b4332] leading-snug group-hover:text-[#b45309] transition-colors">
                          {area.title}
                        </h3>
                      </div>

                      <p className="text-stone-600 text-xs sm:text-[13px] leading-relaxed">
                        {area.description}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#b45309] group-hover:text-[#1b4332] transition-colors">
                        {isFeatured ? "Explore Initiative" : "Learn More"}
                      </span>
                      <span className="w-7 h-7 rounded-full bg-[#f5f2eb] group-hover:bg-[#1b4332] text-[#1b4332] group-hover:text-white flex items-center justify-center transition-all">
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
          <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-[#1b4332] tracking-tight">
            Featured Social Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.slice(0, 2).map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-3xl border border-[#e7e5e4] overflow-hidden shadow-soft hover:shadow-soft-lg transition-all flex flex-col"
            >
              <div className="relative h-60 overflow-hidden bg-stone-900">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-[#1b4332] flex items-center space-x-1 shadow">
                  <MapPin size={11} className="text-[#b45309]" />
                  <span>{project.location}</span>
                </div>
              </div>

              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-display font-bold text-xl text-[#1b4332] tracking-tight mb-2">
                    {project.title}
                  </h3>
                  <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#e7e5e4] flex items-center justify-between">
                  <span className="text-xs text-stone-500 font-semibold">
                    Beneficiaries:{" "}
                    <strong className="text-stone-800">
                      {project.beneficiaries}
                    </strong>
                  </span>
                  <Link
                    href="/projects"
                    className="text-xs font-bold text-[#b45309] hover:underline flex items-center space-x-1"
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
            <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-[#1b4332] tracking-tight">
              Moments from Ground Drives
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm mt-2 leading-relaxed">
              Field snapshots from our Sugauli hospital foundation ceremony, rural medical camps, and community outreach drives.
            </p>
          </div>

          <Link
            href="/gallery"
            className="text-xs font-bold uppercase tracking-wider bg-[#f5f2eb] hover:bg-[#1b4332] px-5 py-3 rounded-2xl border border-[#e7e5e4] shadow-soft text-[#1b4332] hover:text-white transition-all flex items-center space-x-2 shrink-0 group"
          >
            <span>View All Photos ({GALLERY_IMAGES.length})</span>
            <ArrowRight size={14} className="text-[#b45309] group-hover:text-amber-300 group-hover:translate-x-0.5 transition-all" />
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
                className={`relative rounded-3xl overflow-hidden bg-[#f5f2eb] group border border-[#e7e5e4] hover:border-[#1b4332]/40 shadow-soft hover:shadow-soft-lg transition-all duration-300 ${
                  isHeroTile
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
                    <div className="absolute inset-0 bg-gradient-to-t from-[#143527]/90 via-[#143527]/20 to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#b45309] text-white text-[10px] font-bold uppercase tracking-wider shadow">
                      Featured Moment
                    </span>
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                      <p className="text-xs sm:text-sm text-white font-semibold leading-snug line-clamp-2 drop-shadow">
                        {img.caption}
                      </p>
                      <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-xs border border-white/25 text-white flex items-center justify-center shrink-0 group-hover:bg-[#b45309] group-hover:border-[#b45309] transition-colors">
                        <ArrowRight size={14} />
                      </span>
                    </div>
                  </>
                ) : isMoreTile ? (
                  <div className="absolute inset-0 bg-[#143527]/75 group-hover:bg-[#143527]/85 backdrop-blur-[1px] transition-colors flex flex-col items-center justify-center text-center p-3">
                    <span className="font-display font-black text-2xl sm:text-3xl text-amber-300">
                      +{GALLERY_IMAGES.length - 5}
                    </span>
                    <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white mt-1">
                      More Field Photos
                    </span>
                    <span className="mt-2 inline-flex items-center space-x-1 text-[10px] font-semibold text-amber-200 group-hover:translate-x-0.5 transition-transform">
                      <span>Open Gallery</span>
                      <ChevronRight size={12} />
                    </span>
                  </div>
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-t from-[#143527]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3.5">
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
      <section className="bg-[#f5f2eb]/60 py-16 border-t border-[#e7e5e4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1b4332] tracking-tight">
              Guiding Leadership of Dev Prabha Foundation
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FOUNDERS.map((member) => (
              <Link
                key={member.slug}
                href={`/leadership/${member.slug}`}
                className="group bg-white rounded-3xl p-6 border border-[#e7e5e4] hover:border-[#1b4332]/40 shadow-soft hover:shadow-soft-lg transition-all flex flex-col items-center text-center justify-between space-y-4"
              >
                <div className="flex flex-col items-center space-y-4">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#b45309]/30 shadow-inner">
                    <img
                      src={member.image}
                      alt={member.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div>
                    <h4 className="font-display font-bold text-lg text-[#1b4332] group-hover:text-[#b45309] transition-colors">
                      {member.name}
                    </h4>
                    <span className="text-[11px] font-semibold text-[#b45309] block leading-tight mt-0.5">
                      {member.role}
                    </span>
                  </div>

                  <p className="text-xs text-stone-600 leading-relaxed">
                    {member.bio}
                  </p>
                </div>

                <span className="inline-flex items-center space-x-1 text-xs font-bold uppercase tracking-wider text-[#1b4332] group-hover:text-[#b45309] pt-2">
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
