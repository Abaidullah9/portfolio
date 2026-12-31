/**
 * Scroll-Driven WebGL2 Light-Fibre Story Engine
 *
 * Pure GLSL ES 3.00 procedural fibre cinema with zero external media:
 *   - Hero fan (300 strands) + particle wall (300 beads) + bokeh (30 discs)
 *   - Push-in -> node stem -> 460-strand brush -> second particle wall (W2)
 *   - Beam / horn -> 72-angle woven hourglass -> 16-pt Catmull-Rom satin tube
 *   - 720-strand radial iris glowing behind the 3D-tilted rising Workbench
 *   - 2-level separable 9-tap Gaussian bloom (1/4 and 1/8 res) + exp tone curve
 *   - Monotone cubic (Fritsch-Carlson) keyframes + exponential scroll smoothing
 *
 * Strictly degrades cleanly under prefers-reduced-motion or missing WebGL2.
 */

const TAU_SCROLL_S = [0, 4.5, 9.0, 12.6, 15.8, 18.0];
const TAU_SCROLL_T = [3.2, 6.4, 14.3, 18.6, 21.8, 22.6];

// Story beat jump targets (normalized progress p in [0..1])
const BEAT_P_TARGETS = [0.0, 0.48, 0.94];

// Seeded PRNG (mulberry32) so fibre geometry is deterministic and art-directed
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0 || 1e-6), 0, 1);
  return t * t * (3 - 2 * t);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

// Piecewise linear map s -> tau
function scrollToTau(s) {
  const n = TAU_SCROLL_S.length;
  if (s <= TAU_SCROLL_S[0]) return TAU_SCROLL_T[0];
  if (s >= TAU_SCROLL_S[n - 1]) return TAU_SCROLL_T[n - 1];
  for (let i = 0; i < n - 1; i++) {
    const s0 = TAU_SCROLL_S[i];
    const s1 = TAU_SCROLL_S[i + 1];
    if (s <= s1) {
      const f = (s - s0) / (s1 - s0);
      return lerp(TAU_SCROLL_T[i], TAU_SCROLL_T[i + 1], f);
    }
  }
  return TAU_SCROLL_T[n - 1];
}

// Monotone cubic spline (Fritsch-Carlson) with flat end tangents
function makeTrack(points) {
  const n = points.length;
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const ms = new Array(n).fill(0);

  if (n >= 2) {
    const ds = [];
    for (let i = 0; i < n - 1; i++) {
      ds.push((ys[i + 1] - ys[i]) / Math.max(1e-6, xs[i + 1] - xs[i]));
    }
    ms[0] = 0;
    ms[n - 1] = 0;
    for (let i = 1; i < n - 1; i++) {
      const d0 = ds[i - 1];
      const d1 = ds[i];
      if (d0 * d1 <= 0) {
        ms[i] = 0;
      } else {
        const w1 = 2 * (xs[i + 1] - xs[i]) + (xs[i] - xs[i - 1]);
        const w2 = (xs[i + 1] - xs[i]) + 2 * (xs[i] - xs[i - 1]);
        ms[i] = (w1 + w2) / (w1 / d0 + w2 / d1);
      }
    }
    for (let i = 0; i < n - 1; i++) {
      const d = ds[i];
      if (Math.abs(d) < 1e-8) {
        ms[i] = 0;
        ms[i + 1] = 0;
      } else {
        const a = ms[i] / d;
        const b = ms[i + 1] / d;
        const h = a * a + b * b;
        if (h > 9) {
          const tau = 3 / Math.sqrt(h);
          ms[i] = tau * a * d;
          ms[i + 1] = tau * b * d;
        }
      }
    }
  }

  return function evalTrack(t) {
    if (t <= xs[0]) return ys[0];
    if (t >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (i < n - 2 && t > xs[i + 1]) i++;
    const h = Math.max(1e-6, xs[i + 1] - xs[i]);
    const u = (t - xs[i]) / h;
    const u2 = u * u;
    const u3 = u2 * u;
    const h00 = 2 * u3 - 3 * u2 + 1;
    const h10 = u3 - 2 * u2 + u;
    const h01 = -2 * u3 + 3 * u2;
    const h11 = u3 - u2;
    return h00 * ys[i] + h10 * h * ms[i] + h01 * ys[i + 1] + h11 * h * ms[i + 1];
  };
}

// Theme palettes (hex converted to linear RGB inside shader uniforms)
const THEME_FIBRE_PALETTES = {
  dark: { stage: "#0e0904", hi: "#f7e6c4", body: "#e7bd64", deep: "#a56e36", light: false },
  light: { stage: "#faf6f0", hi: "#c47d3b", body: "#8e4a20", deep: "#512811", light: true },
  "tokyo-night": { stage: "#14151e", hi: "#e8eefc", body: "#82a0d8", deep: "#4c6293", light: false },
  catppuccin: { stage: "#14131c", hi: "#fce8d8", body: "#e5a580", deep: "#9c5e42", light: false },
  nord: { stage: "#232832", hi: "#eef4f8", body: "#88c0d0", deep: "#4d788b", light: false },
  everforest: { stage: "#20262a", hi: "#f4edd4", body: "#dbbc7f", deep: "#8d7240", light: false },
  "retro-82": { stage: "#0f161f", hi: "#f8ead2", body: "#e09a61", deep: "#96592e", light: false },
  "rose-pine": { stage: "#faf4ed", hi: "#be6c82", body: "#8f3f58", deep: "#5c2538", light: true },
  hackerman: { stage: "#0c100d", hi: "#e8efe0", body: "#d9b675", deep: "#7e6532", light: false },
  gruvbox: { stage: "#1d1b19", hi: "#f8e9c6", body: "#d99a46", deep: "#8d5620", light: false }
};

function hexToLinear(hex) {
  const clean = (hex || "#0e0904").replace("#", "");
  const n = parseInt(clean.length === 3 ? clean.replace(/(.)/g, "$1$1") : clean, 16);
  const r = ((n >> 16) & 255) / 255;
  const g = ((n >> 8) & 255) / 255;
  const b = (n & 255) / 255;
  return [r * r, g * g, b * b];
}

// ============================================================================
// Story Keyframe Tracks (adapted from Ambrel / Energy Fibres)
// ============================================================================
const TRACKS = {
  // Intro length and density (time-based seconds)
  introLen: makeTrack([
    [0.0, 0.18],
    [0.2, 0.28],
    [0.5, 0.48],
    [0.95, 0.75],
    [1.45, 0.92],
    [2.05, 1.0]
  ]),
  introDensity: makeTrack([
    [0.0, 0.34],
    [0.3, 0.42],
    [1.0, 0.78],
    [2.0, 1.0]
  ]),

  // Camera dolly & yaw
  camDolly: makeTrack([
    [3.2, 0.0],
    [3.65, 0.52],
    [4.05, 2.2],
    [4.45, 3.0],
    [5.4, 3.25],
    [7.2, 2.4],
    [8.8, 0.7],
    [10.2, 0.0]
  ]),
  camYaw: makeTrack([
    [3.2, 0.0],
    [4.0, 0.14],
    [4.6, 0.18],
    [6.8, 0.1],
    [8.6, 0.0]
  ]),

  // Hero fan (mode 0)
  heroOriginY: makeTrack([
    [3.2, 0.54],
    [4.2, 0.34],
    [5.4, 0.3],
    [7.6, 0.44]
  ]),
  heroOriginX: makeTrack([
    [3.2, 1.02],
    [8.8, 1.02],
    [10.8, 1.38]
  ]),
  heroSpread: makeTrack([
    [3.2, 1.98],
    [4.4, 2.15],
    [7.0, 2.0],
    [8.4, 0.8]
  ]),
  heroWaveAmp: makeTrack([
    [3.2, 0.045],
    [3.9, 0.16],
    [4.6, 0.22],
    [7.0, 0.18],
    [8.4, 0.08]
  ]),
  heroCurl: makeTrack([
    [3.2, 0.14],
    [4.5, 0.35],
    [7.4, 0.22]
  ]),
  heroDensity: makeTrack([
    [3.2, 1.0],
    [7.0, 1.0],
    [8.4, 0.32],
    [11.4, 0.0]
  ]),
  heroAlpha: makeTrack([
    [3.2, 1.0],
    [7.0, 0.96],
    [8.4, 0.65],
    [9.4, 0.52],
    [11.5, 0.0]
  ]),
  heroWallX: makeTrack([
    [3.2, 0.48],
    [3.6, 0.49],
    [4.6, 0.535],
    [7.0, 0.55]
  ]),
  heroWallBeads: makeTrack([
    [3.2, 0.35],
    [3.4, 1.0],
    [7.2, 0.92],
    [8.2, 0.0]
  ]),

  // Bokeh
  bokehScrollFade: makeTrack([
    [3.2, 1.0],
    [3.75, 0.65],
    [4.65, 0.0]
  ]),

  // Single stem line + node orb meeting wall
  lineReveal: makeTrack([
    [4.1, 0.0],
    [4.45, 0.85],
    [4.65, 1.0],
    [6.1, 0.0]
  ]),
  nodeGlow: makeTrack([
    [4.28, 0.0],
    [4.6, 1.0],
    [5.8, 0.9],
    [7.0, 0.25],
    [8.1, 0.0]
  ]),

  // Brush fan (460 strands)
  brushReveal: makeTrack([
    [4.55, 0.0],
    [4.7, 0.2],
    [4.88, 0.4],
    [5.1, 0.62],
    [5.4, 0.82],
    [5.85, 1.0]
  ]),
  brushAlpha: makeTrack([
    [4.55, 0.0],
    [4.75, 0.85],
    [5.4, 1.0],
    [10.2, 0.92],
    [11.8, 0.0]
  ]),
  brushDroop: makeTrack([
    [4.6, 2.05],
    [7.0, 1.85],
    [7.6, 0.9],
    [8.3, 0.24],
    [9.4, 0.1]
  ]),
  brushSpread: makeTrack([
    [4.6, 1.02],
    [7.2, 1.15],
    [8.2, 1.78],
    [9.4, 2.1]
  ]),
  brushOriginX: makeTrack([
    [4.6, 0.6],
    [7.0, 0.62],
    [8.4, 0.92],
    [9.8, 1.08]
  ]),
  brushOriginY: makeTrack([
    [4.6, 0.5],
    [7.1, 0.49],
    [8.5, 0.29],
    [9.8, 0.19]
  ]),
  brushDof: makeTrack([
    [4.6, 0.06],
    [7.0, 0.045],
    [8.2, 0.012]
  ]),
  brushWidth: makeTrack([
    [4.6, 2.65],
    [7.0, 2.45],
    [8.2, 1.85]
  ]),
  brushWallX: makeTrack([
    [8.5, 0.38],
    [9.1, 0.49],
    [9.25, 0.52],
    [9.8, 0.58],
    [10.5, 0.62],
    [11.5, 0.7]
  ]),
  brushWallDim: makeTrack([
    [8.4, 0.0],
    [9.05, 0.72],
    [11.4, 0.72]
  ]),
  brushWallBeads: makeTrack([
    [8.5, 0.0],
    [9.0, 0.95],
    [10.4, 0.75],
    [11.2, 0.0]
  ]),

  // Beam -> Twist -> Hourglass -> Catmull-Rom Braided Tube (mode 1)
  beamAlpha: makeTrack([
    [8.95, 0.0],
    [9.25, 0.9],
    [12.0, 1.0],
    [17.9, 1.0],
    [18.6, 0.0]
  ]),
  beamReveal: makeTrack([
    [8.95, 0.0],
    [9.3, 0.22],
    [9.6, 0.46],
    [10.0, 0.8],
    [10.4, 1.0]
  ]),
  beamAnchorX: makeTrack([
    [9.0, 0.52],
    [9.5, 0.58],
    [10.2, 0.62],
    [10.8, 0.65],
    [12.0, 0.5]
  ]),
  beamRoll: makeTrack([
    [9.0, 0.0],
    [11.8, -0.35],
    [12.4, -0.52],
    [12.8, -0.72],
    [13.1, -1.15],
    [13.4, -1.82],
    [13.7, -2.58],
    [14.0, -3.08],
    [14.5, -Math.PI],
    [16.0, -Math.PI]
  ]),
  // 0 = horn/beam, 1 = ruled hourglass, 2 = braided Catmull-Rom tube
  beamShapeHourglass: makeTrack([
    [11.9, 0.0],
    [12.9, 0.45],
    [13.9, 1.0],
    [15.65, 1.0],
    [16.25, 0.0]
  ]),
  beamShapeTube: makeTrack([
    [15.65, 0.0],
    [16.25, 0.72],
    [16.75, 1.0]
  ]),
  beamRingR: makeTrack([
    [12.2, 0.35],
    [13.4, 0.62],
    [13.9, 0.98],
    [14.6, 1.24],
    [15.5, 1.3],
    [16.25, 0.042],
    [18.4, 0.052]
  ]),
  beamTwist: makeTrack([
    [12.0, 0.2],
    [13.4, 0.75],
    [14.2, 1.85],
    [15.3, 2.65],
    [16.2, 1.4]
  ]),
  beamWidth: makeTrack([
    [9.0, 1.75],
    [12.6, 2.4],
    [13.5, 3.2],
    [14.3, 2.45],
    [16.2, 2.9],
    [17.8, 3.3]
  ]),
  beamDof: makeTrack([
    [9.0, 0.015],
    [13.35, 0.085],
    [14.0, 0.012],
    [16.2, 0.01],
    [18.0, 0.03]
  ]),
  tubeScale: makeTrack([
    [16.0, 0.7],
    [16.5, 0.86],
    [17.0, 1.02],
    [17.4, 1.18],
    [17.85, 1.48],
    [18.4, 1.9]
  ]),
  tubePushZ: makeTrack([
    [16.0, 0.0],
    [16.5, 0.55],
    [17.0, 0.95],
    [17.5, 1.6],
    [18.0, 3.0],
    [18.45, 4.2]
  ]),
  tubeShiftX: makeTrack([
    [16.0, 0.0],
    [17.4, -0.22],
    [18.45, -0.68]
  ]),
  tubeTiltX: makeTrack([
    [16.0, 0.0],
    [17.2, 0.45],
    [18.45, 0.88]
  ]),

  // Radial Iris (720 strands, mode 2)
  irisAlpha: makeTrack([
    [18.2, 0.0],
    [18.65, 1.0],
    [22.6, 0.94]
  ]),
  irisInnerR: makeTrack([
    [18.3, 0.02],
    [18.8, 0.042],
    [19.2, 0.095],
    [19.65, 0.165],
    [20.4, 0.28],
    [22.6, 0.34]
  ]),
  irisOuterR: makeTrack([
    [18.3, 0.05],
    [18.8, 0.11],
    [19.2, 0.22],
    [19.65, 0.48],
    [20.4, 0.92],
    [22.6, 1.04]
  ]),
  irisTilt: makeTrack([
    [18.4, 0.82],
    [20.2, 0.56],
    [22.6, 0.46]
  ]),
  irisY: makeTrack([
    [18.4, 0.5],
    [20.4, 0.38],
    [22.6, 0.28]
  ]),

  // Rising 3D Workbench
  wbProgress: makeTrack([
    [19.15, 0.0],
    [20.1, 0.44],
    [21.35, 0.86],
    [22.55, 1.0]
  ])
};

// ============================================================================
// GLSL ES 3.00 Shaders
// ============================================================================
const STRAND_VERT = `#version 300 es
precision highp float;

in vec2 aQuad;     // x: seg [0..96], y: side [-1..1]
in vec4 aSeed1;    // random seed 1
in vec4 aSeed2;    // random seed 2

uniform int uMode;          // 0 = fan/brush, 1 = beam/hourglass/tube, 2 = iris
uniform int uCount;
uniform float uTime;
uniform vec2 uRes;
uniform float uDpr;
uniform float uAspect;
uniform float uIsPortrait;
uniform float uDensity;
uniform float uReveal;
uniform float uAlpha;
uniform float uWidth;
uniform float uFocus;
uniform float uDof;
uniform float uCamDolly;
uniform float uCamYaw;

// Fan params
uniform vec2 uOrigin;       // screen coords [0..1]
uniform float uLength;
uniform float uSpread;
uniform float uDroop;
uniform float uWaveAmp;
uniform float uCurl;
uniform float uWallX;
uniform float uWallDim;
uniform float uWallSoft;
uniform float uFlipDir;     // -1 flows left, +1 flows right
uniform float uSymmetric;   // 1 = half above / half below stem (brush)
uniform float uStemLen;     // shared stem length before fanning

// Beam / hourglass / tube params
uniform float uAnchorX;
uniform float uRoll;
uniform float uShapeHourglass;
uniform float uShapeTube;
uniform float uRingR;
uniform float uTwist;
uniform float uTubeScale;
uniform float uTubePushZ;
uniform float uTubeShiftX;
uniform float uTubeTiltX;

// Iris params
uniform float uIrisInnerR;
uniform float uIrisOuterR;
uniform float uIrisTilt;
uniform float uIrisY;

out float vSide;
out float vT;
out float vBright;
out float vHue;
out float vFade;

const float PI = 3.14159265359;
const float FOV_HALF_TAN = 0.26794919; // tan(15 deg)

// Screen [0..1] -> world plane at z=0
vec2 screenToWorld(vec2 s) {
  float hh = 6.0 * FOV_HALF_TAN;
  float hw = hh * uAspect;
  return vec2((s.x - 0.5) * 2.0 * hw, (0.5 - s.y) * 2.0 * hh);
}

vec3 applyCamera(vec3 p) {
  // Subtle yaw around world center
  float cy = cos(uCamYaw);
  float sy = sin(uCamYaw);
  vec3 r = vec3(p.x * cy - p.z * sy, p.y, p.x * sy + p.z * cy);
  r.z -= (6.0 - uCamDolly);
  return r;
}

vec3 evalFan(float u, out float edgeFade) {
  float hh = 6.0 * FOV_HALF_TAN;
  float hw = hh * uAspect;
  vec2 org = screenToWorld(uOrigin);

  float lenScale = mix(1.0, 1.48, uIsPortrait);
  float sprScale = mix(1.0, 0.85, uIsPortrait);
  float totalLen = uLength * hw * lenScale * (0.82 + 0.34 * aSeed1.z);

  // Layer-snapped angle distribution for richer outer fan ribs
  float raw = aSeed1.x * 2.0 - 1.0;
  float biased = sign(raw) * pow(abs(raw), 0.72);
  float layerSnap = floor((biased * 0.5 + 0.5) * 7.0 + 0.5) / 7.0 * 2.0 - 1.0;
  float angNorm = mix(biased, layerSnap, aSeed2.y < 0.55 ? 0.52 : 0.0);
  if (uSymmetric > 0.5) {
    float sgn = aSeed2.x < 0.5 ? -1.0 : 1.0;
    angNorm = sgn * (0.12 + 0.88 * pow(aSeed1.x, 0.8));
  }

  float targetTheta = angNorm * uSpread * sprScale * 0.44;
  float s0 = 0.14 + 0.38 * aSeed1.y;
  float lateBlend = aSeed2.x;
  float freq = 1.6 + 2.0 * aSeed2.z;
  float phase = aSeed2.w * 6.28318;
  float speed = 0.38 + 0.55 * aSeed1.w;
  float curlAmt = uCurl * (aSeed1.w - 0.5) * 1.1 * (1.0 - aSeed2.z * 0.45);
  float az = (aSeed2.w - 0.5) * 1.35;
  bool nearCam = aSeed1.z > 0.962;

  float targetU = u * uReveal;
  vec2 pos = org;
  float zOff = nearCam ? 1.85 : 0.0;
  float ds = totalLen / 20.0;
  float curS = 0.0;

  for (int i = 0; i < 20; i++) {
    float frac = (float(i) + 0.5) / 20.0;
    if (frac > targetU) break;
    float stepF = clamp((targetU - float(i) / 20.0) * 20.0, 0.0, 1.0);
    float sNorm = curS / max(0.001, totalLen);

    float stemGate = smoothstep(uStemLen * 0.5, uStemLen + 0.08, sNorm);
    float bendEarly = 1.0 - exp(-sNorm / max(0.08, s0));
    float bendLate = 1.0 - exp(-(sNorm * sNorm) / max(0.04, s0 * s0));
    float bend = mix(bendEarly, bendLate, lateBlend) * stemGate;

    float waveFade = smoothstep(0.0, 0.35, sNorm) * stemGate;
    float wave = sin(sNorm * freq * 3.1 + phase - uTime * speed * 1.4) * uWaveAmp * waveFade;

    float droopTerm = -uDroop * 0.48 * sNorm * sNorm * stemGate;
    float heading = targetTheta * bend + curlAmt * sNorm * sNorm + wave + droopTerm;
    heading = max(heading, -1.62);

    float dx = cos(heading) * uFlipDir;
    float dy = sin(heading);
    pos += vec2(dx, dy) * ds * stepF;
    zOff += sin(az) * 0.085 * ds * stepF * (0.4 + sNorm);
    curS += ds * stepF;
  }

  // Screen X of point for ragged wall dimming
  float sx = pos.x / (2.0 * hw) + 0.5;
  float wallJitter = (aSeed2.x - 0.5) * 0.036;
  float behindWall = smoothstep(uWallX + wallJitter + uWallSoft, uWallX + wallJitter - uWallSoft, sx);
  edgeFade = mix(1.0, 1.0 - uWallDim, behindWall);

  // Soft tip fade on reveal edge
  float tip = 1.0 - smoothstep(0.92, 1.0, u);
  edgeFade *= tip * smoothstep(0.0, 0.03, u);

  return vec3(pos.x, pos.y, zOff);
}

// 16-point Catmull-Rom loop path traced in world coords for the satin braided tube
vec3 catmullPoint(int idx) {
  int i = idx < 0 ? 0 : (idx > 15 ? 15 : idx);
  if (i == 0)  return vec3(-2.85, -1.25, -0.35);
  if (i == 1)  return vec3(-2.15, -0.92, -0.22);
  if (i == 2)  return vec3(-1.45, -0.45, -0.05);
  if (i == 3)  return vec3(-0.78,  0.18,  0.14);
  if (i == 4)  return vec3(-0.18,  0.68,  0.22);
  if (i == 5)  return vec3( 0.42,  0.90,  0.08);
  if (i == 6)  return vec3( 0.88,  0.72, -0.24);
  if (i == 7)  return vec3( 1.05,  0.25, -0.42);
  if (i == 8)  return vec3( 0.82, -0.28, -0.32);
  if (i == 9)  return vec3( 0.34, -0.58, -0.04);
  if (i == 10) return vec3(-0.18, -0.52,  0.24);
  if (i == 11) return vec3(-0.42, -0.14,  0.34);
  if (i == 12) return vec3(-0.24,  0.28,  0.18);
  if (i == 13) return vec3( 0.36,  0.42, -0.12);
  if (i == 14) return vec3( 1.32,  0.14, -0.24);
  return             vec3( 2.65, -0.36, -0.15);
}

vec3 evalCatmull(float t) {
  float ft = clamp(t, 0.0, 1.0) * 15.0;
  int i = int(floor(ft));
  float f = ft - float(i);
  vec3 p0 = catmullPoint(i - 1);
  vec3 p1 = catmullPoint(i);
  vec3 p2 = catmullPoint(i + 1);
  vec3 p3 = catmullPoint(i + 2);
  float f2 = f * f;
  float f3 = f2 * f;
  return 0.5 * (
    (2.0 * p1) +
    (-p0 + p2) * f +
    (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * f2 +
    (-p0 + 3.0 * p1 - 3.0 * p2 + p3) * f3
  );
}

vec3 evalBeam(float u, out float shadeMod, out float edgeFade) {
  float hh = 6.0 * FOV_HALF_TAN;
  float hw = hh * uAspect;
  float sizeScale = mix(1.0, 0.68, uIsPortrait);

  float tu = u * uReveal;
  float idx = float(gl_InstanceID);
  float orderedAng = (floor(mod(idx, 72.0)) / 72.0) * 2.0 * PI;
  float randAng = aSeed1.x * 2.0 * PI;
  float ang = mix(randAng, orderedAng, smoothstep(0.05, 0.85, uShapeHourglass));
  float strandRadVar = 0.72 + 0.52 * aSeed1.y;
  float wave = sin(tu * 6.0 + aSeed2.w * 6.28318 - uTime * (0.65 + 0.5 * aSeed1.w)) * 0.035;

  // 1) Horn / Beam flowing left from W2 anchor
  float xSpan = mix(1.65, 1.15, uIsPortrait) * hw;
  vec2 anchorW = screenToWorld(vec2(uAnchorX, mix(0.5, 0.36, uIsPortrait)));
  float beamX = anchorW.x - tu * xSpan;
  float hornProfile = 0.04 + 0.36 * sin(tu * PI) + 0.09 * tu;
  vec3 pHorn = vec3(
    beamX,
    anchorW.y + sin(ang) * hornProfile * strandRadVar + wave,
    cos(ang) * hornProfile * strandRadVar * 0.75
  );

  // 2) Ruled hourglass (straight strands between offset rings)
  float rH = uRingR * sizeScale * (0.86 + 0.24 * aSeed1.z);
  float zEnd = 1.65 * sizeScale;
  float a0 = ang;
  float a1 = ang + uTwist;
  vec3 endA = vec3(-zEnd, sin(a0) * rH, cos(a0) * rH);
  vec3 endB = vec3( zEnd, sin(a1) * rH, cos(a1) * rH);
  vec3 pHour = mix(endA, endB, tu) + vec3(0.0, wave * 0.5, 0.0);

  // Roll around Z axis
  float cr = cos(uRoll);
  float sr = sin(uRoll);
  vec3 pH = mix(pHorn, pHour, uShapeHourglass);
  pH = vec3(pH.x * cr - pH.y * sr, pH.x * sr + pH.y * cr, pH.z);

  // 3) Braided Catmull-Rom satin tube
  vec3 cPos = evalCatmull(tu);
  vec3 cNext = evalCatmull(min(1.0, tu + 0.015));
  vec3 tang = normalize(cNext - cPos + vec3(1e-5, 0.0, 0.0));
  vec3 up = abs(tang.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
  vec3 right = normalize(cross(tang, up));
  vec3 normal = normalize(cross(right, tang));

  float braidAng = ang + tu * 9.5 + uTime * 0.25;
  float tubeR = (0.045 + 0.012 * sin(tu * 14.0)) * (0.55 + 0.65 * aSeed1.y);
  vec3 pTube = cPos + (right * cos(braidAng) + normal * sin(braidAng)) * tubeR;

  // Apply tube sweep scale/push/tilt
  float ct = cos(uTubeTiltX);
  float st = sin(uTubeTiltX);
  pTube = vec3(pTube.x, pTube.y * ct - pTube.z * st, pTube.y * st + pTube.z * ct);
  pTube = pTube * (uTubeScale * sizeScale) + vec3(uTubeShiftX, 0.0, uTubePushZ);

  vec3 pos = mix(pH, pTube, uShapeTube);

  // Satin rim shading when in tube mode
  float rim = pow(abs(cos(braidAng)), 2.0);
  float satin = mix(0.14, 1.52, rim);
  shadeMod = mix(1.0, satin, uShapeTube);

  edgeFade = smoothstep(0.0, 0.04, u) * (1.0 - smoothstep(0.92, 1.0, u));
  return pos;
}

vec3 evalIris(float u, out float shadeMod, out float edgeFade) {
  float hh = 6.0 * FOV_HALF_TAN;
  float hw = hh * uAspect;
  float scale = mix(1.0, 0.66, uIsPortrait);

  float idx = float(gl_InstanceID);
  float ang = (idx / max(1.0, float(uCount))) * 2.0 * PI + (aSeed1.x - 0.5) * 0.045 + uTime * 0.03;
  float jitter = 0.86 + 0.26 * aSeed1.y;
  float r = mix(uIrisInnerR, uIrisOuterR * jitter, u) * min(hw, hh) * 1.15 * scale;
  float breath = 1.0 + 0.025 * sin(uTime * 1.1 + aSeed2.w * 6.28318);
  r *= breath;

  float x = cos(ang) * r;
  float y = sin(ang) * r;
  float z = -0.35 * (r / max(0.2, min(hw, hh)));

  // Tilt backward like an overhead halo / eclipse behind the rising Workbench
  float ct = cos(uIrisTilt);
  float st = sin(uIrisTilt);
  vec3 p = vec3(x, y * ct - z * st, y * st + z * ct);
  vec2 center = screenToWorld(vec2(0.5, uIrisY));
  p.xy += center;

  shadeMod = mix(1.22, 0.52, u);
  edgeFade = smoothstep(0.0, 0.08, u) * (1.0 - smoothstep(0.76, 1.0, u));
  return p;
}

vec3 getWorldPos(float u, out float shadeMod, out float edgeFade) {
  shadeMod = 1.0;
  edgeFade = 1.0;
  if (uMode == 0) return evalFan(u, edgeFade);
  if (uMode == 1) return evalBeam(u, shadeMod, edgeFade);
  return evalIris(u, shadeMod, edgeFade);
}

vec2 projectToNDC(vec3 camP, out float wOut) {
  float w = max(0.18, -camP.z);
  wOut = w;
  float x = camP.x / (w * FOV_HALF_TAN * uAspect);
  float y = camP.y / (w * FOV_HALF_TAN);
  return vec2(x, y);
}

void main() {
  float instFrac = float(gl_InstanceID) / max(1.0, float(uCount));
  if (instFrac > uDensity || uAlpha <= 0.002) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vFade = 0.0;
    return;
  }

  float seg = aQuad.x;
  float side = aQuad.y;
  float u = seg / 96.0;
  float uPrev = max(0.0, (seg - 1.0) / 96.0);
  float uNext = min(1.0, (seg + 1.0) / 96.0);

  float shadeMod = 1.0;
  float edgeFade = 1.0;
  float dShade = 1.0;
  float dEdge = 1.0;

  vec3 wp = getWorldPos(u, shadeMod, edgeFade);
  vec3 wpPrev = getWorldPos(uPrev, dShade, dEdge);
  vec3 wpNext = getWorldPos(uNext, dShade, dEdge);

  float w, wP, wN;
  vec2 ndc = projectToNDC(applyCamera(wp), w);
  vec2 ndcP = projectToNDC(applyCamera(wpPrev), wP);
  vec2 ndcN = projectToNDC(applyCamera(wpNext), wN);

  vec2 pxDir = (ndcN - ndcP) * uRes * 0.5;
  float dirLen = length(pxDir);
  vec2 normalPx = dirLen > 0.001 ? vec2(-pxDir.y, pxDir.x) / dirLen : vec2(0.0, 1.0);

  // Width in physical pixels with DoF blur + alpha conservation
  float basePx = uWidth * uDpr * clamp(6.0 / w, 0.35, 3.0) * (0.55 + 0.88 * aSeed1.z);
  float blurPx = abs(w - uFocus) * uDof * 12.0 * uDpr;
  float finalPx = basePx + blurPx;
  float dofAlpha = basePx / max(0.5, finalPx);

  vec2 offsetNdc = (normalPx * side * finalPx * 1.45) / (uRes * 0.5);
  gl_Position = vec4(ndc + offsetNdc, 0.0, 1.0);

  vSide = side;
  vT = u;
  vHue = clamp(aSeed2.y * 0.5 + u * 0.5, 0.0, 1.0);
  vBright = (0.52 + 0.92 * aSeed1.y * aSeed1.y) * shadeMod;
  vFade = edgeFade * dofAlpha * uAlpha;
}
`;

const STRAND_FRAG = `#version 300 es
precision highp float;

in float vSide;
in float vT;
in float vBright;
in float vHue;
in float vFade;

uniform vec3 uColHi;
uniform vec3 uColBody;
uniform vec3 uColDeep;
uniform float uWriteScale;
uniform float uModeF;

out vec4 fragColor;

void main() {
  if (vFade <= 0.001) discard;
  float x = vSide * 1.55;
  float body = exp(-x * x * 2.4);
  float core = exp(-x * x * 14.0);
  float energy = (body * 0.44 + core * 0.66) * vFade * vBright;

  vec3 col = mix(uColBody, uColDeep, smoothstep(0.32, 1.0, vHue));
  if (uModeF > 1.5) {
    col = mix(uColHi, uColDeep, smoothstep(0.06, 0.86, vT));
  } else {
    col = mix(col, uColHi, clamp(core * 0.85 + (1.0 - vT) * 0.28, 0.0, 1.0));
  }

  fragColor = vec4(col * energy * uWriteScale, 1.0);
}
`;

const BEAD_VERT = `#version 300 es
precision highp float;

in vec2 aCorner;   // [-1..1] quad corner
in vec4 aSeed;     // x, y, size, phase

uniform int uKind; // 0 = wall beads, 1 = bokeh discs, 2 = node orb
uniform float uTime;
uniform vec2 uRes;
uniform float uDpr;
uniform float uAspect;
uniform float uIsPortrait;
uniform float uAlpha;
uniform float uWallX;
uniform float uScrollShift;

out vec2 vUv;
out float vGlow;
out float vIsBig;

void main() {
  if (uAlpha <= 0.002) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vGlow = 0.0;
    return;
  }

  vec2 sc;
  float sizePx;
  float glow = 1.0;
  float isBig = 0.0;

  if (uKind == 0) {
    // Wall beads aligned tightly to ragged wall edge
    float spreadY = mix(0.86, 0.62, uIsPortrait);
    float driftY = sin(uTime * (0.45 + 0.4 * aSeed.w) + aSeed.y * 12.0) * 0.012;
    float xOff = (aSeed.x - 0.5) * (aSeed.z > 0.62 ? 0.22 : 0.055);
    sc = vec2(uWallX + xOff, 0.5 + (aSeed.y - 0.5) * spreadY + driftY);
    if (uIsPortrait > 0.5) sc.y -= 0.14;

    bool bigDisc = aSeed.z > 0.93;
    isBig = bigDisc ? 1.0 : 0.0;
    float base = 3.0 + aSeed.z * aSeed.z * 9.5;
    sizePx = bigDisc ? min(108.0, base * 7.0) : min(13.0, base);
    sizePx *= mix(1.0, 0.72, uIsPortrait) * uDpr;
    glow = (bigDisc ? 0.14 : 0.65 + 0.85 * aSeed.w) * (0.85 + 0.2 * sin(uTime * 1.9 + aSeed.x * 24.0));
  } else if (uKind == 1) {
    // Drifting hero bokeh discs
    float speed = 0.008 + 0.012 * aSeed.w;
    float sx = fract(aSeed.x - uTime * speed + 2.0);
    float sy = aSeed.y + sin(uTime * 0.35 + aSeed.w * 6.28318) * 0.035 - uScrollShift * (0.1 + 0.22 * aSeed.z);
    sc = vec2(sx, sy);
    sizePx = (14.0 + aSeed.z * aSeed.z * 135.0) * mix(1.0, 0.65, uIsPortrait) * uDpr;
    glow = 0.24 + 0.18 * aSeed.w;
    isBig = 1.0;
  } else {
    // Single glowing node orb where stem meets wall
    sc = vec2(uWallX, mix(0.5, 0.36, uIsPortrait));
    sizePx = 56.0 * uDpr;
    glow = 1.35 + 0.18 * sin(uTime * 2.4);
    isBig = 0.5;
  }

  vec2 ndc = vec2(sc.x * 2.0 - 1.0, 1.0 - sc.y * 2.0);
  vec2 offset = (aCorner * sizePx) / (uRes * 0.5);
  gl_Position = vec4(ndc + offset, 0.0, 1.0);
  vUv = aCorner;
  vGlow = glow * uAlpha;
  vIsBig = isBig;
}
`;

const BEAD_FRAG = `#version 300 es
precision highp float;

in vec2 vUv;
in float vGlow;
in float vIsBig;

uniform vec3 uColHi;
uniform vec3 uColBody;
uniform float uWriteScale;

out vec4 fragColor;

void main() {
  if (vGlow <= 0.001) discard;
  float d = length(vUv);
  if (d > 1.0) discard;

  float disc = vIsBig > 0.75
    ? smoothstep(1.0, 0.25, d) * 0.65
    : exp(-d * d * 5.2) + 0.5 * exp(-d * d * 18.0);

  vec3 col = mix(uColBody, uColHi, smoothstep(0.6, 0.0, d));
  fragColor = vec4(col * disc * vGlow * uWriteScale, 1.0);
}
`;

const FULL_VERT = `#version 300 es
precision highp float;
const vec2 POS[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
out vec2 vUv;
void main() {
  vec2 p = POS[gl_VertexID];
  vUv = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`;

const BLUR_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uDir;
out vec4 fragColor;

void main() {
  vec3 c = texture(uTex, vUv).rgb * 0.2270270;
  c += texture(uTex, vUv + uDir * 1.3846154).rgb * 0.3162162;
  c += texture(uTex, vUv - uDir * 1.3846154).rgb * 0.3162162;
  c += texture(uTex, vUv + uDir * 3.2307692).rgb * 0.0702703;
  c += texture(uTex, vUv - uDir * 3.2307692).rgb * 0.0702703;
  fragColor = vec4(c, 1.0);
}
`;

const COMPOSITE_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uSharp;
uniform sampler2D uBlurQ;
uniform sampler2D uBlurE;
uniform vec3 uStageColor;
uniform float uReadScale;
uniform float uLightMode;

out vec4 fragColor;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec3 sharp = texture(uSharp, vUv).rgb;
  vec3 bq = texture(uBlurQ, vUv).rgb;
  vec3 be = texture(uBlurE, vUv).rgb;
  vec3 lightSum = (sharp + bq * 0.26 + be * 0.34) * uReadScale;

  // Exponential tone curve — prevents bright fibre overlaps clipping to flat yellow
  vec3 mapped = vec3(1.0) - exp(-lightSum * 0.95);

  vec3 lin;
  if (uLightMode > 0.5) {
    float inkAmt = clamp(dot(mapped, vec3(0.3333)) * 0.72, 0.0, 0.42);
    vec3 bronze = mix(uStageColor, vec3(0.28, 0.12, 0.04), inkAmt);
    lin = bronze;
  } else {
    lin = uStageColor + mapped * (vec3(1.0) - uStageColor * 0.2);
  }

  vec3 srgb = sqrt(clamp(lin, 0.0, 1.0));
  // Subtle anti-banding dither
  srgb += (hash12(gl_FragCoord.xy) - 0.5) / 255.0;
  fragColor = vec4(clamp(srgb, 0.0, 1.0), 1.0);
}
`;

function compileShader(gl, type, source) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, source);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

function createProgram(gl, vsSrc, fsSrc) {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }
  return prog;
}

function createRenderTarget(gl, w, h, useFloat) {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const internalFmt = useFloat ? gl.RGBA16F : gl.RGBA8;
  const type = useFloat ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE;
  gl.texImage2D(gl.TEXTURE_2D, 0, internalFmt, w, h, 0, gl.RGBA, type, null);

  const fb = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  const complete = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);

  if (!complete) {
    gl.deleteTexture(tex);
    gl.deleteFramebuffer(fb);
    return null;
  }
  return { fb, tex, w, h };
}

function destroyRenderTarget(gl, rt) {
  if (!rt) return;
  gl.deleteTexture(rt.tex);
  gl.deleteFramebuffer(rt.fb);
}

// Scramble / decode text helper (zero layout shift via original aria-label)
const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-_";

function createScrambler(el, delaySec = 0) {
  if (!el) return { reset: () => {}, update: () => {}, finish: () => {} };
  const originalLines = Array.from(el.querySelectorAll(".scramble-line"));
  const targets =
    originalLines.length > 0
      ? originalLines.map((line) => ({
          el: line,
          text: line.getAttribute("data-text") || line.textContent || ""
        }))
      : [{ el, text: el.getAttribute("data-text") || el.textContent || "" }];

  el.setAttribute(
    "aria-label",
    targets
      .map((t) => t.text.trim())
      .join(" ")
      .replace(/\s+/g, " ")
  );

  let done = false;

  function renderAt(elapsed) {
    if (elapsed <= delaySec) {
      return;
    }
    let allResolved = true;
    targets.forEach((t, lineIdx) => {
      const localT = elapsed - delaySec - lineIdx * 0.08;
      if (localT <= 0) {
        allResolved = false;
        t.el.textContent = t.text.replace(/[^\s]/g, "\u00A0");
        return;
      }
      // Crisp ~0.35s decode per line so readers never stall on scrambled glyphs
      const resolvedCount = Math.floor(localT / 0.011);
      if (resolvedCount < t.text.length) {
        allResolved = false;
        let out = "";
        for (let i = 0; i < t.text.length; i++) {
          const ch = t.text[i];
          if (ch === " " || ch === "\n") {
            out += ch;
          } else if (i < resolvedCount) {
            out += ch;
          } else if (i < resolvedCount + 4) {
            const idx = Math.abs(Math.floor(localT * 42 + i * 7)) % SCRAMBLE_CHARS.length;
            out += SCRAMBLE_CHARS[idx];
          } else {
            out += "\u00A0";
          }
        }
        t.el.textContent = out;
      } else if (t.el.textContent !== t.text) {
        t.el.textContent = t.text;
      }
    });
    if (allResolved) done = true;
  }

  return {
    reset() {
      done = false;
    },
    finish() {
      done = true;
      targets.forEach((t) => {
        t.el.textContent = t.text;
      });
    },
    update(elapsed) {
      if (done) return;
      renderAt(elapsed);
    }
  };
}

let activeThemePalette = THEME_FIBRE_PALETTES.dark;
let controllerRef = null;

export function syncFibreTheme(themeId) {
  activeThemePalette = THEME_FIBRE_PALETTES[themeId] || THEME_FIBRE_PALETTES.dark;
  if (controllerRef) {
    controllerRef.requestSingleFrame();
  }
}

export function jumpToStoryBeat(beatIndex) {
  if (controllerRef && typeof controllerRef.goToStop === "function") {
    controllerRef.goToStop(beatIndex);
    return;
  }
  const track = document.getElementById("story-track");
  if (!track) return;
  const clamped = clamp(Number(beatIndex) || 0, 0, BEAT_P_TARGETS.length - 1);
  const p = BEAT_P_TARGETS[clamped];
  const maxScroll = Math.max(0, track.offsetHeight - window.innerHeight);
  window.scrollTo({ top: track.offsetTop + p * maxScroll, behavior: "smooth" });
}

export function initFibreStage() {
  const track = document.getElementById("story-track");
  const stage = document.getElementById("story-stage");
  const canvas = document.getElementById("fibre-canvas");
  if (!track || !stage || !canvas) return null;

  const beatHero = document.getElementById("story-beat-hero");
  const beatCompiler = document.getElementById("story-beat-compiler");
  const wbWrap = document.getElementById("story-workbench-wrap");
  const heroCta = document.getElementById("story-hero-cta");
  const heroLead = document.getElementById("story-hero-lead");
  const heroSecondary = document.getElementById("story-hero-secondary");
  const chapterBtns = Array.from(document.querySelectorAll("[data-story-jump]"));

  const heroScramble = createScrambler(document.getElementById("story-hero-title"), 0.08);
  const compScramble = createScrambler(document.getElementById("story-compiler-title"), 0.0);

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reducedMotion = reducedMotionQuery.matches;

  // Bind chapter jump buttons
  chapterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-story-jump"));
      jumpToStoryBeat(idx);
    });
  });

  // Apply initial theme
  const initThemeId = document.documentElement.getAttribute("data-theme") || "dark";
  activeThemePalette = THEME_FIBRE_PALETTES[initThemeId] || THEME_FIBRE_PALETTES.dark;
  document.addEventListener("themechange", (e) => {
    syncFibreTheme(e?.detail?.theme || document.documentElement.getAttribute("data-theme"));
  });

  // WebGL2 initialization
  let gl = null;
  let useFloat = false;
  let webglAlive = false;
  let strandProg = null;
  let beadProg = null;
  let blurProg = null;
  let compositeProg = null;
  let vaoStrand = null;
  let vaoBead = null;
  let vaoFull = null;
  let rts = { sharp: null, qA: null, qB: null, eA: null, eB: null };
  let strandSeedBufs = {};
  let beadSeedBufs = {};

  function setFallbackState(on) {
    stage.classList.toggle("is-fallback", on);
    stage.setAttribute("data-webgl", on ? "fallback" : "active");
  }

  function makeSeedBuffer(count, seedSalt) {
    const rng = mulberry32(seedSalt);
    const data = new Float32Array(count * 8);
    for (let i = 0; i < count; i++) {
      for (let j = 0; j < 8; j++) {
        data[i * 8 + j] = rng();
      }
    }
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return buf;
  }

  function makeBeadBuffer(count, seedSalt) {
    const rng = mulberry32(seedSalt);
    const data = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) {
      data[i * 4 + 0] = rng();
      data[i * 4 + 1] = rng();
      data[i * 4 + 2] = rng();
      data[i * 4 + 3] = rng();
    }
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return buf;
  }

  function initWebGL() {
    try {
      gl = canvas.getContext("webgl2", {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        preserveDrawingBuffer: false,
        powerPreference: "high-performance"
      });
      if (!gl) return false;

      const extFloat = gl.getExtension("EXT_color_buffer_float");
      gl.getExtension("OES_texture_half_float_linear");
      useFloat = Boolean(extFloat);

      strandProg = createProgram(gl, STRAND_VERT, STRAND_FRAG);
      beadProg = createProgram(gl, BEAD_VERT, BEAD_FRAG);
      blurProg = createProgram(gl, FULL_VERT, BLUR_FRAG);
      compositeProg = createProgram(gl, FULL_VERT, COMPOSITE_FRAG);
      if (!strandProg || !beadProg || !blurProg || !compositeProg) {
        return false;
      }

      // Strand strip geometry (96 segments, 2 verts per station = 194)
      const segCount = 96;
      const stripVerts = new Float32Array((segCount + 1) * 4);
      for (let i = 0; i <= segCount; i++) {
        stripVerts[i * 4 + 0] = i;
        stripVerts[i * 4 + 1] = -1;
        stripVerts[i * 4 + 2] = i;
        stripVerts[i * 4 + 3] = 1;
      }
      vaoStrand = gl.createVertexArray();
      gl.bindVertexArray(vaoStrand);
      const quadBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.bufferData(gl.ARRAY_BUFFER, stripVerts, gl.STATIC_DRAW);
      const locQuad = gl.getAttribLocation(strandProg, "aQuad");
      gl.enableVertexAttribArray(locQuad);
      gl.vertexAttribPointer(locQuad, 2, gl.FLOAT, false, 0, 0);

      strandSeedBufs.hero = makeSeedBuffer(300, 104729);
      strandSeedBufs.brush = makeSeedBuffer(460, 224737);
      strandSeedBufs.beam = makeSeedBuffer(250, 350377);
      strandSeedBufs.iris = makeSeedBuffer(720, 479909);

      // Bead / Bokeh / Orb instanced quad
      vaoBead = gl.createVertexArray();
      gl.bindVertexArray(vaoBead);
      const cornerBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, cornerBuf);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
        gl.STATIC_DRAW
      );
      const locCorner = gl.getAttribLocation(beadProg, "aCorner");
      gl.enableVertexAttribArray(locCorner);
      gl.vertexAttribPointer(locCorner, 2, gl.FLOAT, false, 0, 0);

      beadSeedBufs.wall = makeBeadBuffer(300, 611953);
      beadSeedBufs.bokeh = makeBeadBuffer(30, 7919);
      beadSeedBufs.orb = makeBeadBuffer(1, 1337);

      vaoFull = gl.createVertexArray();
      gl.bindVertexArray(null);
      return true;
    } catch {
      return false;
    }
  }

  let viewW = 1;
  let viewH = 1;
  let dpr = 1;

  function allocateTargets() {
    if (!gl || !webglAlive) return;
    destroyRenderTarget(gl, rts.sharp);
    destroyRenderTarget(gl, rts.qA);
    destroyRenderTarget(gl, rts.qB);
    destroyRenderTarget(gl, rts.eA);
    destroyRenderTarget(gl, rts.eB);

    const w = Math.max(16, Math.round(viewW * dpr));
    const h = Math.max(16, Math.round(viewH * dpr));
    const qw = Math.max(8, Math.round(w / 4));
    const qh = Math.max(8, Math.round(h / 4));
    const ew = Math.max(4, Math.round(w / 8));
    const eh = Math.max(4, Math.round(h / 8));

    let sharp = createRenderTarget(gl, w, h, useFloat);
    if (!sharp && useFloat) {
      useFloat = false;
      sharp = createRenderTarget(gl, w, h, false);
    }
    const qA = createRenderTarget(gl, qw, qh, useFloat);
    const qB = createRenderTarget(gl, qw, qh, useFloat);
    const eA = createRenderTarget(gl, ew, eh, useFloat);
    const eB = createRenderTarget(gl, ew, eh, useFloat);

    if (!sharp || !qA || !qB || !eA || !eB) {
      webglAlive = false;
      setFallbackState(true);
      return;
    }
    rts = { sharp, qA, qB, eA, eB };
    canvas.width = w;
    canvas.height = h;
  }

  function resize() {
    const rect = stage.getBoundingClientRect();
    viewW = Math.max(1, Math.round(rect.width || window.innerWidth));
    viewH = Math.max(1, Math.round(rect.height || window.innerHeight));
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    allocateTargets();
  }

  webglAlive = initWebGL();
  setFallbackState(!webglAlive);
  resize();

  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    webglAlive = false;
    setFallbackState(true);
  });

  // Bind strand seed buffer to vaoStrand attributes
  function bindStrandSeeds(buf) {
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    const locS1 = gl.getAttribLocation(strandProg, "aSeed1");
    const locS2 = gl.getAttribLocation(strandProg, "aSeed2");
    gl.enableVertexAttribArray(locS1);
    gl.vertexAttribPointer(locS1, 4, gl.FLOAT, false, 32, 0);
    gl.vertexAttribDivisor(locS1, 1);
    gl.enableVertexAttribArray(locS2);
    gl.vertexAttribPointer(locS2, 4, gl.FLOAT, false, 32, 16);
    gl.vertexAttribDivisor(locS2, 1);
  }

  function bindBeadSeeds(buf) {
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    const loc = gl.getAttribLocation(beadProg, "aSeed");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, 16, 0);
    gl.vertexAttribDivisor(loc, 1);
  }

  function drawStrands(count, mode, uniforms, buf) {
    if (uniforms.uAlpha <= 0.002 || uniforms.uDensity <= 0.002 || uniforms.uReveal <= 0.002) {
      return;
    }
    gl.useProgram(strandProg);
    gl.bindVertexArray(vaoStrand);
    bindStrandSeeds(buf);

    gl.uniform1i(gl.getUniformLocation(strandProg, "uMode"), mode);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uModeF"), mode);
    gl.uniform1i(gl.getUniformLocation(strandProg, "uCount"), count);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uTime"), uniforms.uTime);
    gl.uniform2f(gl.getUniformLocation(strandProg, "uRes"), rts.sharp.w, rts.sharp.h);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uDpr"), dpr);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uAspect"), viewW / viewH);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uIsPortrait"), viewW <= 820 || viewW < viewH ? 1.0 : 0.0);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uDensity"), uniforms.uDensity);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uReveal"), uniforms.uReveal);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uAlpha"), uniforms.uAlpha);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uWidth"), uniforms.uWidth);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uFocus"), uniforms.uFocus);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uDof"), uniforms.uDof);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uCamDolly"), uniforms.uCamDolly);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uCamYaw"), uniforms.uCamYaw);

    gl.uniform2f(gl.getUniformLocation(strandProg, "uOrigin"), uniforms.uOriginX ?? 1.0, uniforms.uOriginY ?? 0.5);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uLength"), uniforms.uLength ?? 2.0);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uSpread"), uniforms.uSpread ?? 2.0);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uDroop"), uniforms.uDroop ?? 0.25);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uWaveAmp"), uniforms.uWaveAmp ?? 0.05);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uCurl"), uniforms.uCurl ?? 0.15);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uWallX"), uniforms.uWallX ?? 0.5);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uWallDim"), uniforms.uWallDim ?? 0.0);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uWallSoft"), uniforms.uWallSoft ?? 0.04);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uFlipDir"), uniforms.uFlipDir ?? -1.0);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uSymmetric"), uniforms.uSymmetric ?? 0.0);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uStemLen"), uniforms.uStemLen ?? 0.0);

    gl.uniform1f(gl.getUniformLocation(strandProg, "uAnchorX"), uniforms.uAnchorX ?? 0.55);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uRoll"), uniforms.uRoll ?? 0.0);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uShapeHourglass"), uniforms.uShapeHourglass ?? 0.0);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uShapeTube"), uniforms.uShapeTube ?? 0.0);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uRingR"), uniforms.uRingR ?? 0.4);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uTwist"), uniforms.uTwist ?? 0.4);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uTubeScale"), uniforms.uTubeScale ?? 1.0);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uTubePushZ"), uniforms.uTubePushZ ?? 0.0);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uTubeShiftX"), uniforms.uTubeShiftX ?? 0.0);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uTubeTiltX"), uniforms.uTubeTiltX ?? 0.0);

    gl.uniform1f(gl.getUniformLocation(strandProg, "uIrisInnerR"), uniforms.uIrisInnerR ?? 0.1);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uIrisOuterR"), uniforms.uIrisOuterR ?? 0.5);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uIrisTilt"), uniforms.uIrisTilt ?? 0.6);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uIrisY"), uniforms.uIrisY ?? 0.4);

    gl.uniform3fv(gl.getUniformLocation(strandProg, "uColHi"), uniforms.colHi);
    gl.uniform3fv(gl.getUniformLocation(strandProg, "uColBody"), uniforms.colBody);
    gl.uniform3fv(gl.getUniformLocation(strandProg, "uColDeep"), uniforms.colDeep);
    gl.uniform1f(gl.getUniformLocation(strandProg, "uWriteScale"), useFloat ? 1.0 : 0.28);

    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 194, count);
  }

  function drawBeads(count, kind, alpha, wallX, time, scrollShift, colHi, colBody, buf) {
    if (alpha <= 0.002) return;
    gl.useProgram(beadProg);
    gl.bindVertexArray(vaoBead);
    bindBeadSeeds(buf);
    gl.uniform1i(gl.getUniformLocation(beadProg, "uKind"), kind);
    gl.uniform1f(gl.getUniformLocation(beadProg, "uTime"), time);
    gl.uniform2f(gl.getUniformLocation(beadProg, "uRes"), rts.sharp.w, rts.sharp.h);
    gl.uniform1f(gl.getUniformLocation(beadProg, "uDpr"), dpr);
    gl.uniform1f(gl.getUniformLocation(beadProg, "uAspect"), viewW / viewH);
    gl.uniform1f(gl.getUniformLocation(beadProg, "uIsPortrait"), viewW <= 820 || viewW < viewH ? 1.0 : 0.0);
    gl.uniform1f(gl.getUniformLocation(beadProg, "uAlpha"), alpha);
    gl.uniform1f(gl.getUniformLocation(beadProg, "uWallX"), wallX);
    gl.uniform1f(gl.getUniformLocation(beadProg, "uScrollShift"), scrollShift);
    gl.uniform3fv(gl.getUniformLocation(beadProg, "uColHi"), colHi);
    gl.uniform3fv(gl.getUniformLocation(beadProg, "uColBody"), colBody);
    gl.uniform1f(gl.getUniformLocation(beadProg, "uWriteScale"), useFloat ? 1.0 : 0.28);

    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count);
  }

  function blurPass(src, dst, dx, dy) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fb);
    gl.viewport(0, 0, dst.w, dst.h);
    gl.useProgram(blurProg);
    gl.bindVertexArray(vaoFull);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, src.tex);
    gl.uniform1i(gl.getUniformLocation(blurProg, "uTex"), 0);
    gl.uniform2f(gl.getUniformLocation(blurProg, "uDir"), dx / src.w, dy / src.h);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function renderWebGL(tau, tSec) {
    if (!gl || !webglAlive || !rts.sharp) return;

    const pal = activeThemePalette;
    const stageCol = hexToLinear(pal.stage);
    const colHi = hexToLinear(pal.hi);
    const colBody = hexToLinear(pal.body);
    const colDeep = hexToLinear(pal.deep);

    const isPortrait = viewW <= 820 || viewW < viewH;
    const introL = reducedMotion ? 1.0 : TRACKS.introLen(tSec);
    const introD = reducedMotion ? 1.0 : TRACKS.introDensity(tSec);
    const bokehFade = (reducedMotion ? 1.0 : smoothstep(0.85, 1.75, tSec)) * TRACKS.bokehScrollFade(tau);
    const wallSettleDim = reducedMotion ? 0.68 : smoothstep(1.85, 2.95, tSec) * 0.68;

    const camDolly = TRACKS.camDolly(tau);
    const camYaw = TRACKS.camYaw(tau);
    const heroWallX = TRACKS.heroWallX(tau);
    const brushWallX = TRACKS.brushWallX(tau);

    // 1. Render additive fibres into sharp RT
    gl.bindFramebuffer(gl.FRAMEBUFFER, rts.sharp.fb);
    gl.viewport(0, 0, rts.sharp.w, rts.sharp.h);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);

    // Hero Fan (mode 0)
    const heroOriginY = isPortrait ? 0.36 + (TRACKS.heroOriginY(tau) - 0.54) * 0.5 : TRACKS.heroOriginY(tau);
    drawStrands(
      300,
      0,
      {
        uTime: tSec,
        uDensity: introD * TRACKS.heroDensity(tau),
        uReveal: introL,
        uAlpha: TRACKS.heroAlpha(tau),
        uWidth: 1.55,
        uFocus: 6.0 - camDolly * 0.9,
        uDof: 0.018,
        uCamDolly: camDolly,
        uCamYaw: camYaw,
        uOriginX: TRACKS.heroOriginX(tau),
        uOriginY: heroOriginY,
        uLength: 2.08,
        uSpread: TRACKS.heroSpread(tau),
        uDroop: 0.28,
        uWaveAmp: TRACKS.heroWaveAmp(tau),
        uCurl: TRACKS.heroCurl(tau),
        uWallX: heroWallX,
        uWallDim: wallSettleDim,
        uWallSoft: 0.055,
        uFlipDir: -1.0,
        uSymmetric: 0.0,
        uStemLen: 0.0,
        colHi,
        colBody,
        colDeep
      },
      strandSeedBufs.hero
    );

    // Brush Fan (460 strands)
    drawStrands(
      460,
      0,
      {
        uTime: tSec,
        uDensity: 1.0,
        uReveal: TRACKS.brushReveal(tau),
        uAlpha: TRACKS.brushAlpha(tau),
        uWidth: TRACKS.brushWidth(tau),
        uFocus: 6.0 + 1.8 * smoothstep(8.2, 4.6, tau),
        uDof: TRACKS.brushDof(tau),
        uCamDolly: camDolly * 0.35,
        uCamYaw: camYaw * 0.4,
        uOriginX: TRACKS.brushOriginX(tau),
        uOriginY: isPortrait ? Math.min(0.45, TRACKS.brushOriginY(tau)) : TRACKS.brushOriginY(tau),
        uLength: 1.38,
        uSpread: TRACKS.brushSpread(tau),
        uDroop: TRACKS.brushDroop(tau),
        uWaveAmp: 0.14,
        uCurl: 0.22,
        uWallX: brushWallX,
        uWallDim: TRACKS.brushWallDim(tau),
        uWallSoft: 0.06,
        uFlipDir: -1.0,
        uSymmetric: 1.0,
        uStemLen: 0.2,
        colHi,
        colBody,
        colDeep
      },
      strandSeedBufs.brush
    );

    // Beam -> Hourglass -> Catmull-Rom Braided Tube (mode 1)
    drawStrands(
      250,
      1,
      {
        uTime: tSec,
        uDensity: 1.0,
        uReveal: TRACKS.beamReveal(tau),
        uAlpha: TRACKS.beamAlpha(tau),
        uWidth: TRACKS.beamWidth(tau),
        uFocus: 6.0,
        uDof: TRACKS.beamDof(tau),
        uCamDolly: 0.0,
        uCamYaw: 0.0,
        uAnchorX: TRACKS.beamAnchorX(tau),
        uRoll: TRACKS.beamRoll(tau),
        uShapeHourglass: TRACKS.beamShapeHourglass(tau),
        uShapeTube: TRACKS.beamShapeTube(tau),
        uRingR: TRACKS.beamRingR(tau),
        uTwist: TRACKS.beamTwist(tau),
        uTubeScale: TRACKS.tubeScale(tau),
        uTubePushZ: TRACKS.tubePushZ(tau),
        uTubeShiftX: TRACKS.tubeShiftX(tau),
        uTubeTiltX: TRACKS.tubeTiltX(tau),
        colHi,
        colBody,
        colDeep
      },
      strandSeedBufs.beam
    );

    // Radial Iris (720 strands, mode 2)
    drawStrands(
      720,
      2,
      {
        uTime: tSec,
        uDensity: 1.0,
        uReveal: 1.0,
        uAlpha: TRACKS.irisAlpha(tau),
        uWidth: 1.38,
        uFocus: 6.0,
        uDof: 0.01,
        uCamDolly: 0.0,
        uCamYaw: 0.0,
        uIrisInnerR: TRACKS.irisInnerR(tau),
        uIrisOuterR: TRACKS.irisOuterR(tau),
        uIrisTilt: TRACKS.irisTilt(tau),
        uIrisY: TRACKS.irisY(tau),
        colHi,
        colBody,
        colDeep
      },
      strandSeedBufs.iris
    );

    // Wall beads, drifting bokeh & node orb
    const heroWallBeadAlpha = TRACKS.heroWallBeads(tau) * (reducedMotion ? 1.0 : smoothstep(1.4, 2.2, tSec));
    drawBeads(300, 0, heroWallBeadAlpha * 0.65, heroWallX, tSec, 0, colHi, colBody, beadSeedBufs.wall);
    drawBeads(300, 0, TRACKS.brushWallBeads(tau) * 0.55, brushWallX, tSec, 0, colHi, colBody, beadSeedBufs.wall);
    drawBeads(30, 1, bokehFade * 0.85, heroWallX, tSec, (tau - 3.2) * 0.14, colHi, colBody, beadSeedBufs.bokeh);
    drawBeads(1, 2, TRACKS.nodeGlow(tau), 0.585, tSec, 0, colHi, colBody, beadSeedBufs.orb);

    gl.disable(gl.BLEND);

    // 2. Two-level separable 9-tap Gaussian bloom (1/4 and 1/8 res)
    blurPass(rts.sharp, rts.qA, 1.0, 0.0);
    blurPass(rts.qA, rts.qB, 0.0, 1.0);
    blurPass(rts.qB, rts.qA, 1.4, 0.0);
    blurPass(rts.qA, rts.qB, 0.0, 1.4);

    blurPass(rts.qB, rts.eA, 1.0, 0.0);
    blurPass(rts.eA, rts.eB, 0.0, 1.0);
    blurPass(rts.eB, rts.eA, 1.4, 0.0);
    blurPass(rts.eA, rts.eB, 0.0, 1.4);

    // 3. Tone-mapped composite onto screen
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(compositeProg);
    gl.bindVertexArray(vaoFull);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, rts.sharp.tex);
    gl.uniform1i(gl.getUniformLocation(compositeProg, "uSharp"), 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, rts.qB.tex);
    gl.uniform1i(gl.getUniformLocation(compositeProg, "uBlurQ"), 1);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, rts.eB.tex);
    gl.uniform1i(gl.getUniformLocation(compositeProg, "uBlurE"), 2);
    gl.uniform3fv(gl.getUniformLocation(compositeProg, "uStageColor"), stageCol);
    gl.uniform1f(gl.getUniformLocation(compositeProg, "uReadScale"), useFloat ? 1.0 : 3.57);
    gl.uniform1f(gl.getUniformLocation(compositeProg, "uLightMode"), pal.light ? 1.0 : 0.0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindVertexArray(null);
  }

  // DOM choreography driven continuously by normalized scroll pSm in [0..1]
  // Overlapping crossfades guarantee ZERO empty scroll frames anywhere in #story-track.
  let compEntered = false;
  let compStartMs = 0;

  function applyDomChoreography(pSm, tSec) {
    const nowMs = performance.now();
    if (reducedMotion) {
      heroScramble.finish();
      compScramble.finish();
      if (beatHero) {
        beatHero.style.opacity = "1";
        beatHero.style.transform = "none";
        beatHero.style.pointerEvents = "auto";
      }
      if (heroCta) heroCta.style.clipPath = "inset(0 0 0 0)";
      if (heroLead) heroLead.style.opacity = "1";
      if (heroSecondary) heroSecondary.style.opacity = "1";
      if (wbWrap) {
        wbWrap.style.opacity = "1";
        wbWrap.style.transform = "none";
        wbWrap.style.pointerEvents = "auto";
      }
      return;
    }

    // Load intro timing for hero elements
    heroScramble.update(tSec);
    if (heroCta) {
      const wipe = smoothstep(0.45, 0.92, tSec);
      const easeOut = 1 - Math.pow(1 - wipe, 3);
      heroCta.style.clipPath = `inset(0 ${(1 - easeOut) * 100}% 0 0 round 999px)`;
    }
    if (heroLead) {
      heroLead.style.opacity = String(smoothstep(0.55, 1.0, tSec));
    }
    if (heroSecondary) {
      heroSecondary.style.opacity = String(smoothstep(0.75, 1.15, tSec));
    }

    // Beat 0: Hero (physical vertical reel glide up — never overlaps Litho, never blank)
    if (beatHero) {
      const out = smoothstep(0.18, 0.34, pSm);
      const op = 1 - smoothstep(0.28, 0.36, pSm);
      beatHero.style.opacity = op.toFixed(3);
      beatHero.style.transform = `translate3d(0, ${(-out * 102).toFixed(2)}dvh, 0)`;
      beatHero.style.pointerEvents = out < 0.25 ? "auto" : "none";
      beatHero.style.visibility = op <= 0.01 ? "hidden" : "visible";
    }

    // Beat 1: Litho Compiler Spotlight (slides cleanly from +102dvh -> 0 -> -102dvh)
    if (beatCompiler) {
      const cIn = smoothstep(0.18, 0.34, pSm);
      const cOut = smoothstep(0.59, 0.74, pSm);
      const opIn = smoothstep(0.16, 0.24, pSm);
      const opOut = 1 - smoothstep(0.68, 0.76, pSm);
      const op = opIn * opOut;
      if (cIn > 0.05 && !compEntered) {
        compEntered = true;
        compStartMs = nowMs;
        compScramble.reset();
      } else if (cIn <= 0.01) {
        compEntered = false;
      }
      if (compEntered) {
        compScramble.update((nowMs - compStartMs) / 1000);
      }
      const yDvh = (1 - cIn) * 102 - cOut * 102;
      beatCompiler.style.opacity = op.toFixed(3);
      beatCompiler.style.transform = `translate3d(0, ${yDvh.toFixed(2)}dvh, 0)`;
      beatCompiler.style.pointerEvents = cIn > 0.7 && cOut < 0.25 ? "auto" : "none";
      beatCompiler.style.visibility = op <= 0.01 ? "hidden" : "visible";
    }

    // Beat 2: Rising 3D Workbench (slides continuously up right beneath Litho)
    if (wbWrap) {
      const wp = smoothstep(0.59, 0.84, pSm);
      const op = smoothstep(0.57, 0.65, pSm);
      const tilt = (1 - wp) * 38;
      const liftY = (1 - wp) * 96;
      wbWrap.style.opacity = op.toFixed(3);
      wbWrap.style.transform = `translate3d(0, ${liftY.toFixed(2)}dvh, 0) perspective(1400px) rotateX(${tilt.toFixed(2)}deg)`;
      wbWrap.style.pointerEvents = pSm >= 0.74 ? "auto" : "none";
      wbWrap.style.visibility = op <= 0.01 ? "hidden" : "visible";
    }

    // Active chapter indicator (3 beats: 0 Intro, 1 Litho, 2 Workbench)
    let activeBeat = 0;
    if (pSm >= 0.72) activeBeat = 2;
    else if (pSm >= 0.31) activeBeat = 1;
    chapterBtns.forEach((btn) => {
      const idx = Number(btn.getAttribute("data-story-jump"));
      const active = idx === activeBeat;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-current", active ? "step" : "false");
    });
  }

  // Loop management
  function computeScrollS() {
    const rect = track.getBoundingClientRect();
    const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
    const p = clamp(-rect.top / maxScroll, 0, 1);
    return p * 18;
  }

  let sSm = computeScrollS();
  let lastTs = performance.now();
  let startTs = lastTs;
  let rafId = 0;
  let inView = true;
  let pageVisible = !document.hidden;

  function renderFrame(ts) {
    rafId = 0;
    const dt = clamp((ts - lastTs) / 1000, 0.001, 0.05);
    lastTs = ts;
    const tSec = (ts - startTs) / 1000;

    const sTarget = computeScrollS();
    if (reducedMotion) {
      sSm = sTarget;
    } else {
      // Crisp 95ms exponential glide; jumps cleanly when user leaps >6 units
      sSm = Math.abs(sTarget - sSm) > 6 ? sTarget : sTarget + (sSm - sTarget) * Math.exp(-dt / 0.095);
    }
    const tau = scrollToTau(sSm);
    const pSm = clamp(sSm / 18, 0, 1);

    applyDomChoreography(pSm, tSec);
    if (webglAlive) {
      renderWebGL(tau, tSec);
    }

    if (inView && pageVisible && !reducedMotion) {
      rafId = window.requestAnimationFrame(renderFrame);
    }
  }

  function scheduleLoop() {
    if (!rafId && inView && pageVisible) {
      lastTs = performance.now();
      rafId = window.requestAnimationFrame(renderFrame);
    }
  }

  const io = new IntersectionObserver(
    (entries) => {
      inView = entries.some((entry) => entry.isIntersecting);
      if (inView) scheduleLoop();
    },
    { threshold: 0.01 }
  );
  io.observe(track);

  window.addEventListener(
    "scroll",
    () => {
      if (reducedMotion) {
        applyDomChoreography(clamp(computeScrollS() / 18, 0, 1), 5);
      } else {
        scheduleLoop();
      }
    },
    { passive: true }
  );

  window.addEventListener("resize", () => {
    resize();
    scheduleLoop();
  });

  window.addEventListener("orientationchange", () => {
    window.setTimeout(() => {
      resize();
      scheduleLoop();
    }, 120);
  });

  document.addEventListener("visibilitychange", () => {
    pageVisible = !document.hidden;
    if (pageVisible) scheduleLoop();
  });

  reducedMotionQuery.addEventListener("change", (e) => {
    reducedMotion = e.matches;
    applyDomChoreography(clamp(computeScrollS() / 18, 0, 1), 5);
    if (webglAlive) renderWebGL(scrollToTau(computeScrollS()), 5);
    if (!reducedMotion) scheduleLoop();
  });

  // ========================================================================
  // Automatic beat-to-beat scroll advance (wheel, touch swipe, keyboard)
  // Beats 0 (Intro) -> 1 (Litho) -> 2 (Workbench) -> 3 (#showcase exit)
  // ========================================================================
  let autoRafId = 0;
  let autoLockUntil = 0;

  function getMaxTrackScroll() {
    return Math.max(1, track.offsetHeight - window.innerHeight);
  }

  function getStopY(stopIndex) {
    const idx = clamp(Number(stopIndex) || 0, 0, 3);
    if (idx < 3) {
      const targetP = idx === 2 ? 0.96 : BEAT_P_TARGETS[idx];
      return Math.round(track.offsetTop + targetP * getMaxTrackScroll());
    }
    const showcase = document.getElementById("showcase");
    if (showcase) {
      return Math.max(0, Math.round(showcase.offsetTop - 64));
    }
    return Math.round(track.offsetTop + track.offsetHeight);
  }

  function getCurrentBeatIndex() {
    const p = clamp((window.scrollY - track.offsetTop) / getMaxTrackScroll(), 0, 1);
    if (p < 0.24) return 0;
    if (p < 0.72) return 1;
    return 2;
  }

  function cancelAutoScroll() {
    if (autoRafId) {
      window.cancelAnimationFrame(autoRafId);
      autoRafId = 0;
    }
  }

  function animateScrollTo(targetY, durationMs = 680) {
    cancelAutoScroll();
    if (reducedMotion || durationMs <= 0) {
      window.scrollTo({ top: targetY, behavior: "instant" });
      autoLockUntil = 0;
      return;
    }
    const startY = window.scrollY;
    const delta = targetY - startY;
    if (Math.abs(delta) < 2) {
      window.scrollTo({ top: targetY, behavior: "instant" });
      return;
    }
    const startTime = performance.now();
    autoLockUntil = startTime + durationMs + 140;

    function tick(now) {
      const t = clamp((now - startTime) / durationMs, 0, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      window.scrollTo({ top: startY + delta * eased, behavior: "instant" });
      scheduleLoop();
      if (t < 1) {
        autoRafId = window.requestAnimationFrame(tick);
      } else {
        autoRafId = 0;
      }
    }
    autoRafId = window.requestAnimationFrame(tick);
  }

  function goToStop(stopIndex) {
    animateScrollTo(getStopY(stopIndex), 680);
  }

  function canInterceptStoryScroll() {
    if (reducedMotion) return false;
    if (document.body.style.overflow === "hidden") return false;
    if (document.querySelector(".modal-overlay.open, .deck-sheet.open, .mobile-nav-drawer.open")) {
      return false;
    }
    const trackEndY = track.offsetTop + Math.max(0, track.offsetHeight - window.innerHeight);
    return window.scrollY <= trackEndY + 12;
  }

  function cardCanScroll(target, dir) {
    if (!(target instanceof Element)) return false;
    const card = target.closest(".story-workbench-card");
    if (!card) return false;
    if (card.scrollHeight <= card.clientHeight + 2) return false;
    if (dir > 0) return card.scrollTop + card.clientHeight < card.scrollHeight - 2;
    return card.scrollTop > 2;
  }

  function stepStory(dir) {
    const cur = getCurrentBeatIndex();
    const next = clamp(cur + dir, 0, 3);
    if (next === cur && dir < 0) return false;
    goToStop(next);
    return true;
  }

  window.addEventListener(
    "wheel",
    (e) => {
      if (!canInterceptStoryScroll()) return;
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || Math.abs(e.deltaY) < 8) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      const cur = getCurrentBeatIndex();
      if (cur === 0 && dir < 0) return;
      if (cardCanScroll(e.target, dir)) return;

      e.preventDefault();
      if (performance.now() < autoLockUntil) return;
      stepStory(dir);
    },
    { passive: false }
  );

  let touchStartY = 0;
  let touchStartX = 0;
  let touchTarget = null;
  let touchActive = false;

  stage.addEventListener(
    "touchstart",
    (e) => {
      if (!canInterceptStoryScroll() || e.touches.length !== 1) {
        touchActive = false;
        return;
      }
      touchActive = true;
      touchStartY = e.touches[0].clientY;
      touchStartX = e.touches[0].clientX;
      touchTarget = e.target;
    },
    { passive: true }
  );

  stage.addEventListener(
    "touchend",
    (e) => {
      if (!touchActive || !canInterceptStoryScroll()) {
        touchActive = false;
        return;
      }
      touchActive = false;
      const t = e.changedTouches[0];
      if (!t) return;
      const dy = touchStartY - t.clientY;
      const dx = touchStartX - t.clientX;
      if (Math.abs(dy) < 36 || Math.abs(dy) <= Math.abs(dx) * 1.2) return;
      const dir = dy > 0 ? 1 : -1;
      if (getCurrentBeatIndex() === 0 && dir < 0) return;
      if (cardCanScroll(touchTarget, dir)) return;
      if (performance.now() < autoLockUntil) return;
      stepStory(dir);
    },
    { passive: true }
  );

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      cancelAutoScroll();
      return;
    }
    if (!canInterceptStoryScroll()) return;
    const active = document.activeElement;
    if (active && active instanceof HTMLElement) {
      const tag = active.tagName.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select" || active.isContentEditable) {
        return;
      }
      if (active.closest("#contact-form, #terminal-form")) return;
    }
    if (e.key === "ArrowDown" || e.key === "PageDown") {
      e.preventDefault();
      if (performance.now() >= autoLockUntil) stepStory(1);
    } else if (e.key === "ArrowUp" || e.key === "PageUp") {
      if (getCurrentBeatIndex() === 0) return;
      e.preventDefault();
      if (performance.now() >= autoLockUntil) stepStory(-1);
    }
  });

  document.addEventListener("click", (e) => {
    if (e.target instanceof Element && e.target.closest('a[href^="#"]')) {
      cancelAutoScroll();
    }
  });

  // Initial synchronous frame (eliminates any flash on load)
  applyDomChoreography(clamp(sSm / 18, 0, 1), 0.12);
  if (webglAlive) renderWebGL(scrollToTau(sSm), 0.12);
  if (!reducedMotion) scheduleLoop();

  controllerRef = {
    requestSingleFrame: () => {
      if (webglAlive) renderWebGL(scrollToTau(sSm), (performance.now() - startTs) / 1000);
    },
    jumpToStoryBeat: goToStop,
    goToStop
  };

  window.jumpToStoryBeat = goToStop;
  return controllerRef;
}
