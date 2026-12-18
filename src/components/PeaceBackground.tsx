"use client";

import React from "react";
import Image from "next/image";

const DOVES = [
  {
    id: "dove-1",
    top: "10%",
    size: 46,
    duration: "34s",
    delay: "-6s",
    color: "#123B60",
    opacity: 0.16,
  },
  {
    id: "dove-2",
    top: "20%",
    size: 34,
    duration: "42s",
    delay: "-22s",
    color: "#1E6F5C",
    opacity: 0.14,
  },
] as const;

const BREEZE_LEAVES = [
  { id: "leaf-1", left: "78%", top: "14%", size: 18, duration: "15s", delay: "-2s", color: "#26966A", opacity: 0.35 },
  { id: "leaf-2", left: "86%", top: "24%", size: 15, duration: "18s", delay: "-8s", color: "#4D9B4A", opacity: 0.3 },
  { id: "leaf-3", left: "14%", top: "58%", size: 16, duration: "20s", delay: "-5s", color: "#26966A", opacity: 0.25 },
  { id: "leaf-4", left: "66%", top: "18%", size: 14, duration: "17s", delay: "-11s", color: "#D5A64A", opacity: 0.28 },
] as const;

const SUN_MOTES = [
  { id: "mote-1", left: "18%", bottom: "20%", size: 7, duration: "12s", delay: "-2s", color: "#FDE68A" },
  { id: "mote-2", left: "36%", bottom: "16%", size: 9, duration: "14s", delay: "-6s", color: "#FCD34D" },
  { id: "mote-3", left: "48%", bottom: "18%", size: 10, duration: "11s", delay: "-4s", color: "#FDE68A" },
  { id: "mote-4", left: "58%", bottom: "22%", size: 8, duration: "15s", delay: "-9s", color: "#A7F3D0" },
  { id: "mote-5", left: "74%", bottom: "18%", size: 7, duration: "13s", delay: "-5s", color: "#FDE68A" },
] as const;

function PeaceDoveSvg({
  size,
  color,
  opacity,
}: {
  size: number;
  color: string;
  opacity: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity }}
    >
      <path
        d="M10 38C18 36 25 32 32 31C39 30 45 27 50 22C49 27 45 32 39 35C35 37 29 39 22 41C17 42 13 41 10 38Z"
        fill={color}
      />
      <path
        className="animate-peace-wing"
        d="M27 32C25 21 31 12 41 8C37 16 36 23 37 30C33 31 30 31 27 32Z"
        fill={color}
      />
      <path
        d="M23 34C19 26 20 19 26 14C25 21 26 27 29 32L23 34Z"
        fill={color}
        fillOpacity="0.6"
      />
      <path
        d="M49 22C53 20 56 18 59 16"
        stroke="#26966A"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <ellipse cx="55" cy="17.5" rx="2.2" ry="1.1" transform="rotate(-28 55 17.5)" fill="#26966A" />
    </svg>
  );
}

export default function PeaceBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
    >
      {/* 1. Scenic Sunrise & Rural Fields Backdrop */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-peace-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_85%]"
        />
      </div>

      {/* 2. Ultra-Light Text-Area Readability Wash (keeps landscape vivid & clear) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 46% 52% at 24% 38%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.10) 58%, rgba(255,255,255,0) 100%)",
        }}
      />

      {/* 2b. Smooth Left & Right Edge White Vignette (Desktop/Tablet Only) */}
      <div
        className="hidden md:block absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.28) 5%, rgba(255,255,255,0) 13%, rgba(255,255,255,0) 87%, rgba(255,255,255,0.28) 95%, rgba(255,255,255,0.72) 100%)",
        }}
      />

      {/* 3. Subtle Breathing Golden Sunrise Glow */}
      <div className="animate-hero-float-slow absolute bottom-10 left-[44%] -translate-x-1/2 w-[360px] h-[220px] rounded-full bg-amber-300/25 blur-3xl" />

      {/* 4. Gentle Gliding Peace Doves in Upper Sky */}
      {DOVES.map((dove) => (
        <div
          key={dove.id}
          className="animate-peace-dove absolute left-0"
          style={
            {
              top: dove.top,
              animationDelay: dove.delay,
              "--dove-duration": dove.duration,
            } as React.CSSProperties
          }
        >
          <PeaceDoveSvg size={dove.size} color={dove.color} opacity={dove.opacity} />
        </div>
      ))}

      {/* 5. Drifting Leaves in Morning Breeze */}
      {BREEZE_LEAVES.map((leaf) => (
        <div
          key={leaf.id}
          className="animate-peace-leaf absolute"
          style={
            {
              left: leaf.left,
              top: leaf.top,
              animationDelay: leaf.delay,
              "--leaf-duration": leaf.duration,
            } as React.CSSProperties
          }
        >
          <svg
            width={leaf.size}
            height={leaf.size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ opacity: leaf.opacity }}
          >
            <path
              d="M19.5 4.5C12.5 4.5 6.5 9.5 4.5 19.5C14.5 17.5 19.5 11.5 19.5 4.5Z"
              fill={leaf.color}
              fillOpacity="0.55"
              stroke={leaf.color}
              strokeWidth="1.1"
            />
          </svg>
        </div>
      ))}

      {/* 6. Warm Rising Morning Sun Motes */}
      {SUN_MOTES.map((mote) => (
        <span
          key={mote.id}
          className="animate-peace-mote absolute rounded-full blur-[1px]"
          style={
            {
              left: mote.left,
              bottom: mote.bottom,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              backgroundColor: mote.color,
              opacity: 0.45,
              animationDelay: mote.delay,
              "--mote-duration": mote.duration,
            } as React.CSSProperties
          }
        />
      ))}

      {/* 7. Smooth Curved Sky-Blue & White Bottom Wave Transition */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute -bottom-px left-0 w-full h-10 sm:h-14 lg:h-16"
      >
        <defs>
          <linearGradient id="heroWaveBlue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#BAE6FD" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0.62" />
          </linearGradient>
        </defs>
        {/* Translucent sky-blue sweeping wave */}
        <path
          d="M0,44 C320,104 680,102 1040,56 C1220,33 1350,18 1440,8 L1440,120 L0,120 Z"
          fill="url(#heroWaveBlue)"
        />
        {/* Crisp white/page-background foreground curve */}
        <path
          d="M0,78 C360,118 760,112 1140,66 C1280,49 1380,36 1440,28 L1440,120 L0,120 Z"
          fill="#f8fafc"
        />
      </svg>
    </div>
  );
}
