import * as THREE from 'three';
import { LevelFieldData, WATER_LEVEL, WaterAgitationLevel, WaterVisualStyle } from './types';

export interface AgitationProfileParams {
  level: WaterAgitationLevel;
  label: string;
  canonicalAmp: number;
  ampMultiplier: number;
  choppiness: number;
  speedMultiplier: number;
  turbulence: number;
  capillaryStrength: number;
  glintExponent: number;
  glintIntensity: number;
}

export const WATER_AGITATION_PROFILES: Record<WaterAgitationLevel, AgitationProfileParams> = {
  0: {
    level: 0,
    label: 'L0 MIRROR-STILL',
    canonicalAmp: 0.016,
    ampMultiplier: 0.30,
    choppiness: 0.07,
    speedMultiplier: 0.54,
    turbulence: 0.08,
    capillaryStrength: 0.06,
    glintExponent: 540.0,
    glintIntensity: 0.88
  },
  1: {
    level: 1,
    label: 'L1 GENTLE RIPPLES',
    canonicalAmp: 0.075,
    ampMultiplier: 0.84,
    choppiness: 0.22,
    speedMultiplier: 0.88,
    turbulence: 0.34,
    capillaryStrength: 0.32,
    glintExponent: 390.0,
    glintIntensity: 1.08
  },
  2: {
    level: 2,
    label: 'L2 ACTIVE SWELL',
    canonicalAmp: 0.195,
    ampMultiplier: 1.04,
    choppiness: 0.38,
    speedMultiplier: 1.05,
    turbulence: 0.68,
    capillaryStrength: 0.64,
    glintExponent: 290.0,
    glintIntensity: 1.28
  },
  3: {
    level: 3,
    label: 'L3 HEAVY CHOP',
    canonicalAmp: 0.330,
    ampMultiplier: 1.32,
    choppiness: 0.54,
    speedMultiplier: 1.24,
    turbulence: 0.96,
    capillaryStrength: 1.02,
    glintExponent: 215.0,
    glintIntensity: 1.52
  }
};

export function inferAgitationLevel(style: WaterVisualStyle): WaterAgitationLevel {
  if (style.agitationLevel !== undefined) return style.agitationLevel;
  if (style.waveAmplitude < 0.06) return 0;
  if (style.waveAmplitude < 0.15) return 1;
  if (style.waveAmplitude < 0.235) return 2;
  return 3;
}

function sampleGrid(data: ArrayLike<number>, size: number, u: number, v: number, stride = 1, channel = 0) {
  const x = THREE.MathUtils.clamp(u * size - .5, 0, size - 1);
  const z = THREE.MathUtils.clamp(v * size - .5, 0, size - 1);
  const ix = Math.min(Math.floor(x), size - 2);
  const iz = Math.min(Math.floor(z), size - 2);
  const a = (iz * size + ix) * stride + channel;
  const b = a + size * stride;
  return THREE.MathUtils.lerp(
    THREE.MathUtils.lerp(data[a], data[a + stride], x - ix),
    THREE.MathUtils.lerp(data[b], data[b + stride], x - ix),
    z - iz
  );
}

class WaveField2D {
  readonly size = 160;
  readonly worldSpan = 26.0;
  readonly texture: THREE.DataTexture;

  private curr: Float32Array;
  private prev: Float32Array;
  private next: Float32Array;
  private readonly texData: Uint16Array;

  centerX = 0;
  centerZ = 0;
  private simAccum = 0;
  private active = false;
  private shifted = false;

  constructor() {
    const n = this.size * this.size;
    this.curr = new Float32Array(n);
    this.prev = new Float32Array(n);
    this.next = new Float32Array(n);
    this.texData = new Uint16Array(n * 4);

    const zeroHalf = THREE.DataUtils.toHalfFloat(0);
    const oneHalf = THREE.DataUtils.toHalfFloat(1);
    for (let i = 0; i < n; i++) {
      const k = i * 4;
      this.texData[k] = zeroHalf;
      this.texData[k + 1] = zeroHalf;
      this.texData[k + 2] = zeroHalf;
      this.texData[k + 3] = oneHalf;
    }

    this.texture = new THREE.DataTexture(
      this.texData as Uint16Array<ArrayBuffer>,
      this.size,
      this.size,
      THREE.RGBAFormat,
      THREE.HalfFloatType
    );
    this.texture.minFilter = THREE.LinearFilter;
    this.texture.magFilter = THREE.LinearFilter;
    this.texture.wrapS = THREE.ClampToEdgeWrapping;
    this.texture.wrapT = THREE.ClampToEdgeWrapping;
    this.texture.needsUpdate = true;
  }

  reset(x: number, z: number): void {
    this.simAccum = 0;
    this.active = this.shifted = false;
    this.curr.fill(0);
    this.prev.fill(0);
    this.next.fill(0);
    this.centerX = x;
    this.centerZ = z;
    this.uploadTexture();
  }

  heightAt(x: number, z: number) {
    const u = (x - this.centerX) / this.worldSpan + .5;
    const v = (z - this.centerZ) / this.worldSpan + .5;
    const fade = THREE.MathUtils.smoothstep(Math.min(u, 1 - u), .02, .14)
      * THREE.MathUtils.smoothstep(Math.min(v, 1 - v), .02, .14);
    return sampleGrid(this.curr, this.size, u, v) * .085 * fade;
  }

  recenter(targetX: number, targetZ: number): void {
    const cellSize = this.worldSpan / this.size;
    const shiftX = Math.round((targetX - this.centerX) / cellSize);
    const shiftZ = Math.round((targetZ - this.centerZ) / cellSize);
    if (shiftX === 0 && shiftZ === 0) return;
    if (!this.active) {
      this.centerX = targetX;
      this.centerZ = targetZ;
      return;
    }

    const S = this.size;
    const shiftBuf = (src: Float32Array): Float32Array => {
      const dst = new Float32Array(S * S);
      for (let z = 0; z < S; z++) {
        const srcZ = z + shiftZ;
        if (srcZ < 0 || srcZ >= S) continue;
        const dstRow = z * S;
        const srcRow = srcZ * S;
        for (let x = 0; x < S; x++) {
          const srcX = x + shiftX;
          if (srcX < 0 || srcX >= S) continue;
          dst[dstRow + x] = src[srcRow + srcX];
        }
      }
      return dst;
    };

    this.curr = shiftBuf(this.curr);
    this.prev = shiftBuf(this.prev);
    this.shifted = true;
    this.centerX += shiftX * cellSize;
    this.centerZ += shiftZ * cellSize;
  }

  addImpulse(worldX: number, worldZ: number, strength: number, radiusMeters = 0.44): void {
    const cellSize = this.worldSpan / this.size;
    const fx = (worldX - this.centerX) / cellSize + this.size * 0.5;
    const fz = (worldZ - this.centerZ) / cellSize + this.size * 0.5;
    const radCells = Math.max(1.8, radiusMeters / cellSize);
    const rCeil = Math.ceil(radCells * 2.4);

    const cx = Math.floor(fx);
    const cz = Math.floor(fz);
    const S = this.size;

    for (let dz = -rCeil; dz <= rCeil; dz++) {
      const z = cz + dz;
      if (z <= 1 || z >= S - 2) continue;
      for (let dx = -rCeil; dx <= rCeil; dx++) {
        const x = cx + dx;
        if (x <= 1 || x >= S - 2) continue;
        const dist2 = (x - fx) * (x - fx) + (z - fz) * (z - fz);
        const w = Math.exp(-dist2 / (radCells * radCells * 0.85));
        if (w > 0.004) {
          const idx = z * S + x;
          this.active = true;
          this.shifted = true;
          this.curr[idx] = Math.max(-1.8, Math.min(1.8, this.curr[idx] - strength * w * 0.68));
        }
      }
    }
  }

  step(dt: number): void {
    if (!this.active) return;
    const fixedDt = 1 / 60;
    this.simAccum = Math.min(this.simAccum + dt, 0.05);
    const S = this.size;
    const c2 = 0.24;
    const damping = 0.987;

    let stepped = false;
    while (this.simAccum >= fixedDt) {
      this.simAccum -= fixedDt;
      stepped = true;

      for (let z = 1; z < S - 1; z++) {
        const row = z * S;
        const rowUp = (z - 1) * S;
        const rowDn = (z + 1) * S;
        for (let x = 1; x < S - 1; x++) {
          const i = row + x;
          const lap =
            this.curr[i - 1] +
            this.curr[i + 1] +
            this.curr[rowUp + x] +
            this.curr[rowDn + x] -
            4.0 * this.curr[i];

          let h = (2.0 * this.curr[i] - this.prev[i] + c2 * lap) * damping;

          const edgeDist = Math.min(x, z, S - 1 - x, S - 1 - z);
          if (edgeDist < 10) {
            h *= 0.84 + (edgeDist / 10) * 0.16;
          }
          this.next[i] = Math.max(-2.0, Math.min(2.0, h));
        }
      }

      const tmp = this.prev;
      this.prev = this.curr;
      this.curr = this.next;
      this.next = tmp;
    }

    if (stepped || this.shifted) {
      this.uploadTexture();
      this.shifted = false;
    }
  }

  private uploadTexture(): void {
    const S = this.size;
    const data = this.texData;
    const curr = this.curr;
    const toHalf = THREE.DataUtils.toHalfFloat;

    for (let z = 1; z < S - 1; z++) {
      const row = z * S;
      const rowUp = (z - 1) * S;
      const rowDn = (z + 1) * S;
      for (let x = 1; x < S - 1; x++) {
        const i = row + x;
        const h = curr[i];
        const dhdx = (curr[i + 1] - curr[i - 1]) * 0.5;
        const dhdz = (curr[rowDn + x] - curr[rowUp + x]) * 0.5;

        const k = i * 4;
        data[k] = toHalf(h);
        data[k + 1] = toHalf(dhdx);
        data[k + 2] = toHalf(dhdz);
      }
    }
    this.texture.needsUpdate = true;
  }

  dispose(): void {
    this.texture.dispose();
  }
}

const WATER_SEGMENTS = 288;

function createRadialWaterGeometry(): THREE.BufferGeometry {
  const segments = WATER_SEGMENTS;
  const geo = new THREE.PlaneGeometry(1, 1, segments, segments);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) * 2.0;
    const v = pos.getZ(i) * 2.0;
    const ax = Math.abs(u);
    const az = Math.abs(v);

    // Concentrate vertices at the lens, where a coarse grid makes the contact line jump.
    const wu = u * (0.035 + ax * (0.46 + 0.505 * ax)) * 0.5;
    const wv = v * (0.035 + az * (0.46 + 0.505 * az)) * 0.5;
    pos.setX(i, wu);
    pos.setZ(i, wv);
  }
  pos.needsUpdate = true;
  return geo;
}

const POOL_SPLASH_TRAINS: ReadonlyArray<[number, number, number, number, number]> = [
  [0.866, 0.500, 0.92, 2.35, 0.195],
  [-0.866, 0.500, 1.04, 2.52, 0.175],
  [0.258, -0.966, 1.18, 2.74, 0.150],
  [-0.500, -0.866, 1.38, 2.98, 0.125],
  [0.966, -0.258, 1.66, 3.28, 0.100],
  [-0.342, 0.940, 1.98, 3.62, 0.082],
  [0.707, 0.707, 2.42, 4.02, 0.062],
  [-0.940, -0.342, 2.92, 4.45, 0.048]
];

const WATER_SPECTRUM_GLSL = `
struct WaveEval {
  vec3 offset;
  vec2 slope;
  float crest;
  float filteredVariance;
};

WaveEval evaluateWaveSpectrumFiltered(
  vec2 worldXZ,
  float t,
  float amp,
  float chop,
  float spd,
  float turb,
  vec2 flowVel,
  float wallProximity,
  float pixelFootprint
) {
  vec2 p = worldXZ - flowVel * t * 0.48;
  float tt = t * spd;

  vec2 horizDisp = vec2(0.0);
  float heightSum = 0.0;
  vec2 gradSum = vec2(0.0);
  float lostVar = 0.0;

  float reboundBoost = 1.0 + wallProximity * (0.28 + turb * 0.42);
  float effAmp = amp * reboundBoost;

  vec2 dirs[8];
  dirs[0] = vec2(0.866, 0.500);
  dirs[1] = vec2(-0.866, 0.500);
  dirs[2] = vec2(0.258, -0.966);
  dirs[3] = vec2(-0.500, -0.866);
  dirs[4] = vec2(0.966, -0.258);
  dirs[5] = vec2(-0.342, 0.940);
  dirs[6] = vec2(0.707, 0.707);
  dirs[7] = vec2(-0.940, -0.342);

  float ks[8];
  ks[0] = 0.92; ks[1] = 1.04; ks[2] = 1.18; ks[3] = 1.38;
  ks[4] = 1.66; ks[5] = 1.98; ks[6] = 2.42; ks[7] = 2.92;

  float omegas[8];
  omegas[0] = 2.35; omegas[1] = 2.52; omegas[2] = 2.74; omegas[3] = 2.98;
  omegas[4] = 3.28; omegas[5] = 3.62; omegas[6] = 4.02; omegas[7] = 4.45;

  float weights[8];
  weights[0] = 0.195; weights[1] = 0.175; weights[2] = 0.150; weights[3] = 0.125;
  weights[4] = 0.100; weights[5] = 0.082; weights[6] = 0.062; weights[7] = 0.048;

  for (int i = 0; i < 8; i++) {
    float a = weights[i] * effAmp;
    float k = ks[i];
    vec2 d = dirs[i];

    // Nyquist screen-footprint band-limiting eliminates distant reflection zebra aliasing!
    float kFoot = k * pixelFootprint;
    float nyquist = 1.0 / (1.0 + kFoot * kFoot * 0.95);
    lostVar += (a * k) * (a * k) * (1.0 - nyquist * nyquist);

    float phase = dot(p, d) * k + tt * omegas[i] + float(i) * 1.67;
    float s = sin(phase);
    float c = cos(phase);

    float steep = chop * 0.48 / max(k * a * 6.0, 1.0);
    horizDisp -= d * (steep * a * c * nyquist);

    float hWave = a * (s + chop * 0.22 * (s * s - 0.5));
    float dhPhase = a * k * (c + chop * 0.44 * s * c) * nyquist;

    heightSum += hWave;
    gradSum += d * dhPhase;
  }

  float nyqMid = 1.0 / (1.0 + pixelFootprint * pixelFootprint * 4.8);

  vec2 c1 = p - vec2(4.2, -3.5);
  float r1 = length(mod(c1 + 9.0, 18.0) - 9.0) + 0.08;
  float env1 = exp(-r1 * 0.24);
  float ph1 = r1 * 2.55 - tt * 3.85;
  float spAmp1 = effAmp * 0.18 * env1 * (0.25 + 0.75 * turb);
  vec2 radDir1 = (mod(c1 + 9.0, 18.0) - 9.0) / r1;
  heightSum += sin(ph1) * spAmp1;
  gradSum += radDir1 * (cos(ph1) * 2.55 * spAmp1 * nyqMid);

  vec2 c2 = p - vec2(-6.5, 5.8);
  float r2 = length(mod(c2 + 11.0, 22.0) - 11.0) + 0.08;
  float env2 = exp(-r2 * 0.20);
  float ph2 = r2 * 2.15 - tt * 3.42 + 2.1;
  float spAmp2 = effAmp * 0.16 * env2 * (0.25 + 0.75 * turb);
  vec2 radDir2 = (mod(c2 + 11.0, 22.0) - 11.0) / r2;
  heightSum += sin(ph2) * spAmp2;
  gradSum += radDir2 * (cos(ph2) * 2.15 * spAmp2 * nyqMid);

  float standA = sin(p.x * 1.48 - tt * 2.65) * cos(p.y * 1.42 + tt * 2.48);
  float standAmp = effAmp * (0.08 + wallProximity * 0.26) * (0.3 + 0.7 * turb);
  heightSum += standA * standAmp;
  gradSum.x += 1.48 * cos(p.x * 1.48 - tt * 2.65) * cos(p.y * 1.42 + tt * 2.48) * standAmp * nyqMid;
  gradSum.y -= 1.42 * sin(p.x * 1.48 - tt * 2.65) * sin(p.y * 1.42 + tt * 2.48) * standAmp * nyqMid;

  WaveEval res;
  res.offset = vec3(horizDisp.x, heightSum, horizDisp.y);
  res.slope = gradSum;
  float maxPossible = max(0.04, effAmp * 0.92);
  res.crest = clamp(heightSum / maxPossible * 0.5 + 0.5, 0.0, 1.0);
  res.filteredVariance = lostVar;
  return res;
}
`;

const WATER_VERTEX_SHADER = `
#ifdef CONTACT_PASS
uniform vec3 uContactGrid;
#endif
uniform float uTime;
uniform float uWaveAmp;
uniform float uChoppiness;
uniform float uWaveSpeed;
uniform float uTurbulence;
uniform float uDepthWaveDamping;
uniform vec2 uFlowVel;
uniform vec2 uSimCenter;
uniform float uSimSpan;
uniform sampler2D tWaveSim;
uniform sampler2D uFieldMap;
uniform vec2 uFieldCenter;
uniform vec2 uFieldSize;

varying vec3 vWorldPos;
varying vec3 vUndisplacedWorldPos;
varying vec4 vScreenClip;

${WATER_SPECTRUM_GLSL}

void main() {
  vec4 baseWp = modelMatrix * vec4(position, 1.0);
  vUndisplacedWorldPos = baseWp.xyz;

  vec2 fieldUV = (baseWp.xz - uFieldCenter) / max(uFieldSize, vec2(1.0)) + 0.5;
  vec4 field = texture2D(uFieldMap, clamp(fieldUV, 0.002, 0.998));

  float wallProx = smoothstep(0.05, 0.45, field.r) * (1.0 - smoothstep(0.55, 0.98, field.r));
  float depthAtten = mix(1.0, mix(0.42, 1.0, smoothstep(0.04, 0.24, field.a)), uDepthWaveDamping);
  float localAmp = uWaveAmp * depthAtten;

  WaveEval wv = evaluateWaveSpectrumFiltered(
    baseWp.xz,
    uTime,
    localAmp,
    uChoppiness,
    uWaveSpeed,
    uTurbulence,
    uFlowVel,
    wallProx,
    0.0
  );

  vec2 simUv = (baseWp.xz - uSimCenter) / uSimSpan + 0.5;
  float simH = 0.0;
  if (simUv.x > 0.02 && simUv.x < 0.98 && simUv.y > 0.02 && simUv.y < 0.98) {
    float edgeFade = smoothstep(0.02, 0.14, simUv.x) * (1.0 - smoothstep(0.86, 0.98, simUv.x))
                   * smoothstep(0.02, 0.14, simUv.y) * (1.0 - smoothstep(0.86, 0.98, simUv.y));
    simH = texture2D(tWaveSim, simUv).r * 0.085 * edgeFade;
  }

  vec4 displacedWp = vec4(
    baseWp.x + wv.offset.x,
    baseWp.y + wv.offset.y + simH,
    baseWp.z + wv.offset.z,
    1.0
  );

  vWorldPos = displacedWp.xyz;
  #ifdef CONTACT_PASS
  gl_Position = vec4((displacedWp.xz - uContactGrid.xy) * (2.0 * uContactGrid.z), 0., 1.);
  #else
  vec4 clipPos = projectionMatrix * viewMatrix * displacedWp;
  vScreenClip = clipPos;
  gl_Position = clipPos;
  #endif
}
`;

// Rasterize the same displaced triangles from above. Each channel retains the
// highest water reached, draining at a different speed in metres per second.
const CONTACT_FRAGMENT_SHADER = `
uniform sampler2D uPreviousContact;
uniform vec2 uGridShift;
uniform float uDrainTime;
varying vec3 vWorldPos;
void main() {
  vec2 uv = gl_FragCoord.xy / vec2(textureSize(uPreviousContact, 0)) + uGridShift;
  vec4 levels = vec4(vWorldPos.y);
  if (all(lessThan(abs(uv - .5), vec2(.5)))) {
    vec3 old = texture2D(uPreviousContact, uv).gba;
    levels.gba = max(levels.gba, old - uDrainTime * vec3(.145, .048, .014));
  }
  gl_FragColor = levels;
}
`;

export interface WaterContact {
  uContactMap: THREE.Uniform<THREE.Texture | null>;
  uContactGrid: THREE.Uniform<THREE.Vector3>;
  uWetMirror: THREE.IUniform<THREE.Texture | null>;
  uWetProjection: THREE.IUniform<THREE.Matrix4>;
  uWetDetail: THREE.IUniform<number>;
}

function createContactHistory(water: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>) {
  const size = 256, span = 16, texel = span / size;
  const target = () => new THREE.WebGLRenderTarget(size, size, {
    type: THREE.HalfFloatType, depthBuffer: false
  });
  let read = target(), write = target();
  const grid = new THREE.Vector3();
  const contact: WaterContact = {
    uContactMap: new THREE.Uniform<THREE.Texture | null>(null), uContactGrid: new THREE.Uniform(grid),
    uWetMirror: { value: null }, uWetProjection: water.material.uniforms.uReflectionMatrix,
    uWetDetail: { value: 0 }
  };
  const shift = new THREE.Vector2();
  const uniforms = {
    ...water.material.uniforms,
    uContactGrid: contact.uContactGrid,
    uGridShift: { value: shift },
    uPreviousContact: { value: read.texture },
    uDrainTime: { value: 0 }
  };
  const material = new THREE.ShaderMaterial({
    uniforms, defines: { CONTACT_PASS: 1 }, vertexShader: WATER_VERTEX_SHADER,
    fragmentShader: CONTACT_FRAGMENT_SHADER, side: THREE.DoubleSide, depthTest: false, depthWrite: false
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', water.geometry.getAttribute('position'));
  const indices = water.geometry.index!.array;
  const subset: number[] = [];
  const mid = WATER_SEGMENTS / 2;
  // The inner 80 cells cover ±15 m even on the smallest pool.
  for (let row = mid - 40; row < mid + 40; row++) {
    const start = (row * WATER_SEGMENTS + mid - 40) * 6;
    subset.push(...indices.subarray(start, start + 80 * 6));
  }
  geometry.setIndex(subset);
  const patch = new THREE.Mesh(geometry, material);
  patch.frustumCulled = false;
  let lastTime = -1;
  return {
    contact,
    reset() {
      lastTime = -1;
      grid.z = 0;
      contact.uContactMap.value = null;
      contact.uWetMirror.value = null;
      contact.uWetDetail.value = 0;
    },
    update(renderer: THREE.WebGLRenderer, camera: THREE.Camera, time: number) {
      const x = Math.round(camera.position.x / texel) * texel;
      const z = Math.round(camera.position.z / texel) * texel;
      const dt = time - lastTime;
      if (lastTime < 0 || dt < 0 || dt > 1) shift.set(2, 2);
      else shift.set((x - grid.x) / span, (z - grid.y) / span);
      grid.set(x, z, 1 / span);
      uniforms.uDrainTime.value = dt;
      uniforms.uPreviousContact.value = read.texture;
      patch.position.copy(water.position);
      patch.scale.copy(water.scale);
      renderer.setRenderTarget(write);
      renderer.render(patch, camera);
      [read, write] = [write, read];
      contact.uContactMap.value = read.texture;
      lastTime = time;
    },
    dispose() {
      read.dispose();
      write.dispose();
      geometry.dispose();
      material.dispose();
    }
  };
}

const WATER_FRAGMENT_SHADER = `
precision highp float;

uniform float uTime;
uniform float uWaterLevel;
uniform float uNear;
uniform float uFar;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform vec3 uCameraPos;
uniform mat4 uReflectionMatrix;
uniform vec2 uReflTexelSize;
uniform vec2 uProjectionScale;

uniform vec2 uSimCenter;
uniform float uSimSpan;
uniform vec3 uFlashlightPos;
uniform vec3 uFlashlightDir;
uniform float uFlashlightIntensity;

uniform vec3 uAbsorption;
uniform vec3 uDeepColor;
uniform vec3 uShallowColor;
uniform vec3 uReflectionTint;
uniform float uWaveAmp;
uniform float uChoppiness;
uniform float uWaveSpeed;
uniform float uTurbulence;
uniform float uCapillaryStrength;
uniform float uGlintExponent;
uniform float uGlintIntensity;
uniform float uAgitationLevel;
uniform float uDepthWaveDamping;
uniform vec2 uFlowVel;
uniform vec3 uSunDir;
uniform vec3 uSunSpecColor;
uniform float uSpecularIntensity;

uniform sampler2D tWaveSim;
uniform sampler2D tReflection;
uniform sampler2D tRefraction;
uniform sampler2D tDepth;
uniform sampler2D uFieldMap;
uniform vec2 uFieldCenter;
uniform vec2 uFieldSize;

varying vec3 vWorldPos;
varying vec3 vUndisplacedWorldPos;
varying vec4 vScreenClip;

${WATER_SPECTRUM_GLSL}

float linearizeDepth(float depthSample) {
  float z = depthSample * 2.0 - 1.0;
  return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear));
}

vec2 computeCapillaryRippleNormals(vec2 p, float t, float strength, float pixelFootprint, out float outCapVar) {
  vec2 g = vec2(0.0);
  outCapVar = 0.0;
  if (strength <= 0.004) return g;

  vec2 rDirs[6];
  rDirs[0] = vec2(0.924, 0.383);
  rDirs[1] = vec2(-0.383, 0.924);
  rDirs[2] = vec2(-0.809, -0.588);
  rDirs[3] = vec2(0.588, -0.809);
  rDirs[4] = vec2(0.174, 0.985);
  rDirs[5] = vec2(-0.985, 0.174);

  float rKs[6];
  rKs[0] = 3.8; rKs[1] = 4.9; rKs[2] = 6.3;
  rKs[3] = 8.1; rKs[4] = 10.4; rKs[5] = 13.2;

  float rOm[6];
  rOm[0] = 4.2; rOm[1] = 4.9; rOm[2] = 5.7;
  rOm[3] = 6.6; rOm[4] = 7.6; rOm[5] = 8.8;

  float rW[6];
  rW[0] = 0.032; rW[1] = 0.026; rW[2] = 0.021;
  rW[3] = 0.016; rW[4] = 0.011; rW[5] = 0.008;

  for (int i = 0; i < 6; i++) {
    float k = rKs[i];
    float amp = rW[i] * strength;
    float kFoot = k * pixelFootprint;
    float nyquist = 1.0 / (1.0 + kFoot * kFoot * 1.15);
    outCapVar += (amp * k) * (amp * k) * (1.0 - nyquist * nyquist);
    if (nyquist > 0.015) {
      float ph = dot(p, rDirs[i]) * k + t * rOm[i] + float(i) * 2.17;
      float s = sin(ph);
      float c = cos(ph);
      g += rDirs[i] * (amp * k * (c + 0.26 * s * c) * nyquist);
    }
  }
  return g;
}

void main() {
  vec3 viewVec = uCameraPos - vWorldPos;
  float viewDist = length(viewVec);
  vec3 V = viewVec / max(viewDist, 0.0001);

  // Screen-space footprint in meters/pixel prevents distant wave normal aliasing!
  vec2 dPdx = dFdx(vUndisplacedWorldPos.xz);
  vec2 dPdy = dFdy(vUndisplacedWorldPos.xz);
  float pixelFootprint = max(length(dPdx), length(dPdy));

  vec2 fieldUV = (vUndisplacedWorldPos.xz - uFieldCenter) / max(uFieldSize, vec2(1.0)) + 0.5;
  vec4 field = texture2D(uFieldMap, clamp(fieldUV, 0.002, 0.998));
  float wallProx = smoothstep(0.04, 0.42, field.r) * (1.0 - smoothstep(0.56, 0.98, field.r));
  float depthAtten = mix(1.0, mix(0.42, 1.0, smoothstep(0.04, 0.24, field.a)), uDepthWaveDamping);
  float localAmp = uWaveAmp * depthAtten;

  WaveEval wv = evaluateWaveSpectrumFiltered(
    vUndisplacedWorldPos.xz,
    uTime,
    localAmp,
    uChoppiness,
    uWaveSpeed,
    uTurbulence,
    uFlowVel,
    wallProx,
    pixelFootprint
  );

  float capStrength = clamp(uCapillaryStrength * (0.72 + wallProx * 0.38), 0.02, 1.35);
  float capVar = 0.0;
  vec2 capRipples = computeCapillaryRippleNormals(
    vUndisplacedWorldPos.xz - uFlowVel * (uTime * 0.62),
    uTime * uWaveSpeed,
    capStrength,
    pixelFootprint,
    capVar
  );
  vec2 totalSlope = wv.slope + capRipples;

  vec2 simUv = (vUndisplacedWorldPos.xz - uSimCenter) / uSimSpan + 0.5;
  if (simUv.x > 0.02 && simUv.x < 0.98 && simUv.y > 0.02 && simUv.y < 0.98) {
    float edgeFade = smoothstep(0.02, 0.14, simUv.x) * (1.0 - smoothstep(0.86, 0.98, simUv.x))
                   * smoothstep(0.02, 0.14, simUv.y) * (1.0 - smoothstep(0.86, 0.98, simUv.y));
    vec3 simSample = texture2D(tWaveSim, simUv).rgb;
    totalSlope += simSample.gb * 1.55 * edgeFade;
  }

  vec3 N = normalize(vec3(-totalSlope.x, 1.0, -totalSlope.y));
  bool fromBelow = !gl_FrontFacing;

  vec2 screenUV = (vScreenClip.xy / vScreenClip.w) * 0.5 + 0.5;

  if (fromBelow) {
    vec3 Ndown = -N;
    float cosTheta = clamp(dot(Ndown, V), 0.0, 1.0);
    // Snell's optical window from underwater looking up (IOR 1.333 -> critical angle ~48.6 deg, cos ~ 0.661)
    float snellWindow = smoothstep(0.55, 0.74, cosTheta);

    vec2 refrUV = clamp(screenUV + N.xz * (0.055 + uAgitationLevel * 0.015), vec2(0.002), vec2(0.998));
    vec3 aboveColor = texture2D(tRefraction, refrUV).rgb;
    // Trace the underside into the existing scene capture. Reproject once
    // at the sampled depth to keep nearby wall reflections attached.
    vec3 origin = (viewMatrix * vec4(vWorldPos, 1.)).xyz;
    vec3 ray = mat3(viewMatrix) * reflect(-V, Ndown);
    vec3 hit = origin + ray * 3.;
    vec2 uv = .5 + .5 * uProjectionScale * hit.xy / max(.01, -hit.z);
    float depth = linearizeDepth(texture2D(tDepth, clamp(uv, .001, .999)).r);
    float travel = clamp((depth + origin.z) / max(.02, -ray.z), .04, 18.);
    hit = origin + ray * travel;
    uv = .5 + .5 * uProjectionScale * hit.xy / max(.01, -hit.z);
    float inside = 1. - smoothstep(.38, .5, max(abs(uv.x - .5), abs(uv.y - .5)));
    float confidence = inside * smoothstep(.02, .32, -ray.z) * smoothstep(.0, .13, travel);
    vec3 reflected = texture2D(tRefraction, clamp(uv, .001, .999)).rgb;
    vec3 volume = uDeepColor * 1.3 + uShallowColor * .115;
    vec3 attenuation = exp(-uAbsorption * (.12 + .32 * travel));
    vec3 tirColor = mix(volume, min(reflected, vec3(1.6)), attenuation * confidence);
    vec3 col = mix(tirColor, aboveColor * vec3(0.86, 0.99, 1.03) * 1.16, snellWindow);

    // Pure optical Snell rim dispersion (cyan/aqua, zero white foam!)
    float rim = smoothstep(0.52, 0.66, cosTheta) * (1.0 - smoothstep(0.66, 0.82, cosTheta));
    col += uShallowColor * .22 * rim;

    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * viewDist * viewDist);
    col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));
    gl_FragColor = vec4(col, 1.0);
    return;
  }

  // Prevent back-facing wave normals at steep grazing angles from inverting Fresnel or sampling below horizon
  float rawNdotV = dot(N, V);
  if (rawNdotV < 0.03) {
    N = normalize(N + V * (0.035 - rawNdotV));
  }

  float waterLinearDepth = linearizeDepth(gl_FragCoord.z);
  float rawSceneDepth = texture2D(tDepth, clamp(screenUV, 0.001, 0.999)).r;
  float sceneLinearDepth = linearizeDepth(rawSceneDepth);
  float rayWaterDist = max(0.0, sceneLinearDepth - waterLinearDepth);
  // Surface tension turns the last millimetres toward the wall. Fade the
  // curvature with distance to keep subpixel contact edges stable.
  float contact = (1. - smoothstep(.0, .018, rayWaterDist * viewDist / max(.01, waterLinearDepth)))
                * (1. - smoothstep(1.2, 5., viewDist));
  N = normalize(N + vec3(V.x, .12, V.z) * (.31 * contact * contact));

  float edgeFade = smoothstep(0.0, 0.055, screenUV.x) * (1.0 - smoothstep(0.945, 1.0, screenUV.x))
                 * smoothstep(0.0, 0.055, screenUV.y) * (1.0 - smoothstep(0.945, 1.0, screenUV.y));
  float shallowDamp = clamp(rayWaterDist * 1.65, 0.0, 1.0) * (1. - contact);
  float distortScale = (0.068 + uChoppiness * 0.038) / (1.0 + viewDist * 0.018);
  vec2 distort = N.xz * distortScale * shallowDamp * edgeFade;
  vec2 refrUV = clamp(screenUV + distort, vec2(0.002), vec2(0.998));

  float refrRawDepth = texture2D(tDepth, refrUV).r;
  float refrLinearDepth = linearizeDepth(refrRawDepth);
  if (refrLinearDepth < waterLinearDepth + 0.012) {
    refrUV = clamp(screenUV, vec2(0.002), vec2(0.998));
    refrLinearDepth = sceneLinearDepth;
  }

  float effectiveDist = max(0.0, refrLinearDepth - waterLinearDepth);
  float effVertDepth = effectiveDist * max(0.32, abs(V.y));

  // Subtle physical chromatic refraction dispersion on crystal-clear submerged tiles
  vec2 dispOff = N.xz * (0.0022 + uAgitationLevel * 0.0006) * shallowDamp * edgeFade;
  vec3 underwaterScene = vec3(
    texture2D(tRefraction, clamp(refrUV + dispOff, 0.002, 0.998)).r,
    texture2D(tRefraction, refrUV).g,
    texture2D(tRefraction, clamp(refrUV - dispOff, 0.002, 0.998)).b
  );

  // True Beer-Lambert optical depth absorption: shallow steps stay 100% crystal-clear; deep basins shift to rich turquoise/teal
  float abyssDrop = smoothstep(1.15, 4.8, effVertDepth);
  vec3 transmittance = exp(-effVertDepth * uAbsorption * mix(0.96, 1.92, abyssDrop));
  vec3 waterBodyColor = mix(uShallowColor, uDeepColor, smoothstep(0.35, 3.6, effVertDepth));

  // Pure internal turquoise/emerald wave-crest subsurface transmission (strictly ZERO white/milky tint!)
  float sssCrest = pow(clamp(wv.crest, 0.0, 1.0), 2.3) * clamp(1.0 - V.y, 0.12, 1.0) * (1.0 - abyssDrop * 0.55);
  waterBodyColor += mix(uDeepColor, uShallowColor, 0.58) * (sssCrest * (0.14 + uAgitationLevel * 0.06));

  float clarity = clamp(max(transmittance.g, transmittance.b) * 0.995, 0.0, 1.0);
  vec3 refractedColor = mix(waterBodyColor, underwaterScene * transmittance, clarity);
  refractedColor += uShallowColor * (1.0 - transmittance) * 0.085;

  // Slope-variance-driven anisotropic planar reflection sampling (crystal mirror on L0, glossy elongated reflections on L2-L3!)
  float totalMicroVar = wv.filteredVariance + capVar;
  float microRough = sqrt(clamp(totalMicroVar * 0.65, 0.0, 0.18));

  // Project the reflected direction, not a displaced crest flattened to y=0.
  // The latter sends near-camera samples outside the mirror at the bottom edge.
  vec3 reflectedRay = reflect(-V, N);
  vec4 rayClip = uReflectionMatrix * vec4(reflectedRay, 0.0);
  vec2 mirror = vec2(screenUV.x, 1.0 - screenUV.y);
  vec2 bent = 0.5 + 0.5 * rayClip.xy / max(rayClip.w, 0.15);
  vec2 distortion = (bent - mirror) * (0.47 / (1.0 + viewDist * 0.025));
  vec2 room = mix(mirror, 1.0 - mirror, step(vec2(0.), distortion));
  vec2 sampleReflUV = mirror + distortion * room / (room + abs(distortion) + 0.001);
  sampleReflUV = clamp(sampleReflUV, vec2(0.003), vec2(0.997));

  float slopeMag = length(N.xz);
  float blurPixels = clamp((slopeMag * 1.1 + microRough * 7.5) * (0.5 + viewDist * 0.014), 0.25, 6.5);
  vec2 offX = vec2(uReflTexelSize.x * blurPixels, 0.0);
  // Perspective foreshortening elongates water reflections vertically on screen
  vec2 offY = vec2(0.0, uReflTexelSize.y * blurPixels * 1.85);

  vec3 reflCenter = texture2D(tReflection, sampleReflUV).rgb;
  vec3 reflFiltered = (
    reflCenter * 3.0 +
    texture2D(tReflection, clamp(sampleReflUV + offX, vec2(0.003), vec2(0.997))).rgb * 1.2 +
    texture2D(tReflection, clamp(sampleReflUV - offX, vec2(0.003), vec2(0.997))).rgb * 1.2 +
    texture2D(tReflection, clamp(sampleReflUV + offY, vec2(0.003), vec2(0.997))).rgb * 1.5 +
    texture2D(tReflection, clamp(sampleReflUV - offY, vec2(0.003), vec2(0.997))).rgb * 1.5 +
    texture2D(tReflection, clamp(sampleReflUV + offY * 2.1, vec2(0.003), vec2(0.997))).rgb * 0.8 +
    texture2D(tReflection, clamp(sampleReflUV - offY * 2.1, vec2(0.003), vec2(0.997))).rgb * 0.8
  ) / 10.0;

  float filterBlend = clamp(slopeMag * 0.65 + microRough * 3.2, 0.0, 0.88);
  vec3 reflectionColor = mix(reflCenter, reflFiltered, filterBlend) * uReflectionTint;

  // Roll off broad luminaire reflections independently of direct pinpoint glints.
  float reflPeak = max(reflectionColor.r, max(reflectionColor.g, reflectionColor.b));
  if (reflPeak > 0.78) {
    reflectionColor *= (0.78 + 0.65 * (1.0 - exp(-(reflPeak - 0.78)))) / reflPeak;
  }
  reflectionColor *= mix(vec3(1.), vec3(.68, .89, .96), abyssDrop);

  // Physical Schlick dielectric water Fresnel (IOR = 1.333 -> F0 = 0.0204) with micro-roughness horizon conservation
  float NdotV = clamp(dot(N, V), 0.0, 1.0);
  const float F0 = 0.0204;
  float maxF90 = clamp(0.985 - microRough * 0.85, 0.68, 0.985);
  float fresnel = F0 + (maxF90 - F0) * pow(1.0 - NdotV, 5.0);

  vec3 surfaceColor = mix(refractedColor, reflectionColor, fresnel);

  // Crisp optical sun / skylight / LED sparkle glints (pure reflection highlight, ZERO white foam!)
  if (uSpecularIntensity > 0.01) {
    vec3 Lsun = normalize(uSunDir);
    vec3 Hsun = normalize(Lsun + V);
    float NdotH = max(dot(N, Hsun), 0.0);
    float effExp = max(48.0, uGlintExponent / (1.0 + microRough * 5.5));
    float specPinpoint = pow(NdotH, effExp) * (1.55 * uGlintIntensity);
    float specGlaze = pow(NdotH, 42.0) * (0.12 + uAgitationLevel * 0.035);

    // Overhead skylight/LED zenith sparkle on angled wave facets
    vec3 Hzen = normalize(vec3(0.0, 1.0, 0.0) + V);
    float zenSparkle = pow(max(dot(N, Hzen), 0.0), max(64.0, effExp * 0.55)) * (0.28 * uGlintIntensity * clamp(slopeMag * 2.4, 0.0, 1.0));

    surfaceColor += uSunSpecColor * (specPinpoint + specGlaze + zenSparkle) * uSpecularIntensity;
  }

  if (uFlashlightIntensity > 0.01) {
    vec3 toLight = uFlashlightPos - vWorldPos;
    float lDist = length(toLight);
    vec3 L = toLight / max(lDist, 0.001);
    float cone = dot(-L, normalize(uFlashlightDir));
    float spot = smoothstep(0.79, 0.96, cone);
    float atten = 1.0 / (1.0 + lDist * lDist * 0.044);
    vec3 Hfl = normalize(L + V);
    float flSpec = pow(max(dot(N, Hfl), 0.0), 210.0) * spot * atten;
    float flScatter = spot * atten * 0.065;
    surfaceColor += vec3(0.80, 0.95, 0.99) * flSpec * 0.85 * uFlashlightIntensity;
    surfaceColor += (uShallowColor * 1.25 + vec3(0.01, 0.04, 0.05)) * flScatter * uFlashlightIntensity;
  }

  // Seamless exponential height/distance fog integration
  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * viewDist * viewDist);
  surfaceColor = mix(surfaceColor, uFogColor, clamp(fogFactor, 0.0, 1.0));

  // Refraction already contains the transmitted scene. Alpha blending would
  // leak unattenuated lighting from the bottom through deep water.
  gl_FragColor = vec4(surfaceColor, 1.0);
}
`;

export interface WavePhysicsSample {
  surfaceY?: number;
  height: number;
  surgeVx: number;
  surgeVz: number;
  slopeX: number;
  slopeZ: number;
  agitation: WaterAgitationLevel;
}

export interface DarkWaterSystem {
  contact: WaterContact;
  mesh: THREE.Mesh;
  bathMesh: THREE.Mesh;
  material: THREE.ShaderMaterial;
  applyStyle: (
    style: WaterVisualStyle,
    fieldData: LevelFieldData,
    spawnX: number,
    spawnZ: number
  ) => void;
  setAgitationOverride: (level: WaterAgitationLevel | null) => void;
  getAgitationLevel: () => WaterAgitationLevel;
  getAgitationLabel: () => string;
  sampleWaveHeight: (x: number, z: number, elapsedTime: number) => number;
  sampleWavePhysics: (x: number, z: number, elapsedTime: number, feetY?: number) => WavePhysicsSample;
  addRipple: (x: number, z: number, strength?: number, radiusMeters?: number) => void;
  update: (
    renderer: THREE.WebGLRenderer,
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    dt: number,
    elapsedTime: number,
    playerPos: THREE.Vector3,
    playerVel: THREE.Vector3,
    playerInWater: number,
    flashlightPos: THREE.Vector3,
    flashlightDir: THREE.Vector3,
    flashlightNormIntensity: number
  ) => void;
  resize: (width: number, height: number) => void;
  dispose: () => void;
}

export function createDarkWaterSystem(
  width: number,
  height: number,
  fogColor: THREE.Color,
  fogDensity: number
): DarkWaterSystem {
  const computeTargetSizes = (w: number, h: number) => ({
    reflW: Math.max(512, Math.floor(w * 0.72)),
    reflH: Math.max(512, Math.floor(h * 0.72)),
    refrW: Math.max(512, Math.floor(w * 0.80)),
    refrH: Math.max(512, Math.floor(h * 0.80))
  });

  const initSizes = computeTargetSizes(width, height);

  const reflectionTarget = new THREE.WebGLRenderTarget(initSizes.reflW, initSizes.reflH, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    format: THREE.RGBAFormat,
    type: THREE.HalfFloatType,
    depthBuffer: true
  });

  const depthTexture = new THREE.DepthTexture(initSizes.refrW, initSizes.refrH);
  depthTexture.type = THREE.UnsignedIntType;
  depthTexture.format = THREE.DepthFormat;

  const refractionTarget = new THREE.WebGLRenderTarget(initSizes.refrW, initSizes.refrH, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    format: THREE.RGBAFormat,
    type: THREE.HalfFloatType,
    depthBuffer: true,
    depthTexture
  });

  const waveSim = new WaveField2D();

  let lastAppliedStyle: WaterVisualStyle | null = null;
  let stageAgitationLevel: WaterAgitationLevel = 1;
  let overrideAgitationLevel: WaterAgitationLevel | null = null;

  let currentWaveAmp = 0.14;
  let currentChop = 0.28;
  let currentWaveSpeed = 1.0;
  let currentTurbulence = 0.50;
  let currentDepthDamping = 0.0;
  let currentFlowVx = 0;
  let currentFlowVz = 0;
  let meshFollowCamera = true;
  let basePlaneCenter: [number, number] = [0, 0];
  let basePlaneSize: [number, number] = [680, 680];
  let wakeTimer = 0;
  let activeFieldData: LevelFieldData | null = null;

  const fallbackField = new THREE.DataTexture(
    new Uint8Array([255, 180, 255, 128]),
    1,
    1,
    THREE.RGBAFormat
  );
  fallbackField.needsUpdate = true;

  const reflectionCamera = new THREE.PerspectiveCamera();
  const reflectionMatrix = new THREE.Matrix4();
  const aboveWaterClipPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -WATER_LEVEL + 0.05);

  const uniforms = {
    uTime: { value: 0 },
    uWaterLevel: { value: WATER_LEVEL },
    uNear: { value: 0.10 },
    uFar: { value: 1200 },
    uFogColor: { value: fogColor.clone() },
    uFogDensity: { value: fogDensity },
    uCameraPos: { value: new THREE.Vector3() },
    uReflectionMatrix: { value: reflectionMatrix },
    uReflTexelSize: { value: new THREE.Vector2(1 / initSizes.reflW, 1 / initSizes.reflH) },
    uProjectionScale: { value: new THREE.Vector2() },
    uSimCenter: { value: new THREE.Vector2(0, 0) },
    uSimSpan: { value: waveSim.worldSpan },
    uFlashlightPos: { value: new THREE.Vector3() },
    uFlashlightDir: { value: new THREE.Vector3(0, 0, -1) },
    uFlashlightIntensity: { value: 0 },
    uAbsorption: { value: new THREE.Vector3(0.60, 0.13, 0.14) },
    uDeepColor: { value: new THREE.Vector3(0.02, 0.22, 0.24) },
    uShallowColor: { value: new THREE.Vector3(0.08, 0.54, 0.52) },
    uReflectionTint: { value: new THREE.Vector3(0.96, 0.98, 1.0) },
    uWaveAmp: { value: currentWaveAmp },
    uChoppiness: { value: currentChop },
    uWaveSpeed: { value: currentWaveSpeed },
    uTurbulence: { value: currentTurbulence },
    uCapillaryStrength: { value: 0.34 },
    uGlintExponent: { value: 360.0 },
    uGlintIntensity: { value: 1.08 },
    uAgitationLevel: { value: 1.0 },
    uDepthWaveDamping: { value: currentDepthDamping },
    uFlowVel: { value: new THREE.Vector2(0, 0) },
    uSunDir: { value: new THREE.Vector3(0.4, 0.85, -0.3) },
    uSunSpecColor: { value: new THREE.Vector3(1.0, 0.95, 0.82) },
    uSpecularIntensity: { value: 1.0 },
    tWaveSim: { value: waveSim.texture },
    tReflection: { value: reflectionTarget.texture },
    tRefraction: { value: refractionTarget.texture },
    tDepth: { value: depthTexture },
    uFieldMap: { value: fallbackField },
    uFieldCenter: { value: new THREE.Vector2(0, 0) },
    uFieldSize: { value: new THREE.Vector2(400, 400) }
  };

  const material = new THREE.ShaderMaterial({
    vertexShader: WATER_VERTEX_SHADER,
    fragmentShader: WATER_FRAGMENT_SHADER,
    uniforms,
    side: THREE.DoubleSide,
    depthWrite: true
  });

  const geometry = createRadialWaterGeometry();
  const mesh = new THREE.Mesh(geometry, material);
  const history = createContactHistory(mesh);
  mesh.position.set(0, WATER_LEVEL, 0);
  mesh.scale.set(680, 1, 680);
  mesh.renderOrder = 2;
  mesh.frustumCulled = false;

  // The smaller basin shares the scene depth and ripple simulation. Its mirror
  // needs a different camera origin, but the projected ray directions agree.
  const bathReflection = reflectionTarget.clone();
  const bathMaterial = new THREE.ShaderMaterial({
    vertexShader: WATER_VERTEX_SHADER, fragmentShader: WATER_FRAGMENT_SHADER,
    uniforms: {
      ...uniforms, tReflection: { value: bathReflection.texture },
      uWaveAmp: { value: 0 }, uFieldMap: { value: fallbackField }
    }
  });
  const bathMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, 80, 112).rotateX(-Math.PI / 2), bathMaterial);
  bathMesh.visible = false;
  bathMesh.renderOrder = 2;
  const bathFrustum = new THREE.Frustum();
  const bathProjection = new THREE.Matrix4();
  const bathAmpScale = .22;

  const camRight = new THREE.Vector3();
  const camUp = new THREE.Vector3();
  const camBack = new THREE.Vector3();
  const reflRight = new THREE.Vector3();
  const reflUp = new THREE.Vector3();
  const reflBack = new THREE.Vector3();
  const reflRotMatrix = new THREE.Matrix4();
  const prevClipPlanes: THREE.Plane[] = [];
  const hiddenSkyMeshes: THREE.Object3D[] = [];

  const syncAgitationUniforms = () => {
    const activeLevel = overrideAgitationLevel ?? stageAgitationLevel;
    const prof = WATER_AGITATION_PROFILES[activeLevel];

    if (overrideAgitationLevel !== null) {
      // Explicit override (e.g. filmstrip_water_agitation test across L0..L3) uses canonical profile directly
      currentWaveAmp = prof.canonicalAmp;
      currentChop = prof.choppiness;
      currentWaveSpeed = (lastAppliedStyle?.waveSpeed ?? 0.95) * prof.speedMultiplier;
      currentTurbulence = prof.turbulence;
    } else if (lastAppliedStyle) {
      currentWaveAmp = lastAppliedStyle.waveAmplitude * prof.ampMultiplier;
      currentChop = THREE.MathUtils.lerp(lastAppliedStyle.choppiness, prof.choppiness, 0.55);
      currentWaveSpeed = lastAppliedStyle.waveSpeed * prof.speedMultiplier;
      currentTurbulence = THREE.MathUtils.lerp(lastAppliedStyle.turbulence ?? prof.turbulence, prof.turbulence, 0.65);
    }

    uniforms.uWaveAmp.value = currentWaveAmp;
    uniforms.uChoppiness.value = currentChop;
    uniforms.uWaveSpeed.value = currentWaveSpeed;
    uniforms.uTurbulence.value = currentTurbulence;
    uniforms.uCapillaryStrength.value = prof.capillaryStrength;
    uniforms.uGlintExponent.value = prof.glintExponent;
    uniforms.uGlintIntensity.value = prof.glintIntensity;
    uniforms.uAgitationLevel.value = activeLevel;
  };

  const evalPhysicsInternal = (x: number, z: number, elapsedTime: number, feetY = WATER_LEVEL): WavePhysicsSample => {
    const bath = lastAppliedStyle?.upperBath;
    const inBath = bath && feetY >= bath.floorY - .05 &&
      Math.abs(x - bath.x) <= bath.width / 2 && Math.abs(z - bath.z) <= bath.length / 2;
    let wall = 0, depthAtten = 1;
    if (inBath) {
      depthAtten = bathAmpScale;
    } else if (activeFieldData?.gridRes && activeFieldData.gridRes > 1) {
      const field = activeFieldData;
      const size = activeFieldData.gridRes;
      const u = THREE.MathUtils.clamp((x - field.centerX) / field.sizeX + .5, .002, .998);
      const v = THREE.MathUtils.clamp((z - field.centerZ) / field.sizeZ + .5, .002, .998);
      const data = field.texture.image.data as Uint8Array;
      const presence = sampleGrid(data, size, u, v, 4, 0) / 255;
      const depth = sampleGrid(data, size, u, v, 4, 3) / 255;
      wall = THREE.MathUtils.smoothstep(presence, .05, .45) * (1 - THREE.MathUtils.smoothstep(presence, .55, .98));
      depthAtten -= currentDepthDamping * .58 * (1 - THREE.MathUtils.smoothstep(depth, .04, .24));
    }
    const effAmp = currentWaveAmp * depthAtten * (1 + wall * (.28 + currentTurbulence * .42));
    const tt = elapsedTime * currentWaveSpeed;
    let px = x - currentFlowVx * elapsedTime * .48;
    let pz = z - currentFlowVz * elapsedTime * .48;
    // One inverse displacement iteration recovers the wave coordinates under the lens.
    let invX = 0, invZ = 0;
    for (let i = 0; i < POOL_SPLASH_TRAINS.length; i++) {
      const [dx, dz, k, omega, weight] = POOL_SPLASH_TRAINS[i];
      const a = weight * effAmp;
      const displacement = a * currentChop * .48 / Math.max(k * a * 6, 1)
        * Math.cos((px * dx + pz * dz) * k + tt * omega + i * 1.67);
      invX += dx * displacement;
      invZ += dz * displacement;
    }
    px += invX;
    pz += invZ;

    let h = 0;
    let vx = currentFlowVx;
    let vz = currentFlowVz;
    let slopeX = 0;
    let slopeZ = 0;

    for (let i = 0; i < POOL_SPLASH_TRAINS.length; i++) {
      const [dx, dz, k, omega, wgt] = POOL_SPLASH_TRAINS[i];
      const a = wgt * effAmp;
      const phase = (px * dx + pz * dz) * k + tt * omega + i * 1.67;
      const s = Math.sin(phase);
      const c = Math.cos(phase);
      h += a * (s + currentChop * 0.22 * (s * s - 0.5));
      const dhPhase = a * k * (c + currentChop * 0.44 * s * c);
      slopeX += dx * dhPhase;
      slopeZ += dz * dhPhase;
      const orbitalSpeed = a * omega * currentWaveSpeed * 0.85 * c;
      vx -= dx * orbitalSpeed;
      vz -= dz * orbitalSpeed;
    }

    const rx1 = px - 4.2 - 18 * Math.round((px - 4.2) / 18);
    const rz1 = pz + 3.5 - 18 * Math.round((pz + 3.5) / 18);
    const rx2 = px + 6.5 - 22 * Math.round((px + 6.5) / 22);
    const rz2 = pz - 5.8 - 22 * Math.round((pz - 5.8) / 22);
    const r1 = Math.hypot(rx1, rz1) + .08, r2 = Math.hypot(rx2, rz2) + .08;
    const phase1 = r1 * 2.55 - tt * 3.85, phase2 = r2 * 2.15 - tt * 3.42 + 2.1;
    const radial = effAmp * (.25 + .75 * currentTurbulence);
    const amp1 = radial * .18 * Math.exp(-r1 * .24), amp2 = radial * .16 * Math.exp(-r2 * .20);
    h += amp1 * Math.sin(phase1) + amp2 * Math.sin(phase2);
    const grad1 = amp1 * 2.55 * Math.cos(phase1) / r1, grad2 = amp2 * 2.15 * Math.cos(phase2) / r2;
    slopeX += rx1 * grad1 + rx2 * grad2;
    slopeZ += rz1 * grad1 + rz2 * grad2;
    const standAmp = effAmp * (.08 + wall * .26) * (0.3 + 0.7 * currentTurbulence);
    const sx = Math.sin(px * 1.48 - tt * 2.65);
    const cx = Math.cos(px * 1.48 - tt * 2.65);
    const sz = Math.sin(pz * 1.42 + tt * 2.48);
    const cz = Math.cos(pz * 1.42 + tt * 2.48);
    h += sx * cz * standAmp;
    slopeX += 1.48 * cx * cz * standAmp;
    slopeZ -= 1.42 * sx * sz * standAmp;

    return {
      surfaceY: inBath ? bath.surfaceY : WATER_LEVEL,
      height: (inBath ? bath.surfaceY : WATER_LEVEL) + h + waveSim.heightAt(x + invX, z + invZ),
      surgeVx: vx,
      surgeVz: vz,
      slopeX,
      slopeZ,
      agitation: overrideAgitationLevel ?? stageAgitationLevel
    };
  };

  return {
    mesh,
    bathMesh,
    material,
    contact: history.contact,

    applyStyle(style, fieldData, spawnX, spawnZ) {
      lastAppliedStyle = style;
      const bath = style.upperBath;
      bathMesh.visible = false;
      if (bath) {
        bathMesh.position.set(bath.x, bath.surfaceY, bath.z);
        bathMesh.scale.set(bath.width + .12, 1, bath.length + .12);
        bathMesh.updateMatrixWorld();
      }
      activeFieldData = fieldData;
      stageAgitationLevel = inferAgitationLevel(style);

      uniforms.uAbsorption.value.set(...style.absorption);
      uniforms.uDeepColor.value.set(...style.deepColor);
      uniforms.uShallowColor.value.set(...style.shallowColor);
      uniforms.uReflectionTint.value.set(...style.reflectionTint);

      currentDepthDamping = style.depthWaveDamping ?? 0.0;
      uniforms.uDepthWaveDamping.value = currentDepthDamping;

      currentFlowVx = style.flowVelocity?.[0] ?? 0;
      currentFlowVz = style.flowVelocity?.[1] ?? 0;
      uniforms.uFlowVel.value.set(currentFlowVx, currentFlowVz);

      uniforms.uSunDir.value.set(...style.sunDirection).normalize();
      uniforms.uSunSpecColor.value.set(...style.sunSpecularColor);
      uniforms.uSpecularIntensity.value = style.specularIntensity ?? 1.0;

      uniforms.uFieldMap.value = fieldData.texture;
      uniforms.uFieldCenter.value.set(fieldData.centerX, fieldData.centerZ);
      uniforms.uFieldSize.value.set(fieldData.sizeX, fieldData.sizeZ);

      syncAgitationUniforms();

      basePlaneCenter = [style.planeCenter[0], style.planeCenter[1]];
      basePlaneSize = [Math.max(240, style.planeSize[0]), Math.max(240, style.planeSize[1])];
      meshFollowCamera = basePlaneSize[0] >= 360 || basePlaneSize[1] >= 360;

      mesh.position.set(spawnX, WATER_LEVEL, spawnZ);
      mesh.scale.set(Math.max(basePlaneSize[0], 560), 1, Math.max(basePlaneSize[1], 560));

      waveSim.reset(spawnX, spawnZ);
      history.reset();
      uniforms.uSimCenter.value.set(waveSim.centerX, waveSim.centerZ);
    },

    setAgitationOverride(level) {
      overrideAgitationLevel = level;
      syncAgitationUniforms();
    },

    getAgitationLevel() {
      return overrideAgitationLevel ?? stageAgitationLevel;
    },

    getAgitationLabel() {
      const lvl = overrideAgitationLevel ?? stageAgitationLevel;
      return WATER_AGITATION_PROFILES[lvl].label;
    },

    sampleWaveHeight(x, z, elapsedTime) {
      return evalPhysicsInternal(x, z, elapsedTime).height;
    },

    sampleWavePhysics(x, z, elapsedTime, feetY) {
      return evalPhysicsInternal(x, z, elapsedTime, feetY);
    },

    addRipple(x, z, strength = 0.9, radiusMeters = 0.44) {
      waveSim.addImpulse(x, z, strength, radiusMeters);
    },

    update(
      renderer,
      scene,
      camera,
      dt,
      elapsedTime,
      playerPos,
      playerVel,
      playerInWater,
      flashlightPos,
      flashlightDir,
      flashlightNormIntensity
    ) {
      if (meshFollowCamera) {
        const snap = 0.0625;
        mesh.position.set(
          Math.round(camera.position.x / snap) * snap,
          WATER_LEVEL,
          Math.round(camera.position.z / snap) * snap
        );
      } else {
        mesh.position.set(
          THREE.MathUtils.clamp(camera.position.x, basePlaneCenter[0] - 120, basePlaneCenter[0] + 120),
          WATER_LEVEL,
          THREE.MathUtils.clamp(camera.position.z, basePlaneCenter[1] - 120, basePlaneCenter[1] + 120)
        );
      }

      waveSim.recenter(playerPos.x, playerPos.z);

      const horizSpeed = Math.hypot(playerVel.x, playerVel.z);
      if (playerInWater > 0.1 && horizSpeed > 0.18) {
        wakeTimer += dt * (2.6 + horizSpeed * 2.2);
        if (wakeTimer >= 0.28) {
          wakeTimer = 0;
          waveSim.addImpulse(
            playerPos.x,
            playerPos.z,
            Math.min(1.0, 0.28 + horizSpeed * 0.18),
            0.44
          );
        }
      }
      waveSim.step(dt);

      uniforms.uTime.value = elapsedTime;
      uniforms.uNear.value = camera.near;
      uniforms.uFar.value = camera.far;
      uniforms.uCameraPos.value.copy(camera.position);
      uniforms.uProjectionScale.value.set(camera.projectionMatrix.elements[0], camera.projectionMatrix.elements[5]);
      uniforms.uSimCenter.value.set(waveSim.centerX, waveSim.centerZ);
      uniforms.uFlashlightPos.value.copy(flashlightPos);
      uniforms.uFlashlightDir.value.copy(flashlightDir);
      uniforms.uFlashlightIntensity.value = flashlightNormIntensity;

      if (scene.fog instanceof THREE.FogExp2) {
        uniforms.uFogColor.value.copy(scene.fog.color);
        uniforms.uFogDensity.value = scene.fog.density;
      }

      const prevTarget = renderer.getRenderTarget();
      const prevXrEnabled = renderer.xr.enabled;
      const prevShadowAutoUpdate = renderer.shadowMap.autoUpdate;
      prevClipPlanes.length = 0;
      for (const p of renderer.clippingPlanes) prevClipPlanes.push(p);

      renderer.xr.enabled = false;
      renderer.shadowMap.autoUpdate = false;
      mesh.visible = false;
      bathMesh.visible = false;

      // Geometrically exact refraction sky-tower culling: when camera is above water, no ray through the
      // Y <= 0.5m water surface can ever intersect geometry situated above max(cameraY, WATER_LEVEL) + 2.5m.
      hiddenSkyMeshes.length = 0;
      if (camera.position.y > WATER_LEVEL + 0.22) {
        const cullAboveY = Math.max(camera.position.y, WATER_LEVEL) + 2.5;
        for (const rootChild of scene.children) {
          if (rootChild instanceof THREE.Group) {
            for (const lvlObj of rootChild.children) {
              const minY = lvlObj.userData?.worldMinY;
              if (lvlObj.visible && typeof minY === 'number' && minY > cullAboveY) {
                lvlObj.visible = false;
                hiddenSkyMeshes.push(lvlObj);
              }
            }
          }
        }
      }

      renderer.clippingPlanes = [];
      history.contact.uWetMirror.value = null;
      history.contact.uWetDetail.value = 0;
      history.update(renderer, camera, elapsedTime);
      renderer.setRenderTarget(refractionTarget);
      renderer.clear();
      renderer.render(scene, camera);

      for (let i = 0; i < hiddenSkyMeshes.length; i++) {
        hiddenSkyMeshes[i].visible = true;
      }
      hiddenSkyMeshes.length = 0;

      if (camera.position.y >= WATER_LEVEL - Math.max(0.30, currentWaveAmp * 1.65)) {
        camera.updateMatrixWorld();
        camera.matrixWorld.extractBasis(camRight, camUp, camBack);

        reflectionCamera.fov = camera.fov;
        reflectionCamera.aspect = camera.aspect;
        reflectionCamera.near = camera.near;
        reflectionCamera.far = camera.far;
        reflectionCamera.updateProjectionMatrix();

        reflectionCamera.position.set(
          camera.position.x,
          2 * WATER_LEVEL - camera.position.y,
          camera.position.z
        );

        reflRight.set(camRight.x, -camRight.y, camRight.z).normalize();
        reflBack.set(camBack.x, -camBack.y, camBack.z).normalize();
        reflUp.crossVectors(reflBack, reflRight).normalize();

        reflRotMatrix.makeBasis(reflRight, reflUp, reflBack);
        reflectionCamera.quaternion.setFromRotationMatrix(reflRotMatrix);
        reflectionCamera.updateMatrixWorld(true);

        reflectionMatrix.multiplyMatrices(
          reflectionCamera.projectionMatrix,
          reflectionCamera.matrixWorldInverse
        );

        const troughMargin = Math.max(0.14, currentWaveAmp * 1.18);
        aboveWaterClipPlane.constant = -WATER_LEVEL + troughMargin;
        renderer.clippingPlanes = [aboveWaterClipPlane];
        renderer.setRenderTarget(reflectionTarget);
        renderer.clear();
        renderer.render(scene, reflectionCamera);
        const bath = lastAppliedStyle?.upperBath;
        if (bath && camera.position.y > bath.surfaceY) {
          bathProjection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
          bathFrustum.setFromProjectionMatrix(bathProjection);
          if (bathFrustum.intersectsObject(bathMesh)) {
            reflectionCamera.position.y = 2 * bath.surfaceY - camera.position.y;
            reflectionCamera.updateMatrixWorld(true);
            aboveWaterClipPlane.constant = -bath.surfaceY + .07;
            renderer.setRenderTarget(bathReflection);
            renderer.clear();
            renderer.render(scene, reflectionCamera);
            bathMaterial.uniforms.uWaveAmp.value = currentWaveAmp * bathAmpScale;
            bathMesh.visible = true;
          }
        }
        history.contact.uWetMirror.value = reflectionTarget.texture;
        history.contact.uWetDetail.value = 1;
      }

      mesh.visible = true;
      renderer.clippingPlanes = prevClipPlanes.slice();
      renderer.shadowMap.autoUpdate = prevShadowAutoUpdate;
      renderer.xr.enabled = prevXrEnabled;
      renderer.setRenderTarget(prevTarget);
    },

    resize(newWidth, newHeight) {
      const s = computeTargetSizes(newWidth, newHeight);
      reflectionTarget.setSize(s.reflW, s.reflH);
      bathReflection.setSize(s.reflW, s.reflH);
      refractionTarget.setSize(s.refrW, s.refrH);
      uniforms.uReflTexelSize.value.set(1 / s.reflW, 1 / s.reflH);
    },

    dispose() {
      fallbackField.dispose();
      waveSim.dispose();
      history.dispose();
      geometry.dispose();
      material.dispose();
      bathMesh.geometry.dispose();
      bathMaterial.dispose();
      bathReflection.dispose();
      reflectionTarget.dispose();
      refractionTarget.dispose();
      depthTexture.dispose();
    }
  };
}
