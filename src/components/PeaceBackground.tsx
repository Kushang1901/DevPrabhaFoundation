"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  HERO_BG_SRC,
  HORIZON_V,
  SUN_UV,
  computeCoverTransform,
  createBranchFallbackAssets,
  createSunriseWebGL,
  imageUvToScreen,
  sampleWindGust,
  type BranchFallbackAssets,
  type CoverTransform,
  type SunriseWebGLController,
} from "./sunriseScene";

interface GrassBlade {
  /** Horizontal position in image UV space (0..1) */
  u: number;
  /** Depth band: 0 = mid-field shorter row, 1 = foreground tall row */
  layer: number;
  /** Root vertical position in screen pixels relative to bottom (negative moves up) */
  rootOffsetFrac: number;
  /** Blade height in px scaled by viewport height */
  height: number;
  /** Base stroke width in px */
  width: number;
  /** Natural lean bias (-1..1) */
  lean: number;
  /** Individual flutter phase */
  phase: number;
  /** Stiffness multiplier (lower bends further) */
  flex: number;
  /** Hue/shade variation (0..1) */
  shade: number;
  /** Whether this stalk carries a delicate golden paddy panicle tip */
  hasSeedHead: boolean;
}

interface MorningBird {
  /** Horizontal UV position (can loop slightly beyond 0..1) */
  u: number;
  /** Vertical UV position */
  v: number;
  speedU: number;
  scale: number;
  flapSpeed: number;
  phase: number;
  bobAmp: number;
  alpha: number;
}

interface PollenMote {
  xFrac: number;
  yFrac: number;
  size: number;
  vy: number;
  driftSpeed: number;
  phase: number;
  warmth: number;
  baseAlpha: number;
}

interface BreezeLeaf {
  u: number;
  v: number;
  speedU: number;
  speedV: number;
  size: number;
  rot: number;
  rotSpeed: number;
  swayPhase: number;
  swayFreq: number;
  swayAmpU: number;
  flipSpeed: number;
  flipPhase: number;
  hue: string;
  veinColor: string;
  alpha: number;
  /** "falling" drifts down from the top-right branch; "ground" skims/tumbles low above the field */
  kind: "falling" | "ground";
  spawnIdx: number;
}

function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function buildGrassBlades(isMobile: boolean): GrassBlade[] {
  const rng = seededRandom(20342017);
  const blades: GrassBlade[] = [];
  // Three lush depth bands arranged in natural organic tufts (tuned vertex count for silky scroll FPS)
  const backTufts = isMobile ? 16 : 32;
  const midTufts = isMobile ? 18 : 34;
  const frontTufts = isMobile ? 15 : 28;

  // Back soft band (layer 0) blending straight out of the sunlit photographic paddy
  for (let i = 0; i < backTufts; i++) {
    const tuftU = -0.03 + ((i + rng() * 0.85) / backTufts) * 1.06;
    const tuftSize = isMobile ? 2 : 3;
    for (let j = 0; j < tuftSize; j++) {
      blades.push({
        u: tuftU + (rng() - 0.5) * 0.018,
        layer: 0,
        rootOffsetFrac: 0.012 + rng() * 0.018,
        height: 22 + rng() * 24,
        width: 2.1 + rng() * 1.5,
        lean: 0.08 + rng() * 0.24,
        phase: rng() * Math.PI * 2,
        flex: 0.88 + rng() * 0.55,
        shade: rng(),
        hasSeedHead: false,
      });
    }
  }

  // Mid lush band (layer 1) clearly rising and sweeping gracefully above the blue wave
  for (let i = 0; i < midTufts; i++) {
    const tuftU = -0.03 + ((i + rng() * 0.85) / midTufts) * 1.06;
    const tuftSize = isMobile ? 2 : 3 + (rng() > 0.5 ? 1 : 0);
    for (let j = 0; j < tuftSize; j++) {
      blades.push({
        u: tuftU + (rng() - 0.5) * 0.020,
        layer: 1,
        rootOffsetFrac: -0.002 + rng() * 0.018,
        height: 32 + rng() * 32,
        width: 2.4 + rng() * 1.9,
        lean: 0.10 + rng() * 0.26,
        phase: rng() * Math.PI * 2,
        flex: 1.0 + rng() * 0.65,
        shade: rng(),
        hasSeedHead: rng() > 0.78,
      });
    }
  }

  // Foreground hero stalks (layer 2) with tall curved swaying blades & sunlit paddy heads
  for (let i = 0; i < frontTufts; i++) {
    const tuftU = -0.03 + ((i + rng() * 0.88) / frontTufts) * 1.06;
    const tuftSize = isMobile ? 2 : 2 + (rng() > 0.55 ? 1 : 0);
    for (let j = 0; j < tuftSize; j++) {
      blades.push({
        u: tuftU + (rng() - 0.5) * 0.015,
        layer: 2,
        rootOffsetFrac: -0.014 + rng() * 0.014,
        height: 44 + rng() * 36,
        width: 2.6 + rng() * 1.9,
        lean: 0.10 + rng() * 0.28,
        phase: rng() * Math.PI * 2,
        flex: 1.1 + rng() * 0.72,
        shade: rng(),
        hasSeedHead: rng() > 0.58,
      });
    }
  }

  return blades;
}

function buildBirds(isMobile: boolean): MorningBird[] {
  const flock: MorningBird[] = [
    // Lead V-group gliding gracefully above the sunlit horizon
    { u: 0.14, v: 0.24, speedU: 0.016, scale: 1.0, flapSpeed: 4.1, phase: 0.0, bobAmp: 0.004, alpha: 0.34 },
    { u: 0.115, v: 0.262, speedU: 0.0158, scale: 0.82, flapSpeed: 4.4, phase: 1.2, bobAmp: 0.0035, alpha: 0.29 },
    { u: 0.095, v: 0.228, speedU: 0.0162, scale: 0.74, flapSpeed: 4.6, phase: 2.5, bobAmp: 0.003, alpha: 0.25 },
    { u: 0.072, v: 0.252, speedU: 0.0155, scale: 0.68, flapSpeed: 4.3, phase: 3.7, bobAmp: 0.003, alpha: 0.22 },
    // Higher distant solitary bird drifting peacefully near sunrise clouds
    { u: 0.56, v: 0.32, speedU: 0.011, scale: 0.62, flapSpeed: 3.5, phase: 1.9, bobAmp: 0.0025, alpha: 0.21 },
  ];

  if (!isMobile) {
    flock.push(
      { u: 0.64, v: 0.18, speedU: 0.0125, scale: 0.72, flapSpeed: 3.9, phase: 4.1, bobAmp: 0.003, alpha: 0.24 },
      { u: 0.615, v: 0.20, speedU: 0.0123, scale: 0.58, flapSpeed: 4.2, phase: 5.2, bobAmp: 0.0025, alpha: 0.19 },
      { u: 0.33, v: 0.44, speedU: 0.0185, scale: 0.85, flapSpeed: 4.7, phase: 0.7, bobAmp: 0.0035, alpha: 0.24 }
    );
  }

  return flock;
}

function buildMotes(isMobile: boolean): PollenMote[] {
  const rng = seededRandom(80122026);
  const count = isMobile ? 16 : 34;
  return Array.from({ length: count }, () => ({
    xFrac: rng(),
    yFrac: 0.22 + rng() * 0.76,
    size: 1.3 + rng() * 2.8,
    vy: 0.008 + rng() * 0.018,
    driftSpeed: 0.006 + rng() * 0.014,
    phase: rng() * Math.PI * 2,
    warmth: rng(),
    baseAlpha: 0.18 + rng() * 0.42,
  }));
}

function buildLeaves(isMobile: boolean): BreezeLeaf[] {
  const rng = seededRandom(94802593);
  const fallingCount = isMobile ? 14 : 30;
  const groundCount = isMobile ? 6 : 12;
  const palette: Array<{ hue: string; vein: string }> = [
    { hue: "#4E8F2E", vein: "rgba(254, 249, 195, 0.62)" },
    { hue: "#65A324", vein: "rgba(254, 243, 199, 0.60)" },
    { hue: "#247F5A", vein: "rgba(236, 253, 245, 0.55)" },
    { hue: "#76AA22", vein: "rgba(254, 249, 195, 0.62)" },
    { hue: "#A99A2E", vein: "rgba(254, 243, 199, 0.58)" },
    { hue: "#557F1E", vein: "rgba(254, 240, 138, 0.54)" },
    { hue: "#BA8E30", vein: "rgba(255, 248, 205, 0.56)" },
  ];

  const leaves: BreezeLeaf[] = [];

  // Route falling leaves prominently through the open sky corridors (left sky, center gap between
  // headline & carousel, upper canopy, and right edge) so a rich cascade is always clearly visible
  for (let i = 0; i < fallingCount; i++) {
    const swatch = palette[Math.floor(rng() * palette.length)];
    const depth = rng();
    const corridor = i % 4;
    let startU: number;
    let startV: number;
    if (corridor === 0) {
      // Center open sky channel between headline & photo carousel
      startU = 0.36 + rng() * 0.22;
      startV = 0.08 + rng() * 0.78;
    } else if (corridor === 1) {
      // Upper left & top sky opening
      startU = 0.04 + rng() * 0.34;
      startV = 0.06 + rng() * 0.42;
    } else if (corridor === 2) {
      // Falling directly out of the overhanging top-right branch canopy
      startU = 0.52 + rng() * 0.48;
      startV = 0.02 + rng() * 0.28;
    } else {
      // Full natural diagonal drift across entire sky & right edge
      startU = 0.04 + rng() * 0.96;
      startV = 0.14 + rng() * 0.74;
    }
    leaves.push({
      u: startU,
      v: startV,
      speedU: -0.015 - rng() * 0.018 - depth * 0.008,
      speedV: 0.032 + rng() * 0.032 + depth * 0.016,
      size: 6.5 + depth * 6.8,
      rot: rng() * Math.PI * 2,
      rotSpeed: (rng() - 0.5) * 2.2,
      swayPhase: rng() * Math.PI * 2,
      swayFreq: 1.05 + rng() * 1.15,
      swayAmpU: 0.020 + rng() * 0.024,
      flipSpeed: 1.6 + rng() * 2.1,
      flipPhase: rng() * Math.PI * 2,
      hue: swatch.hue,
      veinColor: swatch.vein,
      alpha: 0.66 + depth * 0.26,
      kind: "falling",
      spawnIdx: i,
    });
  }

  // Fallen leaves skimming & tumbling visibly across the sunlit golden meadow above the wave
  for (let i = 0; i < groundCount; i++) {
    const swatch = palette[(i + 1) % palette.length];
    leaves.push({
      u: rng(),
      v: 0.855 + rng() * 0.095,
      speedU: 0.028 + rng() * 0.028,
      speedV: 0,
      size: 5.5 + rng() * 4.5,
      rot: rng() * Math.PI * 2,
      rotSpeed: (rng() - 0.5) * 2.8,
      swayPhase: rng() * Math.PI * 2,
      swayFreq: 1.5 + rng() * 1.2,
      swayAmpU: 0.009 + rng() * 0.011,
      flipSpeed: 2.1 + rng() * 1.9,
      flipPhase: rng() * Math.PI * 2,
      hue: swatch.hue,
      veinColor: swatch.vein,
      alpha: 0.72 + rng() * 0.20,
      kind: "ground",
      spawnIdx: i,
    });
  }

  return leaves;
}

/**
 * Matches the vertical curve height of the decorative foreground wave at normalized x (0..1)
 * so grass roots sit nestled naturally inside the wave crest and tips wave openly above it.
 */
function waveTopOffsetPx(xNorm: number, height: number, width: number): number {
  const waveH = width >= 1024 ? 64 : width >= 640 ? 56 : 40;
  // Mirrors SVG blue wave: M0,44 C320,104 680,102 1040,56 C1220,33 1350,18 1440,8
  const p = Math.max(0, Math.min(1, xNorm));
  let svgY: number;
  if (p < 0.722) {
    const t = p / 0.722;
    const mt = 1 - t;
    svgY = mt * mt * mt * 44 + 3 * mt * mt * t * 104 + 3 * mt * t * t * 102 + t * t * t * 56;
  } else {
    const t = (p - 0.722) / 0.278;
    const mt = 1 - t;
    svgY = mt * mt * mt * 56 + 3 * mt * mt * t * 33 + 3 * mt * t * t * 18 + t * t * t * 8;
  }
  const waveVisibleFromBottom = ((120 - svgY) / 120) * waveH;
  return Math.max(0, Math.min(height, waveVisibleFromBottom));
}

function drawBird(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  wingAngle: number,
  alpha: number
) {
  const span = 11 * scale;
  const lift = wingAngle * 6.5 * scale;
  const droop = Math.max(0, -wingAngle) * 2.5 * scale;

  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = `rgba(30, 58, 95, ${alpha.toFixed(3)})`;
  ctx.lineWidth = Math.max(1.0, 1.45 * scale);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.beginPath();
  ctx.moveTo(-span, -lift + droop * 0.4);
  ctx.quadraticCurveTo(-span * 0.45, -lift * 0.65 - 2 * scale, 0, 0);
  ctx.quadraticCurveTo(span * 0.45, -lift * 0.65 - 2 * scale, span, -lift + droop * 0.4);
  ctx.stroke();

  ctx.restore();
}

function drawLeaf(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rot: number,
  flipScaleY: number,
  color: string,
  veinColor: string,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  // 3D tumbling foreshortening as the falling leaf rolls softly in the air
  ctx.scale(1, Math.max(0.22, Math.abs(flipScaleY)));
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;

  // Organic pointed botanical leaf with tiny stem
  ctx.beginPath();
  ctx.moveTo(-size, 0);
  ctx.quadraticCurveTo(-size * 0.12, -size * 0.68, size, 0);
  ctx.quadraticCurveTo(-size * 0.12, size * 0.68, -size, 0);
  ctx.closePath();
  ctx.fill();

  // Soft golden mid-vein & tiny stem
  ctx.strokeStyle = veinColor;
  ctx.lineWidth = Math.max(0.65, size * 0.085);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-size * 1.25, 0);
  ctx.lineTo(size * 0.80, 0);
  ctx.stroke();

  // Delicate sunlit upper edge highlight
  ctx.strokeStyle = "rgba(255, 251, 214, 0.32)";
  ctx.lineWidth = Math.max(0.5, size * 0.06);
  ctx.beginPath();
  ctx.moveTo(-size * 0.65, -size * 0.16);
  ctx.quadraticCurveTo(0, -size * 0.44, size * 0.65, -size * 0.08);
  ctx.stroke();

  ctx.restore();
}

function makeRadialSprite(
  size: number,
  stops: Array<[number, string]>
): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  if (ctx) {
    const half = size / 2;
    const g = ctx.createRadialGradient(half, half, 0, half, half, half);
    for (const [offset, color] of stops) {
      g.addColorStop(offset, color);
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  return c;
}

function makeSheenSprite(): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 8;
  const ctx = c.getContext("2d");
  if (ctx) {
    const g = ctx.createLinearGradient(0, 0, 256, 0);
    g.addColorStop(0, "rgba(240, 232, 120, 0)");
    g.addColorStop(0.5, "rgba(248, 238, 138, 1)");
    g.addColorStop(1, "rgba(240, 232, 120, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 8);
  }
  return c;
}

export default function PeaceBackground() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const glCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fxCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [liveReady, setLiveReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const glCanvas = glCanvasRef.current;
    const fxCanvas = fxCanvasRef.current;
    if (!container || !glCanvas || !fxCanvas) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    let disposed = false;
    let bootRaf = 0;
    let bootTimer: ReturnType<typeof setTimeout> | null = null;
    let rafId = 0;
    let isRunning = false;
    let isVisible = true;
    let lastTimestamp = 0;
    let lastRenderTime = 0;
    let elapsed = 0;
    // Calm nature motion stays completely silky at ~32 FPS while cutting CPU/GPU usage in half
    const MIN_FRAME_MS = 30;

    let width = container.clientWidth || 1280;
    let height = container.clientHeight || 720;
    let cover: CoverTransform = computeCoverTransform(width, height);
    let isMobile = width < 768;
    // Mobile browsers (especially iOS WebKit) skip WebGL so there is zero black-screen risk,
    // while still running the fast downsampled Canvas 2D swaying tree branch smoothly!
    const allowWebGL = !isMobile;

    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    let glController: SunriseWebGLController | null = null;
    const fxCtx = fxCanvas.getContext("2d");

    // Pre-baked offscreen sprites eliminate hundreds of per-frame gradient allocations
    const warmMoteSprite = makeRadialSprite(32, [
      [0, "rgba(255, 248, 200, 1)"],
      [0.48, "rgba(253, 224, 120, 0.45)"],
      [1, "rgba(253, 224, 120, 0)"],
    ]);
    const mintMoteSprite = makeRadialSprite(32, [
      [0, "rgba(236, 253, 245, 1)"],
      [0.48, "rgba(187, 247, 208, 0.38)"],
      [1, "rgba(187, 247, 208, 0)"],
    ]);
    const sunHaloSprite = makeRadialSprite(256, [
      [0, "rgba(255, 240, 178, 0.24)"],
      [0.28, "rgba(255, 218, 128, 0.11)"],
      [0.62, "rgba(255, 205, 118, 0.035)"],
      [1, "rgba(255, 200, 110, 0)"],
    ]);
    const sunBeamSprite = makeRadialSprite(160, [
      [0, "rgba(255, 240, 180, 0.06)"],
      [0.45, "rgba(255, 224, 140, 0.025)"],
      [1, "rgba(255, 215, 128, 0)"],
    ]);
    const sheenSprite = makeSheenSprite();

    // Shared vertical grass gradients cached per resize (6 batched fills/frame instead of 530 gradients!)
    let grassGradients: CanvasGradient[] = [];
    const rebuildGrassGradients = () => {
      if (!fxCtx) return;
      const topY = Math.max(0, height - 115);
      const botY = height + 6;
      const makeGrad = (top: string, mid: string, bot: string) => {
        const g = fxCtx.createLinearGradient(0, topY, 0, botY);
        g.addColorStop(0, top);
        g.addColorStop(0.55, mid);
        g.addColorStop(1, bot);
        return g;
      };
      // [layer0 cool, layer0 sunlit, layer1 cool, layer1 sunlit, layer2 cool, layer2 sunlit]
      grassGradients = [
        makeGrad("rgba(116, 148, 42, 0.42)", "rgba(88, 118, 28, 0.45)", "rgba(52, 82, 18, 0.40)"),
        makeGrad("rgba(196, 188, 66, 0.46)", "rgba(156, 158, 44, 0.48)", "rgba(88, 108, 24, 0.42)"),
        makeGrad("rgba(122, 156, 42, 0.64)", "rgba(92, 124, 28, 0.66)", "rgba(52, 84, 18, 0.60)"),
        makeGrad("rgba(212, 200, 74, 0.68)", "rgba(168, 168, 48, 0.70)", "rgba(92, 114, 26, 0.64)"),
        makeGrad("rgba(130, 166, 44, 0.80)", "rgba(98, 132, 30, 0.82)", "rgba(56, 86, 18, 0.76)"),
        makeGrad("rgba(222, 208, 82, 0.84)", "rgba(178, 176, 52, 0.86)", "rgba(96, 118, 26, 0.80)"),
      ];
    };

    let grassBlades = buildGrassBlades(isMobile);
    let birds = buildBirds(isMobile);
    let motes = buildMotes(isMobile);
    let leaves = buildLeaves(isMobile);

    const resizeAll = () => {
      if (!container || disposed) return;
      const nextW = Math.max(1, container.clientWidth);
      const nextH = Math.max(1, container.clientHeight);
      const nextMobile = nextW < 768;

      width = nextW;
      height = nextH;

      // Cap 2D canvas DPR to keep HiDPI scrolling ultra-smooth (~61% less pixel fillrate at dpr=2)
      const dpr = Math.min(window.devicePixelRatio || 1, nextMobile ? 1 : 1.25);
      fxCanvas.width = Math.max(1, Math.round(width * dpr));
      fxCanvas.height = Math.max(1, Math.round(height * dpr));
      if (fxCtx) {
        fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        rebuildGrassGradients();
      }

      if (glController) {
        cover = glController.resize(width, height, Math.min(window.devicePixelRatio || 1, 1.25));
      } else {
        cover = computeCoverTransform(width, height);
      }

      if (nextMobile !== isMobile) {
        isMobile = nextMobile;
        grassBlades = buildGrassBlades(isMobile);
        birds = buildBirds(isMobile);
        motes = buildMotes(isMobile);
        leaves = buildLeaves(isMobile);
      }
    };

    const drawOverlay = (t: number, dt: number) => {
      if (!fxCtx) return;
      fxCtx.clearRect(0, 0, width, height);

      const sunPt = imageUvToScreen(SUN_UV.x, SUN_UV.y, width, height, cover);
      const horizonPt = imageUvToScreen(0.5, HORIZON_V, width, height, cover);
      const breezeBias = smoothMouseX * 0.24;

      // 0. Fallback soft rays, golden wind sheen & swaying branch (only when WebGL is unavailable)
      if (!glController) {
        drawFallbackAtmosphere(t);
      }

      // 1. Distant gliding morning birds in upper sky
      for (const bird of birds) {
        bird.u += bird.speedU * dt;
        if (bird.u > 1.12) {
          bird.u = -0.10 - (bird.phase % 0.08);
        }
        const bobV = Math.sin(t * 0.9 + bird.phase) * bird.bobAmp;
        const pos = imageUvToScreen(bird.u, bird.v + bobV, width, height, cover);
        if (pos.x < -40 || pos.x > width + 40 || pos.y < -30 || pos.y > horizonPt.y - 12) {
          continue;
        }
        const wingAngle = Math.sin(t * bird.flapSpeed + bird.phase);
        drawBird(fxCtx, pos.x, pos.y, bird.scale, wingAngle, bird.alpha);
      }

      // 2. Drifting morning pollen / sunlit dew motes (single drawImage per mote using cached sprite!)
      for (const mote of motes) {
        mote.yFrac -= mote.vy * dt;
        mote.xFrac += (Math.sin(t * 0.55 + mote.phase) * 0.008 + mote.driftSpeed * 0.35 + breezeBias * 0.01) * dt;
        if (mote.yFrac < 0.08) {
          mote.yFrac = 0.92;
          mote.xFrac = (mote.xFrac + 0.37) % 1;
        }
        if (mote.xFrac > 1.04) mote.xFrac = -0.04;
        if (mote.xFrac < -0.04) mote.xFrac = 1.04;

        const mx = mote.xFrac * width;
        const my = mote.yFrac * height;
        const dxSun = (mx - sunPt.x) / Math.max(180, width * 0.42);
        const dySun = (my - sunPt.y) / Math.max(180, height * 0.65);
        const sunBoost = Math.exp(-(dxSun * dxSun + dySun * dySun) * 1.4);
        const twinkle = 0.55 + 0.45 * Math.sin(t * 1.85 + mote.phase);
        const alpha = Math.min(0.85, mote.baseAlpha * twinkle * (0.45 + 0.95 * sunBoost));

        const diameter = mote.size * (0.85 + 0.35 * sunBoost) * 4.2;
        const half = diameter * 0.5;
        fxCtx.globalAlpha = alpha;
        fxCtx.drawImage(mote.warmth > 0.25 ? warmMoteSprite : mintMoteSprite, mx - half, my - half, diameter, diameter);
      }
      fxCtx.globalAlpha = 1;

      // 3. Abundant pendulum-falling leaves from top-right branch + low drifting fallen leaves
      for (const leaf of leaves) {
        if (leaf.kind === "falling") {
          const swing = Math.sin(t * leaf.swayFreq + leaf.swayPhase);
          const descentPulse = 0.65 + 0.55 * (1 - Math.abs(swing));
          const lateralPendulum = Math.cos(t * leaf.swayFreq + leaf.swayPhase) * leaf.swayAmpU;

          leaf.u += (leaf.speedU + lateralPendulum + breezeBias * 0.022) * dt;
          leaf.v += (leaf.speedV * descentPulse) * dt;
          leaf.rot += (leaf.rotSpeed * 0.55 + swing * 1.4) * dt;

          if (leaf.v > 0.96 || leaf.u < -0.04) {
            const seed = (leaf.spawnIdx * 0.6180339 + t * 0.13) % 1;
            const seed2 = (leaf.spawnIdx * 0.381966 + t * 0.09) % 1;
            leaf.u = leaf.spawnIdx % 4 === 1 ? 0.18 + seed * 0.42 : 0.46 + seed * 0.58;
            leaf.v = -0.02 + seed2 * 0.24;
          }

          const lp = imageUvToScreen(leaf.u, leaf.v, width, height, cover);
          if (lp.x > -24 && lp.x < width + 24 && lp.y > -24 && lp.y < height + 24) {
            const flipY = Math.sin(t * leaf.flipSpeed + leaf.flipPhase);
            const settleFade = leaf.v > 0.88 ? Math.max(0.2, 1 - (leaf.v - 0.88) / 0.10) : 1;
            drawLeaf(fxCtx, lp.x, lp.y, leaf.size, leaf.rot, flipY, leaf.hue, leaf.veinColor, leaf.alpha * settleFade);
          }
        } else {
          const gust = sampleWindGust(leaf.u, t, breezeBias);
          leaf.u += (leaf.speedU * (0.7 + 0.55 * Math.max(0, gust + 0.4))) * dt;
          leaf.rot += (leaf.rotSpeed + gust * 1.9) * dt;
          if (leaf.u > 1.06) {
            leaf.u = -0.05;
            leaf.v = 0.895 + (((leaf.spawnIdx * 0.37 + t * 0.05) % 1) * 0.075);
          }
          const bobV = Math.sin(t * leaf.swayFreq * 1.5 + leaf.swayPhase) * 0.008;
          const lp = imageUvToScreen(leaf.u, leaf.v + bobV, width, height, cover);
          if (lp.x > -24 && lp.x < width + 24 && lp.y > -24 && lp.y < height + 24) {
            const flipY = Math.sin(t * leaf.flipSpeed + leaf.flipPhase);
            drawLeaf(fxCtx, lp.x, lp.y, leaf.size, leaf.rot, flipY, leaf.hue, leaf.veinColor, leaf.alpha);
          }
        }
      }

      // 4. Batched 3-layer grass rendering (6 gradient fills + 1 seed-head batch instead of 530 gradients!)
      const heightScale = Math.max(0.76, Math.min(1.24, height / 680));
      const sunHalfSpan = Math.max(180, width * 0.25);
      const grainHeads: Array<[number, number, number, boolean]> = [];

      for (let layer = 0; layer <= 2; layer++) {
        const isFront = layer === 2;
        const isMid = layer === 1;
        const midFactor = isFront ? 0.42 : isMid ? 0.34 : 0.28;
        const tipFactor = isFront ? 0.86 : isMid ? 0.72 : 0.58;
        const halfWScale = isFront ? 0.78 : isMid ? 0.72 : 0.62;

        for (let sunlit = 0; sunlit <= 1; sunlit++) {
          const grad = grassGradients[layer * 2 + sunlit];
          if (!grad) continue;
          fxCtx.fillStyle = grad;
          fxCtx.beginPath();

          for (const blade of grassBlades) {
            if (blade.layer !== layer) continue;
            const xNorm = (blade.u - cover.offsetX) / cover.scaleX;
            if (xNorm < -0.05 || xNorm > 1.05) continue;

            const baseX = xNorm * width;
            const isSunlit = Math.abs(baseX - sunPt.x) < sunHalfSpan ? 1 : 0;
            if (isSunlit !== sunlit) continue;

            const waveBase = waveTopOffsetPx(xNorm, height, width);
            const rootLift = isFront
              ? blade.rootOffsetFrac * height - 4
              : isMid
                ? blade.rootOffsetFrac * height + 2
                : blade.rootOffsetFrac * height + 10;
            const baseY = Math.min(height + 16, height - waveBase + 16 - rootLift);

            const gustBase = sampleWindGust(blade.u, t, breezeBias);
            const gustTip = sampleWindGust(blade.u - 0.025, t - 0.24, breezeBias);
            const flutter = Math.sin(t * 3.15 + blade.phase) * 0.22 + Math.sin(t * 1.9 + blade.phase * 0.7) * 0.12;
            const bladeH = blade.height * heightScale;

            const midBend = (gustBase * 0.78 + flutter * 0.18 + blade.lean * 0.38) * blade.flex;
            const tipBend = (gustTip * 1.38 + flutter * 0.34 + blade.lean * 0.50) * blade.flex;
            const bendMidX = midBend * bladeH * midFactor;
            const bendTipX = tipBend * bladeH * tipFactor;
            const droopY = Math.min(bladeH * 0.46, Math.abs(bendTipX) * 0.42);

            const cpX = baseX + bendMidX;
            const cpY = baseY - bladeH * 0.62;
            const tipX = baseX + bendTipX;
            const tipY = baseY - bladeH + droopY;
            const halfW = blade.width * halfWScale;

            fxCtx.moveTo(baseX - halfW, baseY);
            fxCtx.quadraticCurveTo(cpX - halfW * 0.46, cpY, tipX, tipY);
            fxCtx.quadraticCurveTo(cpX + halfW * 0.46, cpY, baseX + halfW, baseY);
            fxCtx.closePath();

            if (blade.hasSeedHead && (isFront || isMid)) {
              grainHeads.push([tipX, tipY, Math.atan2(tipY - cpY, tipX - cpX), isFront]);
            }
          }

          fxCtx.fill();
        }
      }

      // Single batched draw for all golden backlit paddy panicle heads (zero save/restore!)
      if (grainHeads.length > 0) {
        fxCtx.fillStyle = "rgba(224, 206, 92, 0.72)";
        fxCtx.beginPath();
        for (const [tx, ty, ang, isFront] of grainHeads) {
          const rx = isFront ? 4.4 : 3.4;
          const ry = isFront ? 1.45 : 1.15;
          const ca = Math.cos(ang);
          const sa = Math.sin(ang);
          fxCtx.moveTo(tx + ca * rx, ty + sa * rx);
          fxCtx.ellipse(tx, ty, rx, ry, ang, 0, Math.PI * 2);
          if (isFront) {
            const dx = -ca * 4.5;
            const dy = -sa * 4.5;
            const ang2 = ang + 0.16;
            const rx2 = rx * 0.85;
            fxCtx.moveTo(tx + dx + Math.cos(ang2) * rx2, ty + dy + Math.sin(ang2) * rx2);
            fxCtx.ellipse(tx + dx, ty + dy, rx2, ry * 0.9, ang2, 0, Math.PI * 2);
          }
        }
        fxCtx.fill();
      }
    };

    const startLoop = () => {
      if (disposed || isRunning || !isVisible || document.hidden) return;
      isRunning = true;
      lastTimestamp = 0;
      lastRenderTime = 0;
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (!isRunning) return;
      isRunning = false;
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const tick = (now: number) => {
      if (disposed || !isVisible || document.hidden) {
        isRunning = false;
        rafId = 0;
        return;
      }

      if (lastRenderTime === 0 || now - lastRenderTime >= MIN_FRAME_MS) {
        if (!lastTimestamp) lastTimestamp = now;
        const dt = Math.min(0.06, Math.max(0.008, (now - lastTimestamp) / 1000));
        lastTimestamp = now;
        lastRenderTime = now;

        elapsed += dt;
        smoothMouseX += (targetMouseX - smoothMouseX) * Math.min(1, dt * 3.5);
        smoothMouseY += (targetMouseY - smoothMouseY) * Math.min(1, dt * 3.5);

        if (glController) {
          glController.render(elapsed, smoothMouseX, smoothMouseY);
        }
        drawOverlay(elapsed, dt);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const heroSection = container.closest("section") ?? container;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = heroSection.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetMouseX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      targetMouseY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
    };

    const handlePointerLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      if (glController) {
        glController.dispose();
        glController = null;
      }
      setLiveReady(false);
    };

    // Deferred image src assignment so mobile skips extra decode/WebGL fetch
    const bgImg = new window.Image();
    let fallbackAssets: BranchFallbackAssets | null = null;

    const initBackdrop = () => {
      if (disposed || glController) return;
      if (allowWebGL) {
        const controller = createSunriseWebGL(glCanvas, bgImg);
        if (controller) {
          glController = controller;
          cover = controller.resize(width, height, Math.min(window.devicePixelRatio || 1, 1.25));
          controller.render(elapsed, smoothMouseX, smoothMouseY);
          setLiveReady(true);
          return;
        }
      }
      if (!fallbackAssets) {
        // Downsample branch sprite to 480px wide on mobile (<2ms CPU, zero WebGL needed!)
        fallbackAssets = createBranchFallbackAssets(bgImg, isMobile ? 480 : 0);
      }
    };

    const drawFallbackAtmosphere = (t: number) => {
      if (!fxCtx || glController) return;
      const sunPt = imageUvToScreen(SUN_UV.x, SUN_UV.y, width, height, cover);
      const breezeBias = smoothMouseX * 0.24;

      // 1. Cleanly replace static overhanging branch with sky-infilled plate & draw real swaying leaves
      if (fallbackAssets) {
        const { cleanSky, branchSprite, u0, v0, u1, v1 } = fallbackAssets;
        const tl = imageUvToScreen(u0, v0, width, height, cover);
        const br = imageUvToScreen(u1, v1, width, height, cover);
        const bw = Math.max(1, br.x - tl.x);
        const bh = Math.max(1, br.y - tl.y);
        const rawPivot = imageUvToScreen(1.03, -0.02, width, height, cover);
        // On narrow portrait phones keep the pivot near the top-right edge so leaves
        // swing smoothly without detaching downward from the navbar edge
        const pivot = {
          x: Math.min(rawPivot.x, width + 36),
          y: Math.max(-24, rawPivot.y),
        };

        // Erase frozen photo leaves cleanly with zero ghosting
        fxCtx.drawImage(cleanSky, tl.x, tl.y, bw, bh);

        // Single seamless bending & swaying transform around top-right pivot (zero strip seams!)
        const baseWave =
          Math.sin(t * 1.32) * 0.56 +
          Math.sin(t * 2.18 + 1.1) * 0.26 +
          Math.sin(t * 0.62 + 2.4) * 0.22 +
          breezeBias * 0.35;
        const angle = baseWave * (isMobile ? 0.036 : 0.042);
        const shearX = Math.sin(t * 2.05 + 0.6) * (isMobile ? 0.032 : 0.022);
        const shearY = Math.cos(t * 1.72 + 1.1) * 0.012;
        const bobX = Math.sin(t * 1.85) * (isMobile ? 4.5 : 3.5);
        const bobY = Math.cos(t * 1.55 + 0.4) * (isMobile ? 1.8 : 2.4);

        fxCtx.save();
        fxCtx.translate(pivot.x + bobX, pivot.y + bobY);
        fxCtx.rotate(angle);
        fxCtx.transform(1, shearY, shearX, 1, 0, 0);
        fxCtx.drawImage(
          branchSprite,
          tl.x - pivot.x,
          tl.y - pivot.y,
          bw,
          bh
        );
        fxCtx.restore();
      }

      // 2. Ultra-soft diffused sunrise haze & delicate elliptical shafts (cached sprites, zero screen readback!)
      const pulseGlow = 0.88 + 0.12 * Math.sin(t * 0.95);
      const sunRadius = Math.max(220, Math.min(width, height) * 0.56);
      fxCtx.globalAlpha = pulseGlow;
      fxCtx.drawImage(sunHaloSprite, sunPt.x - sunRadius, sunPt.y - sunRadius, sunRadius * 2, sunRadius * 2);

      const rayCount = 5;
      const beamLen = Math.min(width, height) * 0.58;
      for (let i = 0; i < rayCount; i++) {
        const baseAngle = -Math.PI * (0.20 + (i / (rayCount - 1)) * 0.60);
        const angle = baseAngle + Math.sin(t * 0.36 + i * 1.4) * 0.04;
        const beamH = beamLen * (0.19 + 0.04 * Math.sin(t * 0.65 + i * 1.8));
        fxCtx.globalAlpha = (0.72 + 0.28 * Math.sin(t * 0.9 + i * 2.0)) * pulseGlow;
        fxCtx.save();
        fxCtx.translate(sunPt.x, sunPt.y);
        fxCtx.rotate(angle);
        fxCtx.drawImage(sunBeamSprite, -beamLen * 0.08, -beamH * 0.5, beamLen * 1.12, beamH);
        fxCtx.restore();
      }

      // 3. Sweeping golden wind-sheen ripple bands across the paddy field (cached sprite, zero readback!)
      const fieldTopPt = imageUvToScreen(0, HORIZON_V, width, height, cover);
      const fieldH = Math.max(20, height - fieldTopPt.y);
      for (let b = 0; b < 3; b++) {
        const bandProgress = ((t * 0.14 + b / 3) % 1.25) - 0.15;
        const bx = bandProgress * width;
        const bw = width * 0.28;
        const alpha = Math.sin(Math.max(0, Math.min(1, bandProgress)) * Math.PI) * 0.13;
        if (alpha <= 0.006) continue;
        fxCtx.globalAlpha = alpha;
        fxCtx.drawImage(sheenSprite, bx - bw, fieldTopPt.y, bw * 2, fieldH);
      }
      fxCtx.globalAlpha = 1;
    };

    // Reuse cached 63KB hero-peace-bg.webp after first paint so mobile opens instantly AND animates the tree!
    const bootstrapEffects = () => {
      if (disposed) return;
      bgImg.src = HERO_BG_SRC;
      if (bgImg.complete && bgImg.naturalWidth > 0) {
        initBackdrop();
      } else {
        bgImg.addEventListener("load", initBackdrop, { once: true });
      }
      startLoop();
    };

    resizeAll();

    const resizeObserver = new ResizeObserver(resizeAll);
    resizeObserver.observe(container);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !document.hidden) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.06 }
    );
    visibilityObserver.observe(heroSection);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (isVisible) {
        startLoop();
      }
    };

    heroSection.addEventListener("pointermove", handlePointerMove, { passive: true });
    heroSection.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    glCanvas.addEventListener("webglcontextlost", handleContextLost);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Let browser commit first paint of hero text, cards & background before starting animation work
    bootRaf = window.requestAnimationFrame(() => {
      if (disposed) return;
      bootTimer = setTimeout(bootstrapEffects, 40);
    });

    return () => {
      disposed = true;
      if (bootRaf) window.cancelAnimationFrame(bootRaf);
      if (bootTimer) clearTimeout(bootTimer);
      stopLoop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      heroSection.removeEventListener("pointermove", handlePointerMove);
      heroSection.removeEventListener("pointerleave", handlePointerLeave);
      glCanvas.removeEventListener("webglcontextlost", handleContextLost);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      bgImg.removeEventListener("load", initBackdrop);
      if (glController) {
        glController.dispose();
        glController = null;
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden [contain:strict] transform-gpu"
    >
      {/* 1. Instant SSR/LCP Photo Backdrop (seamless fallback for WebGL & reduced motion) */}
      <div className="absolute inset-0">
        <Image
          src={HERO_BG_SRC}
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[center_85%]"
        />
      </div>

      {/* 2. Live WebGL Shaded Sunrise Scene (rippling paddy, swaying branches, god rays, mist, sun) */}
      <canvas
        ref={glCanvasRef}
        className={`absolute inset-0 w-full h-full transition-opacity duration-700 ${
          liveReady ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* 3. Ultra-Light Text-Area Readability Wash (keeps landscape vivid & clear) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 46% 52% at 24% 38%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.10) 58%, rgba(255,255,255,0) 100%)",
        }}
      />

      {/* 4. Crisp 2D Canvas Overlay (GPU-isolated layer) */}
      <canvas ref={fxCanvasRef} className="absolute inset-0 w-full h-full will-change-transform transform-gpu" />

      {/* 5. Smooth Left & Right Edge White Vignette (Desktop/Tablet Only) */}
      <div
        className="hidden md:block absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.28) 5%, rgba(255,255,255,0) 13%, rgba(255,255,255,0) 87%, rgba(255,255,255,0.28) 95%, rgba(255,255,255,0.72) 100%)",
        }}
      />

      {/* 6. Smooth Curved Sky-Blue & White Bottom Wave Transition */}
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
