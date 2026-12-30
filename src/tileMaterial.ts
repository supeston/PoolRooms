import * as THREE from 'three';
import { LevelFieldData, WATER_LEVEL } from './types';
import type { WaterContact } from './waterShader';

export interface PoolSharedUniforms extends WaterContact {
  uPoolTime: { value: number };
  uWaterLevel: { value: number };
  uWetBandHeight: { value: number };
  uCausticStrength: { value: number };
  uWallBounceCaustic: { value: number };
  uWaveSplashScale: { value: number };
  uWaterAgitation: { value: number };
  uGrimeStrength: { value: number };
  uCausticColor: { value: THREE.Color };
  uKeyLightDir: { value: THREE.Vector3 };
  uHeightMistColor: { value: THREE.Color };
  uHeightMistStartY: { value: number };
  uHeightMistEndY: { value: number };
  uHeightMistStrength: { value: number };
  uFieldMap: { value: THREE.DataTexture };
  uFieldCenter: { value: THREE.Vector2 };
  uFieldSize: { value: THREE.Vector2 };
}

export interface PoolMaterialSet {
  whiteTile: THREE.MeshPhysicalMaterial;
  ceilingTile: THREE.MeshPhysicalMaterial;
  accentTile: THREE.MeshPhysicalMaterial;
  cobaltMosaicTile: THREE.MeshPhysicalMaterial;
  glassBlock: THREE.MeshPhysicalMaterial;
  chromeMetal: THREE.MeshStandardMaterial;
  weatheredSteel: THREE.MeshStandardMaterial;
  stainlessGrate: THREE.MeshStandardMaterial;
  darkTrussMetal: THREE.MeshStandardMaterial;
  cubeFrameMat: THREE.MeshStandardMaterial;
  waterSheetMat: THREE.ShaderMaterial;
  brushedBrass: THREE.MeshStandardMaterial;
  paintedDoor: THREE.MeshPhysicalMaterial;
  sharedUniforms?: PoolSharedUniforms;
  configureForLevel: (params: {
    tileTint: number;
    accentTint: number;
    wetBandHeight: number;
    causticStrength: number;
    wallBounceCaustic: number;
    waveAmplitude: number;
    waterAgitation?: number;
    keyLightDir?: THREE.Vector3;
    grimeStrength: number;
    causticColor: THREE.Color;
    glassGlowColor: number;
    glassGlowIntensity: number;
    heightMistColor: number;
    heightMistStartY: number;
    heightMistEndY: number;
    heightMistStrength: number;
    fieldData: LevelFieldData;
  }) => void;
  update: (elapsedTime: number) => void;
  dispose: () => void;
}

const yieldChunk = (): Promise<void> =>
  new Promise((resolve) => {
    requestAnimationFrame(() => {
      window.setTimeout(resolve, 0);
    });
  });

function hash2D(x: number, y: number, seed = 1337): number {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

interface PorcelainTextureBundle {
  albedoMap: THREE.CanvasTexture;
  normalMap: THREE.DataTexture;
  roughnessMap: THREE.CanvasTexture;
}

async function generatePorcelainTileMapsAsync(
  size = 1024,
  tilesPerSide = 6,
  baseRgb: [number, number, number] = [244, 246, 245],
  groutRgb: [number, number, number] = [142, 150, 154],
  normalStrength = 1.75,
  paletteVariants?: ReadonlyArray<[number, number, number]>,
  onProgress?: (t: number) => void
): Promise<PorcelainTextureBundle> {
  const tilePx = size / tilesPerSide;
  const groutHalfPx = Math.max(1.8, tilePx * 0.021);
  const bevelPx = Math.max(3.8, tilePx * 0.048);

  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const aCtx = albedoCanvas.getContext('2d')!;
  const aImg = aCtx.createImageData(size, size);
  const aData = aImg.data;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;
  const rImg = rCtx.createImageData(size, size);
  const rData = rImg.data;

  const heights = new Float32Array(size * size);

  const count = tilesPerSide * tilesPerSide;
  const tileTone = new Float32Array(count);
  const tileWarm = new Float32Array(count);
  const tileRough = new Float32Array(count);
  const tileTiltX = new Float32Array(count);
  const tileTiltY = new Float32Array(count);
  const tilePhase = new Float32Array(count);
  const tileBaseR = new Float32Array(count);
  const tileBaseG = new Float32Array(count);
  const tileBaseB = new Float32Array(count);

  for (let ty = 0; ty < tilesPerSide; ty++) {
    for (let tx = 0; tx < tilesPerSide; tx++) {
      const idx = ty * tilesPerSide + tx;
      tileTone[idx] = (hash2D(tx, ty, 19) - 0.5) * 5.8;
      tileWarm[idx] = (hash2D(tx, ty, 41) - 0.5) * 3.0;
      tileRough[idx] = (hash2D(tx, ty, 73) - 0.5) * 0.032;
      tileTiltX[idx] = (hash2D(tx, ty, 97) - 0.5) * 0.022;
      tileTiltY[idx] = (hash2D(tx, ty, 131) - 0.5) * 0.022;
      tilePhase[idx] = hash2D(tx, ty, 193) * Math.PI * 2;
      if (paletteVariants && paletteVariants.length > 0) {
        const pick = Math.floor(hash2D(tx, ty, 311) * paletteVariants.length) % paletteVariants.length;
        const c = paletteVariants[pick];
        tileBaseR[idx] = c[0];
        tileBaseG[idx] = c[1];
        tileBaseB[idx] = c[2];
      } else {
        tileBaseR[idx] = baseRgb[0];
        tileBaseG[idx] = baseRgb[1];
        tileBaseB[idx] = baseRgb[2];
      }
    }
  }

  const invArcDenom = 1.0 / (1.0 - Math.sqrt(0.05));
  const sqrt005 = Math.sqrt(0.05);

  const rowChunk = 128;
  for (let yStart = 0; yStart < size; yStart += rowChunk) {
    const yEnd = Math.min(size, yStart + rowChunk);
    for (let y = yStart; y < yEnd; y++) {
      const tileYFloat = y / tilePx;
      const ty = Math.floor(tileYFloat) % tilesPerSide;
      const ly = (tileYFloat - Math.floor(tileYFloat)) * tilePx;
      const distY = Math.min(ly, tilePx - ly);

      for (let x = 0; x < size; x++) {
        const tileXFloat = x / tilePx;
        const tx = Math.floor(tileXFloat) % tilesPerSide;
        const lx = (tileXFloat - Math.floor(tileXFloat)) * tilePx;
        const distX = Math.min(lx, tilePx - lx);

        const tileIdx = ty * tilesPerSide + tx;
        const pIdx = y * size + x;
        const rgbaIdx = pIdx * 4;

        const nx = lx / tilePx - 0.5;
        const ny = ly / tilePx - 0.5;

        const zoneW = groutHalfPx + bevelPx;
        const dxIn = Math.max(0, zoneW - distX);
        const dyIn = Math.max(0, zoneW - distY);
        const rimDist = zoneW - Math.hypot(dxIn, dyIn);

        const gRaw = Math.max(0, Math.min(1, (rimDist - groutHalfPx + 0.65) / 1.45));
        const groutBlend = gRaw * gRaw * (3.0 - 2.0 * gRaw);

        const uTile = Math.max(0, Math.min(1, (rimDist - groutHalfPx) / Math.max(1e-4, bevelPx)));
        const ceramicArc = (Math.sqrt(0.05 + 0.95 * uTile * (2.0 - uTile)) - sqrt005) * invArcDenom;

        const mortarGrain = (hash2D(x, y, 509) - 0.5) * 14.0 + (hash2D(x >> 1, y >> 1, 701) - 0.5) * 8.0;
        const groutU = Math.max(0, Math.min(1, rimDist / Math.max(1, groutHalfPx)));
        const groutCavity = 0.74 + 0.24 * groutU;
        const gr = Math.max(0, Math.min(255, (groutRgb[0] + mortarGrain) * groutCavity));
        const gg = Math.max(0, Math.min(255, (groutRgb[1] + mortarGrain) * groutCavity));
        const gb = Math.max(0, Math.min(255, (groutRgb[2] + mortarGrain) * groutCavity));

        // Clean baked tile albedo (no oversized blurry dark bevel ring)
        const edgeRimAO = 0.955 + 0.045 * ceramicArc;
        const tone = tileTone[tileIdx];
        const warm = tileWarm[tileIdx];

        const tr = Math.max(0, Math.min(255, (tileBaseR[tileIdx] + tone + warm) * edgeRimAO));
        const tg = Math.max(0, Math.min(255, (tileBaseG[tileIdx] + tone) * edgeRimAO));
        const tb = Math.max(0, Math.min(255, (tileBaseB[tileIdx] + tone - warm * 0.45) * edgeRimAO));

        aData[rgbaIdx] = Math.round(gr + (tr - gr) * groutBlend);
        aData[rgbaIdx + 1] = Math.round(gg + (tg - gg) * groutBlend);
        aData[rgbaIdx + 2] = Math.round(gb + (tb - gb) * groutBlend);
        aData[rgbaIdx + 3] = 255;

        const ph = tilePhase[tileIdx];
        const glazeWave =
          Math.sin(nx * 5.2 + ph) * Math.cos(ny * 4.8 - ph * 0.7) * 0.009 * ceramicArc;

        const groutH = 0.045 + 0.105 * groutU * groutU;
        const tileH =
          0.16 +
          0.79 * ceramicArc +
          glazeWave +
          tileTiltX[tileIdx] * nx +
          tileTiltY[tileIdx] * ny;
        heights[pIdx] = Math.max(0, Math.min(1, groutH + (tileH - groutH) * groutBlend));

        const groutR = 0.92;
        const tileR = 0.16 + tileRough[tileIdx] + (1.0 - ceramicArc) * 0.045;
        const rByte = Math.round(
          Math.max(18, Math.min(248, (groutR + (tileR - groutR) * groutBlend) * 255))
        );
        rData[rgbaIdx] = rByte;
        rData[rgbaIdx + 1] = rByte;
        rData[rgbaIdx + 2] = rByte;
        rData[rgbaIdx + 3] = 255;
      }
    }
    onProgress?.((yEnd / size) * 0.65);
    await yieldChunk();
  }

  aCtx.putImageData(aImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  const normalData = new Uint8Array(size * size * 4);
  for (let yStart = 0; yStart < size; yStart += rowChunk * 2) {
    const yEnd = Math.min(size, yStart + rowChunk * 2);
    for (let y = yStart; y < yEnd; y++) {
      const ym = (y - 1 + size) % size;
      const yp = (y + 1) % size;
      for (let x = 0; x < size; x++) {
        const xm = (x - 1 + size) % size;
        const xp = (x + 1) % size;

        const tl = heights[ym * size + xm];
        const t = heights[ym * size + x];
        const tr = heights[ym * size + xp];
        const l = heights[y * size + xm];
        const r = heights[y * size + xp];
        const bl = heights[yp * size + xm];
        const b = heights[yp * size + x];
        const br = heights[yp * size + xp];

        const dX = (3 * tr + 10 * r + 3 * br - (3 * tl + 10 * l + 3 * bl)) * 0.0625;
        const dY = (3 * bl + 10 * b + 3 * br - (3 * tl + 10 * t + 3 * tr)) * 0.0625;

        let nx = -dX * normalStrength * 3.4;
        let ny = -dY * normalStrength * 3.4;
        let nz = 1.0;
        const invLen = 1.0 / Math.hypot(nx, ny, nz);
        nx *= invLen;
        ny *= invLen;
        nz *= invLen;

        const idx = (y * size + x) * 4;
        normalData[idx] = Math.round((nx * 0.5 + 0.5) * 255);
        normalData[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
        normalData[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
        normalData[idx + 3] = Math.round(heights[y * size + x] * 255);
      }
    }
    onProgress?.(0.65 + (yEnd / size) * 0.35);
    await yieldChunk();
  }

  const albedoMap = new THREE.CanvasTexture(albedoCanvas);
  albedoMap.colorSpace = THREE.SRGBColorSpace;
  albedoMap.wrapS = THREE.RepeatWrapping;
  albedoMap.wrapT = THREE.RepeatWrapping;
  albedoMap.anisotropy = 16;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.anisotropy = 16;

  const normalMap = new THREE.DataTexture(normalData, size, size, THREE.RGBAFormat);
  normalMap.wrapS = THREE.RepeatWrapping;
  normalMap.wrapT = THREE.RepeatWrapping;
  normalMap.anisotropy = 16;
  normalMap.generateMipmaps = true;
  normalMap.minFilter = THREE.LinearMipmapLinearFilter;
  normalMap.magFilter = THREE.LinearFilter;
  normalMap.needsUpdate = true;

  return { albedoMap, normalMap, roughnessMap };
}

async function generateGlassBlockMapsAsync(size = 512, blocksPerSide = 4): Promise<PorcelainTextureBundle> {
  const blockPx = size / blocksPerSide;
  const mortarHalfPx = blockPx * 0.045;

  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const aCtx = albedoCanvas.getContext('2d')!;
  const aImg = aCtx.createImageData(size, size);
  const aData = aImg.data;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;
  const rImg = rCtx.createImageData(size, size);
  const rData = rImg.data;

  const heights = new Float32Array(size * size);

  for (let yStart = 0; yStart < size; yStart += 128) {
    const yEnd = Math.min(size, yStart + 128);
    for (let y = yStart; y < yEnd; y++) {
      const byFloat = y / blockPx;
      const by = Math.floor(byFloat) % blocksPerSide;
      const ly = (byFloat - Math.floor(byFloat)) * blockPx;
      const distY = Math.min(ly, blockPx - ly);

      for (let x = 0; x < size; x++) {
        const bxFloat = x / blockPx;
        const bx = Math.floor(bxFloat) % blocksPerSide;
        const lx = (bxFloat - Math.floor(bxFloat)) * blockPx;
        const distX = Math.min(lx, blockPx - lx);

        const edgeDist = Math.min(distX, distY);
        const pIdx = y * size + x;
        const rgbaIdx = pIdx * 4;

        const glassMask = Math.max(0, Math.min(1, (edgeDist - mortarHalfPx) / 3.0));
        const innerRim = Math.max(0, Math.min(1, (edgeDist - mortarHalfPx * 2.2) / (blockPx * 0.14)));

        const ph = hash2D(bx, by, 307) * 6.283;
        const nx = lx / blockPx - 0.5;
        const ny = ly / blockPx - 0.5;
        const glassWave =
          Math.sin(nx * 9.4 + ph) * 0.35 +
          Math.cos(ny * 9.4 - ph * 0.8) * 0.35 +
          Math.sin((nx + ny) * 6.2 + ph) * 0.22;

        const mr = 172;
        const mg = 179;
        const mb = 181;

        const rimShade = 0.76 + 0.24 * innerRim + glassWave * 0.06;
        const gr = Math.min(255, 212 * rimShade);
        const gg = Math.min(255, 236 * rimShade);
        const gb = Math.min(255, 239 * rimShade);

        aData[rgbaIdx] = Math.round(mr + (gr - mr) * glassMask);
        aData[rgbaIdx + 1] = Math.round(mg + (gg - mg) * glassMask);
        aData[rgbaIdx + 2] = Math.round(mb + (gb - mb) * glassMask);
        aData[rgbaIdx + 3] = 255;

        heights[pIdx] = glassMask * (0.45 + 0.35 * innerRim + glassWave * 0.14 * innerRim);

        const rVal = 0.90 + (0.09 - 0.90) * glassMask + (1.0 - innerRim) * 0.12 * glassMask;
        const rByte = Math.round(Math.max(18, Math.min(240, rVal * 255)));
        rData[rgbaIdx] = rByte;
        rData[rgbaIdx + 1] = rByte;
        rData[rgbaIdx + 2] = rByte;
        rData[rgbaIdx + 3] = 255;
      }
    }
    await yieldChunk();
  }

  aCtx.putImageData(aImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  const normalData = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    const ym = (y - 1 + size) % size;
    const yp = (y + 1) % size;
    for (let x = 0; x < size; x++) {
      const xm = (x - 1 + size) % size;
      const xp = (x + 1) % size;
      const dX = heights[y * size + xp] - heights[y * size + xm];
      const dY = heights[yp * size + x] - heights[ym * size + x];
      let nx = -dX * 3.8;
      let ny = -dY * 3.8;
      let nz = 1.0;
      const inv = 1.0 / Math.hypot(nx, ny, nz);
      nx *= inv;
      ny *= inv;
      nz *= inv;
      const idx = (y * size + x) * 4;
      normalData[idx] = Math.round((nx * 0.5 + 0.5) * 255);
      normalData[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      normalData[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      normalData[idx + 3] = Math.round(heights[y * size + x] * 255);
    }
  }

  const albedoMap = new THREE.CanvasTexture(albedoCanvas);
  albedoMap.colorSpace = THREE.SRGBColorSpace;
  albedoMap.wrapS = THREE.RepeatWrapping;
  albedoMap.wrapT = THREE.RepeatWrapping;
  albedoMap.anisotropy = 8;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;

  const normalMap = new THREE.DataTexture(normalData, size, size, THREE.RGBAFormat);
  normalMap.wrapS = THREE.RepeatWrapping;
  normalMap.wrapT = THREE.RepeatWrapping;
  normalMap.generateMipmaps = true;
  normalMap.minFilter = THREE.LinearMipmapLinearFilter;
  normalMap.needsUpdate = true;

  return { albedoMap, normalMap, roughnessMap };
}

function generateStainlessGrateTexture(size = 256): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#adb8be';
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = '#7c888f';
  ctx.lineWidth = 16;
  ctx.strokeRect(8, 8, size - 16, size - 16);

  ctx.fillStyle = '#0b1216';
  const rows = 2;
  const slotsPerRow = 9;
  const padX = 28;
  const padY = 30;
  const rowGap = 20;
  const slotH = (size - padY * 2 - rowGap) / rows;
  const stepX = (size - padX * 2) / slotsPerRow;

  for (let r = 0; r < rows; r++) {
    const sy = padY + r * (slotH + rowGap);
    for (let s = 0; s < slotsPerRow; s++) {
      const sx = padX + s * stepX + 4;
      const sw = stepX - 8;
      ctx.beginPath();
      ctx.roundRect(sx, sy, sw, slotH, 4);
      ctx.fill();
    }
  }

  ctx.fillStyle = '#5e6a70';
  for (const [cx, cy] of [
    [16, 16],
    [size - 16, 16],
    [16, size - 16],
    [size - 16, size - 16]
  ]) {
    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

function generateArchitecturalDoorTexture(
  baseTop: string,
  baseBot: string,
  trimStroke: string,
  highlightStroke: string
): THREE.CanvasTexture {
  const w = 512;
  const h = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, baseTop);
  grad.addColorStop(1, baseBot);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  const drawRecessedPanel = (px: number, py: number, pw: number, ph: number) => {
    ctx.strokeStyle = trimStroke;
    ctx.lineWidth = 11;
    ctx.strokeRect(px, py, pw, ph);
    ctx.strokeStyle = highlightStroke;
    ctx.lineWidth = 4;
    ctx.strokeRect(px + 9, py + 9, pw - 18, ph - 18);
  };

  drawRecessedPanel(68, 82, 376, 356);
  drawRecessedPanel(68, 508, 376, 424);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createDefaultFieldTexture(): LevelFieldData {
  const data = new Uint8Array(4 * 4 * 4);
  for (let i = 0; i < 16; i++) {
    data[i * 4] = 255;
    data[i * 4 + 1] = 180;
    data[i * 4 + 2] = 255;
    data[i * 4 + 3] = 128;
  }
  const texture = new THREE.DataTexture(data, 4, 4, THREE.RGBAFormat);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.needsUpdate = true;
  return { texture, centerX: 0, centerZ: 0, sizeX: 400, sizeZ: 400 };
}

/**
 * Crystal-clear optical falling water sheet (Stages 05 & 10 cascades).
 * STRICTLY ZERO WHITE FOAM OR MILKY OPACITY — pure transmissive aqua/cyan optics + crisp specular glints.
 */
function createWaterSheetMaterial(
  uPoolTime: { value: number },
  uKeyLightDir: { value: THREE.Vector3 }
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: uPoolTime,
      uLightDir: uKeyLightDir,
      uAquaTint: { value: new THREE.Color(0x1cb8c4) },
      uSpecColor: { value: new THREE.Color(0xdcf8ff) }
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uLightDir;
      uniform vec3 uAquaTint;
      uniform vec3 uSpecColor;
      varying vec2 vUv;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;

      void main() {
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 baseN = dot(vWorldNormal, V) >= 0.0 ? vWorldNormal : -vWorldNormal;

        // Multi-frequency vertical falling liquid sheet flutes (zero white foam!)
        float fallY = vUv.y * 22.0 + uTime * 5.8;
        float flute1 = sin(vUv.x * 38.0 + sin(fallY * 0.45) * 1.35);
        float flute2 = sin(vUv.x * 84.0 - uTime * 1.6 + cos(fallY * 0.85) * 1.1);
        float rippleY = cos(fallY * 1.9 + flute1 * 1.4);

        vec3 tangX = normalize(cross(vec3(0.0, 1.0, 0.0), baseN) + vec3(1e-4, 0.0, 0.0));
        vec3 N = normalize(baseN + tangX * (flute1 * 0.24 + flute2 * 0.14) + vec3(0.0, rippleY * 0.16, 0.0));

        float NdotV = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = 0.0204 + 0.9796 * pow(1.0 - NdotV, 5.0);

        vec3 L = normalize(uLightDir);
        vec3 H = normalize(L + V);
        float specSharp = pow(max(dot(N, H), 0.0), 160.0) * 1.85;
        float specRibbon = pow(max(dot(N, H), 0.0), 26.0) * 0.22;

        // Overhead skylight glint
        vec3 Hup = normalize(vec3(0.0, 1.0, 0.0) + V);
        float skyGlint = pow(max(dot(N, Hup), 0.0), 42.0) * 0.32;

        float edgeMask = smoothstep(0.0, 0.08, vUv.x) * smoothstep(1.0, 0.92, vUv.x);
        float endFade = smoothstep(0.0, 0.09, vUv.y) * smoothstep(1.0, 0.91, vUv.y);

        // Pure optical transmission tint + crisp specular glints (never milky/opaque!)
        float opticalGlint = specSharp + specRibbon + skyGlint;
        vec3 col = uAquaTint * (0.28 + fresnel * 0.55) + uSpecColor * opticalGlint;
        float alpha = clamp((0.055 + fresnel * 0.26 + opticalGlint * 0.34) * edgeMask * endFade, 0.0, 0.62);
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide
  });
}

// Keep large unshadowed point arrays in a loop. Unrolling the full clearcoat
// BRDF 40 times per material can take tens of seconds to compile on D3D11.
const poolLights = THREE.ShaderChunk.lights_fragment_begin.replace(
  /#pragma unroll_loop_start\s+for \( int i = 0; i < NUM_POINT_LIGHTS;[\s\S]*?#pragma unroll_loop_end/,
  `#if NUM_POINT_LIGHT_SHADOWS > 0
    $&
  #else
    for (int i = 0; i < NUM_POINT_LIGHTS; ++i) {
      pointLight = pointLights[i];
      vec3 d = pointLight.position - geometryPosition;
      if (pointLight.distance > 0.0 && dot(d,d) >= pointLight.distance * pointLight.distance) continue;
      getPointLightInfo(pointLight, geometryPosition, directLight);
      RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
    }
  #endif`
);

const TRIPLANAR_PORCELAIN_GLSL = `
uniform float uTilePitch;
uniform float uTileScale;
uniform float uTilesPerRepeat;
uniform float uPomDepth;
uniform float uGroutHalf;
uniform float uBevel;
uniform float uNormalBoost;
uniform float uCausticGain;
uniform vec3 uGroutColor;
uniform float uPoolTime;
uniform float uWaterLevel;
uniform float uWetBandHeight;
uniform sampler2D uContactMap;
uniform vec3 uContactGrid;
uniform sampler2D uWetMirror;
uniform mat4 uWetProjection;
uniform float uWetDetail;
uniform float uCausticStrength;
uniform float uWallBounceCaustic;
uniform float uWaveSplashScale;
uniform float uWaterAgitation;
uniform float uGrimeStrength;
uniform vec3 uCausticColor;
uniform vec3 uKeyLightDir;
uniform vec3 uHeightMistColor;
uniform float uHeightMistStartY;
uniform float uHeightMistEndY;
uniform float uHeightMistStrength;
uniform sampler2D uFieldMap;
uniform vec2 uFieldCenter;
uniform vec2 uFieldSize;

varying vec3 vPoolWorldPos;
varying vec3 vPoolWorldNormal;
varying vec4 vPoolEdgeDist;

vec4 poolTileHash4(vec2 p) {
  vec4 p4 = fract(vec4(p.xyxy) * vec4(0.1031, 0.1030, 0.0973, 0.1099));
  p4 += dot(p4, p4.wzxy + 33.33);
  return fract((p4.xxyz + p4.yzzw) * p4.zywx);
}

vec2 poolHash22(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453123);
}

float poolValueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = fract(sin(dot(i + vec2(0.0, 0.0), vec2(127.1, 311.7))) * 43758.5453);
  float b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5453);
  float c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5453);
  float d = fract(sin(dot(i + vec2(1.0, 1.0), vec2(127.1, 311.7))) * 43758.5453);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float poolSmin(float a, float b, float k, out float outH) {
  float h = clamp(0.5 + 0.5 * (b - a) / max(k, 1e-5), 0.0, 1.0);
  outH = h;
  return mix(b, a, h) - k * h * (1.0 - h);
}

// Steep architectural ceramic edge wall + tight quarter-ellipse glazed shoulder (C1 smooth onto planar face)
float evalCeramicArc(float u) {
  const float S0 = 0.2236068; // sqrt(0.05)
  const float INV_DEN = 1.288006; // 1 / (1 - sqrt(0.05))
  return (sqrt(0.05 + 0.95 * u * (2.0 - u)) - S0) * INV_DEN;
}

float evalCeramicArcDeriv(float u) {
  const float INV_DEN = 1.288006;
  return (0.95 * (1.0 - u) / sqrt(0.05 + 0.95 * u * (2.0 - u))) * INV_DEN;
}

// 1D cross-section profile for orthogonal tile joints crossing an open 90-deg edge
float evalTileHeight1D(float s, float groutHalf, float bevelW, float isGlass) {
  float loc = fract(s);
  float ed = min(loc, 1.0 - loc);
  float gBlend = smoothstep(groutHalf * 0.72, groutHalf * 1.18, ed);
  float uTile = clamp((ed - groutHalf) / max(bevelW, 1e-4), 0.0, 1.0);
  float result = 0.0;
  if (isGlass > 0.5) {
    float pillow = uTile * uTile * (3.0 - 2.0 * uTile);
    result = mix(0.05, 0.26 + 0.70 * pillow, gBlend);
  } else {
    float gU = clamp(ed / max(groutHalf, 1e-4), 0.0, 1.0);
    float groutH = 0.045 + 0.105 * gU * gU;
    float arc = evalCeramicArc(uTile);
    float tileH = 0.16 + 0.80 * arc;
    result = mix(groutH, tileH, gBlend);
  }
  return result;
}

// Fast pure-algebraic tile heightfield for POM raymarch & self-shadow loops (zero trig/exp, zero axis branching)
float evalTileHeight2DCore(vec2 tc, vec2 edgeLift, float groutHalf, float bevelW, float isGlass) {
  vec2 cell = floor(tc);
  vec2 loc = tc - cell;
  vec4 rnd = poolTileHash4(cell);

  vec2 ed2 = min(loc, 1.0 - loc);
  if (edgeLift.x > 0.001 && ed2.x < groutHalf * 1.35) {
    ed2.x = mix(ed2.x, groutHalf + bevelW, edgeLift.x);
  }
  if (edgeLift.y > 0.001 && ed2.y < groutHalf * 1.35) {
    ed2.y = mix(ed2.y, groutHalf + bevelW, edgeLift.y);
  }

  float zoneW = groutHalf + bevelW;
  vec2 dIn = max(vec2(0.0), vec2(zoneW) - ed2);
  float rimDist = zoneW - length(dIn);

  float gBlend = smoothstep(groutHalf * 0.72, groutHalf * 1.18, rimDist);
  float uTile = clamp((rimDist - groutHalf) / max(bevelW, 1e-4), 0.0, 1.0);

  vec2 centered = loc - 0.5;
  float result = 0.0;
  if (isGlass > 0.5) {
    float pillow = uTile * uTile * (3.0 - 2.0 * uTile);
    float blockH = clamp(0.28 + 0.66 * pillow, 0.14, 1.0);
    result = mix(0.05, blockH, gBlend);
  } else {
    float gU = clamp(rimDist / max(groutHalf, 1e-4), 0.0, 1.0);
    float groutH = 0.045 + 0.105 * gU * gU;
    float arc = evalCeramicArc(uTile);

    float tilt = ((rnd.x - 0.5) * 0.050 * centered.x + (rnd.y - 0.5) * 0.050 * centered.y) * arc;
    float seat = (rnd.z - 0.5) * 0.032 * arc;
    float tileH = clamp(0.16 + 0.80 * arc + tilt + seat, 0.14, 1.0);
    result = mix(groutH, tileH, gBlend);
  }
  return result;
}

float evalTileHeight2D(vec2 tc, float groutHalf, float bevelW, float isGlass) {
  return evalTileHeight2DCore(tc, vec2(0.0), groutHalf, bevelW, isGlass);
}

int dominantTriAxis(vec3 tw) {
  int a = -1;
  if (tw.x > 0.78) a = 0;
  else if (tw.y > 0.78) a = 1;
  else if (tw.z > 0.78) a = 2;
  return a;
}

int maxTriAxis(vec3 tw) {
  int a = 2;
  if (tw.x >= tw.y && tw.x >= tw.z) a = 0;
  else if (tw.y >= tw.z) a = 1;
  return a;
}

vec2 projectFaceUV(vec3 p, int axis) {
  vec2 uv = p.xy;
  if (axis == 0) uv = p.zy;
  else if (axis == 1) uv = p.xz;
  return uv;
}

struct PomMarchResult {
  vec3 hitWp;
  float hitDepth;      // 0..1 normalized below geometric plane
  bool clipped;        // true only when ray exited an open box boundary into air
  vec3 adjNormal;      // outward world normal of adjacent carved corner face
  float adjBlend;      // 0 = pure current face, 1 = pure adjacent face, 0..1 = bullnose fillet
  vec4 hitEdgeDist;    // remaining edge distances at hitWp
};

// Signed solid function (>0 solid, <0 empty carved groove/corner) strictly for the 2cm open-edge corner zone
float evalCornerCarvedSolid(
  vec2 tc,
  float dCurr,
  vec4 eDist,
  float effPomDepth,
  float cornerR,
  float tilePitch,
  float groutHalf,
  float bevelW,
  float isGlass,
  out float outAdjBlend,
  out int outAdjEdgeId
) {
  outAdjBlend = 0.0;
  outAdjEdgeId = -1;

  float groutHalfM = groutHalf / max(tilePitch, 1e-4);
  float eU = min(eDist.x, eDist.y);
  float eV = min(eDist.z, eDist.w);
  vec2 edgeLift = vec2(
    1.0 - smoothstep(0.0, groutHalfM * 1.35, eU),
    1.0 - smoothstep(0.0, groutHalfM * 1.35, eV)
  );
  float hCurr = evalTileHeight2DCore(tc, edgeLift, groutHalf, bevelW, isGlass);
  float s = dCurr - (1.0 - hCurr) * effPomDepth;

  float reach = effPomDepth + cornerR;
  if (eU < reach) {
    float hAdjU = evalTileHeight1D(tc.y, groutHalf, bevelW, isGlass);
    float sAdjU = eU - (1.0 - hAdjU) * effPomDepth;
    float hBlend = 1.0;
    s = poolSmin(s, sAdjU, cornerR, hBlend);
    float wAdj = 1.0 - hBlend;
    if (wAdj > outAdjBlend) {
      outAdjBlend = wAdj;
      outAdjEdgeId = eDist.x <= eDist.y ? 0 : 1;
    }
  }

  if (eV < reach) {
    float hAdjV = evalTileHeight1D(tc.x, groutHalf, bevelW, isGlass);
    float sAdjV = eV - (1.0 - hAdjV) * effPomDepth;
    float hBlend = 1.0;
    s = poolSmin(s, sAdjV, cornerR, hBlend);
    float wAdj = 1.0 - hBlend;
    if (wAdj > outAdjBlend) {
      outAdjBlend = wAdj;
      outAdjEdgeId = eDist.z <= eDist.w ? 2 : 3;
    }
  }

  return s;
}

vec3 getAdjEdgeWorldNormal(int axis, int edgeId) {
  vec3 n = vec3(0.0, 1.0, 0.0);
  if (axis == 0) {
    if (edgeId == 0) n = vec3(0.0, 0.0, -1.0);
    else if (edgeId == 1) n = vec3(0.0, 0.0, 1.0);
    else if (edgeId == 2) n = vec3(0.0, -1.0, 0.0);
    else n = vec3(0.0, 1.0, 0.0);
  } else if (axis == 1) {
    if (edgeId == 0) n = vec3(-1.0, 0.0, 0.0);
    else if (edgeId == 1) n = vec3(1.0, 0.0, 0.0);
    else if (edgeId == 2) n = vec3(0.0, 0.0, -1.0);
    else n = vec3(0.0, 0.0, 1.0);
  } else {
    if (edgeId == 0) n = vec3(-1.0, 0.0, 0.0);
    else if (edgeId == 1) n = vec3(1.0, 0.0, 0.0);
    else if (edgeId == 2) n = vec3(0.0, -1.0, 0.0);
    else n = vec3(0.0, 1.0, 0.0);
  }
  return n;
}

// Fast-compiling 2D-hoisted 3D Silhouette & Corner-Carved POM with binary refinement
PomMarchResult marchTriplanarTilePOM(
  vec3 wp,
  vec3 nFace,
  vec3 V,
  vec3 tw,
  vec4 e0,
  float pomDepthMeters,
  float pomFade,
  float tilePitch,
  float groutHalf,
  float bevelW,
  float isGlass
) {
  PomMarchResult res;
  res.hitWp = wp;
  res.hitDepth = 0.0;
  res.clipped = false;
  res.adjNormal = nFace;
  res.adjBlend = 0.0;
  res.hitEdgeDist = e0;

  float effPomDepth = pomDepthMeters * pomFade;
  if (pomFade > 0.015 && effPomDepth > 0.0004) {
    int axis = dominantTriAxis(tw);
    int sampleAxis = axis >= 0 ? axis : maxTriAxis(tw);
    vec3 D = -V;
    float cosTheta = clamp(dot(nFace, V), 0.08, 1.0);
    float cornerR = 0.0022 * pomFade;

    vec2 tc0 = projectFaceUV(wp, sampleAxis) * tilePitch;
    vec2 rayDUV = projectFaceUV(D, sampleAxis);
    vec2 dTc = rayDUV * tilePitch;
    vec4 edgeRates = vec4(rayDUV.x, -rayDUV.x, rayDUV.y, -rayDUV.y);

    float eMin0 = min(min(e0.x, e0.y), min(e0.z, e0.w));
    bool hasOpenEdge = (axis >= 0) && (eMin0 < 8.5);

    float tExit = 1e6;
    if (hasOpenEdge) {
      if (e0.x < 8.5 && edgeRates.x < -1e-5) tExit = min(tExit, max(0.0, e0.x / (-edgeRates.x)));
      if (e0.y < 8.5 && edgeRates.y < -1e-5) tExit = min(tExit, max(0.0, e0.y / (-edgeRates.y)));
      if (e0.z < 8.5 && edgeRates.z < -1e-5) tExit = min(tExit, max(0.0, e0.z / (-edgeRates.z)));
      if (e0.w < 8.5 && edgeRates.w < -1e-5) tExit = min(tExit, max(0.0, e0.w / (-edgeRates.w)));
    }

    float tFaceMax = effPomDepth / max(cosTheta, 0.12);
    bool checkCorner = hasOpenEdge && (eMin0 < effPomDepth + cornerR + 0.002 || tExit < tFaceMax * 1.12);

    // Dynamic bounds prevent FXC loop unrolling -> fast shader compile & high GPU occupancy
    float stepFloat = mix(14.0, 5.0, smoothstep(0.12, 0.85, cosTheta)) * mix(1.0, 0.50, 1.0 - pomFade);
    int numSteps = clamp(int(stepFloat), 5, 14);
    int binSteps = clamp(int(mix(4.0, 2.0, cosTheta)), 2, 4);

    if (!checkCorner) {
      // Lean 2D-hoisted interior path (~98% of close pixels): single vec2 MAD per step
      float h0 = evalTileHeight2D(tc0, groutHalf, bevelW, isGlass);
      if (h0 < 0.996) {
        float dt = tFaceMax / float(numSteps);
        float tPrev = 0.0;
        float tCurr = 0.0;
        bool hit = false;

        for (int i = 1; i <= numSteps; i++) {
          tCurr = float(i) * dt;
          float hCurr = evalTileHeight2D(tc0 + dTc * tCurr, groutHalf, bevelW, isGlass);
          if (tCurr * cosTheta >= (1.0 - hCurr) * effPomDepth) {
            hit = true;
            break;
          }
          tPrev = tCurr;
        }

        if (!hit) {
          tCurr = tFaceMax;
        } else {
          float lo = tPrev;
          float hi = tCurr;
          for (int b = 0; b < binSteps; b++) {
            float mid = 0.5 * (lo + hi);
            float hMid = evalTileHeight2D(tc0 + dTc * mid, groutHalf, bevelW, isGlass);
            if (mid * cosTheta >= (1.0 - hMid) * effPomDepth) hi = mid;
            else lo = mid;
          }
          tCurr = hi;
        }

        res.hitWp = wp + D * tCurr;
        res.hitDepth = clamp((tCurr * cosTheta) / max(effPomDepth, 1e-5), 0.0, 1.0);
        res.hitEdgeDist = e0 + edgeRates * tCurr;
      }
    } else {
      // Open-edge 3D corner CSG & silhouette-clipping path (~2% of close pixels)
      float tMarchMax = min(tExit, effPomDepth * 4.8);
      float adjB = 0.0;
      int adjId = -1;
      float s0 = evalCornerCarvedSolid(
        tc0, 0.0, e0, effPomDepth, cornerR, tilePitch, groutHalf, bevelW, isGlass, adjB, adjId
      );

      if (s0 < 0.0) {
        int cornerSteps = clamp(numSteps + 2, 6, 16);
        float dt = tMarchMax / float(cornerSteps);
        float tPrev = 0.0;
        float tCurr = 0.0;
        bool hit = false;

        for (int i = 1; i <= cornerSteps; i++) {
          tCurr = float(i) * dt;
          float sCurr = evalCornerCarvedSolid(
            tc0 + dTc * tCurr, tCurr * cosTheta, e0 + edgeRates * tCurr,
            effPomDepth, cornerR, tilePitch, groutHalf, bevelW, isGlass, adjB, adjId
          );
          if (sCurr >= 0.0) {
            hit = true;
            break;
          }
          tPrev = tCurr;
        }

        if (!hit && tExit <= tMarchMax + 1e-5) {
          res.clipped = true;
        } else {
          if (!hit) {
            tCurr = tMarchMax;
          } else {
            float lo = tPrev;
            float hi = tCurr;
            int cornerBin = clamp(binSteps + 1, 3, 4);
            for (int b = 0; b < cornerBin; b++) {
              float mid = 0.5 * (lo + hi);
              float sMid = evalCornerCarvedSolid(
                tc0 + dTc * mid, mid * cosTheta, e0 + edgeRates * mid,
                effPomDepth, cornerR, tilePitch, groutHalf, bevelW, isGlass, adjB, adjId
              );
              if (sMid >= 0.0) hi = mid;
              else lo = mid;
            }
            tCurr = hi;
          }

          vec4 eHit = e0 + edgeRates * tCurr;
          evalCornerCarvedSolid(
            tc0 + dTc * tCurr, tCurr * cosTheta, eHit, effPomDepth, cornerR, tilePitch, groutHalf, bevelW, isGlass, adjB, adjId
          );

          res.hitWp = wp + D * tCurr;
          res.hitDepth = clamp((tCurr * cosTheta) / max(effPomDepth, 1e-5), 0.0, 1.0);
          res.hitEdgeDist = eHit;
          if (adjId >= 0 && adjB > 0.01) {
            res.adjBlend = clamp(adjB, 0.0, 1.0);
            res.adjNormal = getAdjEdgeWorldNormal(axis, adjId);
          }
        }
      }
    }
  }
  return res;
}

// Physical 3D POM Self-Shadowing inside recessed mortar grooves and ceramic bevel shoulders (2D-hoisted)
float computeTilePomSelfShadow(
  vec3 pomWp,
  vec3 nFace,
  vec3 tw,
  float hitDepth,
  float pomDepthMeters,
  float pomFade,
  float tilePitch,
  float groutHalf,
  float bevelW,
  float isGlass
) {
  float shadow = 1.0;
  if (pomFade > 0.02 && hitDepth > 0.05) {
    vec3 L = normalize(uKeyLightDir);
    float NdotL = dot(nFace, L);
    if (NdotL > 0.04) {
      int sampleAxis = maxTriAxis(tw);
      vec3 lightTang = (L / max(NdotL, 0.18) - nFace) * (pomDepthMeters * pomFade * hitDepth);
      vec2 tc0 = projectFaceUV(pomWp, sampleAxis) * tilePitch;
      vec2 dTcL = projectFaceUV(lightTang, sampleAxis) * tilePitch;
      float h0 = 1.0 - hitDepth;
      float occ = 0.0;
      int shadowSteps = clamp(int(2.0 + pomFade * 2.1), 2, 4);

      for (int i = 1; i <= shadowSteps; i++) {
        float frac = float(i) / float(shadowSteps);
        float rayH = h0 + hitDepth * frac;
        float sampleH = evalTileHeight2D(tc0 + dTcL * frac, groutHalf, bevelW, isGlass);
        occ = max(occ, (sampleH - rayH) * (1.26 - 0.34 * frac));
      }

      float grazeFade = smoothstep(0.04, 0.22, NdotL);
      shadow = 1.0 - clamp(occ * 3.10, 0.0, 0.72) * pomFade * grazeFade;
    }
  }
  return shadow;
}

struct AnalyticalTileDetail {
  vec3 worldNormal;
  vec3 glazeNormal;    // distinct vitreous glaze topcoat normal with organic kiln-fired ripples
  float groutMask;     // 0.0 in recessed grout, 1.0 on glazed ceramic face
  float bevelProfile;  // 0.0 at steep ceramic wall, 1.0 on flat glazed plateau
  float cavityAO;      // 3D mortar joint & 4-way corner ambient cavity occlusion
  float roughVar;      // per-tile roughness variation
  float toneVar;       // per-tile subtle porcelain tone variation
  float mortarGrain;   // multi-scale mineral sand grain inside grout
  float filterWidth;   // screen-space derivative footprint for AA
  vec2 tileCenterUv;   // uncontaminated tile-center UV for palette preservation up close
};

// Exact zero-tap analytical ceramic & mortar derivative evaluation (replaces 4x finite-difference height taps)
void evalPlaneTileMetrics(
  vec2 tc,
  vec4 eDist,
  float tilePitch,
  float fw,
  float groutHalf,
  float bevelW,
  float isGlass,
  bool isBoxFace,
  out vec2 outGrad,
  out vec2 outGlazeGrad,
  out float outGroutMask,
  out float outBevel,
  out float outCavityAO,
  out float outRoughVar,
  out float outToneVar,
  out float outMortarGrain,
  out vec2 outTileCenterUv
) {
  vec2 cell = floor(tc);
  vec2 loc = tc - cell;
  vec4 rnd = poolTileHash4(cell);
  outTileCenterUv = (cell + 0.5) / max(uTilesPerRepeat, 1.0);

  vec2 ed2 = min(loc, 1.0 - loc);
  vec2 edgeSign = mix(vec2(1.0), vec2(-1.0), step(vec2(0.5), loc));
  vec2 liftMask = vec2(1.0);
  if (isBoxFace) {
    float groutHalfM = groutHalf / max(tilePitch, 1e-4);
    float eU = min(eDist.x, eDist.y);
    float eV = min(eDist.z, eDist.w);
    if (eU < groutHalfM * 1.35 && ed2.x < groutHalf * 1.35) {
      float liftU = 1.0 - smoothstep(0.0, groutHalfM * 1.35, eU);
      ed2.x = mix(ed2.x, groutHalf + bevelW, liftU);
      liftMask.x = 1.0 - liftU;
    }
    if (eV < groutHalfM * 1.35 && ed2.y < groutHalf * 1.35) {
      float liftV = 1.0 - smoothstep(0.0, groutHalfM * 1.35, eV);
      ed2.y = mix(ed2.y, groutHalf + bevelW, liftV);
      liftMask.y = 1.0 - liftV;
    }
  }

  float zoneW = groutHalf + bevelW;
  vec2 dIn = max(vec2(0.0), vec2(zoneW) - ed2);
  float dInLen = length(dIn);
  float rimDist = zoneW - dInLen;

  // Derivative-filtered AA transitions so distant 1,000-story walls never shimmer or moire
  float aa = max(fw * 1.15, 0.0012);
  outGroutMask = smoothstep(groutHalf - aa * 0.45, groutHalf + groutHalf * 0.24 + aa, rimDist);

  float uTile = clamp((rimDist - groutHalf) / max(bevelW, 1e-4), 0.0, 1.0);
  outBevel = evalCeramicArc(uTile);

  // Deeper ambient occlusion inside recessed mortar trough & 4-tile '+' corner intersections
  float groutDepthU = clamp(rimDist / max(groutHalf, 1e-4), 0.0, 1.0);
  float crossPit = (1.0 - smoothstep(0.0, groutHalf * 2.4, ed2.x)) * (1.0 - smoothstep(0.0, groutHalf * 2.4, ed2.y));
  float rawGroutAO = (0.50 + 0.24 * groutDepthU) * (1.0 - 0.16 * crossPit);
  float rawTileAO = 0.89 + 0.11 * outBevel;
  float rawCavity = mix(rawGroutAO, rawTileAO, outGroutMask);

  float distantBlend = clamp(fw * 2.2, 0.0, 1.0);
  outCavityAO = mix(rawCavity, 0.96, distantBlend);
  outRoughVar = (rnd.x - 0.5) * 0.036 * (1.0 - distantBlend);
  outToneVar = (rnd.y - 0.5) * 0.036 * (1.0 - distantBlend);
  outMortarGrain = 0.0;

  float detailAtten = 1.0 / (1.0 + fw * fw * 28.0);
  outGlazeGrad = vec2(0.0);

  if (detailAtten > 0.02) {
    vec2 gradRim = (dInLen > 1e-5) ? (dIn / dInLen) * edgeSign * liftMask : vec2(0.0);
    vec2 centered = loc - 0.5;
    vec2 baseGrad = vec2(0.0);

    if (isGlass > 0.5) {
      float dPillow = 6.0 * uTile * (1.0 - uTile) / max(bevelW, 1e-4);
      float gDeriv = smoothstep(groutHalf * 0.72, groutHalf * 1.18, rimDist);
      float dStep = (rimDist > groutHalf * 0.72 && rimDist < groutHalf * 1.18)
        ? 0.23 / max(groutHalf * 0.46, 1e-4)
        : 0.0;
      float pillow = uTile * uTile * (3.0 - 2.0 * uTile);
      vec2 waveG = vec2(
        9.4 * cos(centered.x * 9.4 + rnd.w * 6.2831) * cos(centered.y * 9.4 - rnd.x * 6.2831),
        -9.4 * sin(centered.x * 9.4 + rnd.w * 6.2831) * sin(centered.y * 9.4 - rnd.x * 6.2831)
      ) * (0.13 * pillow * gDeriv);
      baseGrad = (gradRim * (dStep + 0.62 * dPillow * gDeriv) + waveG) * detailAtten;
    } else {
      // Exact analytical derivative of grout meniscus + ceramic wall transition + quarter-ellipse shoulder + kiln wave
      float dGrout = (rimDist < groutHalf) ? (0.21 * groutDepthU / max(groutHalf, 1e-4)) : 0.0;
      float gLo = groutHalf * 0.72;
      float gHi = groutHalf * 1.18;
      float gT = clamp((rimDist - gLo) / max(gHi - gLo, 1e-4), 0.0, 1.0);
      float gBlend = gT * gT * (3.0 - 2.0 * gT);
      float dgBlend = (rimDist > gLo && rimDist < gHi) ? (6.0 * gT * (1.0 - gT) / max(gHi - gLo, 1e-4)) : 0.0;

      float dArc = (uTile > 0.0 && uTile < 1.0) ? (evalCeramicArcDeriv(uTile) / max(bevelW, 1e-4)) : 0.0;
      float dRimTotal = mix(dGrout, 0.79 * dArc, gBlend) + dgBlend * (0.16 + 0.79 * outBevel - (0.045 + 0.105 * groutDepthU * groutDepthU));

      // Subtle tile micro-tilt + hand-fired kiln glaze wave derivative on plateau
      vec2 tiltG = vec2((rnd.x - 0.5) * 0.054, (rnd.y - 0.5) * 0.054) * outBevel * gBlend;
      vec2 waveG = vec2(
        5.8 * cos(centered.x * 5.8 + rnd.w * 6.2831) * cos(centered.y * 5.4 - rnd.z * 6.2831),
        -5.4 * sin(centered.x * 5.8 + rnd.w * 6.2831) * sin(centered.y * 5.4 - rnd.z * 6.2831)
      ) * (0.011 * outBevel * gBlend);

      baseGrad = (gradRim * dRimTotal + tiltG + waveG) * detailAtten;
    }

    // Smooth rational soft-knee slope compression -> crisp delicate ceramic edge highlight with zero glowing halo
    float gLen = length(baseGrad);
    baseGrad *= 1.0 / (1.0 + gLen * 0.115);

    // Multi-scale porous cement mineral sand grain strictly inside recessed mortar up close
    if (fw < 0.030 && outGroutMask < 0.88) {
      float closeMortar = (1.0 - outGroutMask) * (1.0 - smoothstep(0.008, 0.030, fw));
      float n1 = poolValueNoise(tc * 115.0 + vec2(1.7, 3.1));
      float n2 = poolValueNoise(tc * 275.0 + vec2(5.3, 2.7));
      outMortarGrain = ((n1 * 0.62 + n2 * 0.38) - 0.5) * closeMortar;

      float gNx = poolValueNoise(tc * 128.0 + vec2(0.32, 0.0)) - poolValueNoise(tc * 128.0 - vec2(0.32, 0.0));
      float gNy = poolValueNoise(tc * 128.0 + vec2(0.0, 0.32)) - poolValueNoise(tc * 128.0 - vec2(0.0, 0.32));
      outGrad = baseGrad + vec2(gNx, gNy) * (closeMortar * 1.15);
    } else {
      outGrad = baseGrad;
    }

    // Organic kiln-fired vitreous enamel surface ripples on glazed face (gives genuine glass-like reflection warp!)
    if (fw < 0.065 && outGroutMask > 0.15) {
      float glazeClose = outGroutMask * (1.0 - smoothstep(0.016, 0.065, fw));
      vec2 wP = tc * 2.6 + rnd.zw * 6.2831;
      vec2 microWave = vec2(
        cos(wP.x * 2.2 + sin(wP.y * 1.8)) * 0.42 + cos(tc.x * 16.0 + rnd.x * 6.28) * 0.11,
        cos(wP.y * 2.4 + sin(wP.x * 1.6)) * 0.42 + cos(tc.y * 16.0 + rnd.y * 6.28) * 0.11
      );
      outGlazeGrad = baseGrad * 0.78 + microWave * (glazeClose * 0.68);
    } else {
      outGlazeGrad = baseGrad * 0.78;
    }
  } else {
    outGrad = vec2(0.0);
  }
}

AnalyticalTileDetail evaluateAnalyticalTriplanarTile(
  PomMarchResult pom,
  vec3 wn,
  vec3 tw,
  vec2 fwX,
  vec2 fwY,
  vec2 fwZ,
  float tilePitch,
  float pomDepthMeters,
  float groutHalf,
  float bevelW,
  float normalStrength,
  float isGlass
) {
  float fw = max(fwX.x, fwX.y) * tw.x + max(fwY.x, fwY.y) * tw.y + max(fwZ.x, fwZ.y) * tw.z;
  int axis = dominantTriAxis(tw);
  bool isBoxFace = axis >= 0 && min(min(pom.hitEdgeDist.x, pom.hitEdgeDist.y), min(pom.hitEdgeDist.z, pom.hitEdgeDist.w)) < 8.5;

  vec2 gX = vec2(0.0), gY = vec2(0.0), gZ = vec2(0.0);
  vec2 gzX = vec2(0.0), gzY = vec2(0.0), gzZ = vec2(0.0);
  float gm = 0.0, bv = 0.0, ao = 0.0, rv = 0.0, tv = 0.0, mg = 0.0;
  vec2 tcCenter = vec2(0.5);

  if (axis == 0) {
    evalPlaneTileMetrics(pom.hitWp.zy * tilePitch, pom.hitEdgeDist, tilePitch, max(fwX.x, fwX.y), groutHalf, bevelW, isGlass, isBoxFace, gX, gzX, gm, bv, ao, rv, tv, mg, tcCenter);
  } else if (axis == 1) {
    evalPlaneTileMetrics(pom.hitWp.xz * tilePitch, pom.hitEdgeDist, tilePitch, max(fwY.x, fwY.y), groutHalf, bevelW, isGlass, isBoxFace, gY, gzY, gm, bv, ao, rv, tv, mg, tcCenter);
  } else if (axis == 2) {
    evalPlaneTileMetrics(pom.hitWp.xy * tilePitch, pom.hitEdgeDist, tilePitch, max(fwZ.x, fwZ.y), groutHalf, bevelW, isGlass, isBoxFace, gZ, gzZ, gm, bv, ao, rv, tv, mg, tcCenter);
  } else {
    float gmT, bvT, aoT, rvT, tvT, mgT;
    vec2 tcT;
    if (tw.x > 0.02) {
      evalPlaneTileMetrics(pom.hitWp.zy * tilePitch, vec4(10.0), tilePitch, max(fwX.x, fwX.y), groutHalf, bevelW, isGlass, false, gX, gzX, gmT, bvT, aoT, rvT, tvT, mgT, tcT);
      gm += gmT * tw.x; bv += bvT * tw.x; ao += aoT * tw.x; rv += rvT * tw.x; tv += tvT * tw.x; mg += mgT * tw.x;
      if (tw.x >= tw.y && tw.x >= tw.z) tcCenter = tcT;
    }
    if (tw.y > 0.02) {
      evalPlaneTileMetrics(pom.hitWp.xz * tilePitch, vec4(10.0), tilePitch, max(fwY.x, fwY.y), groutHalf, bevelW, isGlass, false, gY, gzY, gmT, bvT, aoT, rvT, tvT, mgT, tcT);
      gm += gmT * tw.y; bv += bvT * tw.y; ao += aoT * tw.y; rv += rvT * tw.y; tv += tvT * tw.y; mg += mgT * tw.y;
      if (tw.y >= tw.x && tw.y >= tw.z) tcCenter = tcT;
    }
    if (tw.z > 0.02) {
      evalPlaneTileMetrics(pom.hitWp.xy * tilePitch, vec4(10.0), tilePitch, max(fwZ.x, fwZ.y), groutHalf, bevelW, isGlass, false, gZ, gzZ, gmT, bvT, aoT, rvT, tvT, mgT, tcT);
      gm += gmT * tw.z; bv += bvT * tw.z; ao += aoT * tw.z; rv += rvT * tw.z; tv += tvT * tw.z; mg += mgT * tw.z;
      if (tw.z >= tw.x && tw.z >= tw.y) tcCenter = tcT;
    }
  }

  // Physically grounded world slope: dH/dx = (dh/du) * tilePitch * pomDepthMeters
  // Outward normal is always normalize(wn - grad_T(H)) across ALL 6 faces (±X, ±Y, ±Z)
  float nScale = pomDepthMeters * tilePitch * 1.65 * normalStrength;
  vec2 tnX = -gX * nScale;
  vec2 tnY = -gY * nScale;
  vec2 tnZ = -gZ * nScale;

  vec3 wX = vec3(wn.x, wn.y + tnX.y, wn.z + tnX.x);
  vec3 wY = vec3(wn.x + tnY.x, wn.y, wn.z + tnY.y);
  vec3 wZ = vec3(wn.x + tnZ.x, wn.y + tnZ.y, wn.z);
  vec3 baseWorldN = normalize(wX * tw.x + wY * tw.y + wZ * tw.z);

  vec2 gnX = -gzX * nScale;
  vec2 gnY = -gzY * nScale;
  vec2 gnZ = -gzZ * nScale;
  vec3 gWX = vec3(wn.x, wn.y + gnX.y, wn.z + gnX.x);
  vec3 gWY = vec3(wn.x + gnY.x, wn.y, wn.z + gnY.y);
  vec3 gWZ = vec3(wn.x + gnZ.x, wn.y + gnZ.y, wn.z);
  vec3 glazeWorldN = normalize(gWX * tw.x + gWY * tw.y + gWZ * tw.z);

  // Smooth 3D corner bullnose & carved adjacent notch normal blending
  if (pom.adjBlend > 0.01) {
    vec3 adjTangN = normalize(pom.adjNormal + (baseWorldN - wn) * 0.45);
    baseWorldN = normalize(mix(baseWorldN, adjTangN, pom.adjBlend * 0.78));
    glazeWorldN = normalize(mix(glazeWorldN, pom.adjNormal, pom.adjBlend * 0.58));
  }

  AnalyticalTileDetail res;
  res.worldNormal = baseWorldN;
  res.glazeNormal = glazeWorldN;
  res.groutMask = clamp(gm, 0.0, 1.0);
  res.bevelProfile = clamp(bv, 0.0, 1.0);
  res.cavityAO = clamp(ao, 0.42, 1.0);
  res.roughVar = rv;
  res.toneVar = tv;
  res.mortarGrain = mg;
  res.filterWidth = fw;
  res.tileCenterUv = tcCenter;
  return res;
}

// R, G and B see the same moving Voronoi sites. Only the ray offsets differ.
vec3 poolCausticLayer(vec2 uv, vec2 disp, float t) {
  vec2 n = floor(uv);
  vec2 f = fract(uv);
  vec3 md1 = vec3(8.), md2 = vec3(8.);
  float spread = dot(disp, disp);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = .5 + .43 * sin(t * .88 + 6.28318 * poolHash22(n + g));
      vec2 r = g + o - f;
      float offset = 2. * dot(r, disp);
      vec3 d = dot(r, r) + vec3(spread - offset, 0., spread + offset);
      md2 = min(md2, max(md1, d));
      md1 = min(md1, d);
    }
  }
  vec3 edge = sqrt(md2) - sqrt(max(md1, vec3(0.)));
  vec3 focus = max(vec3(0.), 1. - edge * 2.52);
  return focus * focus * focus * focus;
}

vec3 computeChromaticPoolCaustics(vec3 wp, vec3 wn, float t) {
  float tt = t * (.72 + uWaterAgitation * .30);
  vec2 proj = wp.xz * .58 + wp.y * .21;
  vec2 disp = normalize(uKeyLightDir.xz + vec2(.35, .25)) * (.022 + uWaterAgitation * .008);
  vec3 c1 = poolCausticLayer(proj + tt * vec2(.058, -.044), disp, tt);
  vec3 c2 = poolCausticLayer(proj * 1.54 + tt * vec2(-.048, -.070) + 4.3, disp * 1.1, tt * 1.12);
  float upMask = clamp(wn.y * .58 + .44, .12, 1.);
  return (c1 * .64 + c2 * .56) * (upMask * (.86 + uWaterAgitation * .14));
}

vec4 sampleLevelField(vec2 xz) {
  vec2 uv = (xz - uFieldCenter) / max(uFieldSize, vec2(1.0)) + 0.5;
  return texture2D(uFieldMap, clamp(uv, 0.002, 0.998));
}

struct WetSurface {
  float height;
  float damp;
  float film;
  float rim;
  vec3 normal;
};

WetSurface waterOnTile(vec3 wp, vec3 face, AnalyticalTileDetail tile, float presence, float dist) {
  WetSurface wet = WetSurface(uWaterLevel, 0., 0., 0., tile.glazeNormal);
  float y = wp.y - uWaterLevel;
  if (presence < .015 || y > max(.95, uWetBandHeight * 1.4)) return wet;

  float seam = 1. - tile.groutMask;
  float lip = (1. - tile.bevelProfile) * tile.groutMask;
  float supply = smoothstep(.045, .68, presence);
  float band = max(.04, uWetBandHeight + uWaveSplashScale * .4);
  float base = (1. - smoothstep(0., band, y)) * presence;
  wet.damp = base;
  wet.film = base * .36;
  vec2 uv = (wp.xz - uContactGrid.xy) * uContactGrid.z + .5;
  float nearMask = 1. - smoothstep(5.5, 7.8, dist);
  if (nearMask <= 0. || uContactGrid.z <= 0. || y < -.95) return wet;

  vec4 levels = texture2D(uContactMap, uv);
  wet.height = mix(uWaterLevel, levels.r, nearMask);
  float h = wp.y - levels.r;
  float aa = clamp(tile.filterWidth / uTilePitch, .00045, .013);
  float wick = .003 + .031 * seam + .008 * lip;
  float soaked = 1. - smoothstep(levels.a + wick, levels.a + wick + .016 + .042 * seam, wp.y);
  float wall = 1. - smoothstep(.12, .84, abs(face.y));
  float detail = uWetDetail * wall * (1. - smoothstep(.0018, .006, aa));
  float front = mix(levels.g, levels.b, seam * .8 + lip * .32) + wick;
  float drops = 0.;
  vec2 slope = vec2(0.);
  if (detail > .001 && h > -.012 && wp.y < levels.a + wick + .06) {
    // Gravity runs down fixed paths on the wall. The head tracks the draining
    // film, leaving narrower threads attached to the previous crest.
    float s = abs(face.x) > abs(face.z) ? wp.z : wp.x;
    float drift = poolValueNoise(vec2(s * 41., wp.y * 9.)) - .5;
    float lane = (s + .007 * drift + .0008 * sin(85. * wp.y + s * 46.)) * 27.;
    vec4 seed = poolTileHash4(vec2(floor(lane), 13.));
    float dx = (fract(lane) - .5 - (seed.x - .5) * .56) / 27.;
    float retention = smoothstep(.31, .84, seed.y);
    float r = .0011 + .0022 * seed.z;
    float tail = 1. - smoothstep(r * .22, r * .74 + aa, abs(dx));
    float head = mix(levels.a, levels.b, .21 + .79 * seed.w);
    float lengthWet = levels.a - head;
    float dy = wp.y - head;
    vec2 q = vec2(dx, dy * (.53 + .4 * seed.x)) / r;
    q.x *= 1. + .23 * clamp(q.y, -1., 1.);
    float bead = (1. - smoothstep(.68, 1. + aa / r, length(q)))
               * smoothstep(.004, .018, lengthWet) * retention;
    float thread = tail * smoothstep(0., .006, dy) * (1. - smoothstep(.003, .058, dy))
                 * (1. - smoothstep(-.004, .001, wp.y - levels.a)) * retention;
    drops = max(bead, thread * (.46 + .40 * seed.y));
    float fingers = poolValueNoise(vec2(s * 53., wp.y * 6.));
    front += detail * (min(.14, levels.b - levels.g) * (.09 + .48 * fingers) * (1. - seam)
                      + drift * .011 + .006 * (seed.w - .5) * tail);
    slope = q * (.52 * bead) + vec2(dx / r * thread * .22, 0.);
    slope += vec2(drift, fingers - .5) * .057;
    // Small pinned beads persist between rivulets after the continuous sheet breaks.
    vec2 cell = vec2(s, wp.y) * 68.;
    vec4 pin = poolTileHash4(floor(cell));
    float radius = .045 + .113 * pin.z * pin.z;
    vec2 d = (fract(cell) - .5 + (pin.xy - .5) * .6) / radius;
    float micro = (1. - smoothstep(.52, 1. + aa * 68. / radius, length(d)))
                * smoothstep(.52, .92, pin.w) * smoothstep(.0, .009, levels.a - wp.y)
                * smoothstep(.0, .007, wp.y - front) * (1. - seam);
    drops = max(drops, micro);
    slope += d * (.61 * micro);
    drops *= detail;
  }

  float coverage = 1. - smoothstep(-.004 - aa, .002 + aa, wp.y - front);
  float meniscus = 1. - smoothstep(.0004, .0026 + aa, abs(h - wick * .45));
  float edge = 4. * coverage * (1. - coverage);
  float exposed = smoothstep(-.006, .001, h);
  float gloss = max(coverage, max(drops, meniscus)) * exposed;
  wet.damp = mix(base, supply * max(soaked, max(gloss, base * (.16 + .43 * seam))), nearMask);
  wet.film = mix(wet.film, gloss * supply, nearMask);
  wet.rim = (meniscus * .44 + edge * .22) * wall * supply * nearMask;
  vec3 tangent = abs(face.x) > abs(face.z) ? vec3(0.,0.,1.) : vec3(1.,0.,0.);
  vec3 waterN = mix(tile.glazeNormal, face, .38 + .51 * seam);
  waterN += tangent * slope.x * detail;
  waterN.y += slope.y * detail + wall * (.28 * meniscus + .095 * edge);
  wet.normal = normalize(mix(tile.glazeNormal, waterN, wet.film));
  return wet;
}

vec3 computeTriplanarWeights(vec3 wn) {
  vec3 w = pow(abs(wn), vec3(8.0));
  return w / max(w.x + w.y + w.z, 1e-5);
}
`;

interface TileReliefConfig {
  invTileScale: number;
  tilesPerRepeat: number;
  pomDepthMeters: number;
  groutHalfFrac: number;
  bevelFrac: number;
  normalBoost: number;
  causticMultiplier: number;
  groutRgb: [number, number, number];
  isGlassBlock?: boolean;
}

function injectTriplanarPorcelainShader(
  material: THREE.MeshPhysicalMaterial | THREE.MeshStandardMaterial,
  shared: PoolSharedUniforms,
  cfg: TileReliefConfig
): void {
  const {
    invTileScale,
    tilesPerRepeat,
    pomDepthMeters,
    groutHalfFrac,
    bevelFrac,
    normalBoost,
    causticMultiplier,
    groutRgb,
    isGlassBlock = false
  } = cfg;

  const tilePitch = invTileScale * tilesPerRepeat;
  const groutColorLinear = new THREE.Color(groutRgb[0] / 255, groutRgb[1] / 255, groutRgb[2] / 255).convertSRGBToLinear();

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTilePitch = { value: tilePitch };
    shader.uniforms.uTileScale = { value: invTileScale };
    shader.uniforms.uTilesPerRepeat = { value: tilesPerRepeat };
    shader.uniforms.uPomDepth = { value: pomDepthMeters };
    shader.uniforms.uGroutHalf = { value: groutHalfFrac };
    shader.uniforms.uBevel = { value: bevelFrac };
    shader.uniforms.uNormalBoost = { value: normalBoost };
    shader.uniforms.uCausticGain = { value: causticMultiplier };
    shader.uniforms.uGroutColor = { value: groutColorLinear };
    shader.uniforms.uPoolTime = shared.uPoolTime;
    shader.uniforms.uWaterLevel = shared.uWaterLevel;
    shader.uniforms.uWetBandHeight = shared.uWetBandHeight;
    shader.uniforms.uContactMap = shared.uContactMap;
    shader.uniforms.uContactGrid = shared.uContactGrid;
    shader.uniforms.uWetMirror = shared.uWetMirror;
    shader.uniforms.uWetProjection = shared.uWetProjection;
    shader.uniforms.uWetDetail = shared.uWetDetail;
    shader.uniforms.uCausticStrength = shared.uCausticStrength;
    shader.uniforms.uWallBounceCaustic = shared.uWallBounceCaustic;
    shader.uniforms.uWaveSplashScale = shared.uWaveSplashScale;
    shader.uniforms.uWaterAgitation = shared.uWaterAgitation;
    shader.uniforms.uGrimeStrength = shared.uGrimeStrength;
    shader.uniforms.uCausticColor = shared.uCausticColor;
    shader.uniforms.uKeyLightDir = shared.uKeyLightDir;
    shader.uniforms.uHeightMistColor = shared.uHeightMistColor;
    shader.uniforms.uHeightMistStartY = shared.uHeightMistStartY;
    shader.uniforms.uHeightMistEndY = shared.uHeightMistEndY;
    shader.uniforms.uHeightMistStrength = shared.uHeightMistStrength;
    shader.uniforms.uFieldMap = shared.uFieldMap;
    shader.uniforms.uFieldCenter = shared.uFieldCenter;
    shader.uniforms.uFieldSize = shared.uFieldSize;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        attribute vec4 aEdgeDist;
        varying vec3 vPoolWorldPos;
        varying vec3 vPoolWorldNormal;
        varying vec4 vPoolEdgeDist;`
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
        vec4 poolWp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          poolWp = instanceMatrix * poolWp;
        #endif
        poolWp = modelMatrix * poolWp;
        vPoolWorldPos = poolWp.xyz;
        mat3 poolNormMat = mat3(modelMatrix);
        #ifdef USE_INSTANCING
          poolNormMat = poolNormMat * mat3(instanceMatrix);
        #endif
        vPoolWorldNormal = normalize(poolNormMat * objectNormal);
        vPoolEdgeDist = (aEdgeDist.x + aEdgeDist.y < 0.005) ? vec4(10.0) : aEdgeDist;`
      );

    const isGlassStr = isGlassBlock ? '1.0' : '0.0';

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        ${TRIPLANAR_PORCELAIN_GLSL}`
      )
      .replace(
        '#include <clipping_planes_fragment>',
        `#include <clipping_planes_fragment>
        vec3 triWn = normalize(vPoolWorldNormal);
        vec3 triW = computeTriplanarWeights(triWn);

        // Compute screen-space derivatives strictly BEFORE any silhouette discard
        vec2 poolFwX = fwidth(vPoolWorldPos.zy * uTilePitch);
        vec2 poolFwY = fwidth(vPoolWorldPos.xz * uTilePitch);
        vec2 poolFwZ = fwidth(vPoolWorldPos.xy * uTilePitch);
        float poolFwBase = max(poolFwX.x, poolFwX.y) * triW.x
                         + max(poolFwY.x, poolFwY.y) * triW.y
                         + max(poolFwZ.x, poolFwZ.y) * triW.z;

        vec3 poolCamVec = cameraPosition - vPoolWorldPos;
        float poolViewDist = length(poolCamVec);
        vec3 poolViewDirW = poolCamVec / max(poolViewDist, 1e-4);
        vec3 poolFaceN = dot(triWn, poolViewDirW) >= 0.0 ? triWn : -triWn;

        // Fade POM with both distance and grazing screen-space footprint to eliminate far grazing sparkle & save GPU work
        float poolPomFade = (1.0 - smoothstep(6.5, 15.5, poolViewDist))
                          * (1.0 - smoothstep(0.12, 0.36, poolFwBase));
        PomMarchResult poolPom = marchTriplanarTilePOM(
          vPoolWorldPos,
          poolFaceN,
          poolViewDirW,
          triW,
          vPoolEdgeDist,
          uPomDepth,
          poolPomFade,
          uTilePitch,
          uGroutHalf,
          uBevel,
          ${isGlassStr}
        );

        if (poolPom.clipped) discard;

        vec3 poolPomWp = poolPom.hitWp;
        float poolPomHitDepth = poolPom.hitDepth;

        float poolPomShadow = computeTilePomSelfShadow(
          poolPomWp,
          poolFaceN,
          triW,
          poolPomHitDepth,
          uPomDepth,
          poolPomFade,
          uTilePitch,
          uGroutHalf,
          uBevel,
          ${isGlassStr}
        );

        AnalyticalTileDetail poolTile = evaluateAnalyticalTriplanarTile(
          poolPom,
          triWn,
          triW,
          poolFwX,
          poolFwY,
          poolFwZ,
          uTilePitch,
          uPomDepth,
          uGroutHalf,
          uBevel,
          uNormalBoost,
          ${isGlassStr}
        );

        vec4 poolField = sampleLevelField(vPoolWorldPos.xz + triWn.xz * 0.68);
        vec4 poolFieldSelf = sampleLevelField(vPoolWorldPos.xz);
        float poolWaterNear = max(poolField.r, poolFieldSelf.r * 0.85);
        float poolSunlitWater = max(poolField.g, poolFieldSelf.g * 0.65);
        WetSurface poolFilm = waterOnTile(poolPomWp, poolFaceN, poolTile, poolWaterNear, poolViewDist);
        float poolWet = poolFilm.damp;
        vec3 poolPerturbedWorldN = poolTile.worldNormal;
        float poolKernelRoughness = 0.0;`
      );

    if (invTileScale > 0) {
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <map_fragment>',
          `#ifdef USE_MAP
            float poolInvTile = uTileScale;
            vec4 triCol;
            if (triW.x > 0.98) {
              triCol = texture2D(map, poolPomWp.zy * poolInvTile);
            } else if (triW.y > 0.98) {
              triCol = texture2D(map, poolPomWp.xz * poolInvTile);
            } else if (triW.z > 0.98) {
              triCol = texture2D(map, poolPomWp.xy * poolInvTile);
            } else {
              triCol =
                texture2D(map, poolPomWp.zy * poolInvTile) * triW.x +
                texture2D(map, poolPomWp.xz * poolInvTile) * triW.y +
                texture2D(map, poolPomWp.xy * poolInvTile) * triW.z;
            }

            // Up close, eliminate 170px-per-tile texture magnification blur with infinite-res analytical ceramic + gritty mortar
            float closeSharp = 1.0 - smoothstep(0.012, 0.088, poolTile.filterWidth);
            if (closeSharp > 0.005) {
              // Mip-0 tap at tile interior center (zero grout blur, zero cell-boundary mip jump, preserves mosaic palettes)
              vec3 pureTileBody = textureLod(map, poolTile.tileCenterUv, 0.0).rgb;

              // Snell's law sub-glaze optical refraction parallax (~1.5mm vitreous enamel thickness, IOR 1.54)
              vec3 refrDir = refract(-poolViewDirW, poolTile.glazeNormal, 1.0 / 1.54);
              vec3 subGlazeWp = poolPomWp + refrDir * 0.0026;
              float bodyMottle = (poolValueNoise(subGlazeWp.xz * 12.0 + subGlazeWp.y * 12.0) - 0.5) * 0.022
                               + (poolValueNoise(subGlazeWp.xz * 34.0 - subGlazeWp.y * 34.0) - 0.5) * 0.010;

              // Subtle cool vitreous glaze pooling along the curved ceramic bevel shoulder
              float glazePool = smoothstep(0.08, 0.45, poolTile.bevelProfile) * (1.0 - smoothstep(0.55, 0.98, poolTile.bevelProfile));
              vec3 glazeTint = mix(vec3(1.0), vec3(0.955, 0.988, 0.996), glazePool * 0.65);
              vec3 crispTileCol = pureTileBody * (1.015 + poolTile.toneVar + bodyMottle) * glazeTint;

              // Gritty recessed porous cement mortar with fine mineral sand variation
              vec3 crispGroutCol = uGroutColor * (1.0 + poolTile.mortarGrain * 0.44);

              vec3 analyticalCol = mix(crispGroutCol, crispTileCol, poolTile.groutMask);
              triCol.rgb = mix(triCol.rgb, analyticalCol, closeSharp * 0.92);
            }
            diffuseColor *= triCol;
          #endif`
        )
        .replace(
          '#include <roughnessmap_fragment>',
          `float roughnessFactor = roughness;
          #ifdef USE_ROUGHNESSMAP
            float poolInvTileR = uTileScale;
            float triRough;
            if (triW.x > 0.98) {
              triRough = texture2D(roughnessMap, poolPomWp.zy * poolInvTileR).g;
            } else if (triW.y > 0.98) {
              triRough = texture2D(roughnessMap, poolPomWp.xz * poolInvTileR).g;
            } else if (triW.z > 0.98) {
              triRough = texture2D(roughnessMap, poolPomWp.xy * poolInvTileR).g;
            } else {
              triRough =
                texture2D(roughnessMap, poolPomWp.zy * poolInvTileR).g * triW.x +
                texture2D(roughnessMap, poolPomWp.xz * poolInvTileR).g * triW.y +
                texture2D(roughnessMap, poolPomWp.xy * poolInvTileR).g * triW.z;
            }
            roughnessFactor *= triRough;
          #endif

          // Crisp dual-material separation: porous matte cement mortar (0.92) vs ceramic body under vitreous glaze (0.165)
          float analyticalRough = mix(
            0.92,
            clamp(0.165 + poolTile.roughVar + (1.0 - poolTile.bevelProfile) * 0.048, 0.08, 0.32),
            poolTile.groutMask
          );
          float detailRoughBlend = 1.0 - smoothstep(0.035, 0.25, poolTile.filterWidth);
          roughnessFactor = mix(roughnessFactor, analyticalRough, detailRoughBlend * 0.88);

          // Realistic waterline capillary wetness & specular wet streaks
          roughnessFactor = mix(roughnessFactor, .045, poolFilm.film);`
        )
        .replace(
          '#include <normal_fragment_maps>',
          `#ifdef USE_NORMALMAP_TANGENTSPACE
            poolPerturbedWorldN = normalize(mix(poolTile.worldNormal, poolFilm.normal, poolFilm.film * .84));
            normal = normalize((viewMatrix * vec4(poolPerturbedWorldN, 0.0)).xyz);
          #endif

          vec3 dndu = dFdx(poolPerturbedWorldN);
          vec3 dndv = dFdy(poolPerturbedWorldN);
          float normVariance = 0.34 * (dot(dndu, dndu) + dot(dndv, dndv));
          poolKernelRoughness = min(sqrt(normVariance), 0.24);
          float kernelRough2 = min(1.6 * normVariance, 0.16);
          roughnessFactor = sqrt(clamp(roughnessFactor * roughnessFactor + kernelRough2, 0.001, 1.0));`
        )
        .replace(
          '#include <clearcoat_normal_fragment_maps>',
          `#ifdef USE_CLEARCOAT_NORMALMAP
            // Distinct vitreous glass clearcoat normal with kiln-fired ripples & crisp bevel highlight roll
            clearcoatNormal = normalize((viewMatrix * vec4(poolFilm.normal, 0.0)).xyz);
          #endif`
        )
        .replace(
          '#include <lights_physical_fragment>',
          `#include <lights_physical_fragment>
          #ifdef USE_CLEARCOAT
            // Dry porous cement grout has zero glass glaze (0.0); ceramic face has crisp vitreous glaze (0.97)
            // Wet grout fills with a glossy capillary water meniscus!
            float dryClearcoat = mix(0.0, clearcoat, smoothstep(0.12, 0.78, poolTile.groutMask));
            material.clearcoat = mix(dryClearcoat, .99, poolFilm.film);

            float tileCcRough = clamp(clearcoatRoughness + poolTile.roughVar * 0.50 + (1.0 - poolTile.bevelProfile) * 0.022, 0.026, 0.30);
            float dryCcRough = mix(0.75, tileCcRough, poolTile.groutMask);
            material.clearcoatRoughness = clamp(
              mix(dryCcRough, 0.026, poolFilm.film) + poolKernelRoughness * 0.50,
              0.026,
              1.0
            );
          #endif`
        );
    }

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>

        float macroEnclosureAO = mix(0.78, 1.0, poolFieldSelf.b);
        // Slightly deepen contact AO inside deeply recessed 3D POM cavities & notched corners
        float pomCavityDarken = 1.0 - clamp(poolPomHitDepth * (1.0 - poolTile.groutMask) * 0.22, 0.0, 0.24);
        diffuseColor.rgb *= macroEnclosureAO * poolTile.cavityAO * pomCavityDarken;

        if (uGrimeStrength > 0.01) {
          float dampPatch = poolValueNoise(poolPomWp.xz * 0.32 + poolPomWp.y * 0.34);
          float verticalStreak = poolValueNoise(vec2((poolPomWp.x + poolPomWp.z) * 1.75, poolPomWp.y * 0.15));
          float grimeMask = clamp((dampPatch * 0.62 + verticalStreak * 0.56 - 0.36) * 1.55, 0.0, 1.0) * uGrimeStrength;
          // Grime settles preferentially into recessed porous grout lines
          float groutGrimeBoost = mix(1.45, 0.65, poolTile.groutMask);
          float grimeHeight = mix(0.42, 1.0, poolWet) * grimeMask * groutGrimeBoost;
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.28, 0.34, 0.32), clamp(grimeHeight * 0.62, 0.0, 0.72));
        }

        // Physical wet-porcelain optics: porous cement grout darkens strongly when wet (0.45),
        // while non-porous glazed ceramic tiles stay crisp white (0.92) and gain mirror gloss!
        float wetAlbedoScale = mix(0.45, 0.92, poolTile.groutMask);
        diffuseColor.rgb *= mix(1.0, wetAlbedoScale, poolWet * 0.92);

        diffuseColor.rgb *= mix(vec3(1.), vec3(.73, .83, .87), poolFilm.film);
        float subD = max(0.0, poolFilm.height - poolPomWp.y) * poolWaterNear;
        if (subD > 0.001) {
          vec3 subAbsorb = exp(-subD * vec3(0.46, 0.18, 0.15));
          float abyssFade = exp(-max(0.0, subD - 1.8) * 0.18);
          diffuseColor.rgb *= mix(vec3(1.0), subAbsorb * abyssFade, 0.92);
        }`
      )
      .replace('#include <lights_fragment_begin>', poolLights)
      .replace(
        '#include <lights_fragment_end>',
        `#include <lights_fragment_end>

        // Apply 3D POM bevel & mortar self-shadowing to direct lighting
        reflectedLight.directDiffuse *= poolPomShadow;
        reflectedLight.directSpecular *= mix(0.28, 1.0, poolPomShadow);
        #ifdef USE_CLEARCOAT
          clearcoatSpecularDirect *= mix(0.32, 1.0, poolPomShadow);
        #endif

        float directLitLuma = dot(reflectedLight.directDiffuse, vec3(0.3333));
        float lightGate = clamp(0.18 + directLitLuma * 1.38, 0.0, 1.42);

        float subDepthC = poolFilm.height - poolPomWp.y;
        if (subDepthC > -0.04 && poolWaterNear > 0.1) {
          float underMask = smoothstep(-0.03, 0.14, subDepthC) * poolWaterNear;
          float depthFade = exp(-max(0.0, subDepthC) * 0.19);
          vec3 caustRgb = computeChromaticPoolCaustics(poolPomWp, triWn, uPoolTime);
          reflectedLight.directDiffuse += uCausticColor * caustRgb * (underMask * depthFade * lightGate * uCausticStrength * uCausticGain);
        }

        // Lumen-style upward turquoise/aqua water-to-ceiling & wall indirect radiosity + bounced caustics
        float aboveH = -subDepthC;
        if (aboveH > 0.0 && aboveH < 16.0 && poolWaterNear > 0.02) {
          if (aboveH < 5.2 && poolSunlitWater > 0.02) {
            float heightFade = pow(1.0 - smoothstep(0.0, 5.2, aboveH), 1.65);
            float bounceAngleMask = clamp(0.72 - triWn.y * 0.52, 0.10, 1.0);
            vec3 bCaust = computeChromaticPoolCaustics(
              poolPomWp * 0.86 + vec3(0.0, -aboveH * 0.28, 0.0),
              vec3(0.0, 1.0, 0.0),
              uPoolTime * 0.84
            );
            float bounceEnergy = poolSunlitWater * pow(poolWaterNear, 1.12) * heightFade * bounceAngleMask;
            reflectedLight.indirectDiffuse += uCausticColor * bCaust * (bounceEnergy * uWallBounceCaustic * uCausticGain);
          }

          // Broad soft turquoise/emerald pool radiosity bounce onto ceilings (triWn.y < 0), arches, and walls
          float giHeightAtten = exp(-aboveH * 0.155);
          float ceilingFacing = clamp(-triWn.y * 0.65 + 0.45, 0.12, 1.0);
          float poolRadiosity = (0.25 + 0.75 * poolSunlitWater) * poolWaterNear * giHeightAtten * ceilingFacing;
          reflectedLight.indirectDiffuse += diffuseColor.rgb * uCausticColor * (0.20 * poolRadiosity * uCausticGain);
        }

        float specPeak = max(reflectedLight.directSpecular.r, max(reflectedLight.directSpecular.g, reflectedLight.directSpecular.b));
        if (specPeak > 2.8) {
          float clampedPeak = 2.8 + log(1.0 + (specPeak - 2.8)) * 0.85;
          reflectedLight.directSpecular *= (clampedPeak / specPeak);
        }
        float indSpecPeak = max(reflectedLight.indirectSpecular.r, max(reflectedLight.indirectSpecular.g, reflectedLight.indirectSpecular.b));
        if (indSpecPeak > 2.4) {
          float clampedInd = 2.4 + log(1.0 + (indSpecPeak - 2.4)) * 0.78;
          reflectedLight.indirectSpecular *= (clampedInd / indSpecPeak);
        }`
      )
      .replace(
        '#include <fog_fragment>',
        `#include <fog_fragment>
        // Reuse the water mirror for distant architecture. Fade off-screen
        // rays back to the material's environment lighting.
        if (uWetDetail > .5 && poolFilm.film > .005 && poolViewDist < 7.8) {
          vec3 R = reflect(-poolViewDirW, poolFilm.normal);
          vec4 clip = uWetProjection * vec4(R.x, abs(R.y), R.z, 0.);
          vec2 mirrorUV = .5 + .5 * clip.xy / max(.001, clip.w);
          vec2 boundary = abs(mirrorUV - .5);
          float valid = 1. - smoothstep(.37, .498, max(boundary.x, boundary.y));
          vec3 mirrorColor = min(texture2D(uWetMirror, mirrorUV).rgb, vec3(2.4));
          mirrorColor *= mix(vec3(.24,.54,.61), vec3(1.), smoothstep(-.22,.08,R.y));
          float nv = clamp(dot(poolFilm.normal, poolViewDirW), 0., 1.);
          float fresnel = .035 + .88 * pow(1. - nv, 5.);
          float mask = poolFilm.film * (1. - smoothstep(4., 7.8, poolViewDist));
          gl_FragColor.rgb = mix(gl_FragColor.rgb, mirrorColor, mask * valid * fresnel);
          gl_FragColor.rgb += poolFilm.rim * (.016 + .051 * fresnel) * uCausticColor;
        }
        // Opaque ceramic stores the effective surface roughness in unused HDR alpha.
        gl_FragColor.a = clamp(roughnessFactor, 0.035, 0.96);
        if (uHeightMistStrength > 0.005) {
          float hmVert = smoothstep(uHeightMistStartY, uHeightMistEndY, vPoolWorldPos.y);
          float hmDist = smoothstep(26.0, 138.0, poolViewDist);
          float hmBlend = clamp(hmVert * hmDist * uHeightMistStrength, 0.0, 0.88);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, uHeightMistColor, hmBlend);
        }
        #ifdef USE_COLOR
          float thresholdLightMask = smoothstep(0.03, 0.72, vColor.r);
          gl_FragColor.rgb *= thresholdLightMask;
        #endif`
      );
  };

  material.customProgramCacheKey = () =>
    `triplanar-porcelain-pom-v11-${isGlassBlock}-${invTileScale > 0}`;
}

export async function createPoolMaterialsAsync(
  contact: WaterContact,
  onProgress?: (fraction: number, label: string) => void
): Promise<PoolMaterialSet> {
  onProgress?.(0.02, 'SYNTHESIZING GLAZED PORCELAIN TILE MAPS...');
  const whiteMaps = await generatePorcelainTileMapsAsync(
    1024,
    6,
    [244, 246, 245],
    [142, 150, 154],
    1.65,
    undefined,
    (t) => onProgress?.(0.02 + t * 0.30, 'SYNTHESIZING GLAZED PORCELAIN TILE MAPS...')
  );

  onProgress?.(0.34, 'SYNTHESIZING ARCHITECTURAL MOSAIC TRIM MAPS...');
  const accentMaps = await generatePorcelainTileMapsAsync(
    1024,
    8,
    [118, 136, 140],
    [60, 70, 74],
    1.55,
    undefined,
    (t) => onProgress?.(0.34 + t * 0.24, 'SYNTHESIZING ARCHITECTURAL MOSAIC TRIM MAPS...')
  );

  onProgress?.(0.60, 'SYNTHESIZING COBALT & AZURE MOSAIC MAPS...');
  const cobaltPalette: ReadonlyArray<[number, number, number]> = [
    [26, 86, 148],
    [34, 108, 168],
    [22, 68, 128],
    [48, 136, 182],
    [18, 56, 108],
    [62, 154, 194],
    [30, 96, 158]
  ];
  const cobaltMaps = await generatePorcelainTileMapsAsync(
    1024,
    10,
    [32, 98, 156],
    [18, 38, 58],
    1.68,
    cobaltPalette,
    (t) => onProgress?.(0.60 + t * 0.28, 'SYNTHESIZING COBALT & AZURE MOSAIC MAPS...')
  );

  onProgress?.(0.90, 'SYNTHESIZING GLASS-BLOCK & HARDWARE MAPS...');
  const glassMaps = await generateGlassBlockMapsAsync(512, 4);
  const grateTex = generateStainlessGrateTexture(256);
  const archDoorTex = generateArchitecturalDoorTexture(
    '#cfd8dc',
    '#b2bec4',
    'rgba(72, 84, 90, 0.68)',
    'rgba(248, 252, 254, 0.45)'
  );

  const defaultField = createDefaultFieldTexture();

  const shared: PoolSharedUniforms = {
    ...contact,
    uPoolTime: { value: 0 },
    uWaterLevel: { value: WATER_LEVEL },
    uWetBandHeight: { value: 0.44 },
    uCausticStrength: { value: 0.68 },
    uWallBounceCaustic: { value: 0.32 },
    uWaveSplashScale: { value: 0.2 },
    uWaterAgitation: { value: 1.0 },
    uGrimeStrength: { value: 0.0 },
    uCausticColor: { value: new THREE.Color(0x7ae8df) },
    uKeyLightDir: { value: new THREE.Vector3(-0.35, 0.86, 0.25).normalize() },
    uHeightMistColor: { value: new THREE.Color(0xd8e4e8) },
    uHeightMistStartY: { value: 45.0 },
    uHeightMistEndY: { value: 145.0 },
    uHeightMistStrength: { value: 0.0 },
    uFieldMap: { value: defaultField.texture },
    uFieldCenter: { value: new THREE.Vector2(defaultField.centerX, defaultField.centerZ) },
    uFieldSize: { value: new THREE.Vector2(defaultField.sizeX, defaultField.sizeZ) }
  };

  const whiteTile = new THREE.MeshPhysicalMaterial({
    map: whiteMaps.albedoMap,
    normalMap: whiteMaps.normalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughnessMap: whiteMaps.roughnessMap,
    roughness: 1.0,
    metalness: 0.0,
    clearcoat: 0.97,
    clearcoatRoughness: 0.038,
    clearcoatNormalMap: whiteMaps.normalMap,
    clearcoatNormalScale: new THREE.Vector2(0.55, 0.55),
    ior: 1.54,
    vertexColors: true
  });
  injectTriplanarPorcelainShader(whiteTile, shared, {
    invTileScale: 1.0 / 2.4,
    tilesPerRepeat: 6.0,
    pomDepthMeters: 0.0175,
    groutHalfFrac: 0.021,
    bevelFrac: 0.042,
    normalBoost: 1.12,
    causticMultiplier: 1.0,
    groutRgb: [142, 150, 154]
  });

  const accentTile = new THREE.MeshPhysicalMaterial({
    map: accentMaps.albedoMap,
    normalMap: accentMaps.normalMap,
    normalScale: new THREE.Vector2(0.80, 0.80),
    roughnessMap: accentMaps.roughnessMap,
    roughness: 0.98,
    metalness: 0.02,
    clearcoat: 0.95,
    clearcoatRoughness: 0.044,
    clearcoatNormalMap: accentMaps.normalMap,
    clearcoatNormalScale: new THREE.Vector2(0.50, 0.50),
    ior: 1.54,
    vertexColors: true
  });
  injectTriplanarPorcelainShader(accentTile, shared, {
    invTileScale: 1.0 / 1.6,
    tilesPerRepeat: 8.0,
    pomDepthMeters: 0.0125,
    groutHalfFrac: 0.025,
    bevelFrac: 0.056,
    normalBoost: 1.02,
    causticMultiplier: 0.88,
    groutRgb: [60, 70, 74]
  });

  const cobaltMosaicTile = new THREE.MeshPhysicalMaterial({
    map: cobaltMaps.albedoMap,
    normalMap: cobaltMaps.normalMap,
    normalScale: new THREE.Vector2(0.88, 0.88),
    roughnessMap: cobaltMaps.roughnessMap,
    roughness: 0.92,
    metalness: 0.04,
    clearcoat: 0.97,
    clearcoatRoughness: 0.036,
    clearcoatNormalMap: cobaltMaps.normalMap,
    clearcoatNormalScale: new THREE.Vector2(0.56, 0.56),
    ior: 1.55,
    vertexColors: true
  });
  injectTriplanarPorcelainShader(cobaltMosaicTile, shared, {
    invTileScale: 1.0 / 1.4,
    tilesPerRepeat: 10.0,
    pomDepthMeters: 0.0095,
    groutHalfFrac: 0.028,
    bevelFrac: 0.064,
    normalBoost: 1.08,
    causticMultiplier: 0.92,
    groutRgb: [18, 38, 58]
  });

  const glassBlock = new THREE.MeshPhysicalMaterial({
    map: glassMaps.albedoMap,
    normalMap: glassMaps.normalMap,
    normalScale: new THREE.Vector2(0.95, 0.95),
    roughnessMap: glassMaps.roughnessMap,
    roughness: 0.28,
    metalness: 0.0,
    clearcoat: 0.98,
    clearcoatRoughness: 0.042,
    ior: 1.52,
    emissive: new THREE.Color(0xd2eaef),
    emissiveMap: glassMaps.albedoMap,
    emissiveIntensity: 0.45
  });
  injectTriplanarPorcelainShader(glassBlock, shared, {
    invTileScale: 1.0 / 0.88,
    tilesPerRepeat: 4.0,
    pomDepthMeters: 0.0185,
    groutHalfFrac: 0.042,
    bevelFrac: 0.135,
    normalBoost: 1.15,
    causticMultiplier: 0.35,
    groutRgb: [172, 179, 181],
    isGlassBlock: true
  });

  const chromeMetal = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xe4ecf0),
    roughness: 0.11,
    metalness: 0.96
  });

  const weatheredSteel = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x58656c),
    roughness: 0.31,
    metalness: 0.89
  });

  const stainlessGrate = new THREE.MeshStandardMaterial({
    map: grateTex,
    roughness: 0.30,
    metalness: 0.89,
    color: new THREE.Color(0xd8e2e6)
  });

  const darkTrussMetal = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x1f2b30),
    roughness: 0.54,
    metalness: 0.80
  });

  const cubeFrameMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x0d1216),
    roughness: 0.36,
    metalness: 0.48
  });

  const waterSheetMat = createWaterSheetMaterial(shared.uPoolTime, shared.uKeyLightDir);

  const brushedBrass = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xdcb46c),
    roughness: 0.22,
    metalness: 0.91
  });

  const paintedDoor = new THREE.MeshPhysicalMaterial({
    map: archDoorTex,
    roughness: 0.32,
    metalness: 0.08,
    clearcoat: 0.60,
    clearcoatRoughness: 0.14
  });

  onProgress?.(1.0, 'MATERIALS INITIALIZED');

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
    sharedUniforms: shared,

    configureForLevel({
      tileTint,
      accentTint,
      wetBandHeight,
      causticStrength,
      wallBounceCaustic,
      waveAmplitude,
      waterAgitation = 1.0,
      keyLightDir,
      grimeStrength,
      causticColor,
      glassGlowColor,
      glassGlowIntensity,
      heightMistColor,
      heightMistStartY,
      heightMistEndY,
      heightMistStrength,
      fieldData
    }) {
      whiteTile.color.setHex(tileTint);
      accentTile.color.setHex(accentTint);
      glassBlock.emissive.setHex(glassGlowColor);
      glassBlock.emissiveIntensity = glassGlowIntensity;

      shared.uWetBandHeight.value = wetBandHeight;
      shared.uCausticStrength.value = causticStrength;
      shared.uWallBounceCaustic.value = wallBounceCaustic;
      shared.uWaveSplashScale.value = Math.max(0.0, waveAmplitude - 0.18);
      shared.uWaterAgitation.value = waterAgitation;
      if (keyLightDir) {
        shared.uKeyLightDir.value.copy(keyLightDir).normalize();
      }
      shared.uGrimeStrength.value = grimeStrength;
      shared.uCausticColor.value.copy(causticColor);
      shared.uHeightMistColor.value.setHex(heightMistColor);
      shared.uHeightMistStartY.value = heightMistStartY;
      shared.uHeightMistEndY.value = heightMistEndY;
      shared.uHeightMistStrength.value = heightMistStrength;
      shared.uFieldMap.value = fieldData.texture;
      shared.uFieldCenter.value.set(fieldData.centerX, fieldData.centerZ);
      shared.uFieldSize.value.set(fieldData.sizeX, fieldData.sizeZ);
    },

    update(elapsedTime: number) {
      shared.uPoolTime.value = elapsedTime;
    },

    dispose() {
      defaultField.texture.dispose();
      whiteMaps.albedoMap.dispose();
      whiteMaps.normalMap.dispose();
      whiteMaps.roughnessMap.dispose();
      accentMaps.albedoMap.dispose();
      accentMaps.normalMap.dispose();
      accentMaps.roughnessMap.dispose();
      cobaltMaps.albedoMap.dispose();
      cobaltMaps.normalMap.dispose();
      cobaltMaps.roughnessMap.dispose();
      glassMaps.albedoMap.dispose();
      glassMaps.normalMap.dispose();
      glassMaps.roughnessMap.dispose();
      grateTex.dispose();
      archDoorTex.dispose();
      whiteTile.dispose();
      accentTile.dispose();
      cobaltMosaicTile.dispose();
      glassBlock.dispose();
      chromeMetal.dispose();
      weatheredSteel.dispose();
      stainlessGrate.dispose();
      darkTrussMetal.dispose();
      cubeFrameMat.dispose();
      waterSheetMat.dispose();
      brushedBrass.dispose();
      paintedDoor.dispose();
    }
  };
}
