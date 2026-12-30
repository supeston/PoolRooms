import * as THREE from 'three';
import { ScreenLighting } from './screenLighting';
import type { BuiltLevel } from './types';
import type { WaterContact } from './waterShader';
import {
  BlendFunction,
  BloomEffect,
  Effect,
  EffectAttribute,
  EffectComposer,
  EffectPass,
  RenderPass,
  SMAAEffect,
  ToneMappingEffect,
  ToneMappingMode
} from 'postprocessing';

const HDR_RESOLVE_SHADER = /* glsl */ `
uniform float uTime;
uniform float uExposure;
uniform float uWarmthGrade;
uniform float uUnderwater;
uniform vec3 uUnderwaterTint;
uniform sampler2D uLighting;

vec3 resolveLighting(vec2 uv, float depth) {
  float z = cameraNear / mix(1., cameraNear / cameraFar, depth);
  vec2 p = uv * resolution * .5 - .75;
  vec2 f = fract(p);
  ivec2 size = textureSize(uLighting, 0);
  vec4 sum = vec4(0.);
  for (int i = 0; i < 4; ++i) {
    ivec2 corner = ivec2(i % 2, i / 2);
    ivec2 q = clamp(ivec2(floor(p)) + corner, ivec2(0), size - 1);
    vec4 tap = texelFetch(uLighting, q, 0);
    vec2 b = mix(1. - f, f, vec2(corner));
    float dz = (tap.a - z) / max(.018, z * .022);
    sum += vec4(tap.rgb, 1.) * (b.x * b.y / (1. + dz*dz));
  }
  return sum.rgb / max(.08, sum.w);
}

void mainImage(const in vec4 inputColor, const in vec2 uv, const in float depth, out vec4 outputColor) {
  vec3 col = max(vec3(0.), inputColor.rgb + resolveLighting(uv, depth));

  col *= uExposure;

  if (uWarmthGrade > 0.01) {
    vec3 warmTint = col * vec3(1.055, 1.008, 0.935) + vec3(0.007, 0.004, 0.0005);
    col = mix(col, warmTint, uWarmthGrade * 0.74);
  }

  if (uUnderwater > 0.001) {
    vec3 uwColor =
      col * mix(vec3(0.46, 0.86, 0.92), uUnderwaterTint * 4.0 + vec3(0.32, 0.72, 0.78), 0.45) +
      uUnderwaterTint * 0.34;
    float topShimmer = smoothstep(0.30, 1.0, uv.y)
      * (0.5 + 0.5 * sin(uv.x * 15.0 + uTime * 2.1) * cos(uv.y * 8.5 - uTime * 1.6));
    uwColor += vec3(0.022, 0.065, 0.076) * topShimmer * 0.42;
    col = mix(col, uwColor, uUnderwater * 0.84);
  }

  float peak = max(col.r, max(col.g, col.b));
  if (peak > 3.6) {
    float knee = 3.6 + log(1.0 + (peak - 3.6)) * 0.95;
    col *= (knee / peak);
  }

  outputColor = vec4(max(col, vec3(0.0)), 1.0);
}
`;

const LDR_BODYCAM_OPTICS_SHADER =  `
uniform float uTime;
uniform float uUnderwater;
uniform float uWetLens;
uniform float uWetAge;
uniform sampler2D uContactMap;
uniform vec3 uContactGrid;
uniform vec3 uLensPosition;
uniform mat3 uLensPlane;
uniform float uDistortion;
uniform float uChromatic;
uniform float uGrain;
uniform float uVignette;

float filmHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 hash22(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453);
}

vec2 barrelDistort(vec2 uv, float k) {
  vec2 centered = uv - 0.5;
  float r2 = dot(centered, centered);
  vec2 distorted = centered * (1.0 + k * r2 + k * 0.28 * r2 * r2);
  distorted /= (1.0 + k * 0.23);
  return distorted + 0.5;
}

// xy = refractive slope, z = glint, w = rim occlusion. Column phase keeps each
// drop in the same moving coordinate system from adhesion to release.
vec4 droplets(vec2 uv, float scale, float seed, float mobility) {
  vec2 p = uv * vec2(resolution.x / resolution.y, 1.) * scale;
  p.x += seed;
  vec2 column = hash22(vec2(floor(p.x), seed));
  float t = max(0., uWetAge - (.09 + column.x * 1.35));
  float fall = mobility * (.095 * uWetAge + (.19 + .69 * column.y) * t*t);
  float y = p.y + fall + column.x;
  vec2 id = vec2(floor(p.x), floor(y));
  vec2 rnd = hash22(id + seed);
  vec2 local = fract(vec2(p.x,y)) - .5;
  float track = .046 * sin(6. * p.y + column.x * 48.) + .018 * sin(17. * p.y + seed);
  local.x -= (column.y - .5) * .48 + track;
  local.y -= (rnd.x - .5) * .24;
  float startY = (id.y + .5 + (rnd.x - .5) * .24 - column.x) / scale;
  float alive = step(.34, rnd.x) * step(startY, 1.02);
  float radius = mix(.052, .153, rnd.y*rnd.y) * (.42 + .58 * uWetLens);
  vec2 delta = local / radius;
  delta.y *= mix(.91, .59, min(1.,fall));
  delta.x *= 1. + .16 * delta.y;
  float r2 = dot(delta,delta);
  float body = (1. - smoothstep(.65, 1.16, r2)) * alive;
  vec2 glintPos = delta - vec2(-.29, .49);
  float glint = exp(-dot(glintPos,glintPos)*31.) + .24*exp(-22.*pow(abs(delta.y+.65),2.));
  float trail = (1. - smoothstep(.004,.024,abs(local.x))) * smoothstep(.01,.18,local.y)
              * (1. - smoothstep(.26,.365,local.y)) * min(1.,fall*3.) * alive;
  vec2 bend = -delta * body / scale * .37 + vec2(local.x*1.2,-.002) * trail;
  return vec4(bend, glint * body, body * (.06 + .34 * r2) + .04 * trail);
}

void mainImage(const in vec4 inputColor, const in vec2 screenUv, out vec4 outputColor) {
  vec2 uv = barrelDistort(screenUv, uDistortion);
  vec2 centered = uv - .5;
  float r2 = dot(centered,centered);
  float submerged = uUnderwater;
  float waterEdge = 0.;
  if (abs(uLensPosition.y) < 1. && uContactGrid.z > 0.) {
    // The exposed portion of the near plane follows the actual displaced
    // surface, including pitch, roll and ripples passing across the lens.
    vec3 p = uLensPosition + uLensPlane * vec3(centered * 2., 1.);
    float gap = p.y - texture2D(uContactMap, (p.xz-uContactGrid.xy)*uContactGrid.z+.5).r;
    float local = 1. - smoothstep(-.003, .003, gap);
    submerged = mix(local, uUnderwater, smoothstep(.065, .21, abs(gap)));
    waterEdge = 1. - smoothstep(.0003, .0036, abs(gap));
    uv.y -= waterEdge * .009;
  }
  if (submerged > .001) {
    uv += vec2(sin(uv.y * 13. + uTime*2.1), cos(uv.x * 11. + uTime*1.8)) * .003 * submerged;
  }

  float film = 0.;
  vec4 beads = vec4(0.);
  if (uWetLens > .001) {
    float t = uWetAge;
    float front = 1.15 - t * (1.04 + .44*t) + .055*sin(uv.x*27.+t*4.) + .028*sin(uv.x*59.-t*7.);
    float exposed = uWetLens * (1. - submerged);
    film = (1. - smoothstep(front-.18,front+.09,uv.y)) * exposed;
    float ridge = exp(-abs(front - uv.y)*29.) * exposed;
    vec2 flow = vec2(sin(uv.x * 38. + sin(uv.y*13.+t*9.)), sin(uv.y*22.+t*11.+uv.x*18.));
    uv += flow * film * .006 + vec2(.003*flow.x, -.018) * ridge;
    beads = (droplets(screenUv,5.2,7.2,1.2) + droplets(screenUv,10.5,32.1,.44)
           + droplets(screenUv,21.,61.3,.14) * .57) * exposed;
    uv += beads.xy * vec2(resolution.y / resolution.x, 1.);
  }
  vec2 ca = centered * (uChromatic + submerged * .0005 + film * .0023) * (.15 + r2 * 1.75);
  vec3 col = vec3(texture2D(inputBuffer,uv+ca).r, texture2D(inputBuffer,uv).g, texture2D(inputBuffer,uv-ca).b);
  col *= 1. - (submerged - uUnderwater) * vec3(.29, .09, .05);
  col = mix(col, col * .71 + vec3(.029,.076,.081), waterEdge);
  if (film > .001) {
    vec2 b = texelSize * (1. + 2. * film);
    vec3 blur = texture2D(inputBuffer,uv+b).rgb + texture2D(inputBuffer,uv-b).rgb
      + texture2D(inputBuffer,uv+vec2(-b.x,b.y)).rgb + texture2D(inputBuffer,uv+vec2(b.x,-b.y)).rgb;
    col = mix(col, .25 * blur, film * .50);
  }
  if (beads.w > .0) {
    vec3 sky = texture2D(inputBuffer, vec2(uv.x,.91)).rgb;
    col = col * (1. - beads.w) + beads.z * (.115 + .85 * sky);
  }

  float luma = dot(col, vec3(0.299, 0.587, 0.114));
  float shadowIso = mix(.95, .31, smoothstep(0., .45, luma)) * smoothstep(.0, .065, luma);
  float grain = (filmHash(uv * resolution + fract(uTime * 37.13) * 100.0) - 0.5) * uGrain * shadowIso;
  col += grain;

  float vigAmount = uVignette + uUnderwater * 0.12;
  float vig = 1.0 - smoothstep(0.26, 0.96, length(centered) * (1.12 + vigAmount * 0.40));
  col *= mix(1.0 - vigAmount, 1.0, vig);

  outputColor = vec4(clamp(col, 0.0, 1.0), inputColor.a);
}
`;

class LdrBodycamOpticsEffect extends Effect {
  constructor(contact: WaterContact, camera: THREE.PerspectiveCamera, lensPlane: THREE.Matrix3) {
    super('LdrBodycamOpticsEffect', LDR_BODYCAM_OPTICS_SHADER, {
      blendFunction: BlendFunction.NORMAL,
      uniforms: new Map<string, THREE.Uniform<unknown>>([
        ['uTime', new THREE.Uniform(0)],
        ['uUnderwater', new THREE.Uniform(0)],
        ['uWetLens', new THREE.Uniform(0)],
        ['uWetAge', new THREE.Uniform(0)],
        ['uContactMap', contact.uContactMap],
        ['uContactGrid', contact.uContactGrid],
        ['uLensPosition', new THREE.Uniform(camera.position)],
        ['uLensPlane', new THREE.Uniform(lensPlane)],
        ['uDistortion', new THREE.Uniform(0.048)],
        ['uChromatic', new THREE.Uniform(0.00048)],
        ['uGrain', new THREE.Uniform(0.009)],
        ['uVignette', new THREE.Uniform(0.28)]
      ])
    });
  }

  updateParams(elapsedTime: number, underwaterBlend: number, wetLens: number, age: number): void {
    this.uniforms.get('uTime')!.value = elapsedTime;
    this.uniforms.get('uUnderwater')!.value = underwaterBlend;
    this.uniforms.get('uWetLens')!.value = wetLens;
    this.uniforms.get('uWetAge')!.value = age;
  }
}

export interface PostProcessingPipeline {
  composer: EffectComposer;
  configure: (level: BuiltLevel) => void;
  update: (
    elapsedTime: number,
    underwaterBlend: number,
    wetLens: number,
    exposure: number,
    warmthGrade: number,
    underwaterFogHex: number,
    ssaoIntensity?: number,
    bloomIntensity?: number,
    wetAge?: number
  ) => void;
  render: (dt: number) => void;
  resize: (width: number, height: number) => void;
  dispose: () => void;
}

export function createPostProcessingPipeline(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
  contact: WaterContact
): PostProcessingPipeline {
  const composer = new EffectComposer(renderer, {
    frameBufferType: THREE.HalfFloatType
  });

  const renderPass = new RenderPass(scene, camera);

  const lighting = new ScreenLighting(camera);
  const grade = {
    uLighting: lighting.result,
    uTime: new THREE.Uniform(0),
    uExposure: new THREE.Uniform(1),
    uWarmthGrade: new THREE.Uniform(0),
    uUnderwater: new THREE.Uniform(0),
    uUnderwaterTint: new THREE.Uniform(new THREE.Color())
  };
  const hdrResolve = new Effect('HDRResolve', HDR_RESOLVE_SHADER, {
    blendFunction: BlendFunction.NORMAL,
    attributes: EffectAttribute.DEPTH,
    uniforms: new Map<string, THREE.Uniform<unknown>>(Object.entries(grade))
  });
  const bloomEffect = new BloomEffect({
    intensity: 0.36,
    luminanceThreshold: 1.24,
    luminanceSmoothing: 0.35,
    resolutionScale: 0.5,
    mipmapBlur: true,
    levels: 5
  });

  const toneMappingEffect = new ToneMappingEffect({
    mode: ToneMappingMode.ACES_FILMIC
  });
  const hdrPass = new EffectPass(camera, hdrResolve, bloomEffect, toneMappingEffect);

  const lensPlane = new THREE.Matrix3();
  const opticsEffect = new LdrBodycamOpticsEffect(contact, camera, lensPlane);
  const ldrOpticsPass = new EffectPass(camera, opticsEffect);

  const smaaEffect = new SMAAEffect();
  const aaPass = new EffectPass(camera, smaaEffect);

  composer.addPass(renderPass);
  composer.addPass(lighting);
  composer.addPass(hdrPass);
  composer.addPass(ldrOpticsPass);
  composer.addPass(aaPass);

  return {
    composer,
    configure(level) {
      lighting.configure(level);
    },
    update(
      elapsedTime,
      underwaterBlend,
      wetLens,
      exposure,
      warmthGrade,
      underwaterFogHex,
      ssaoIntensity = 0.85,
      bloomIntensity = 0.36,
      wetAge = 0
    ) {
      lighting.update(underwaterBlend, ssaoIntensity);
      grade.uTime.value = elapsedTime;
      grade.uExposure.value = exposure;
      grade.uWarmthGrade.value = warmthGrade;
      grade.uUnderwater.value = underwaterBlend;
      grade.uUnderwaterTint.value.setHex(underwaterFogHex);
      bloomEffect.intensity = bloomIntensity * .54 * Math.min(1, exposure);
      const m = camera.matrixWorld.elements;
      const h = camera.near / camera.projectionMatrix.elements[5], w = h * camera.aspect;
      lensPlane.set(
        m[0] * w, m[4] * h, -m[8] * camera.near,
        m[1] * w, m[5] * h, -m[9] * camera.near,
        m[2] * w, m[6] * h, -m[10] * camera.near
      );
      opticsEffect.updateParams(elapsedTime, underwaterBlend, wetLens, wetAge);
    },
    render(dt: number) {
      composer.render(dt);
    },
    resize(width: number, height: number) {
      composer.setSize(width, height);
    },
    dispose() {
      composer.dispose();
    }
  };
}
