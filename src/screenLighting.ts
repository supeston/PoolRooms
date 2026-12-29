import * as THREE from 'three';
import { Pass } from 'postprocessing';
import type { BuiltLevel, ShadowRig } from './types';

// One half-size HDR buffer stores signed lighting changes, with linear eye depth in alpha.
const lightingShader = /* glsl */ `
#include <packing>
uniform sampler2D sceneColor, sceneDepth, history, sunShadow;
uniform mat4 eyeToWorld, previousClip, sunMatrix;
uniform vec2 pixel, tanFov, clipRange, mistRange;
uniform vec3 mistColor, lightDir, lightColor;
uniform float frame, aoGain, fogDensity, mistGain, shaftGain, historyWeight, underwater;

float depthAt(vec2 uv) {
  float d = texture2D(sceneDepth, uv).r;
  return clipRange.x / mix(1., clipRange.x / clipRange.y, d);
}
vec3 eyePoint(vec2 uv) {
  return vec3((uv * 2. - 1.) * tanFov, -1.) * depthAt(uv);
}
vec2 projectEye(vec3 p) { return 0.5 - 0.5 * p.xy / (p.z * tanFov); }
bool outside(vec2 uv) { return any(greaterThan(abs(uv - .5), vec2(.4999))); }
vec3 axisDelta(vec3 p, vec2 uv, vec2 axis) {
  vec3 d = eyePoint(uv + axis) - p, e = p - eyePoint(uv - axis);
  return abs(d.z) < abs(e.z) ? d : e;
}
float haze(float height, float dist) {
  return smoothstep(mistRange.x, mistRange.y, height) * mistGain * smoothstep(26., 138., dist);
}

// Cosine integral over an unoccluded arc in the plane of a view-aligned slice.
float arc(float h, float n, float cosN) {
  return (cosN + 2. * h * sin(n) - cos(2. * h - n)) * .25;
}
vec3 diffuseLighting(vec3 P, vec3 N, vec3 V, vec3 albedo, vec2 uv, float noise) {
  float radius = min(1.65, .52 - P.z * .026);
  float pixels = clamp(radius / (-2. * P.z * tanFov.y * pixel.y), 4., 96.);
  float obscured = 0.;
  vec3 bounce = vec3(0.);
  for(int i = 0; i < 2; i++) {
    float a = 3.141593 * (noise + float(i) * .5);
    vec2 D = vec2(cos(a), sin(a));
    vec3 T = normalize(vec3(D, 0.) - V * dot(D, V.xy));
    vec2 projected = vec2(max(.001, dot(V, N)), dot(T, N));
    float len = length(projected);
    float cosN = clamp(projected.x / len, 0., 1.);
    float n = sign(projected.y) * acos(cosN);
    for(int side = -1; side <= 1; side += 2) {
      float s = float(side);
      float angle = s * n;
      float horizon = -sin(angle);
      for(int j = 0; j < 4; j++) {
        float f = (float(j) + .25 + .5 * noise) / 3.;
        float stride = j == 3 ? min(180., pixels * 4.) : 1. + f*f*pixels;
        vec2 q = uv + round(s * D * stride) * pixel;
        if(outside(q)) break;
        vec3 delta = eyePoint(q) - P;
        float r = max(.0001, length(delta));
        vec3 L = delta / r;
        float cosine = max(0., dot(N, L) - .055);
        if(cosine > 0.) {
          float falloff = 1. - smoothstep(.18 * radius, radius * 1.5, r);
          horizon = max(horizon, mix(-sin(angle), dot(V, L), falloff));
          vec3 incoming = clamp(texture2D(sceneColor, q).rgb, 0., 2.5);
          bounce += incoming * cosine / (1. + r*r*.13);
        }
      }
      float h = min(angle + 1.570796, acos(clamp(horizon, -1., 1.)));
      obscured += len * max(0., arc(angle + 1.570796, angle, cosN) - arc(h, angle, cosN));
    }
  }
  float ao = min(.56, obscured * .48 * aoGain);
  return min(albedo, vec3(.95)) * (bounce * .032 - ao);
}

vec3 glossy(vec3 P, vec3 V, vec3 N, vec4 surface, float noise) {
  // The opaque tile shader already includes the level's PMREM. Keep it on misses.
  float rough = surface.a;
  float nv = clamp(dot(N,V), 0., 1.);
  if (rough > .44 || nv < .015 || -P.z > 48.) return vec3(0.);
  vec3 R = reflect(-V, N);
  float reach = R.z > .001 ? min(25., (-P.z - clipRange.x) / R.z) : 25.;
  float start = .028 - P.z * .008;
  float prev = start;
  for (int i = 1; i <= 10; i++) {
    float t = start + (.055 - P.z * .008) * (exp2((float(i) + noise) * .8) - 1.);
    if(t > reach) break;
    vec3 S = P + R * t;
    vec2 uv = projectEye(S);
    if(outside(uv)) break;
    float gap = -S.z - depthAt(uv);
    if(gap >= 0.) {
      float lo = prev, hi = t;
      for(int k = 0; k < 4; k++) {
        float mid = .5 * (lo + hi);
        vec3 M = P + R * mid;
        if (-M.z > depthAt(projectEye(M))) hi = mid;
        else lo = mid;
      }
      S = P + R * hi;
      uv = projectEye(S);
      gap = -S.z - depthAt(uv);
      float confidence = 1. - smoothstep(.025, .12 + .045 * hi, abs(gap));
      confidence *= 1. - smoothstep(.38, .498, max(abs(uv.x-.5), abs(uv.y-.5)));
      confidence *= smoothstep(start, start*3., hi) * (1. - smoothstep(14.,25.,hi));
      float blur = clamp(rough * rough * hi / max(.1, -S.z) / pixel.y, .4, 9.);
      vec2 d = pixel * blur;
      vec3 reflected = texture2D(sceneColor, uv).rgb * .36
        + .16 * (texture2D(sceneColor, uv+d).rgb + texture2D(sceneColor, uv-d).rgb
          + texture2D(sceneColor, uv+vec2(d.x,-d.y)).rgb + texture2D(sceneColor, uv+vec2(-d.x,d.y)).rgb);
      float y = (eyeToWorld * vec4(S,1.)).y;
      float fog = 1. - exp(-pow(hi*fogDensity,2.));
      reflected = mix(min(reflected,vec3(3.)), mistColor, max(fog, haze(y, hi)));
      float fresnel = .043 + .957 * pow(1. - nv, 5.);
      return (reflected - surface.rgb) * fresnel * confidence * (1. - smoothstep(.12,.44,rough));
    }
    prev = t;
  }
  return vec3(0.);
}

vec3 scatter(vec3 P, vec3 world, float noise, vec3 color) {
  float dist = length(P);
  vec3 ray = world - eyeToWorld[3].xyz;
  float reach = min(dist, 64.);
  vec3 origin = (sunMatrix * eyeToWorld[3]).xyz;
  vec3 span = mat3(sunMatrix) * ray * (reach / dist);
  float sum = 0.;
  for (int i = 0; i < 8; i++) {
    float t = (float(i) + noise) * .125;
    vec3 q = origin + t * span;
    if(outside(q.xy) || q.z <= 0. || q.z >= 1.) continue;
    float z = unpackRGBAToDepth(texture2D(sunShadow, q.xy));
    sum += step(q.z - .00035, z) * exp(-t * reach * .025);
  }
  float forward = max(0., dot(ray / dist, lightDir));
  float shafts = shaftGain * sum * .125 * reach * (.0016 + .0035 * forward * forward);
  float mist = haze(world.y, dist) * .10 + .03 * (1. - exp(-dist * fogDensity * 2.));
  return (mistColor - color) * mist + lightColor * shafts;
}

void main() {
  vec2 uv = min((floor(gl_FragCoord.xy) * 2. + 1.5) * pixel, 1. - .5 * pixel);
  vec4 base = texture2D(sceneColor, uv);
  vec3 P = eyePoint(uv);
  vec3 world = (eyeToWorld * vec4(P,1.)).xyz;
  float noise = fract(52.9829189 * fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))) + frame*.618034);
  vec3 change = vec3(0.);
  if(-P.z < 85. && base.a < .99) {
    vec3 dx = axisDelta(P, uv, vec2(pixel.x,0.));
    vec3 dy = axisDelta(P, uv, vec2(0.,pixel.y));
    vec3 N = normalize(cross(dx,dy));
    vec3 V = normalize(-P);
    float fade = 1. - smoothstep(50.,85.,-P.z);
    change = diffuseLighting(P, N, V, base.rgb, uv, noise) * fade * (1. - .65 * underwater);
    change += glossy(P, V, N, base, noise) * (1. - underwater);
  }
  if(underwater < .99 && shaftGain > 0.) change += scatter(P, world, noise, base.rgb) * (1. - underwater);

  vec4 last = previousClip * vec4(world,1.);
  vec2 q = .5 + .5 * last.xy / max(last.w, .001);
  if(historyWeight > 0. && last.w > 0. && !outside(q)) {
    vec4 old = texture2D(history, q);
    float valid = 1. - smoothstep(.007, .027, abs(old.a - last.w) / max(.5, last.w));
    vec3 limit = .045 + .14 * min(vec3(1.),base.rgb);
    change = mix(change, clamp(old.rgb, change-limit, change+limit), valid * historyWeight);
  }
  gl_FragColor = vec4(change, -P.z);
}
`;

function buffer() {
  return new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false });
}

export class ScreenLighting extends Pass {
  private front = buffer();
  private back = buffer();
  private rig?: ShadowRig;
  private valid = false;
  private readonly params = {
    sceneColor: new THREE.Uniform<THREE.Texture | null>(null),
    sceneDepth: new THREE.Uniform<THREE.Texture | null>(null),
    history: new THREE.Uniform<THREE.Texture | null>(null),
    sunShadow: new THREE.Uniform<THREE.Texture | null>(null),
    sunMatrix: new THREE.Uniform(new THREE.Matrix4()),
    eyeToWorld: new THREE.Uniform(new THREE.Matrix4()),
    previousClip: new THREE.Uniform(new THREE.Matrix4()),
    pixel: new THREE.Uniform(new THREE.Vector2()),
    tanFov: new THREE.Uniform(new THREE.Vector2()),
    clipRange: new THREE.Uniform(new THREE.Vector2()),
    mistRange: new THREE.Uniform(new THREE.Vector2()),
    mistColor: new THREE.Uniform(new THREE.Color()),
    lightColor: new THREE.Uniform(new THREE.Color()),
    lightDir: new THREE.Uniform(new THREE.Vector3()),
    frame: new THREE.Uniform(0),
    aoGain: new THREE.Uniform(.9),
    fogDensity: new THREE.Uniform(0),
    mistGain: new THREE.Uniform(0),
    shaftGain: new THREE.Uniform(0),
    historyWeight: new THREE.Uniform(0),
    underwater: new THREE.Uniform(0)
  };
  readonly result = new THREE.Uniform(this.front.texture);

  constructor(private readonly eye: THREE.PerspectiveCamera) {
    super('ScreenLighting');
    this.needsDepthTexture = true;
    this.needsSwap = false;
    this.fullscreenMaterial = new THREE.ShaderMaterial({
      uniforms: this.params,
      depthTest: false, depthWrite: false,
      vertexShader: 'void main(){ gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: lightingShader
    });
  }

  configure({ envStyle: env, shadowRig }: BuiltLevel) {
    this.valid = false;
    this.rig = shadowRig;
    const u = this.params;
    u.fogDensity.value = env.fogDensity;
    u.mistGain.value = env.heightMistStrength ?? 0;
    u.mistRange.value.set(env.heightMistStartY ?? 45, env.heightMistEndY ?? 150);
    u.mistColor.value.setHex(env.heightMistColor ?? env.fogColor);
    if (shadowRig) {
      u.lightDir.value.copy(shadowRig.offset).normalize();
      u.lightColor.value.copy(shadowRig.light.color);
    }
  }

  update(underwater: number, ao: number) {
    if (Math.abs(underwater - this.params.underwater.value) > .05) this.valid = false;
    this.params.underwater.value = underwater;
    this.params.aoGain.value = ao;
  }

  setDepthTexture(texture: THREE.Texture | null) {
    this.params.sceneDepth.value = texture;
  }

  setSize(w: number, h: number) {
    this.params.pixel.value.set(1 / w, 1 / h);
    this.front.setSize(Math.ceil(w / 2), Math.ceil(h / 2));
    this.back.setSize(this.front.width, this.front.height);
    this.valid = false;
  }

  render(renderer: THREE.WebGLRenderer, input: THREE.WebGLRenderTarget) {
    const u = this.params;
    const eye = this.eye;
    const shadow = this.rig?.light.shadow;
    u.sunShadow.value = shadow?.map?.texture ?? null;
    u.shaftGain.value = shadow?.map ? .54 + .42 * u.mistGain.value : 0;
    if (shadow) u.sunMatrix.value.copy(shadow.matrix);
    u.sceneColor.value = input.texture;
    u.eyeToWorld.value.copy(eye.matrixWorld);
    u.tanFov.value.set(eye.projectionMatrixInverse.elements[0], eye.projectionMatrixInverse.elements[5]);
    u.clipRange.value.set(eye.near, eye.far);
    u.frame.value = (u.frame.value + 1) % 256;
    u.historyWeight.value = this.valid ? .83 : 0;
    u.history.value = this.back.texture;
    renderer.setRenderTarget(this.front);
    renderer.render(this.scene, this.camera);
    u.previousClip.value.multiplyMatrices(eye.projectionMatrix, eye.matrixWorldInverse);
    this.result.value = this.front.texture;
    [this.front, this.back] = [this.back, this.front];
    this.valid = true;
  }
}
