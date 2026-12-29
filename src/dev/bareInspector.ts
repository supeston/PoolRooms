import { labelCell, parseShots } from './inspectorShots';
import * as THREE from 'three';
import { BuiltLevel, WATER_LEVEL } from '../types';
import { PoolMaterialSet } from '../tileMaterial';

import { buildStage01GlassBlockHalls } from '../levels/stage01GlassBlockHalls';
import { buildStage02InfiniteCauseway } from '../levels/stage02InfiniteCauseway';
import { buildStage03SunkenPurgatory } from '../levels/stage03SunkenPurgatory';
import { buildStage04EndlessAqueduct } from '../levels/stage04EndlessAqueduct';
import { buildStage05AbyssalBasilica } from '../levels/stage05AbyssalBasilica';
import { buildStage06EmeraldSpiral } from '../levels/stage06EmeraldSpiral';
import { buildStage07SunlitMaze } from '../levels/stage07SunlitMaze';
import { buildStage08SlantedSkylights } from '../levels/stage08SlantedSkylights';
import { buildStage09CofferedPlunge } from '../levels/stage09CofferedPlunge';
import { buildStage10MonolithicChasm } from '../levels/stage10MonolithicChasm';

const STAGE_BUILDERS: ReadonlyArray<(m: PoolMaterialSet) => Promise<BuiltLevel>> = [
  buildStage01GlassBlockHalls,
  buildStage02InfiniteCauseway,
  buildStage03SunkenPurgatory,
  buildStage04EndlessAqueduct,
  buildStage05AbyssalBasilica,
  buildStage06EmeraldSpiral,
  buildStage07SunlitMaze,
  buildStage08SlantedSkylights,
  buildStage09CofferedPlunge,
  buildStage10MonolithicChasm
];

function makeFastGridTexture(bg: string, line: string, tiles = 6): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 192;
  c.height = 192;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 192, 192);
  ctx.strokeStyle = line;
  ctx.lineWidth = 2;
  const step = 192 / tiles;
  for (let i = 0; i <= tiles; i++) {
    const p = Math.round(i * step);
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, 192);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(192, p);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBareMaterials(): PoolMaterialSet {
  const whiteTex = makeFastGridTexture('#eef2f4', '#8e9ba3', 6);
  const accentTex = makeFastGridTexture('#607a84', '#394c54', 8);
  const cobaltTex = makeFastGridTexture('#2a6ea8', '#153a5e', 10);
  const glassTex = makeFastGridTexture('#b8f0fa', '#6eb8c8', 4);

  const whiteTile = new THREE.MeshLambertMaterial({
    map: whiteTex,
    vertexColors: true
  }) as unknown as THREE.MeshPhysicalMaterial;

  const accentTile = new THREE.MeshLambertMaterial({
    map: accentTex,
    vertexColors: true
  }) as unknown as THREE.MeshPhysicalMaterial;

  const cobaltMosaicTile = new THREE.MeshLambertMaterial({
    map: cobaltTex,
    vertexColors: true
  }) as unknown as THREE.MeshPhysicalMaterial;

  const glassBlock = new THREE.MeshBasicMaterial({
    map: glassTex,
    color: 0xc8f4ff
  }) as unknown as THREE.MeshPhysicalMaterial;

  const chromeMetal = new THREE.MeshLambertMaterial({
    color: 0xff8c24
  }) as unknown as THREE.MeshStandardMaterial;

  const weatheredSteel = new THREE.MeshLambertMaterial({
    color: 0xe85d24
  }) as unknown as THREE.MeshStandardMaterial;

  const stainlessGrate = new THREE.MeshLambertMaterial({
    color: 0x3b4850
  }) as unknown as THREE.MeshStandardMaterial;

  const darkTrussMetal = new THREE.MeshLambertMaterial({
    color: 0x222a30
  }) as unknown as THREE.MeshStandardMaterial;

  const cubeFrameMat = new THREE.MeshLambertMaterial({
    color: 0x101418
  }) as unknown as THREE.MeshStandardMaterial;

  const waterSheetMat = new THREE.MeshBasicMaterial({
    color: 0x55d8f0,
    transparent: true,
    opacity: 0.42,
    side: THREE.DoubleSide,
    depthWrite: false
  }) as unknown as THREE.ShaderMaterial;

  const brushedBrass = new THREE.MeshLambertMaterial({
    color: 0xd9b05a
  }) as unknown as THREE.MeshStandardMaterial;

  const paintedDoor = new THREE.MeshLambertMaterial({
    color: 0x9aa8b0
  }) as unknown as THREE.MeshPhysicalMaterial;

  return {
    whiteTile,
    ceilingTile: whiteTile,
    accentTile,
    cobaltMosaicTile,
    glassBlock,
    chromeMetal,
    weatheredSteel,
    stainlessGrate,
    darkTrussMetal,
    cubeFrameMat,
    waterSheetMat,
    brushedBrass,
    paintedDoor,
    configureForLevel() {},
    update() {},
    dispose() {
      whiteTex.dispose();
      accentTex.dispose();
      cobaltTex.dispose();
      glassTex.dispose();
    }
  };
}

function addColliderDebugWireframes(scene: THREE.Scene, level: BuiltLevel): void {
  const boxMat = new THREE.MeshBasicMaterial({ color: 0xff2244, wireframe: true, transparent: true, opacity: 0.45 });
  for (const c of level.colliders) {
    const w = c.maxX - c.minX;
    const h = c.maxY - c.minY;
    const d = c.maxZ - c.minZ;
    if (w > 400 || d > 400 || h <= 0.01) continue;
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), boxMat);
    m.position.set((c.minX + c.maxX) * 0.5, (c.minY + c.maxY) * 0.5, (c.minZ + c.maxZ) * 0.5);
    scene.add(m);
  }
  const cylMat = new THREE.MeshBasicMaterial({ color: 0x22ff88, wireframe: true, transparent: true, opacity: 0.55 });
  for (const c of level.cylinders) {
    const h = Math.min(80, c.maxY - c.minY);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(c.radius, c.radius, h, 24, 1, true), cylMat);
    m.position.set(c.cx, c.minY + h * 0.5, c.cz);
    scene.add(m);
  }
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff, wireframe: true, transparent: true, opacity: 0.65 });
  for (const r of level.rings ?? []) {
    const h = Math.min(40, r.maxY - r.minY);
    if (r.rInner > 0.1) {
      const mIn = new THREE.Mesh(new THREE.CylinderGeometry(r.rInner, r.rInner, h, 48, 1, true), ringMat);
      mIn.position.set(r.cx, r.maxY - h * 0.5, r.cz);
      scene.add(mIn);
    }
    const mOut = new THREE.Mesh(new THREE.CylinderGeometry(r.rOuter, r.rOuter, h, 48, 1, true), ringMat);
    mOut.position.set(r.cx, r.maxY - h * 0.5, r.cz);
    scene.add(mOut);
  }
}

async function run(): Promise<void> {
  const glCanvas = document.getElementById('gl') as HTMLCanvasElement;
  const hudCanvas = document.getElementById('hud') as HTMLCanvasElement;
  const W = window.innerWidth;
  const H = window.innerHeight;
  hudCanvas.width = W;
  hudCanvas.height = H;
  const hud = hudCanvas.getContext('2d')!;

  try {
  const params = new URLSearchParams(window.location.search);
  const stageNum = Math.max(1, Math.min(STAGE_BUILDERS.length, parseInt(params.get('stage') ?? '2', 10) || 2));
  const showCol = params.get('col') === '1';
  const useFog = params.get('fog') === '1';

  const renderer = new THREE.WebGLRenderer({ canvas: glCanvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(W, H);
  renderer.shadowMap.enabled = false;
  renderer.setScissorTest(true);

  const scene = new THREE.Scene();
  const mats = createBareMaterials();

  // Fast-forward build yields so headless capture completes in <300ms
  const origRaf = window.requestAnimationFrame;
  const origTimeout = window.setTimeout;
  window.requestAnimationFrame = ((cb: FrameRequestCallback) => {
    Promise.resolve().then(() => cb(performance.now()));
    return 0;
  }) as typeof window.requestAnimationFrame;
  window.setTimeout = ((cb: TimerHandler) => {
    if (typeof cb === 'function') Promise.resolve().then(() => cb());
    return 0;
  }) as unknown as typeof window.setTimeout;

  const level = await STAGE_BUILDERS[stageNum - 1](mats);

  window.requestAnimationFrame = origRaf;
  window.setTimeout = origTimeout;

  // Strip heavy level lights so bare inspection renders evenly, fast, and reveals all geometry/glitches cleanly
  const toRemove: THREE.Object3D[] = [];
  level.group.traverse((o) => {
    if ((o as THREE.Light).isLight) toRemove.push(o);
  });
  for (const l of toRemove) l.parent?.remove(l);

  const bgCol = new THREE.Color(useFog ? level.envStyle.fogColor : 0x222930);
  scene.background = bgCol;
  if (useFog) {
    scene.fog = new THREE.FogExp2(level.envStyle.fogColor, level.envStyle.fogDensity);
  }

  scene.add(new THREE.HemisphereLight(0xf6fbff, 0x4b5c66, 1.35));
  const key = new THREE.DirectionalLight(0xffffff, 0.95);
  key.position.set(60, 140, 80);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xd8ecff, 0.45);
  fill.position.set(-70, 50, -90);
  scene.add(fill);

  scene.add(level.group);

  // Clean translucent flat water sheet at Y = 0 so submerged geometry & floor gaps show right through!
  const waterGeo = new THREE.PlaneGeometry(1800, 1800);
  waterGeo.rotateX(-Math.PI / 2);
  const waterMat = new THREE.MeshBasicMaterial({
    color: 0x28b8a8,
    transparent: true,
    opacity: 0.34,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const waterMesh = new THREE.Mesh(waterGeo, waterMat);
  waterMesh.position.set(level.waterStyle.planeCenter[0], WATER_LEVEL, level.waterStyle.planeCenter[1]);
  scene.add(waterMesh);

  // Subtle floor ring at spawn (never obstructs spawn camera!) & Exit marker (bright magenta wireframe box)
  const spMark = new THREE.Mesh(
    new THREE.RingGeometry(0.32, 0.48, 20),
    new THREE.MeshBasicMaterial({ color: 0x00ff66, side: THREE.DoubleSide })
  );
  spMark.rotation.x = -Math.PI / 2;
  spMark.position.set(level.spawnPosition.x, level.spawnPosition.y + 0.04, level.spawnPosition.z);
  scene.add(spMark);

  const ex = level.exitTrigger;
  const exMark = new THREE.Mesh(
    new THREE.BoxGeometry(ex.maxX - ex.minX, ex.maxY - ex.minY, ex.maxZ - ex.minZ),
    new THREE.MeshBasicMaterial({ color: 0xff00ff, wireframe: true })
  );
  exMark.position.set((ex.minX + ex.maxX) * 0.5, (ex.minY + ex.maxY) * 0.5, (ex.minZ + ex.maxZ) * 0.5);
  scene.add(exMark);

  if (showCol) {
    addColliderDebugWireframes(scene, level);
  }

  const shots = parseShots(params.get('shots'), level);
  const cols = shots.length <= 1 ? 1 : shots.length <= 4 ? 2 : shots.length <= 9 ? 3 : 4;
  const rows = Math.ceil(shots.length / cols);
  const cellW = Math.floor(W / cols);
  const cellH = Math.floor(H / rows);

  hud.clearRect(0, 0, W, H);

  for (let i = 0; i < shots.length; i++) {
    const s = shots[i];
    const col = i % cols;
    const row = Math.floor(i / cols);
    const vx = col * cellW;
    // WebGL viewport origin is bottom-left!
    const vy = H - (row + 1) * cellH;

    const cam = new THREE.PerspectiveCamera(s.fov, cellW / cellH, 0.15, 5000);
    cam.position.set(s.px, s.py, s.pz);
    cam.lookAt(s.tx, s.ty, s.tz);

    renderer.setViewport(vx, vy, cellW, cellH);
    renderer.setScissor(vx, vy, cellW, cellH);
    renderer.render(scene, cam);

    const text = `[S${String(stageNum).padStart(2, '0')}] ${s.label}  pos(${s.px.toFixed(0)},${s.py.toFixed(0)},${s.pz.toFixed(0)}) -> (${s.tx.toFixed(0)},${s.ty.toFixed(0)},${s.tz.toFixed(0)})`;
    labelCell(hud, text, vx, row * cellH, cellW, cellH);
  }

  document.title = `READY_STAGE_${stageNum}`;
  } catch (err) {
    hud.fillStyle = '#330000';
    hud.fillRect(0, 0, W, H);
    hud.fillStyle = '#ff6666';
    hud.font = 'bold 20px Consolas, monospace';
    hud.fillText(String(err), 20, 40);
    if (err instanceof Error && err.stack) {
      err.stack.split('\n').slice(0, 12).forEach((line, idx) => {
        hud.fillText(line, 20, 74 + idx * 26);
      });
    }
  }
}

void run();
