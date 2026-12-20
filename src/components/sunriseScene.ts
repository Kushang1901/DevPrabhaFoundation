export const HERO_BG_SRC = "/images/hero-peace-bg.webp";
export const IMAGE_WIDTH = 1344;
export const IMAGE_HEIGHT = 756;
export const IMAGE_ASPECT = IMAGE_WIDTH / IMAGE_HEIGHT;

// Measured directly from /images/hero-peace-bg.jpg (normalized top-down image coords)
export const SUN_UV = { x: 0.4785, y: 0.816 } as const;
export const HORIZON_V = 0.892;
export const OBJECT_POS_X = 0.5;
export const OBJECT_POS_Y = 0.85;

export interface CoverTransform {
  /** Visible width fraction in image UV space (0..1] */
  scaleX: number;
  /** Visible height fraction in image UV space (0..1] */
  scaleY: number;
  /** Left edge offset in image UV space [0..1) */
  offsetX: number;
  /** Top edge offset in image UV space [0..1) */
  offsetY: number;
}

/**
 * Computes exact UV transform matching CSS `object-cover object-[center_85%]`
 * using top-down image coordinates (v=0 top, v=1 bottom).
 */
export function computeCoverTransform(width: number, height: number): CoverTransform {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const cAspect = safeW / safeH;

  if (cAspect > IMAGE_ASPECT) {
    const scaleY = IMAGE_ASPECT / cAspect;
    return {
      scaleX: 1,
      scaleY,
      offsetX: 0,
      offsetY: (1 - scaleY) * OBJECT_POS_Y,
    };
  }

  const scaleX = cAspect / IMAGE_ASPECT;
  return {
    scaleX,
    scaleY: 1,
    offsetX: (1 - scaleX) * OBJECT_POS_X,
    offsetY: 0,
  };
}

export function imageUvToScreen(
  u: number,
  v: number,
  width: number,
  height: number,
  cover: CoverTransform
): { x: number; y: number } {
  return {
    x: ((u - cover.offsetX) / cover.scaleX) * width,
    y: ((v - cover.offsetY) / cover.scaleY) * height,
  };
}

export function screenToImageUv(
  x: number,
  y: number,
  width: number,
  height: number,
  cover: CoverTransform
): { u: number; v: number } {
  return {
    u: cover.offsetX + (x / Math.max(1, width)) * cover.scaleX,
    v: cover.offsetY + (y / Math.max(1, height)) * cover.scaleY,
  };
}

/**
 * Shared travelling wind-gust function used by both the WebGL paddy sheen
 * and the 2D foreground grass blades so gusts sweep seamlessly across both layers.
 */
export function sampleWindGust(u: number, time: number, breezeBias = 0): number {
  const envelope = 0.45 + 0.55 * Math.sin(u * 2.8 - time * 0.62 + 0.6);
  const primary = Math.sin(u * 8.2 - time * 1.95);
  const secondary = Math.sin(u * 14.0 - time * 2.75 + 1.35);
  const slowSwell = Math.sin(u * 3.8 - time * 1.05 + 2.4);
  return (primary * 0.54 + secondary * 0.28 + slowSwell * 0.18) * envelope + breezeBias;
}

const VERTEX_SHADER = `
  attribute vec2 a_pos;
  varying vec2 v_screenUv;
  void main() {
    // Top-down screen UV: (0,0) top-left, (1,1) bottom-right
    v_screenUv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 v_screenUv;

  uniform sampler2D u_tex;
  uniform float u_time;
  uniform vec4 u_cover;     // (offsetX, offsetY, scaleX, scaleY)
  uniform vec2 u_mouse;     // normalized -1..1 gentle parallax / breeze bias
  uniform float u_mobile;   // 1.0 on narrow viewports, 0.0 desktop

  const float IMG_ASPECT = 1.7777778;
  const vec2 SUN_POS = vec2(0.4785, 0.816);
  const float PI = 3.14159265;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise2D(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm2(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise2D(p);
      p = rot * p * 2.04 + vec2(11.3, 7.1);
      a *= 0.5;
    }
    return v;
  }

  float windGust(float u, float t) {
    float env = 0.45 + 0.55 * sin(u * 2.8 - t * 0.62 + 0.6);
    float w1 = sin(u * 8.2 - t * 1.95);
    float w2 = sin(u * 14.0 - t * 2.75 + 1.35);
    float w3 = sin(u * 3.8 - t * 1.05 + 2.4);
    return (w1 * 0.54 + w2 * 0.28 + w3 * 0.18) * env;
  }

  vec3 sampleSafe(vec2 uv) {
    // Branchless seamless mirror wrap avoids edge-clamping streaks during branch & field sway
    vec2 m = 1.0 - abs(1.0 - abs(uv));
    return texture2D(u_tex, clamp(m, vec2(0.001), vec2(0.999))).rgb;
  }

  void main() {
    vec2 uv = u_cover.xy + v_screenUv * u_cover.zw;
    float t = u_time;
    float breezeBias = u_mouse.x * 0.16;

    // ------------------------------------------------------------
    // 1. MASKED DISPLACEMENTS (Paddy Fields, Branch, Left Bamboo, Sky Clouds)
    // ------------------------------------------------------------
    vec2 dUv = uv;

    // A) Paddy Field Travelling Wind Waves (smooth sweeping ocean-like breeze across fields)
    float fieldDepth = clamp((uv.y - 0.888) / 0.112, 0.0, 1.0);
    float fieldMask = smoothstep(0.887, 0.908, uv.y);
    float gustField = windGust(uv.x * 1.15 + uv.y * 0.42, t) + breezeBias * 0.55;
    float gustRoll = windGust(uv.x * 0.72 - uv.y * 0.28, t * 0.85 + 1.1);
    float microRipple = sin(uv.x * 54.0 + uv.y * 88.0 - t * 3.4) * 0.42
                      + sin(uv.x * 92.0 - uv.y * 44.0 - t * 2.8) * 0.26
                      + sin(uv.x * 32.0 + t * 1.8) * 0.22;
    // Avoid pow(0.0, y) NaN on iOS Apple Metal GPUs
    float depthCurve = pow(max(fieldDepth, 0.0001), 1.18) * step(0.0001, fieldDepth);
    dUv.x -= (gustField * 0.0135 + gustRoll * 0.0052 + microRipple * 0.0028) * depthCurve * fieldMask;
    dUv.y += (abs(gustField) * 0.0030 + sin(uv.x * 28.0 - t * 2.6 + uv.y * 16.0) * 0.0012) * depthCurve * fieldMask;

    // B) Top-Right Overhanging Tree Branch Natural Breeze Sway (strict GLSL ES 1.00 smoothstep!)
    float branchMask = smoothstep(0.45, 0.53, uv.x) * (1.0 - smoothstep(0.38, 0.50, uv.y));
    float distFromRight = 1.0 - smoothstep(0.52, 1.00, uv.x);
    float distFromTop = smoothstep(0.04, 0.34, uv.y);
    float branchReach = clamp(0.50 + distFromRight * 0.62 + distFromTop * 0.58, 0.0, 1.0);

    vec2 branchPivot = vec2(1.02, -0.02);
    vec2 branchOffset = uv - branchPivot;
    // Noticeable, silky-smooth natural morning breeze pendulum + secondary gust swell
    float branchWave = sin(t * 1.35) * 0.55
                     + sin(t * 2.25 + 1.1) * 0.28
                     + sin(t * 0.65 + 2.5) * 0.22
                     + breezeBias * 0.42;
    float branchAngle = branchWave * 0.050 * branchMask * branchReach;
    float cb = cos(branchAngle);
    float sb = sin(branchAngle);
    vec2 branchRot = vec2(
      branchOffset.x * cb - branchOffset.y * sb,
      branchOffset.x * sb + branchOffset.y * cb
    ) + branchPivot;

    // Organic travelling twig & leaf-cluster ripple so different clusters move out of phase
    float twigPhase = t * 2.55 - uv.x * 13.0 + uv.y * 9.0;
    float twigSwayX = (sin(twigPhase) * 0.0108 + sin(twigPhase * 1.78 + 0.9) * 0.0034) * branchMask * branchReach;
    float twigSwayY = (cos(twigPhase * 0.92 + 0.7) * 0.0068 + sin(twigPhase * 1.55) * 0.0024) * branchMask * branchReach;
    dUv = mix(dUv, branchRot + vec2(twigSwayX, twigSwayY), branchMask);

    // C) Left Bamboo Grove Gentle Sway (rooted firmly at ground v=0.892)
    float leftGroveMask = (1.0 - smoothstep(0.14, 0.25, uv.x))
                        * smoothstep(0.65, 0.73, uv.y)
                        * (1.0 - smoothstep(0.875, 0.898, uv.y));
    float bambooHeight = clamp((0.895 - uv.y) / 0.22, 0.0, 1.0);
    float bambooSway = (sin(t * 0.82 + uv.y * 4.5) * 0.0052 + sin(t * 1.75) * 0.0018)
                     * bambooHeight * bambooHeight * leftGroveMask;
    dUv.x -= bambooSway;

    // D) Ultra-subtle Sky Cloud Drift Shimmer (keeps sky vivid, avoids branch edge warp)
    float skyOnlyMask = (1.0 - smoothstep(0.55, 0.78, uv.y)) * (1.0 - branchMask);
    dUv.x -= sin(uv.y * 6.5 + t * 0.20) * 0.0012 * skyOnlyMask;

    vec3 col = sampleSafe(dUv);

    // Extra subtle green-chroma check for lighting effects
    float greenChroma = smoothstep(0.03, 0.16, col.g - col.b);

    // ------------------------------------------------------------
    // 2. SUNLIT PADDY WIND-SHEEN & SPECULAR MORNING GLINT
    // ------------------------------------------------------------
    // Avoid pow(negative, 2.0) NaN on iOS WebKit / Apple Metal
    float sunDx = (uv.x - SUN_POS.x) * 2.85;
    float sunAzimuthGlow = exp(-(sunDx * sunDx));
    // Rolling bright emerald-gold wind ripple across the rice paddy
    float travellingSheen = smoothstep(-0.20, 0.90, gustField * 0.8 + gustRoll * 0.35);
    col += vec3(0.155, 0.165, 0.036) * travellingSheen * fieldMask * (0.30 + 0.70 * fieldDepth) * greenChroma * (0.62 + 0.78 * sunAzimuthGlow);
    // Rich subtle trough right behind each wave crest for sweeping 3D ripple contrast (strict GLSL ES 1.00)
    float trough = (1.0 - smoothstep(-0.78, 0.16, gustField)) * fieldMask * fieldDepth * greenChroma;
    col *= 1.0 - trough * 0.135;

    // Shimmering vertical sun reflection dancing across the central wet paddy
    float refDx = (uv.x - SUN_POS.x) * (10.5 - fieldDepth * 4.5);
    float reflectColumn = exp(-(refDx * refDx));
    float reflectSparkle = 0.55 + 0.45 * sin(uv.y * 190.0 - t * 2.6 + sin(uv.x * 75.0 + t * 1.4));
    float glintBand = reflectColumn * fieldMask * (1.0 - fieldDepth * 0.55) * reflectSparkle;
    col += vec3(0.24, 0.19, 0.06) * glintBand * 0.42;

    // Subtle dappled morning sunlight flickering through moving top-right leaves
    float dappled = 0.5 + 0.5 * sin(uv.x * 16.0 - t * 1.65 + uv.y * 11.0);
    col += vec3(0.105, 0.115, 0.026) * dappled * branchMask * greenChroma * 0.58;

    // ------------------------------------------------------------
    // 3. SOFT DRIFTING MORNING CLOUDS (Procedural wispy veil in upper sky)
    // ------------------------------------------------------------
    float cloudBand = smoothstep(0.0, 0.12, uv.y) * (1.0 - smoothstep(0.46, 0.72, uv.y));
    float cloudNoise1 = fbm2(vec2(uv.x * 3.4 - t * 0.011, uv.y * 6.2));
    float cloudNoise2 = fbm2(vec2(uv.x * 5.8 - t * 0.019 + 4.2, uv.y * 8.5 + 1.7));
    float wispy = smoothstep(0.50, 0.84, cloudNoise1 * 0.68 + cloudNoise2 * 0.32);
    // Warm sunlit undersides toward the horizon & sun column
    vec3 cloudTint = mix(vec3(0.95, 0.97, 1.0), vec3(1.0, 0.95, 0.84), smoothstep(0.22, 0.68, uv.y) * (0.45 + 0.55 * sunAzimuthGlow));
    float branchGuard = 1.0 - smoothstep(0.04, 0.22, greenChroma) * branchMask;
    col = mix(col, cloudTint, wispy * cloudBand * branchGuard * 0.16);

    // ------------------------------------------------------------
    // 4. DRIFTING VILLAGE MORNING MIST (Along distant tree line & horizon)
    // ------------------------------------------------------------
    float mistDy = (uv.y - 0.868) / 0.036;
    float mistBandY = exp(-(mistDy * mistDy));
    float mistN1 = fbm2(vec2(uv.x * 5.2 - t * 0.022, uv.y * 16.0));
    float mistN2 = fbm2(vec2(uv.x * 8.8 - t * 0.013 + 7.4, uv.y * 22.0 + 3.1));
    float mistDensity = smoothstep(0.32, 0.78, mistN1 * 0.6 + mistN2 * 0.4) * mistBandY;
    vec3 mistColor = mix(vec3(0.90, 0.93, 0.95), vec3(1.0, 0.90, 0.70), sunAzimuthGlow * 0.85);
    col = mix(col, mistColor, mistDensity * 0.30);

    // ------------------------------------------------------------
    // 5. REAL RISING SUN, ATMOSPHERIC CORONA & VOLUMETRIC GOD RAYS
    // ------------------------------------------------------------
    vec2 toSun = (uv - SUN_POS) * vec2(IMG_ASPECT, 1.0);
    // Gentle pointer-reactive tilt so rays shift organically as user moves mouse
    float rayShift = u_mouse.x * 0.045;
    float dist = max(length(toSun), 0.0005);
    vec2 rayDir = toSun / dist;
    float crs = cos(rayShift);
    float srs = sin(rayShift);
    vec2 rotDir = vec2(rayDir.x * crs - rayDir.y * srs, rayDir.x * srs + rayDir.y * crs);

    // Pulse / breathe gently like morning air density shifting
    float sunPulse = 1.0 + 0.08 * sin(t * 1.05) + 0.035 * sin(t * 2.15 + 0.9);

    // Seamless volumetric crepuscular rays using unit ray direction (zero atan seam!)
    float rayBroad  = fbm2(rotDir * 3.8 + vec2(t * 0.055, -t * 0.035));
    float rayMedium = fbm2(rotDir * 8.2 + vec2(-t * 0.070 + 5.1, t * 0.042));
    float rayFine   = fbm2(rotDir * 15.5 + vec2(t * 0.095 - 3.4, t * 0.055));

    // Combine into distinct luminous crepuscular light shafts (NaN-safe for iOS Metal GPUs)
    float sbBase = smoothstep(0.32, 0.80, rayBroad);
    float smBase = smoothstep(0.36, 0.82, rayMedium);
    float sfBase = smoothstep(0.42, 0.86, rayFine);
    float shaftsBroad  = pow(max(sbBase, 0.0001), 1.45) * step(0.0001, sbBase);
    float shaftsMedium = smBase * smBase;
    float shaftsFine   = pow(max(sfBase, 0.0001), 2.45) * step(0.0001, sfBase);

    // Radial falloff so beams stay soft, subtle, and dissolve gently close to the horizon
    float radialLong = exp(-dist * 2.15);
    float radialShort = exp(-dist * 3.15);
    float rayIntensity = (shaftsBroad * 0.34 * radialLong
                        + shaftsMedium * 0.24 * radialLong
                        + shaftsFine * 0.14 * radialShort) * sunPulse;

    // Fade rays gently over left headline zone so dark navy typography remains sharp
    float headlineGuard = mix(0.50, 1.0, smoothstep(0.06, 0.48, uv.x) + smoothstep(0.44, 0.78, uv.y) * 0.65);
    headlineGuard = clamp(headlineGuard, 0.50, 1.0);

    // Occlude bright rays softly behind the opaque dark leaves in top-right corner
    float rayLeafOcclusion = 1.0 - (branchMask * greenChroma * 0.60);

    // Upward sky fan (full intensity across the entire sky!) + warm spill across central sunlit paddy
    float upFan = 1.0 - smoothstep(-0.04, 0.16, toSun.y);
    float downwardSpill = smoothstep(-0.02, 0.18, toSun.y) * exp(-abs(toSun.x) * 4.2) * 0.46;
    float rayMask = clamp(upFan + downwardSpill, 0.0, 1.0);

    // Warm golden-white close to sun -> honey peach -> pale sunlit cream farther out
    vec3 rayColorNear = vec3(1.00, 0.94, 0.72);
    vec3 rayColorFar  = vec3(1.00, 0.82, 0.48);
    vec3 rayColor = mix(rayColorNear, rayColorFar, smoothstep(0.08, 0.75, dist));

    float totalRays = rayIntensity * rayMask * headlineGuard * rayLeafOcclusion;
    // Soft screen-like additive blend (gentle atmospheric haze, never harsh streaks)
    col = 1.0 - (1.0 - col) * (1.0 - clamp(rayColor * totalRays * mix(0.42, 0.34, u_mobile), 0.0, 0.45));

    // Radiant living sun disc core & soft Mie scattering corona
    float sunCore = exp(-dist * dist * 680.0) * (0.94 + 0.08 * sin(t * 1.8));
    float innerHalo = exp(-dist * 12.0) * sunPulse;
    float outerCorona = exp(-dist * 3.1) * (0.85 + 0.15 * sin(t * 0.75));
    // Gentle horizontal atmospheric horizon flare hugging sunrise line
    float horizonFlare = exp(-abs(uv.y - SUN_POS.y) * 28.0) * exp(-abs(uv.x - SUN_POS.x) * 3.2) * sunPulse;

    vec3 sunAdd = vec3(1.00, 0.97, 0.88) * sunCore * 0.42
                + vec3(1.00, 0.86, 0.46) * innerHalo * 0.32
                + vec3(1.00, 0.78, 0.42) * outerCorona * 0.13
                + vec3(1.00, 0.82, 0.48) * horizonFlare * 0.18;

    col = 1.0 - (1.0 - col) * (1.0 - clamp(sunAdd, 0.0, 0.72));

    // 2 ultra-subtle warm morning optical bokeh flares opposite the sun vector
    vec2 flareDir = SUN_POS - vec2(0.5, 0.42);
    vec2 flareP1 = SUN_POS - flareDir * 0.55 + vec2(u_mouse.x * 0.015, u_mouse.y * 0.008);
    vec2 flareP2 = SUN_POS - flareDir * 1.05 + vec2(u_mouse.x * 0.025, u_mouse.y * 0.012);
    float dF1 = length((uv - flareP1) * vec2(IMG_ASPECT, 1.0));
    float dF2 = length((uv - flareP2) * vec2(IMG_ASPECT, 1.0));
    float orb1 = (1.0 - smoothstep(0.015, 0.055, dF1)) * 0.042 * sunPulse;
    float orb2 = (1.0 - smoothstep(0.008, 0.036, dF2)) * 0.032 * (0.85 + 0.15 * sin(t * 1.3 + 2.0));
    col += vec3(1.0, 0.89, 0.62) * (orb1 + orb2) * (1.0 - u_mobile * 0.5);

    // ------------------------------------------------------------
    // 6. SUBTLE MORNING WARMTH GRADE (Preserves natural blue sky & lush greens)
    // ------------------------------------------------------------
    float goldenShift = 0.015 * sin(t * 0.35);
    col.r = clamp(col.r + goldenShift * 0.5, 0.0, 1.0);
    col.g = clamp(col.g + goldenShift * 0.25, 0.0, 1.0);

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

export interface SunriseWebGLController {
  render: (timeSec: number, mouseX: number, mouseY: number) => void;
  resize: (width: number, height: number, dpr: number) => CoverTransform;
  dispose: () => void;
}

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn("Sunrise shader compile failed:", gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function createSunriseWebGL(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement
): SunriseWebGLController | null {
  const attrs: WebGLContextAttributes = {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    preserveDrawingBuffer: false,
  };
  const gl =
    canvas.getContext("webgl", attrs) ||
    canvas.getContext("webgl2", attrs) ||
    (canvas.getContext("experimental-webgl", attrs) as WebGLRenderingContext | null);
  if (!gl) {
    return null;
  }

  const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  if (!vert || !frag) {
    if (vert) gl.deleteShader(vert);
    if (frag) gl.deleteShader(frag);
    return null;
  }

  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vert);
    gl.deleteShader(frag);
    return null;
  }

  gl.attachShader(program, vert);
  gl.attachShader(program, frag);
  gl.linkProgram(program);
  gl.deleteShader(vert);
  gl.deleteShader(frag);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn("Sunrise shader link failed:", gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }

  const quadBuffer = gl.createBuffer();
  if (!quadBuffer) {
    gl.deleteProgram(program);
    return null;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW
  );

  const posLoc = gl.getAttribLocation(program, "a_pos");
  const texLoc = gl.getUniformLocation(program, "u_tex");
  const timeLoc = gl.getUniformLocation(program, "u_time");
  const coverLoc = gl.getUniformLocation(program, "u_cover");
  const mouseLoc = gl.getUniformLocation(program, "u_mouse");
  const mobileLoc = gl.getUniformLocation(program, "u_mobile");

  const texture = gl.createTexture();
  if (!texture) {
    gl.deleteBuffer(quadBuffer);
    gl.deleteProgram(program);
    return null;
  }

  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);

  gl.useProgram(program);
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.uniform1i(texLoc, 0);

  let currentCover = computeCoverTransform(canvas.clientWidth || 1280, canvas.clientHeight || 720);
  let isMobile = (canvas.clientWidth || 1280) < 768 ? 1 : 0;

  const resize = (width: number, height: number, dpr: number): CoverTransform => {
    const safeDpr = Math.min(dpr, 1.5);
    const pxW = Math.max(1, Math.round(width * safeDpr));
    const pxH = Math.max(1, Math.round(height * safeDpr));
    if (canvas.width !== pxW || canvas.height !== pxH) {
      canvas.width = pxW;
      canvas.height = pxH;
    }
    currentCover = computeCoverTransform(width, height);
    isMobile = width < 768 ? 1 : 0;
    gl.viewport(0, 0, pxW, pxH);
    return currentCover;
  };

  const render = (timeSec: number, mouseX: number, mouseY: number) => {
    gl.useProgram(program);
    gl.uniform1f(timeLoc, timeSec);
    gl.uniform4f(
      coverLoc,
      currentCover.offsetX,
      currentCover.offsetY,
      currentCover.scaleX,
      currentCover.scaleY
    );
    gl.uniform2f(mouseLoc, mouseX, mouseY);
    gl.uniform1f(mobileLoc, isMobile);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const dispose = () => {
    gl.deleteTexture(texture);
    gl.deleteBuffer(quadBuffer);
    gl.deleteProgram(program);
  };

  return { render, resize, dispose };
}

export interface BranchFallbackAssets {
  cleanSky: HTMLCanvasElement;
  branchSprite: HTMLCanvasElement;
  u0: number;
  v0: number;
  u1: number;
  v1: number;
}

/**
 * Splits the top-right overhanging branch region of hero-peace-bg.webp into:
 * - cleanSky: seamless sky-infilled plate with frozen leaves erased (zero ghosting!)
 * - branchSprite: alpha-matted real leaves & stems ready to sway smoothly in Canvas 2D
 */
export function createBranchFallbackAssets(
  image: HTMLImageElement,
  maxWidth = 0
): BranchFallbackAssets | null {
  const nw = image.naturalWidth;
  const nh = image.naturalHeight;
  if (!nw || !nh) return null;

  const u0 = 0.49;
  const v0 = 0.0;
  const u1 = 1.0;
  const v1 = 0.42;

  const sx = Math.floor(nw * u0);
  const sy = Math.floor(nh * v0);
  const sw = Math.max(1, Math.ceil(nw * (u1 - u0)));
  const sh = Math.max(1, Math.ceil(nh * (v1 - v0)));

  const scale = maxWidth > 0 && sw > maxWidth ? maxWidth / sw : 1;
  const w = Math.max(1, Math.round(sw * scale));
  const h = Math.max(1, Math.round(sh * scale));

  const cleanSky = document.createElement("canvas");
  cleanSky.width = w;
  cleanSky.height = h;
  const skyCtx = cleanSky.getContext("2d");

  const branchSprite = document.createElement("canvas");
  branchSprite.width = w;
  branchSprite.height = h;
  const brCtx = branchSprite.getContext("2d");

  if (!skyCtx || !brCtx) return null;

  skyCtx.drawImage(image, sx, sy, sw, sh, 0, 0, w, h);
  const srcData = skyCtx.getImageData(0, 0, w, h);
  const d = srcData.data;

  const skyOut = skyCtx.createImageData(w, h);
  const sd = skyOut.data;
  const brOut = brCtx.createImageData(w, h);
  const bd = brOut.data;

  // Classify foliage & dark twigs vs clean blue/white morning sky
  const isFoliage = new Uint8Array(w * h);
  const foliageAlpha = new Float32Array(w * h);

  for (let i = 0; i < w * h; i++) {
    const p = i * 4;
    const r = d[p];
    const g = d[p + 1];
    const b = d[p + 2];
    const greenExcess = g - b;
    const lum = r * 0.299 + g * 0.587 + b * 0.114;

    // Bright sky pixels have high blue & low green-minus-blue excess
    const greenScore = (greenExcess - 4) / 28;
    const darkTwigScore = (165 - lum) / 72;
    const raw = Math.max(greenScore, b < 158 ? darkTwigScore : 0);
    const a = Math.max(0, Math.min(1, raw));
    foliageAlpha[i] = a;
    if (a > 0.05 || (b < 188 && g > b + 3)) {
      isFoliage[i] = 1;
    }
  }

  // Fast sparse 1px dilation (writes only around foliage pixels, ultra-fast on mobile!)
  const eraseMask = new Uint8Array(w * h);
  const dilateR = maxWidth > 0 ? 1 : 2;
  for (let y = 0; y < h; y++) {
    const rowOff = y * w;
    for (let x = 0; x < w; x++) {
      if (!isFoliage[rowOff + x]) continue;
      const yMin = Math.max(0, y - dilateR);
      const yMax = Math.min(h - 1, y + dilateR);
      const xMin = Math.max(0, x - dilateR);
      const xMax = Math.min(w - 1, x + dilateR);
      for (let ny = yMin; ny <= yMax; ny++) {
        const nr = ny * w;
        for (let nx = xMin; nx <= xMax; nx++) {
          eraseMask[nr + nx] = 1;
        }
      }
    }
  }

  // Sample altitude-matched sky on the left edge + local clean sky below each column
  const rowSkyR = new Float32Array(h);
  const rowSkyG = new Float32Array(h);
  const rowSkyB = new Float32Array(h);
  const colSkyR = new Float32Array(w);
  const colSkyG = new Float32Array(w);
  const colSkyB = new Float32Array(w);

  for (let y = 0; y < h; y++) {
    let found = false;
    const rowOff = y * w;
    for (let x = 0; x < w; x++) {
      const idx = rowOff + x;
      if (!eraseMask[idx]) {
        const p = idx * 4;
        rowSkyR[y] = d[p];
        rowSkyG[y] = d[p + 1];
        rowSkyB[y] = d[p + 2];
        found = true;
        break;
      }
    }
    if (!found) {
      const t = y / Math.max(1, h - 1);
      rowSkyR[y] = 178 + t * 46;
      rowSkyG[y] = 207 + t * 24;
      rowSkyB[y] = 235 + t * 6;
    }
  }

  for (let x = 0; x < w; x++) {
    let found = false;
    for (let y = h - 1; y >= 0; y--) {
      const idx = y * w + x;
      if (!eraseMask[idx]) {
        const p = idx * 4;
        colSkyR[x] = d[p];
        colSkyG[x] = d[p + 1];
        colSkyB[x] = d[p + 2];
        found = true;
        break;
      }
    }
    if (!found) {
      colSkyR[x] = rowSkyR[Math.min(h - 1, Math.floor(h * 0.8))];
      colSkyG[x] = rowSkyG[Math.min(h - 1, Math.floor(h * 0.8))];
      colSkyB[x] = rowSkyB[Math.min(h - 1, Math.floor(h * 0.8))];
    }
  }

  // Smooth altitude-preserving sky infill (eliminates pale cutout halos behind swaying leaves!)
  for (let y = 0; y < h; y++) {
    const ty = y / Math.max(1, h - 1);
    const rowOff = y * w;
    for (let x = 0; x < w; x++) {
      const idx = rowOff + x;
      const p = idx * 4;

      if (eraseMask[idx]) {
        // Weight heavily toward exact same-row blue sky, blending into bottom column near the lower edge
        const wCol = ty * ty * 0.45;
        const wRow = 1 - wCol;
        const rr = rowSkyR[y] * wRow + colSkyR[x] * wCol;
        const gg = rowSkyG[y] * wRow + colSkyG[x] * wCol;
        const bb = rowSkyB[y] * wRow + colSkyB[x] * wCol;
        sd[p] = Math.max(0, Math.min(255, rr));
        sd[p + 1] = Math.max(0, Math.min(255, gg));
        sd[p + 2] = Math.max(0, Math.min(255, bb));
        sd[p + 3] = 255;
      } else {
        sd[p] = d[p];
        sd[p + 1] = d[p + 1];
        sd[p + 2] = d[p + 2];
        sd[p + 3] = 255;
      }

      // Feathered foliage cutout so leaves sway sharply with zero rectangular border
      const a = foliageAlpha[idx];
      if (a > 0.02) {
        bd[p] = d[p];
        bd[p + 1] = d[p + 1];
        bd[p + 2] = Math.min(d[p + 2], d[p + 1] * 0.86);
        bd[p + 3] = Math.round(Math.min(1, a * 1.2) * 255);
      }
    }
  }

  skyCtx.putImageData(skyOut, 0, 0);
  brCtx.putImageData(brOut, 0, 0);

  return { cleanSky, branchSprite, u0, v0, u1, v1 };
}
