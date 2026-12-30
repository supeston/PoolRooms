import * as THREE from 'three';
import {
  ColliderBox,
  ColliderCylinder,
  ColliderRing,
  LadderZone,
  PlayerMotionState,
  PlayerStateSnapshot,
  WATER_LEVEL,
  WaterCurrentZone,
  ZoneDefinition
} from './types';
import { WavePhysicsSample } from './waterShader';

export interface PlayerControllerCallbacks {
  onRipple?: (x: number, z: number, strength: number, radius?: number) => void;
  onFootstep?: (speed: number, isWet: boolean, stepSide: number) => void;
  onWadeStep?: (speed: number, depth: number, stepSide: number) => void;
  onSwimStroke?: (speed: number, underwater: boolean) => void;
  onWaterSplash?: (intensity: number) => void;
  onSubmerge?: (speed: number) => void;
  onEmerge?: () => void;
  onLadderStep?: (isWet: boolean, material: 'chrome' | 'steel', isFootStep: boolean) => void;
  onMantle?: (fromWater: boolean) => void;
  onFlashlightToggle?: (on: boolean) => void;
  onPointerLockChange?: (locked: boolean) => void;
}

const PLAYER_RADIUS = 0.36;
const PLAYER_HEIGHT = 1.72;
const EYE_HEIGHT = 1.54;
const STEP_HEIGHT = 0.38;
const MAX_MANTLE_HEIGHT = 1.56;
const GRAVITY = 16.0;
const RUNG_SPACING = 0.32;

function normalizeAngleDiff(a: number, b: number): number {
  let d = (a - b) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

// Exact critically damped response, including the initial velocity of a footfall or impact.
class CameraSpring {
  value = 0;
  velocity = 0;

  advance(target: number, omega: number, dt: number): number {
    const displacement = this.value - target;
    const initial = this.velocity + omega * displacement;
    const decay = Math.exp(-omega * dt);
    this.velocity = (this.velocity - omega * initial * dt) * decay;
    this.value = target + (displacement + initial * dt) * decay;
    return this.value;
  }
}

export class BodycamPlayerController {
  readonly camera: THREE.PerspectiveCamera;
  readonly flashlight: THREE.SpotLight;
  readonly flashlightTarget: THREE.Object3D;

  readonly position = new THREE.Vector3();
  readonly velocity = new THREE.Vector3();

  private colliders: ColliderBox[];
  private cylinders: ColliderCylinder[];
  private rings: ColliderRing[] = [];
  private ladders: LadderZone[];
  private currents: WaterCurrentZone[];
  private zones: ZoneDefinition[];
  private readonly callbacks: PlayerControllerCallbacks;
  private readonly domElement: HTMLElement;

  private readonly keys = new Set<string>();
  private isLocked = false;
  private isPlaying = false;
  private isDragLooking = false;
  private yaw = 0;
  private pitch = -0.04;

  private smoothedYawVel = 0;
  private smoothedPitchVel = 0;
  private readonly head = {
    lift: new CameraSpring(), sway: new CameraSpring(), pitch: new CameraSpring(),
    roll: new CameraSpring(), stair: new CameraSpring(), impact: new CameraSpring()
  };
  private submergedTime = 0;
  private deepestEye = 0;
  private wetLensElapsed = 0;
  private wetPeak = 0;
  private stairBlend = 0;
  private lastStepAge = Infinity;
  private bobPhase = 0;
  private stepAccum = 0;
  private stepParity = 1;
  private swimStrokeAccum = 0;
  private swimPulse = 0;
  private strokeSide = 1;

  private ladderRungAccum = 0;
  private ladderCyclePhase = 0;
  private ladderStepCount = 0;
  private ladderMountElapsed = 0;
  private ladderDismountCooldown = 0;
  private ladderCamOffsetX = 0;
  private ladderCamOffsetY = 0;
  private ladderCamRoll = 0;
  private ladderCamPitch = 0;

  private mantling = false;
  private mantleElapsed = 0;
  private mantleDuration = 0.48;
  private mantleFromLadder = false;
  private readonly mantleStart = new THREE.Vector3();
  private readonly mantleEnd = new THREE.Vector3();

  private activeLadder: LadderZone | null = null;
  private nearLadder = false;

  private grounded = false;
  private wasInWater = false;
  private wetLensIntensity = 0;
  private motionState: PlayerMotionState = 'dry';
  private isUnderwater = false;
  private waterDepthAtFeet = 0;

  private flashlightOn = false;
  private flashlightBlend = 0;

  private readonly forwardVec = new THREE.Vector3();
  private readonly rightVec = new THREE.Vector3();
  private readonly moveDir = new THREE.Vector3();
  private readonly flashlightLagPos = new THREE.Vector3();
  private readonly flashlightLagDir = new THREE.Vector3(0, 0, -1);
  private readonly desiredLookDir = new THREE.Vector3();
  private readonly flTargetScratch = new THREE.Vector3();

  private readonly boundKeyDown: (e: KeyboardEvent) => void;
  private readonly boundKeyUp: (e: KeyboardEvent) => void;
  private readonly boundMouseMove: (e: MouseEvent) => void;
  private readonly boundMouseDown: (e: MouseEvent) => void;
  private readonly boundMouseUp: () => void;
  private readonly boundPointerLockChange: () => void;

  constructor(
    camera: THREE.PerspectiveCamera,
    scene: THREE.Scene,
    domElement: HTMLElement,
    spawnPosition: THREE.Vector3,
    colliders: ColliderBox[],
    cylinders: ColliderCylinder[],
    ladders: LadderZone[],
    currents: WaterCurrentZone[],
    zones: ZoneDefinition[],
    callbacks: PlayerControllerCallbacks = {},
    rings: ColliderRing[] = []
  ) {
    this.camera = camera;
    this.domElement = domElement;
    this.colliders = colliders;
    this.cylinders = cylinders;
    this.rings = rings;
    this.ladders = ladders;
    this.currents = currents;
    this.zones = zones;
    this.callbacks = callbacks;

    this.position.copy(spawnPosition);
    this.position.y += 0.04;
    this.camera.position.set(this.position.x, this.position.y + EYE_HEIGHT, this.position.z);
    this.camera.rotation.order = 'YXZ';

    this.flashlight = new THREE.SpotLight(0xe6f6f9, 0.0, 44, Math.PI * 0.25, 0.74, 1.45);
    this.flashlight.visible = true;
    this.flashlight.castShadow = true;
    this.flashlight.shadow.mapSize.set(1024, 1024);
    this.flashlight.shadow.bias = -0.00045;
    this.flashlight.shadow.normalBias = 0.03;
    this.flashlight.shadow.camera.near = 0.16;
    this.flashlight.shadow.camera.far = 44;

    this.flashlightTarget = new THREE.Object3D();
    scene.add(this.flashlight, this.flashlightTarget);
    this.flashlight.target = this.flashlightTarget;
    this.flashlightLagPos.copy(this.camera.position);

    this.boundKeyDown = this.handleKeyDown.bind(this);
    this.boundKeyUp = this.handleKeyUp.bind(this);
    this.boundMouseMove = this.handleMouseMove.bind(this);
    this.boundMouseDown = this.handleMouseDown.bind(this);
    this.boundMouseUp = this.handleMouseUp.bind(this);
    this.boundPointerLockChange = this.handlePointerLockChange.bind(this);

    window.addEventListener('keydown', this.boundKeyDown);
    window.addEventListener('keyup', this.boundKeyUp);
    window.addEventListener('mousemove', this.boundMouseMove);
    this.domElement.addEventListener('mousedown', this.boundMouseDown);
    window.addEventListener('mouseup', this.boundMouseUp);
    document.addEventListener('pointerlockchange', this.boundPointerLockChange);
  }

  loadLevel(
    colliders: ColliderBox[],
    cylinders: ColliderCylinder[],
    ladders: LadderZone[],
    currents: WaterCurrentZone[],
    zones: ZoneDefinition[],
    spawnPosition: THREE.Vector3,
    spawnYaw: number,
    defaultFlashlightOn: boolean,
    rings: ColliderRing[] = []
  ): void {
    this.colliders = colliders;
    this.cylinders = cylinders;
    this.rings = rings;
    this.ladders = ladders;
    this.currents = currents;
    this.zones = zones;
    this.position.copy(spawnPosition);
    this.position.y += 0.04;
    this.velocity.set(0, 0, 0);
    this.yaw = spawnYaw;
    this.pitch = -0.04;
    this.mantling = false;
    this.activeLadder = null;
    this.nearLadder = false;
    this.ladderMountElapsed = 0;
    this.ladderDismountCooldown = 0;
    this.ladderCamOffsetX = 0;
    this.ladderCamOffsetY = 0;
    this.ladderCamRoll = 0;
    this.ladderCamPitch = 0;
    for (const spring of Object.values(this.head)) spring.value = spring.velocity = 0;
    this.smoothedYawVel = this.smoothedPitchVel = this.bobPhase = 0;
    this.stairBlend = 0;
    this.lastStepAge = Infinity;
    this.ladderCyclePhase = this.ladderStepCount = this.swimPulse = 0;
    this.submergedTime = this.deepestEye = this.wetPeak = this.wetLensElapsed = 0;
    this.grounded = false;
    this.wasInWater = false;
    this.wetLensIntensity = 0;
    this.stepAccum = 0;
    this.stepParity = 1;
    this.swimStrokeAccum = 0;
    this.strokeSide = 1;
    this.isUnderwater = false;
    this.flashlightOn = defaultFlashlightOn;
    this.flashlightBlend = defaultFlashlightOn ? 1 : 0;
    this.camera.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
    this.camera.position.set(spawnPosition.x, spawnPosition.y + EYE_HEIGHT, spawnPosition.z);
    this.flashlightLagPos.copy(this.camera.position);
    this.camera.getWorldDirection(this.flashlightLagDir);
  }

  setPlayingState(playing: boolean): void {
    if (this.isPlaying === playing) return;
    this.isPlaying = playing;
    if (!playing) {
      this.keys.clear();
      this.isDragLooking = false;
    }
    this.callbacks.onPointerLockChange?.(this.isPlaying);
  }

  enterAndLock(): void {
    this.setPlayingState(true);
    if (
      document.pointerLockElement !== this.domElement &&
      typeof this.domElement.requestPointerLock === 'function'
    ) {
      try {
        const result = this.domElement.requestPointerLock() as unknown as Promise<void> | undefined;
        if (result && typeof result.catch === 'function') {
          result.catch(() => {});
        }
      } catch {}
    }
  }

  get playing(): boolean {
    return this.isPlaying;
  }

  get locked(): boolean {
    return this.isLocked;
  }

  getFlashlightNormalizedIntensity(): number {
    return this.flashlightBlend;
  }

  private handlePointerLockChange(): void {
    const nowLocked = document.pointerLockElement === this.domElement;
    const wasLocked = this.isLocked;
    this.isLocked = nowLocked;
    if (nowLocked) {
      this.setPlayingState(true);
    } else if (wasLocked) {
      this.setPlayingState(false);
    }
  }

  private handleMouseDown(e: MouseEvent): void {
    if (e.button === 0 && this.isPlaying && !this.isLocked) {
      this.isDragLooking = true;
    }
  }

  private handleMouseUp(): void {
    this.isDragLooking = false;
  }

  private handleKeyDown(e: KeyboardEvent): void {
    const code = e.code;
    if (
      code === 'Space' ||
      code === 'ArrowUp' ||
      code === 'ArrowDown' ||
      code === 'ArrowLeft' ||
      code === 'ArrowRight'
    ) {
      if (this.isPlaying) e.preventDefault();
    }
    this.keys.add(code);

    if (code === 'KeyF' && this.isPlaying && !e.repeat) {
      this.flashlightOn = !this.flashlightOn;
      this.callbacks.onFlashlightToggle?.(this.flashlightOn);
    }
  }

  private handleKeyUp(e: KeyboardEvent): void {
    this.keys.delete(e.code);
  }

  private handleMouseMove(e: MouseEvent): void {
    if (!this.isLocked && !this.isDragLooking) return;
    const sensitivity = 0.00205;
    const dx = Math.max(-120, Math.min(120, e.movementX));
    const dy = Math.max(-120, Math.min(120, e.movementY));

    this.yaw -= dx * sensitivity;
    this.pitch = Math.max(-1.46, Math.min(1.46, this.pitch - dy * sensitivity));
    this.smoothedYawVel = THREE.MathUtils.clamp(
      this.smoothedYawVel + dx * 0.00125,
      -0.085,
      0.085
    );
    this.smoothedPitchVel = THREE.MathUtils.clamp(
      this.smoothedPitchVel + dy * 0.00055,
      -0.04,
      0.04
    );
  }

  private overlapsBox(x: number, feetY: number, z: number): ColliderBox | null {
    const minX = x - PLAYER_RADIUS;
    const maxX = x + PLAYER_RADIUS;
    const minY = feetY + 0.02;
    const maxY = feetY + PLAYER_HEIGHT;
    const minZ = z - PLAYER_RADIUS;
    const maxZ = z + PLAYER_RADIUS;

    for (let i = 0; i < this.colliders.length; i++) {
      const b = this.colliders[i];
      if (
        maxX > b.minX &&
        minX < b.maxX &&
        maxY > b.minY &&
        minY < b.maxY &&
        maxZ > b.minZ &&
        minZ < b.maxZ
      ) {
        return b;
      }
    }
    return null;
  }

  private isAngleInRing(ang: number, r: ColliderRing, padAng = 0): boolean {
    const start = r.startAngle ?? 0;
    const end = r.endAngle ?? Math.PI * 2;
    const span = end - start;
    if (Math.abs(span) >= Math.PI * 2 - 0.002) return true;
    const sMin = Math.min(start, end) - padAng;
    const sSpan = Math.abs(span) + padAng * 2;
    let rel = (ang - sMin) % (Math.PI * 2);
    if (rel < 0) rel += Math.PI * 2;
    return rel <= sSpan;
  }

  private resolveRings(): void {
    const feetY = this.position.y + 0.02;
    const headY = this.position.y + PLAYER_HEIGHT;

    for (let i = 0; i < this.rings.length; i++) {
      const r = this.rings[i];
      if (headY <= r.minY || feetY >= r.maxY) continue;

      const dx = this.position.x - r.cx;
      const dz = this.position.z - r.cz;
      const dist = Math.hypot(dx, dz);
      if (dist + PLAYER_RADIUS <= r.rInner || dist - PLAYER_RADIUS >= r.rOuter) continue;

      const ang = Math.atan2(dz, dx);
      const padAng = PLAYER_RADIUS / Math.max(1.0, dist);
      if (!this.isAngleInRing(ang, r, padAng)) continue;

      const stepDelta = r.maxY - this.position.y;
      if (
        stepDelta > 0 &&
        stepDelta <= STEP_HEIGHT &&
        !this.overlapsBox(this.position.x, r.maxY + 0.005, this.position.z)
      ) {
        this.position.y = r.maxY;
        continue;
      }

      const midR = (r.rInner + r.rOuter) * 0.5;
      const nx = dist > 1e-5 ? dx / dist : 1;
      const nz = dist > 1e-5 ? dz / dist : 0;
      if (r.rInner > 0.01 && dist < midR) {
        this.position.x = r.cx + nx * (r.rInner - PLAYER_RADIUS);
        this.position.z = r.cz + nz * (r.rInner - PLAYER_RADIUS);
      } else {
        this.position.x = r.cx + nx * (r.rOuter + PLAYER_RADIUS);
        this.position.z = r.cz + nz * (r.rOuter + PLAYER_RADIUS);
      }
    }
  }

  private resolveCylinders(): void {
    const feetY = this.position.y + 0.04;
    const headY = this.position.y + PLAYER_HEIGHT;

    for (let i = 0; i < this.cylinders.length; i++) {
      const c = this.cylinders[i];
      if (headY <= c.minY || feetY >= c.maxY) continue;

      const dx = this.position.x - c.cx;
      const dz = this.position.z - c.cz;
      const dist = Math.hypot(dx, dz);

      if (!c.inverted) {
        const minDist = c.radius + PLAYER_RADIUS;
        if (dist < minDist) {
          const nx = dist > 1e-5 ? dx / dist : 1;
          const nz = dist > 1e-5 ? dz / dist : 0;
          this.position.x = c.cx + nx * minDist;
          this.position.z = c.cz + nz * minDist;
        }
      } else {
        const rIn = c.radius;
        const rOut = c.radius + (c.thickness ?? 1.0);
        const ang = Math.atan2(dz, dx);

        if (c.openings) {
          let inOpening = false;
          for (let k = 0; k < c.openings.length; k++) {
            const op = c.openings[k];
            if (
              feetY >= op.minY - 0.15 &&
              headY <= op.maxY + 0.15 &&
              Math.abs(normalizeAngleDiff(ang, op.angle)) <= op.halfArc
            ) {
              inOpening = true;
              break;
            }
          }
          if (inOpening) continue;
        }

        const midShell = (rIn + rOut) * 0.5;
        if (dist < midShell && dist > rIn - PLAYER_RADIUS) {
          const nx = dist > 1e-5 ? dx / dist : 1;
          const nz = dist > 1e-5 ? dz / dist : 0;
          this.position.x = c.cx + nx * (rIn - PLAYER_RADIUS);
          this.position.z = c.cz + nz * (rIn - PLAYER_RADIUS);
        } else if (dist >= midShell && dist < rOut + PLAYER_RADIUS) {
          const nx = dist > 1e-5 ? dx / dist : 1;
          const nz = dist > 1e-5 ? dz / dist : 0;
          this.position.x = c.cx + nx * (rOut + PLAYER_RADIUS);
          this.position.z = c.cz + nz * (rOut + PLAYER_RADIUS);
        }
      }
    }
  }

  private findNearbyLadder(): LadderZone | null {
    let best: LadderZone | null = null;
    let bestDist = 1.18;
    for (let i = 0; i < this.ladders.length; i++) {
      const l = this.ladders[i];
      if (this.position.y + PLAYER_HEIGHT < l.minY - 0.45 || this.position.y > l.maxY + 0.42) continue;
      const d = Math.hypot(this.position.x - l.x, this.position.z - l.z);
      if (d < bestDist) {
        bestDist = d;
        best = l;
      }
    }
    return best;
  }

  private tryStartMantle(): boolean {
    const probeDist = PLAYER_RADIUS + 0.46;
    const probeX = this.position.x + this.forwardVec.x * probeDist;
    const probeZ = this.position.z + this.forwardVec.z * probeDist;

    let bestLedge: ColliderBox | null = null;
    let bestTop = -Infinity;

    for (let i = 0; i < this.colliders.length; i++) {
      const b = this.colliders[i];
      if (b.climbable === false) continue;
      if (probeX < b.minX - 0.16 || probeX > b.maxX + 0.16) continue;
      if (probeZ < b.minZ - 0.16 || probeZ > b.maxZ + 0.16) continue;

      const rise = b.maxY - this.position.y;
      if (rise >= STEP_HEIGHT * 0.82 && rise <= MAX_MANTLE_HEIGHT) {
        if (b.maxY > bestTop) {
          bestTop = b.maxY;
          bestLedge = b;
        }
      }
    }

    if (!bestLedge) {
      let bestRing: ColliderRing | null = null;
      let bestRingTop = -Infinity;
      for (let i = 0; i < this.rings.length; i++) {
        const r = this.rings[i];
        if (r.climbable === false) continue;
        const dx = probeX - r.cx;
        const dz = probeZ - r.cz;
        const dist = Math.hypot(dx, dz);
        if (dist < r.rInner - 0.16 || dist > r.rOuter + 0.16) continue;
        if (!this.isAngleInRing(Math.atan2(dz, dx), r, 0.04)) continue;
        const rise = r.maxY - this.position.y;
        if (rise >= STEP_HEIGHT * 0.82 && rise <= MAX_MANTLE_HEIGHT && r.maxY > bestRingTop) {
          bestRingTop = r.maxY;
          bestRing = r;
        }
      }
      if (!bestRing) return false;
      const landX = this.position.x + this.forwardVec.x * 0.72;
      const landZ = this.position.z + this.forwardVec.z * 0.72;
      const landY = bestRing.maxY + 0.01;
      if (this.overlapsBox(landX, landY, landZ)) return false;
      const fromWater = this.waterDepthAtFeet > 0.25;
      this.mantling = true;
      this.mantleFromLadder = false;
      this.mantleDuration = fromWater ? 0.52 : 0.44;
      this.mantleElapsed = 0;
      this.mantleStart.copy(this.position);
      this.mantleEnd.set(landX, landY, landZ);
      this.velocity.set(0, 0, 0);
      this.callbacks.onMantle?.(fromWater);
      return true;
    }

    const landX = THREE.MathUtils.clamp(
      this.position.x + this.forwardVec.x * 0.68,
      bestLedge.minX + PLAYER_RADIUS * 0.55,
      bestLedge.maxX - PLAYER_RADIUS * 0.55
    );
    const landZ = THREE.MathUtils.clamp(
      this.position.z + this.forwardVec.z * 0.68,
      bestLedge.minZ + PLAYER_RADIUS * 0.55,
      bestLedge.maxZ - PLAYER_RADIUS * 0.55
    );
    const landY = bestLedge.maxY + 0.01;

    if (this.overlapsBox(landX, landY, landZ)) return false;

    const fromWater = this.waterDepthAtFeet > 0.25;
    this.mantling = true;
    this.mantleFromLadder = false;
    this.mantleDuration = fromWater ? 0.52 : 0.44;
    this.mantleElapsed = 0;
    this.mantleStart.copy(this.position);
    this.mantleEnd.set(landX, landY, landZ);
    this.velocity.set(0, 0, 0);
    this.callbacks.onMantle?.(fromWater);
    return true;
  }

  private moveHorizontal(dx: number, dz: number): void {
    const prevY = this.position.y;

    if (Math.abs(dx) > 1e-6) {
      const nextX = this.position.x + dx;
      const hit = this.overlapsBox(nextX, this.position.y, this.position.z);
      if (!hit) {
        this.position.x = nextX;
      } else {
        const stepDelta = hit.maxY - this.position.y;
        if (
          stepDelta > 0 &&
          stepDelta <= STEP_HEIGHT &&
          !this.overlapsBox(nextX, hit.maxY + 0.005, this.position.z)
        ) {
          this.position.x = nextX;
          this.position.y = hit.maxY;
        } else {
          this.velocity.x = 0;
        }
      }
    }

    if (Math.abs(dz) > 1e-6) {
      const nextZ = this.position.z + dz;
      const hit = this.overlapsBox(this.position.x, this.position.y, nextZ);
      if (!hit) {
        this.position.z = nextZ;
      } else {
        const stepDelta = hit.maxY - this.position.y;
        if (
          stepDelta > 0 &&
          stepDelta <= STEP_HEIGHT &&
          !this.overlapsBox(this.position.x, hit.maxY + 0.005, nextZ)
        ) {
          this.position.z = nextZ;
          this.position.y = hit.maxY;
        } else {
          this.velocity.z = 0;
        }
      }
    }

    this.resolveCylinders();
    this.resolveRings();

    const stepped = this.position.y - prevY;
    if (stepped > 0.005) {
      this.head.stair.value = Math.max(-.48, this.head.stair.value - stepped);
    }
  }

  private moveVertical(dy: number, followGround = false): void {
    const nextY = this.position.y + dy;
    const minX = this.position.x - PLAYER_RADIUS;
    const maxX = this.position.x + PLAYER_RADIUS;
    const minZ = this.position.z - PLAYER_RADIUS;
    const maxZ = this.position.z + PLAYER_RADIUS;

    this.grounded = false;

    if (dy <= 0) {
      // Keep contact on descending steps without treating a ledge as a landing.
      const floorLimit = followGround ? Math.min(nextY, this.position.y - STEP_HEIGHT) : nextY;
      let bestFloor = -Infinity;
      for (let i = 0; i < this.colliders.length; i++) {
        const b = this.colliders[i];
        if (maxX > b.minX && minX < b.maxX && maxZ > b.minZ && minZ < b.maxZ) {
          if (b.maxY <= this.position.y + 0.09 && b.maxY >= floorLimit - 0.001) {
            if (b.maxY > bestFloor) bestFloor = b.maxY;
          }
        }
      }
      for (let i = 0; i < this.rings.length; i++) {
        const r = this.rings[i];
        const dx = this.position.x - r.cx;
        const dz = this.position.z - r.cz;
        const dist = Math.hypot(dx, dz);
        if (dist + PLAYER_RADIUS * 0.85 >= r.rInner && dist - PLAYER_RADIUS * 0.85 <= r.rOuter) {
          if (this.isAngleInRing(Math.atan2(dz, dx), r, PLAYER_RADIUS / Math.max(1.0, dist))) {
            if (r.maxY <= this.position.y + 0.09 && r.maxY >= floorLimit - 0.001) {
              if (r.maxY > bestFloor) bestFloor = r.maxY;
            }
          }
        }
      }
      if (bestFloor > -Infinity) {
        if (this.velocity.y < -1.8) {
          const force = Math.min(1, (-this.velocity.y - 1.8) / 5.5);
          const wet = this.waterDepthAtFeet > .06;
          this.head.impact.velocity -= force * (wet ? .94 : 3.35);
          this.head.pitch.velocity -= force * (wet ? .12 : .48);
          this.head.roll.velocity += this.stepParity * force * (wet ? .035 : .16);
        }
        const correction = bestFloor - this.position.y;
        if (correction > .005 || (followGround && correction < -.005)) this.head.stair.value -= correction;
        this.position.y = bestFloor;
        this.velocity.y = 0;
        this.grounded = true;
      } else {
        this.position.y = nextY;
      }
    } else {
      let lowestCeiling = Infinity;
      const headNow = this.position.y + PLAYER_HEIGHT;
      const headNext = nextY + PLAYER_HEIGHT;
      for (let i = 0; i < this.colliders.length; i++) {
        const b = this.colliders[i];
        if (maxX > b.minX && minX < b.maxX && maxZ > b.minZ && minZ < b.maxZ) {
          if (b.minY >= headNow - 0.08 && b.minY <= headNext + 0.001) {
            if (b.minY < lowestCeiling) lowestCeiling = b.minY;
          }
        }
      }
      for (let i = 0; i < this.rings.length; i++) {
        const r = this.rings[i];
        const dx = this.position.x - r.cx;
        const dz = this.position.z - r.cz;
        const dist = Math.hypot(dx, dz);
        if (dist + PLAYER_RADIUS * 0.85 >= r.rInner && dist - PLAYER_RADIUS * 0.85 <= r.rOuter) {
          if (this.isAngleInRing(Math.atan2(dz, dx), r, PLAYER_RADIUS / Math.max(1.0, dist))) {
            if (r.minY >= headNow - 0.08 && r.minY <= headNext + 0.001) {
              if (r.minY < lowestCeiling) lowestCeiling = r.minY;
            }
          }
        }
      }
      if (lowestCeiling < Infinity) {
        this.position.y = lowestCeiling - PLAYER_HEIGHT;
        this.velocity.y = 0;
      } else {
        this.position.y = nextY;
      }
    }
  }

  private getFloorBeneath(): number {
    const minX = this.position.x - PLAYER_RADIUS * 0.85;
    const maxX = this.position.x + PLAYER_RADIUS * 0.85;
    const minZ = this.position.z - PLAYER_RADIUS * 0.85;
    const maxZ = this.position.z + PLAYER_RADIUS * 0.85;
    let best = -48;
    for (let i = 0; i < this.colliders.length; i++) {
      const b = this.colliders[i];
      if (maxX > b.minX && minX < b.maxX && maxZ > b.minZ && minZ < b.maxZ) {
        if (b.maxY <= this.position.y + 0.25 && b.maxY > best) {
          best = b.maxY;
        }
      }
    }
    for (let i = 0; i < this.rings.length; i++) {
      const r = this.rings[i];
      const dx = this.position.x - r.cx;
      const dz = this.position.z - r.cz;
      const dist = Math.hypot(dx, dz);
      if (dist + PLAYER_RADIUS * 0.8 >= r.rInner && dist - PLAYER_RADIUS * 0.8 <= r.rOuter) {
        if (this.isAngleInRing(Math.atan2(dz, dx), r, PLAYER_RADIUS / Math.max(1.0, dist))) {
          if (r.maxY <= this.position.y + 0.25 && r.maxY > best) {
            best = r.maxY;
          }
        }
      }
    }
    return best;
  }

  private getLocalCurrent(x: number, z: number): { vx: number; vz: number } {
    let vx = 0;
    let vz = 0;
    for (let i = 0; i < this.currents.length; i++) {
      const c = this.currents[i];
      if (x >= c.minX && x <= c.maxX && z >= c.minZ && z <= c.maxZ) {
        vx += c.vx;
        vz += c.vz;
      }
    }
    return { vx, vz };
  }

  update(
    dt: number,
    elapsedTime: number,
    sampleWavePhysics: (x: number, z: number, t: number, feetY: number) => WavePhysicsSample,
    levelBaseLuminance = 0.35
  ): PlayerStateSnapshot {
    const clampedDt = Math.min(dt, 0.05);
    if (this.ladderDismountCooldown > 0) {
      this.ladderDismountCooldown = Math.max(0, this.ladderDismountCooldown - clampedDt);
    }

    const forwardInput =
      (this.keys.has('KeyW') || this.keys.has('ArrowUp') ? 1 : 0) -
      (this.keys.has('KeyS') || this.keys.has('ArrowDown') ? 1 : 0);
    const strafeInput =
      (this.keys.has('KeyD') || this.keys.has('ArrowRight') ? 1 : 0) -
      (this.keys.has('KeyA') || this.keys.has('ArrowLeft') ? 1 : 0);
    const sprint = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
    const ascend = this.keys.has('Space');
    const dive =
      this.keys.has('KeyC') || this.keys.has('ControlLeft') || this.keys.has('ControlRight');

    this.forwardVec.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    this.rightVec.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw));

    this.moveDir.set(0, 0, 0);
    if (this.isPlaying) {
      this.moveDir
        .addScaledVector(this.forwardVec, forwardInput)
        .addScaledVector(this.rightVec, strafeInput);
      if (this.moveDir.lengthSq() > 0.001) {
        this.moveDir.normalize();
      }
    }

    const wavePhys = sampleWavePhysics(this.position.x, this.position.z, elapsedTime, this.position.y);
    const localWaterY = wavePhys.height;
    const localCurr = this.getLocalCurrent(this.position.x, this.position.z);

    const floorY = this.getFloorBeneath();
    const waterColumnDepth = localWaterY - floorY;
    this.waterDepthAtFeet = Math.max(0, localWaterY - this.position.y);
    const eyeWorldY = this.position.y + EYE_HEIGHT;
    const eyeDepth = localWaterY - eyeWorldY;
    const previousVx = this.velocity.x, previousVz = this.velocity.z;
    const previousY = this.position.y;
    const onFoot = this.grounded && !this.activeLadder && !this.mantling;

    const nearbyLadder = this.findNearbyLadder();
    this.nearLadder = nearbyLadder !== null;

    if (
      !this.activeLadder &&
      !this.mantling &&
      this.ladderDismountCooldown <= 0 &&
      nearbyLadder &&
      this.isPlaying
    ) {
      const facingLadder =
        this.forwardVec.x * -nearbyLadder.normalX + this.forwardVec.z * -nearbyLadder.normalZ;
      const wantsClimbUp = (forwardInput > 0 && facingLadder > 0.20) || (ascend && facingLadder > -0.15);
      const wantsClimbDown =
        (forwardInput < 0 || dive) &&
        this.position.y > nearbyLadder.maxY - 0.85 &&
        Math.hypot(this.position.x - nearbyLadder.x, this.position.z - nearbyLadder.z) < 1.1;

      if (wantsClimbUp || wantsClimbDown) {
        this.activeLadder = nearbyLadder;
        this.ladderMountElapsed = 0;
        this.ladderRungAccum = 0;
        this.velocity.set(0, 0, 0);
        this.grounded = false;
        const wet = this.position.y < WATER_LEVEL + 1.8;
        this.callbacks.onLadderStep?.(wet, nearbyLadder.material ?? 'chrome', false);
      }
    }

    const inDeepWater = this.waterDepthAtFeet > 0.88 && waterColumnDepth > 1.02;
    const isSwimming = !this.activeLadder && (inDeepWater || this.isUnderwater);
    const isWading = !this.activeLadder && !isSwimming && this.waterDepthAtFeet > 0.06;

    const nowInWater = this.waterDepthAtFeet > 0.14;
    if (nowInWater && !this.wasInWater && this.velocity.y < -0.55) {
      const impact = THREE.MathUtils.clamp(Math.abs(this.velocity.y) / 6.0, 0.35, 1.0);
      this.callbacks.onWaterSplash?.(impact);
      this.callbacks.onRipple?.(this.position.x, this.position.z, 0.95 + impact * 0.55, 0.58);
      this.head.impact.velocity -= impact * 1.26;
      this.head.pitch.velocity -= impact * .15;
      if (impact > .5 && !this.isUnderwater && this.wetLensIntensity < impact * .33) {
        this.wetPeak = impact * .33;
        this.wetLensElapsed = 0;
      }
    }
    this.wasInWater = nowInWater;

    let mantlePitchOffset = 0;
    let mantleRollOffset = 0;
    let targetLadderX = 0;
    let targetLadderY = 0;
    let targetLadderRoll = 0;
    let targetLadderPitch = 0;

    if (this.activeLadder) {
      this.motionState = 'climbing';
      const lad = this.activeLadder;
      this.grounded = false;
      this.ladderMountElapsed += clampedDt;

      const mountEase = Math.min(1, this.ladderMountElapsed / 0.28);
      const alignRate = THREE.MathUtils.lerp(7.0, 11.5, mountEase);
      const align = 1 - Math.exp(-alignRate * clampedDt);
      this.position.x = THREE.MathUtils.lerp(this.position.x, lad.x, align);
      this.position.z = THREE.MathUtils.lerp(this.position.z, lad.z, align);

      const climbDir = (forwardInput > 0 || ascend ? 1 : 0) - (forwardInput < 0 || dive ? 1 : 0);
      const baseSpeed = sprint ? 1.56 : 1.18;
      const pullCurve = 0.78 + 0.44 * Math.pow(Math.sin(this.ladderCyclePhase), 2);
      const climbSpeed = baseSpeed * pullCurve * climbDir * THREE.MathUtils.smoothstep(mountEase, 0, 1);

      this.position.y += climbSpeed * clampedDt;
      this.velocity.set(0, climbSpeed, 0);

      if (Math.abs(climbDir) > 0) {
        const distStep = Math.abs(climbSpeed) * clampedDt;
        this.ladderRungAccum += distStep;
        this.ladderCyclePhase += (distStep / RUNG_SPACING) * Math.PI;

        const swayWave = Math.sin(this.ladderCyclePhase * 0.5);
        const pullWave = Math.sin(this.ladderCyclePhase);
        targetLadderX = swayWave * 0.036;
        targetLadderY = pullWave * 0.028;
        targetLadderRoll = -swayWave * 0.022;
        targetLadderPitch = Math.cos(this.ladderCyclePhase) * 0.016 * climbDir;

        if (this.ladderRungAccum >= RUNG_SPACING) {
          this.ladderRungAccum -= RUNG_SPACING;
          this.ladderStepCount++;
          const isWet = this.position.y < WATER_LEVEL + 2.2;
          const isFootStep = this.ladderStepCount % 2 === 1;
          this.callbacks.onLadderStep?.(isWet, lad.material ?? 'chrome', isFootStep);
          if (this.waterDepthAtFeet > 0.05 && this.waterDepthAtFeet < 1.8) {
            this.callbacks.onRipple?.(this.position.x, this.position.z, 0.36, 0.38);
          }
        }
      } else {
        targetLadderPitch = -0.015 * Math.sin(this.ladderMountElapsed * 1.6);
      }

      if (this.position.y >= lad.maxY - 0.16 && climbDir >= 0) {
        this.activeLadder = null;
        this.mantling = true;
        this.mantleFromLadder = true;
        this.mantleDuration = 0.56;
        this.mantleElapsed = 0;
        this.mantleStart.copy(this.position);
        this.mantleEnd.set(lad.topExitX, lad.topExitY, lad.topExitZ);
        this.callbacks.onMantle?.(false);
      } else if (
        (this.position.y < lad.minY - 0.18 && climbDir <= 0) ||
        (Math.abs(strafeInput) > 0 && climbDir === 0 && this.ladderMountElapsed > 0.25)
      ) {
        this.activeLadder = null;
        this.ladderDismountCooldown = 0.38;
        this.velocity.set(lad.normalX * 1.25, 0.12, lad.normalZ * 1.25);
      }
    } else if (this.mantling) {
      this.motionState = 'mantling';
      this.mantleElapsed += clampedDt;
      const t = Math.min(1, this.mantleElapsed / this.mantleDuration);

      const yPhase = this.mantleFromLadder ? THREE.MathUtils.clamp(t / 0.62, 0, 1) : THREE.MathUtils.clamp(t / 0.68, 0, 1);
      const xzPhase = this.mantleFromLadder
        ? THREE.MathUtils.clamp((t - 0.24) / 0.76, 0, 1)
        : THREE.MathUtils.clamp((t - 0.18) / 0.82, 0, 1);

      const easeY = 1 - Math.pow(1 - yPhase, 3);
      const easeXZ = xzPhase * xzPhase * (3 - 2 * xzPhase);

      this.position.x = THREE.MathUtils.lerp(this.mantleStart.x, this.mantleEnd.x, easeXZ);
      this.position.z = THREE.MathUtils.lerp(this.mantleStart.z, this.mantleEnd.z, easeXZ);
      this.position.y = THREE.MathUtils.lerp(this.mantleStart.y, this.mantleEnd.y, easeY);

      mantlePitchOffset = -Math.sin(t * Math.PI) * (this.mantleFromLadder ? 0.11 : 0.085);
      mantleRollOffset = Math.sin(t * Math.PI * 2) * 0.026;

      if (t >= 1) {
        this.mantling = false;
        this.grounded = true;
      }
    } else if (isSwimming) {
      this.motionState = this.isUnderwater ? 'underwater' : 'swimming';

      if (this.isPlaying && ascend && !this.isUnderwater && this.tryStartMantle()) {
      } else {
        this.swimPulse *= Math.exp(-3.2 * clampedDt);
        const baseSwimSpeed = sprint ? 3.85 : 2.55;
        const pulsedSpeed = baseSwimSpeed * (0.86 + this.swimPulse * 0.34);

        const subAtten = this.isUnderwater
          ? Math.exp(-Math.max(0, localWaterY - eyeWorldY) * 0.45)
          : 1.0;
        const surgeVx = wavePhys.surgeVx * 0.55 * subAtten + localCurr.vx;
        const surgeVz = wavePhys.surgeVz * 0.55 * subAtten + localCurr.vz;

        const waterAccel = 3.8;
        const targetVx = this.moveDir.x * pulsedSpeed + surgeVx;
        const targetVz = this.moveDir.z * pulsedSpeed + surgeVz;
        let targetVy = 0;

        if (this.isPlaying) {
          if (ascend) {
            targetVy = sprint ? 2.65 : 1.95;
          } else if (dive) {
            targetVy = sprint ? -2.65 : -1.95;
          } else if (this.isUnderwater && Math.abs(forwardInput) > 0) {
            targetVy = Math.sin(this.pitch) * forwardInput * pulsedSpeed * 0.88 - 0.08;
          } else {
            const surfaceFloatFeetY = localWaterY - 1.24;
            const floatErr = surfaceFloatFeetY - this.position.y;
            targetVy = THREE.MathUtils.clamp(floatErr * 3.2, -1.75, 1.95);
          }
        }

        if (this.position.y > localWaterY - 1.04 && targetVy > 0 && !this.grounded) {
          targetVy = ascend ? 2.35 : Math.min(targetVy, 0.35);
        }

        const blend = 1 - Math.exp(-waterAccel * clampedDt);
        this.velocity.x = THREE.MathUtils.lerp(this.velocity.x, targetVx, blend);
        this.velocity.z = THREE.MathUtils.lerp(this.velocity.z, targetVz, blend);
        this.velocity.y = THREE.MathUtils.lerp(this.velocity.y, targetVy, blend);

        this.moveHorizontal(this.velocity.x * clampedDt, this.velocity.z * clampedDt);
        this.moveVertical(this.velocity.y * clampedDt);
      }
    } else {
      this.motionState = isWading ? 'wading' : 'dry';

      const depthNorm = THREE.MathUtils.clamp(this.waterDepthAtFeet / 0.96, 0, 1);
      const dragFactor = isWading
        ? THREE.MathUtils.lerp(0.89, 0.48, depthNorm * depthNorm * 0.5 + depthNorm * 0.5)
        : 1.0;
      const pace = THREE.MathUtils.lerp(1, sprint ? .59 : .64, this.stairBlend);
      const baseSpeed = (sprint ? 5.6 : 3.55) * dragFactor * pace;
      const accel = this.grounded
        ? isWading
          ? THREE.MathUtils.lerp(9.2, 4.5, depthNorm)
          : 14.5
        : 3.5;

      const wadeSurge = isWading ? depthNorm * 0.42 : 0;
      const targetVx = this.moveDir.x * baseSpeed + (wavePhys.surgeVx + localCurr.vx) * wadeSurge;
      const targetVz = this.moveDir.z * baseSpeed + (wavePhys.surgeVz + localCurr.vz) * wadeSurge;
      const blend = 1 - Math.exp(-accel * clampedDt);

      this.velocity.x = THREE.MathUtils.lerp(this.velocity.x, targetVx, blend);
      this.velocity.z = THREE.MathUtils.lerp(this.velocity.z, targetVz, blend);

      if (ascend && this.isPlaying) {
        if ((this.grounded || this.velocity.y > -2.5) && this.tryStartMantle()) {
        } else if (this.grounded) {
          this.head.impact.velocity -= isWading ? .42 : .85;
          this.head.pitch.velocity += .12;
          this.velocity.y = isWading ? THREE.MathUtils.lerp(5.25, 4.05, depthNorm) : 5.8;
          this.grounded = false;
          if (isWading) {
            this.callbacks.onWaterSplash?.(0.42);
            this.callbacks.onRipple?.(this.position.x, this.position.z, 0.78, 0.52);
          }
        }
      }

      if (!this.mantling) {
        this.velocity.y -= GRAVITY * clampedDt;
        this.moveHorizontal(this.velocity.x * clampedDt, this.velocity.z * clampedDt);
        this.moveVertical(this.velocity.y * clampedDt, this.grounded && this.velocity.y <= 0);
      }
    }

    // Hold the shorter stride between risers and ease back to level walking on landings.
    this.lastStepAge += clampedDt;
    const step = this.position.y - previousY;
    const walking = this.motionState === 'dry' || this.motionState === 'wading';
    if (walking && onFoot && this.grounded && Math.abs(step) > .065 && Math.abs(step) <= STEP_HEIGHT + .001) {
      this.lastStepAge = 0;
    }
    const onStairs = walking && this.grounded && this.lastStepAge < .26;
    this.stairBlend = THREE.MathUtils.damp(this.stairBlend, onStairs ? 1 : 0, onStairs ? 14 : 6, clampedDt);

    const horizSpeed = Math.hypot(this.velocity.x, this.velocity.z);
    const totalSpeed = this.velocity.length();
    const strideLength = THREE.MathUtils.lerp(
      this.motionState === 'wading' ? 1.48 : sprint ? 2.15 : 1.72, sprint ? 1.06 : .86, this.stairBlend
    );

    if (this.motionState === 'swimming' || this.motionState === 'underwater' || this.isUnderwater) {
      this.stepAccum = 0;
      if (totalSpeed > 0.32) {
        this.swimStrokeAccum += totalSpeed * clampedDt;
        if (this.swimStrokeAccum >= 1.92) {
          this.swimStrokeAccum -= 1.92;
          this.strokeSide *= -1;
          this.swimPulse = 1.0;
          this.callbacks.onSwimStroke?.(totalSpeed, this.isUnderwater);
          if (!this.isUnderwater) {
            this.callbacks.onRipple?.(
              this.position.x,
              this.position.z,
              0.72 + Math.min(0.42, totalSpeed * 0.12),
              0.52
            );
          }
        }
      }
    } else if (
      this.motionState === 'wading' &&
      !this.isUnderwater &&
      this.waterDepthAtFeet > 0.04 &&
      this.waterDepthAtFeet <= 0.88
    ) {
      this.swimStrokeAccum = 0;
      if (this.grounded && horizSpeed > 0.28) {
        this.stepAccum += horizSpeed * clampedDt;
        if (this.stepAccum >= strideLength) {
          this.stepAccum %= strideLength;
          this.stepParity = -this.stepParity;
          this.head.impact.velocity -= .17;
          this.callbacks.onWadeStep?.(horizSpeed, this.waterDepthAtFeet, this.stepParity);
          this.callbacks.onRipple?.(
            this.position.x,
            this.position.z,
            0.55 + Math.min(0.45, horizSpeed * 0.13),
            0.46
          );
        }
      }
    } else if (this.motionState === 'dry' && !this.isUnderwater && this.waterDepthAtFeet <= 0.04) {
      this.swimStrokeAccum = 0;
      if (this.grounded && horizSpeed > 0.3) {
        this.stepAccum += horizSpeed * clampedDt;
        if (this.stepAccum >= strideLength) {
          this.stepAccum %= strideLength;
          this.stepParity = -this.stepParity;
          const isDampTile = this.position.y - localWaterY < 0.85;
          this.head.impact.velocity -= (sprint ? .42 : .24) * (1 - .55 * this.stairBlend);
          this.head.roll.velocity -= this.stepParity * .042;
          this.callbacks.onFootstep?.(horizSpeed, isDampTile, this.stepParity);
        }
      }
    }

    const ladderCamSmooth = 1 - Math.exp(-9.0 * clampedDt);
    this.ladderCamOffsetX = THREE.MathUtils.lerp(this.ladderCamOffsetX, targetLadderX, ladderCamSmooth);
    this.ladderCamOffsetY = THREE.MathUtils.lerp(this.ladderCamOffsetY, targetLadderY, ladderCamSmooth);
    this.ladderCamRoll = THREE.MathUtils.lerp(this.ladderCamRoll, targetLadderRoll, ladderCamSmooth);
    this.ladderCamPitch = THREE.MathUtils.lerp(this.ladderCamPitch, targetLadderPitch, ladderCamSmooth);

    const head = this.head;
    const swim = this.motionState === 'swimming' || this.motionState === 'underwater';
    const wade = this.motionState === 'wading';
    const stride = this.grounded && !swim && !this.mantling ? Math.min(1, horizSpeed / (wade ? 2 : 3.35)) : 0;
    if (stride > .05) this.bobPhase += Math.PI * horizSpeed * clampedDt / strideLength;
    const phase = this.bobPhase;
    const breath = Math.sin(elapsedTime * 1.29 + Math.sin(elapsedTime * .47) * .32);
    const weight = Math.sin(phase) * stride;
    const bounce = (-Math.cos(phase * 2) + .12 * Math.sin(phase * 4)) * stride;
    let lift = this.ladderCamOffsetY + breath * .004 * (1 - stride);
    let sway = this.ladderCamOffsetX;
    let tilt = this.ladderCamPitch + mantlePitchOffset + breath * .0014;
    let roll = this.ladderCamRoll + mantleRollOffset;
    if (swim) {
      const stroke = this.strokeSide * Math.sin(Math.PI * this.swimStrokeAccum / 1.92)
        * THREE.MathUtils.smoothstep(horizSpeed, .25, 2.3);
      const float = Math.exp(-Math.max(0, eyeDepth) * 1.4);
      lift += breath * .011 * float + this.swimPulse * .019;
      sway += stroke * .032 + breath * .006 * float;
      roll -= stroke * .019;
      tilt += this.swimPulse * .009 - .008 * Math.tanh(this.velocity.y);
    } else {
      const balance = 1 - .55 * this.stairBlend;
      lift += bounce * (wade ? .021 : sprint ? .036 : .022) * balance;
      sway += weight * (wade ? .039 : sprint ? .029 : .021);
      roll -= weight * (wade ? .011 : .006);
      tilt -= bounce * .0025 * balance;
    }
    if (swim || wade) {
      const coupling = (swim ? 1 : .32) * Math.exp(-Math.max(0, eyeDepth) * .83)
        * (.28 + wavePhys.agitation * .24);
      const forwardSlope = wavePhys.slopeX * this.forwardVec.x + wavePhys.slopeZ * this.forwardVec.z;
      const sideSlope = wavePhys.slopeX * this.rightVec.x + wavePhys.slopeZ * this.rightVec.z;
      lift += coupling * .094 * Math.tanh((localWaterY - (wavePhys.surfaceY ?? WATER_LEVEL)) * 3.5);
      tilt += coupling * .031 * Math.tanh(forwardSlope * 4);
      roll += coupling * .038 * Math.tanh(sideSlope * 4);
    }
    // Body inertia follows actual acceleration, including braking against a wall.
    const ax = (this.velocity.x - previousVx) / Math.max(.001, clampedDt);
    const az = (this.velocity.z - previousVz) / Math.max(.001, clampedDt);
    const lateral = Math.tanh((ax * this.rightVec.x + az * this.rightVec.z) * .065);
    const drive = Math.tanh((ax * this.forwardVec.x + az * this.forwardVec.z) * .065);
    sway -= lateral * .016;
    tilt += drive * .014;
    roll -= lateral * .011;
    this.smoothedYawVel *= Math.exp(-9.2 * clampedDt);
    this.smoothedPitchVel *= Math.exp(-10.0 * clampedDt);
    roll -= strafeInput * .012 + this.smoothedYawVel * (swim ? .44 : .29);
    tilt -= this.smoothedPitchVel * .18;
    const response = swim ? 9 : wade ? 14 : 24;
    const bobX = head.sway.advance(sway, response, clampedDt);
    const bobY = head.lift.advance(lift, response, clampedDt)
      + head.stair.advance(0, swim ? 22 : 14, clampedDt)
      + head.impact.advance(0, swim || wade ? 13 : 18, clampedDt);
    const pitch = head.pitch.advance(tilt, swim ? 12 : 22, clampedDt);
    const bank = head.roll.advance(THREE.MathUtils.clamp(roll, -.05, .05), response, clampedDt);
    this.camera.position.set(
      this.position.x + this.rightVec.x * bobX,
      this.position.y + EYE_HEIGHT + bobY,
      this.position.z + this.rightVec.z * bobX
    );
    this.camera.rotation.set(this.pitch + pitch, this.yaw, bank, 'YXZ');

    const lens = this.camera.position;
    const lensDepth = sampleWavePhysics(lens.x, lens.z, elapsedTime, this.position.y).height - lens.y;
    const wasUnderwater = this.isUnderwater;
    this.isUnderwater = lensDepth > (wasUnderwater ? -.022 : .028);
    if (swim) this.motionState = this.isUnderwater ? 'underwater' : 'swimming';
    if (this.isUnderwater) {
      if (!wasUnderwater) {
        this.callbacks.onSubmerge?.(Math.abs(this.velocity.y) + 1.0);
        // Keep the entry impulse behind the lens so it cannot immediately
        // pull the surface back below the submersion threshold.
        const entry = Math.min(1, Math.max(0, -this.velocity.y) * .55);
        this.callbacks.onRipple?.(lens.x - .44 * this.forwardVec.x, lens.z - .44 * this.forwardVec.z,
          .08 + .53 * entry, .32);
      }
      this.submergedTime += clampedDt;
      this.deepestEye = Math.max(this.deepestEye, lensDepth);
      this.wetPeak = this.wetLensElapsed = 0;
    } else if (wasUnderwater) {
      const immersion = THREE.MathUtils.smoothstep(this.deepestEye + this.submergedTime * .32, .03, .19);
      this.wetPeak = .12 + .33 * immersion + .30 * (1 - Math.exp(-this.submergedTime * .9))
        + .25 * (1 - Math.exp(-this.deepestEye * 1.5));
      this.submergedTime = this.deepestEye = this.wetLensElapsed = 0;
      this.head.impact.velocity += .86 * immersion + .92 * this.wetPeak;
      this.head.pitch.velocity += .28 * this.wetPeak;
      this.callbacks.onEmerge?.();
      this.callbacks.onRipple?.(lens.x - .44 * this.forwardVec.x, lens.z - .44 * this.forwardVec.z,
        .08 + .58 * immersion, .36);
    } else {
      this.wetLensElapsed += clampedDt;
    }
    const dryTime = 2.45 + 1.5 * this.wetPeak;
    this.wetLensIntensity = this.wetPeak *
      (1 - THREE.MathUtils.smoothstep(this.wetLensElapsed, .25, dryTime));

    const targetFl = this.flashlightOn ? 1.0 : 0.0;
    this.flashlightBlend += (targetFl - this.flashlightBlend) * (1 - Math.exp(-24.0 * clampedDt));

    this.camera.getWorldDirection(this.desiredLookDir);
    const flLag = 1 - Math.exp(-13.5 * clampedDt);
    this.flTargetScratch.set(
      this.camera.position.x + this.rightVec.x * 0.16,
      this.camera.position.y - 0.14,
      this.camera.position.z + this.rightVec.z * 0.16
    );
    this.flashlightLagPos.lerp(this.flTargetScratch, flLag);
    this.flashlightLagDir.lerp(this.desiredLookDir, flLag).normalize();

    this.flashlight.position.copy(this.flashlightLagPos);
    this.flashlightTarget.position
      .copy(this.flashlightLagPos)
      .addScaledVector(this.flashlightLagDir, 8.0);
    const maxFlIntensity = this.isUnderwater ? 12.5 : 18.0;
    this.flashlight.intensity = this.flashlightBlend * maxFlIntensity;
    this.flashlight.color.setHex(this.isUnderwater ? 0x92eaf5 : 0xeaf7fa);

    const lookingUpBoost = Math.max(0, Math.sin(this.pitch)) * 0.38;
    const underwaterDarken = this.isUnderwater ? -0.20 : 0;
    const flashlightBoost = this.flashlightBlend * 0.06;
    const estimatedLuminance = THREE.MathUtils.clamp(
      levelBaseLuminance + lookingUpBoost + underwaterDarken + flashlightBoost,
      0.08,
      1.25
    );

    let zoneLabel = this.zones[0]?.label ?? 'POOLROOMS';
    for (const z of this.zones) {
      const yOk =
        (z.minY === undefined || this.position.y >= z.minY) &&
        (z.maxY === undefined || this.position.y <= z.maxY);
      if (
        yOk &&
        this.position.x >= z.minX &&
        this.position.x <= z.maxX &&
        this.position.z >= z.minZ &&
        this.position.z <= z.maxZ
      ) {
        zoneLabel = z.label;
        break;
      }
    }

    return {
      position: { x: this.position.x, y: this.position.y, z: this.position.z },
      velocity: { x: this.velocity.x, y: this.velocity.y, z: this.velocity.z },
      horizontalSpeed: horizSpeed,
      motionState: this.motionState,
      isUnderwater: this.isUnderwater,
      nearLadder: this.nearLadder && !this.activeLadder,
      waterDepthAtFeet: this.waterDepthAtFeet,
      flashlightOn: this.flashlightOn,
      zoneLabel,
      wetLensIntensity: this.wetLensIntensity,
      wetLensElapsed: this.wetLensElapsed,
      waterAgitation: wavePhys.agitation,
      cameraMotionOffset: { x: bobX, y: bobY, pitch, roll: bank },
      estimatedLuminance
    };
  }

  getFlashlightWorldDirection(target: THREE.Vector3): THREE.Vector3 {
    return target.copy(this.flashlightLagDir);
  }

  dispose(): void {
    window.removeEventListener('keydown', this.boundKeyDown);
    window.removeEventListener('keyup', this.boundKeyUp);
    window.removeEventListener('mousemove', this.boundMouseMove);
    this.domElement.removeEventListener('mousedown', this.boundMouseDown);
    window.removeEventListener('mouseup', this.boundMouseUp);
    document.removeEventListener('pointerlockchange', this.boundPointerLockChange);
  }
}
