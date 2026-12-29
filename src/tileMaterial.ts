import * as THREE from 'three';
import { LevelFieldData, WATER_LEVEL } from './types';

export interface PoolSharedUniforms {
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
  const groutHalfPx = Math.max(2.0, tilePx * 0.026);
  const bevelPx = Math.max(5.5, tilePx * 0.105);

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
      tileTone[idx] = (hash2D(tx, ty, 19) - 0.5) * 6.0;
      tileWarm[idx] = (hash2D(tx, ty, 41) - 0.5) * 3.2;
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

        const edgeDist = Math.min(distX, distY);
        const nx = lx / tilePx - 0.5;
        const ny = ly / tilePx - 0.5;

        const dxIn = Math.max(0, bevelPx - Math.max(0, distX - groutHalfPx));
        const dyIn = Math.max(0, bevelPx - Math.max(0, distY - groutHalfPx));
        const cornerDist = Math.hypot(dxIn, dyIn);
        const tRaw = Math.max(0, Math.min(1, 1.0 - cornerDist / bevelPx));
        const pillowProfile = tRaw * tRaw * (3.0 - 2.0 * tRaw);

        const gRaw = Math.max(0, Math.min(1, (edgeDist - groutHalfPx) / 2.2));
        const groutBlend = gRaw * gRaw * (3.0 - 2.0 * gRaw);

        const mortarTex = (hash2D(x, y, 509) - 0.5) * 9.0;
        const groutCavity = 0.78 + 0.22 * Math.min(1, edgeDist / Math.max(1, groutHalfPx));
        const gr = (groutRgb[0] + mortarTex) * groutCavity;
        const gg = (groutRgb[1] + mortarTex) * groutCavity;
        const gb = (groutRgb[2] + mortarTex) * groutCavity;

        const grooveAO = 0.91 + 0.09 * pillowProfile;
        const tone = tileTone[tileIdx];
        const warm = tileWarm[tileIdx];

        const tr = Math.max(0, Math.min(255, (tileBaseR[tileIdx] + tone + warm) * grooveAO));
        const tg = Math.max(0, Math.min(255, (tileBaseG[tileIdx] + tone) * grooveAO));
        const tb = Math.max(0, Math.min(255, (tileBaseB[tileIdx] + tone - warm * 0.45) * grooveAO));

        aData[rgbaIdx] = Math.round(gr + (tr - gr) * groutBlend);
        aData[rgbaIdx + 1] = Math.round(gg + (tg - gg) * groutBlend);
        aData[rgbaIdx + 2] = Math.round(gb + (tb - gb) * groutBlend);
        aData[rgbaIdx + 3] = 255;

        const ph = tilePhase[tileIdx];
        const glazeWave =
          Math.sin(nx * 5.2 + ph) * Math.cos(ny * 4.8 - ph * 0.7) * 0.011 * pillowProfile;

        const groutH = 0.06 + 0.07 * Math.sin(Math.min(1, edgeDist / Math.max(1, groutHalfPx)) * Math.PI * 0.5);
        const centerDome = (1.0 - (nx * nx + ny * ny) * 0.48) * 0.038;
        const tileH =
          0.28 +
          0.60 * pillowProfile +
          centerDome +
          glazeWave +
          tileTiltX[tileIdx] * nx +
          tileTiltY[tileIdx] * ny;
        heights[pIdx] = Math.max(0, Math.min(1, groutH + (tileH - groutH) * groutBlend));

        const groutR = 0.90;
        const tileR = 0.11 + tileRough[tileIdx] + (1.0 - pillowProfile) * 0.065;
        const rByte = Math.round(
          Math.max(18, Math.min(245, (groutR + (tileR - groutR) * groutBlend) * 255))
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
uniform float uPomDepth;
uniform float uGroutHalf;
uniform float uBevel;
uniform float uNormalBoost;
uniform float uCausticGain;
uniform float uPoolTime;
uniform float uWaterLevel;
uniform float uWetBandHeight;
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

// Infinite-resolution analytical 3D ceramic tile / glass-block heightfield in physical tile units (1.0 = 1 tile)
float evalTileHeight2D(vec2 tc, float groutHalf, float bevelW, float isGlass) {
  vec2 cell = floor(tc);
  vec2 loc = tc - cell;
  vec4 rnd = poolTileHash4(cell);

  vec2 ed2 = min(loc, 1.0 - loc);
  float edgeDist = min(ed2.x, ed2.y);

  float gBlend = smoothstep(groutHalf * 0.68, groutHalf * 1.38, edgeDist);
  vec2 dIn = max(vec2(0.0), vec2(bevelW) - max(vec2(0.0), ed2 - groutHalf));
  float cDist = length(dIn);
  float bRaw = clamp(1.0 - cDist / max(bevelW, 1e-4), 0.0, 1.0);
  float pillow = bRaw * bRaw * (3.0 - 2.0 * bRaw);

  vec2 centered = loc - 0.5;
  if (isGlass > 0.5) {
    float wave = sin(centered.x * 9.4 + rnd.w * 6.2831) * cos(centered.y * 9.4 - rnd.x * 6.2831) * 0.13;
    float blockH = clamp(0.30 + 0.56 * pillow + wave * pillow, 0.14, 1.0);
    return mix(0.05, blockH, gBlend);
  }

  // Per-tile 3D seating offset, 2-axis micro-tilt, cushion bevel, and kiln-fired ceramic dome
  float tilt = (rnd.x - 0.5) * 0.082 * centered.x + (rnd.y - 0.5) * 0.082 * centered.y;
  float seat = (rnd.z - 0.5) * 0.052;
  float dome = (0.25 - dot(centered, centered)) * 0.095;
  float kilnWave = sin(centered.x * 5.6 + rnd.w * 6.2831) * cos(centered.y * 5.2 - rnd.z * 6.2831) * 0.014 * pillow;
  float groutMeniscus = 0.035 + 0.085 * clamp(edgeDist / max(groutHalf, 1e-4), 0.0, 1.0);
  float tileH = clamp(0.25 + 0.67 * pillow + dome + kilnWave + tilt + seat, 0.16, 1.0);
  return mix(groutMeniscus, tileH, gBlend);
}

float evalTriplanarTileHeight(
  vec3 wp,
  vec3 tw,
  float tilePitch,
  float groutHalf,
  float bevelW,
  float isGlass
) {
  vec3 weights = tw;
  if (tw.x > 0.78) weights = vec3(1, 0, 0);
  if (tw.y > 0.78) weights = vec3(0, 1, 0);
  if (tw.z > 0.78) weights = vec3(0, 0, 1);

  float h = 0.0;
  if (weights.x > 0.04) h += evalTileHeight2D(wp.zy * tilePitch, groutHalf, bevelW, isGlass) * weights.x;
  if (weights.y > 0.04) h += evalTileHeight2D(wp.xz * tilePitch, groutHalf, bevelW, isGlass) * weights.y;
  if (weights.z > 0.04) h += evalTileHeight2D(wp.xy * tilePitch, groutHalf, bevelW, isGlass) * weights.z;
  return h;
}

// World-Tangent-Plane Parallax Occlusion Mapping (works seamlessly across boxes, cylinders, arches & ramps!)
vec3 marchTriplanarTilePOM(
  vec3 wp,
  vec3 nFace,
  vec3 V,
  vec3 tw,
  float pomDepthMeters,
  float pomFade,
  float tilePitch,
  float groutHalf,
  float bevelW,
  float isGlass,
  out float outHitDepth
) {
  outHitDepth = 0.0;
  if (pomFade <= 0.015 || pomDepthMeters <= 0.0005) return wp;

  float NdotV = clamp(dot(nFace, V), 0.17, 1.0);
  vec3 fullOffset = -(V / NdotV - nFace) * (pomDepthMeters * pomFade);

  float stepFloat = mix(13.0, 5.0, NdotV) * mix(1.0, 0.45, 1.0 - pomFade);
  int numSteps = clamp(int(stepFloat), 4, 13);
  float layerStep = 1.0 / float(numSteps);

  float currLayerDepth = 0.0;
  float prevLayerDepth = 0.0;
  float currSurfDepth = 1.0 - evalTriplanarTileHeight(wp, tw, tilePitch, groutHalf, bevelW, isGlass);
  float prevSurfDepth = currSurfDepth;

  for (int i = 0; i < numSteps; i++) {
    if (currLayerDepth >= currSurfDepth) break;
    prevLayerDepth = currLayerDepth;
    prevSurfDepth = currSurfDepth;
    currLayerDepth += layerStep;
    currSurfDepth = 1.0 - evalTriplanarTileHeight(wp + fullOffset * currLayerDepth, tw, tilePitch, groutHalf, bevelW, isGlass);
  }

  float afterDepth = currSurfDepth - currLayerDepth;
  float beforeDepth = prevSurfDepth - prevLayerDepth;
  float denom = afterDepth - beforeDepth;
  float weight = abs(denom) > 1e-4 ? clamp(afterDepth / denom, 0.0, 1.0) : 0.5;
  float refinedDepth = mix(currLayerDepth, prevLayerDepth, weight);

  // Single secant refinement tap for razor-clean bevel silhouettes
  float midSurf = 1.0 - evalTriplanarTileHeight(wp + fullOffset * refinedDepth, tw, tilePitch, groutHalf, bevelW, isGlass);
  refinedDepth = clamp(mix(refinedDepth, midSurf, 0.42), 0.0, 1.0);

  outHitDepth = refinedDepth;
  return wp + fullOffset * refinedDepth;
}

// Physical 3D POM Self-Shadowing inside recessed mortar grooves and ceramic bevel shoulders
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
  if (pomFade <= 0.02 || hitDepth <= 0.045) return 1.0;
  vec3 L = normalize(uKeyLightDir);
  float NdotL = dot(nFace, L);
  if (NdotL <= 0.04) return 1.0;

  vec3 lightTang = (L / max(NdotL, 0.20) - nFace) * (pomDepthMeters * pomFade);
  float h0 = 1.0 - hitDepth;
  float occ = 0.0;

  for (int i = 1; i <= 4; i++) {
    float frac = float(i) * 0.25;
    float rayH = h0 + hitDepth * frac;
    float sampleH = evalTriplanarTileHeight(pomWp + lightTang * (hitDepth * frac), tw, tilePitch, groutHalf, bevelW, isGlass);
    occ = max(occ, (sampleH - rayH) * (1.18 - 0.38 * frac));
  }

  float grazeFade = smoothstep(0.04, 0.24, NdotL);
  return 1.0 - clamp(occ * 2.75, 0.0, 0.64) * pomFade * grazeFade;
}

struct AnalyticalTileDetail {
  vec3 worldNormal;
  float groutMask;     // 0.0 in recessed grout, 1.0 on glazed ceramic face
  float bevelProfile;  // 0.0 at tile rim, 1.0 on tile plateau
  float cavityAO;      // 3D mortar joint ambient cavity occlusion
  float roughVar;      // per-tile roughness variation
  float toneVar;       // per-tile subtle porcelain tone variation
  float filterWidth;   // screen-space derivative footprint for AA
};

void evalPlaneTileMetrics(
  vec2 tc,
  float fw,
  float groutHalf,
  float bevelW,
  float isGlass,
  out vec2 outGrad,
  out float outGroutMask,
  out float outBevel,
  out float outCavityAO,
  out float outRoughVar,
  out float outToneVar
) {
  vec2 cell = floor(tc);
  vec2 loc = tc - cell;
  vec4 rnd = poolTileHash4(cell);

  vec2 ed2 = min(loc, 1.0 - loc);
  float edgeDist = min(ed2.x, ed2.y);

  // Derivative-filtered AA transitions so distant 1,000-story walls never shimmer or moire!
  float aa = max(fw * 1.25, 0.0025);
  outGroutMask = smoothstep(groutHalf - aa * 0.45, groutHalf + groutHalf * 0.42 + aa, edgeDist);

  vec2 dIn = max(vec2(0.0), vec2(bevelW) - max(vec2(0.0), ed2 - groutHalf));
  float bRaw = clamp(1.0 - length(dIn) / max(bevelW, 1e-4), 0.0, 1.0);
  outBevel = bRaw * bRaw * (3.0 - 2.0 * bRaw);

  float rawCavity = mix(0.68 + 0.14 * clamp(edgeDist / max(groutHalf, 1e-4), 0.0, 1.0), 0.93 + 0.07 * outBevel, outGroutMask);
  float distantBlend = clamp(fw * 2.2, 0.0, 1.0);
  outCavityAO = mix(rawCavity, 0.96, distantBlend);
  outRoughVar = (rnd.x - 0.5) * 0.038 * (1.0 - distantBlend);
  outToneVar = (rnd.y - 0.5) * 0.026 * (1.0 - distantBlend);

  float eps = clamp(fw * 0.70, 0.0032, 0.14);
  float detailAtten = 1.0 / (1.0 + fw * fw * 24.0);
  if (detailAtten > 0.02) {
    float hR = evalTileHeight2D(tc + vec2(eps, 0.0), groutHalf, bevelW, isGlass);
    float hL = evalTileHeight2D(tc - vec2(eps, 0.0), groutHalf, bevelW, isGlass);
    float hU = evalTileHeight2D(tc + vec2(0.0, eps), groutHalf, bevelW, isGlass);
    float hD = evalTileHeight2D(tc - vec2(0.0, eps), groutHalf, bevelW, isGlass);

    // Fine porous cement micro-grain strictly inside the recessed grout lines up close
    float mortarGrain = 0.0;
    if (fw < 0.025 && outGroutMask < 0.85) {
      float gNx = poolValueNoise(tc * 92.0 + vec2(0.35, 0.0)) - poolValueNoise(tc * 92.0 - vec2(0.35, 0.0));
      float gNy = poolValueNoise(tc * 92.0 + vec2(0.0, 0.35)) - poolValueNoise(tc * 92.0 - vec2(0.0, 0.35));
      mortarGrain = (1.0 - outGroutMask) * (1.0 - smoothstep(0.008, 0.025, fw)) * 0.24;
      outGrad = vec2((hR - hL) / (2.0 * eps), (hU - hD) / (2.0 * eps)) * detailAtten + vec2(gNx, gNy) * mortarGrain;
    } else {
      outGrad = vec2((hR - hL) / (2.0 * eps), (hU - hD) / (2.0 * eps)) * detailAtten;
    }
  } else {
    outGrad = vec2(0.0);
  }
}

AnalyticalTileDetail evaluateAnalyticalTriplanarTile(
  vec3 pomWp,
  vec3 baseWp,
  vec3 wn,
  vec3 tw,
  float tilePitch,
  float groutHalf,
  float bevelW,
  float normalStrength,
  float isGlass
) {
  // Compute derivatives on un-marched baseWp to avoid POM step-boundary derivative spikes!
  vec2 fwX = fwidth(baseWp.zy * tilePitch);
  vec2 fwY = fwidth(baseWp.xz * tilePitch);
  vec2 fwZ = fwidth(baseWp.xy * tilePitch);
  float fw = max(fwX.x, fwX.y) * tw.x + max(fwY.x, fwY.y) * tw.y + max(fwZ.x, fwZ.y) * tw.z;

  vec2 gX = vec2(0.0), gY = vec2(0.0), gZ = vec2(0.0);
  float gm = 0.0, bv = 0.0, ao = 0.0, rv = 0.0, tv = 0.0;

  if (tw.x > 0.02) {
    float gmX, bvX, aoX, rvX, tvX;
    evalPlaneTileMetrics(pomWp.zy * tilePitch, max(fwX.x, fwX.y), groutHalf, bevelW, isGlass, gX, gmX, bvX, aoX, rvX, tvX);
    gm += gmX * tw.x; bv += bvX * tw.x; ao += aoX * tw.x; rv += rvX * tw.x; tv += tvX * tw.x;
  }
  if (tw.y > 0.02) {
    float gmY, bvY, aoY, rvY, tvY;
    evalPlaneTileMetrics(pomWp.xz * tilePitch, max(fwY.x, fwY.y), groutHalf, bevelW, isGlass, gY, gmY, bvY, aoY, rvY, tvY);
    gm += gmY * tw.y; bv += bvY * tw.y; ao += aoY * tw.y; rv += rvY * tw.y; tv += tvY * tw.y;
  }
  if (tw.z > 0.02) {
    float gmZ, bvZ, aoZ, rvZ, tvZ;
    evalPlaneTileMetrics(pomWp.xy * tilePitch, max(fwZ.x, fwZ.y), groutHalf, bevelW, isGlass, gZ, gmZ, bvZ, aoZ, rvZ, tvZ);
    gm += gmZ * tw.z; bv += bvZ * tw.z; ao += aoZ * tw.z; rv += rvZ * tw.z; tv += tvZ * tw.z;
  }

  float nScale = 0.085 * normalStrength;
  vec2 tnX = -gX * nScale;
  vec2 tnY = -gY * nScale;
  vec2 tnZ = -gZ * nScale;

  vec3 wX = vec3(wn.x, wn.y + tnX.y * sign(wn.x + 1e-5), wn.z + tnX.x);
  vec3 wY = vec3(wn.x + tnY.x, wn.y, wn.z + tnY.y * sign(wn.y + 1e-5));
  vec3 wZ = vec3(wn.x + tnZ.x * sign(wn.z + 1e-5), wn.y + tnZ.y, wn.z);

  AnalyticalTileDetail res;
  res.worldNormal = normalize(wX * tw.x + wY * tw.y + wZ * tw.z);
  res.groutMask = clamp(gm, 0.0, 1.0);
  res.bevelProfile = clamp(bv, 0.0, 1.0);
  res.cavityAO = clamp(ao, 0.5, 1.0);
  res.roughVar = rv;
  res.toneVar = tv;
  res.filterWidth = fw;
  return res;
}

float poolCausticLayer(vec2 uv, float t) {
  vec2 n = floor(uv);
  vec2 f = fract(uv);
  float md1 = 8.0;
  float md2 = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = poolHash22(n + g);
      o = 0.5 + 0.43 * sin(t * 0.88 + 6.28318 * o);
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < md1) {
        md2 = md1;
        md1 = d;
      } else if (d < md2) {
        md2 = d;
      }
    }
  }
  float edge = sqrt(md2) - sqrt(md1);
  return pow(clamp(1.0 - edge * 2.52, 0.0, 1.0), 4.0);
}

// Dual-layer chromatic prismatic caustics scaling dynamically with water agitation level
vec3 computeChromaticPoolCaustics(vec3 wp, vec3 wn, float t) {
  float agitSpeed = 0.72 + uWaterAgitation * 0.30;
  float tt = t * agitSpeed;
  vec2 proj = wp.xz * 0.58 + wp.y * 0.21;
  vec2 drift1 = vec2(tt * 0.058, -tt * 0.044);
  vec2 drift2 = vec2(-tt * 0.048, -tt * 0.070);

  // Subtle physical R/G/B refractive dispersion across caustic focal lines
  vec2 disp = normalize(uKeyLightDir.xz + vec2(0.35, 0.25)) * (0.022 + uWaterAgitation * 0.008);

  float c1R = poolCausticLayer(proj + drift1 + disp, tt);
  float c1G = poolCausticLayer(proj + drift1, tt);
  float c1B = poolCausticLayer(proj + drift1 - disp, tt);

  float c2G = poolCausticLayer(proj * 1.54 + drift2 + 4.3, tt * 1.12);
  float c2B = poolCausticLayer(proj * 1.54 + drift2 - disp * 1.1 + 4.3, tt * 1.12);

  vec3 net = clamp(
    vec3(c1R, c1G, c1B) * 0.64 + vec3(c2G * 0.92, c2G, c2B) * 0.56,
    vec3(0.0),
    vec3(1.25)
  );
  float agitGain = 0.86 + uWaterAgitation * 0.14;
  float upMask = clamp(wn.y * 0.58 + 0.44, 0.12, 1.0);
  return net * (upMask * agitGain);
}

vec4 sampleLevelField(vec2 xz) {
  vec2 uv = (xz - uFieldCenter) / max(uFieldSize, vec2(1.0)) + 0.5;
  return texture2D(uFieldMap, clamp(uv, 0.002, 0.998));
}

float computeWetFactor(vec3 wp, float waterPresence, out float outWetStreak) {
  outWetStreak = 0.0;
  if (waterPresence < 0.02) return 0.0;
  float hAbove = wp.y - uWaterLevel;
  if (hAbove < 0.0) {
    outWetStreak = waterPresence;
    return waterPresence;
  }
  float tide1 = poolValueNoise(wp.xz * 1.18 + vec2(wp.x * 0.18, wp.z * 0.18));
  float streakNoise = poolValueNoise(vec2((wp.x + wp.z) * 4.4, wp.y * 0.55));
  float microDrip = poolValueNoise(vec2((wp.x - wp.z) * 11.5, wp.y * 1.35));
  float agitBoost = uWaterAgitation * 0.08 + uWaveSplashScale * 0.25;
  float band = (uWetBandHeight + tide1 * (0.14 + agitBoost) + streakNoise * 0.12) * waterPresence;
  float capillary = (1.0 - smoothstep(-0.015, max(0.05, band), hAbove)) * waterPresence;
  outWetStreak = clamp((streakNoise * 0.65 + microDrip * 0.35 - 0.38) * 2.2, 0.0, 1.0)
               * (1.0 - smoothstep(0.0, max(0.12, band * 1.65), hAbove)) * waterPresence;
  return clamp(max(capillary, outWetStreak * 0.58), 0.0, 1.0);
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
    isGlassBlock = false
  } = cfg;

  const tilePitch = invTileScale * tilesPerRepeat;

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTilePitch = { value: tilePitch };
    shader.uniforms.uTileScale = { value: invTileScale };
    shader.uniforms.uPomDepth = { value: pomDepthMeters };
    shader.uniforms.uGroutHalf = { value: groutHalfFrac };
    shader.uniforms.uBevel = { value: bevelFrac };
    shader.uniforms.uNormalBoost = { value: normalBoost };
    shader.uniforms.uCausticGain = { value: causticMultiplier };
    shader.uniforms.uPoolTime = shared.uPoolTime;
    shader.uniforms.uWaterLevel = shared.uWaterLevel;
    shader.uniforms.uWetBandHeight = shared.uWetBandHeight;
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
        varying vec3 vPoolWorldPos;
        varying vec3 vPoolWorldNormal;`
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
        vPoolWorldNormal = normalize(poolNormMat * objectNormal);`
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

        vec3 poolCamVec = cameraPosition - vPoolWorldPos;
        float poolViewDist = length(poolCamVec);
        vec3 poolViewDirW = poolCamVec / max(poolViewDist, 1e-4);
        vec3 poolFaceN = dot(triWn, poolViewDirW) >= 0.0 ? triWn : -triWn;

        float poolPomFade = 1.0 - smoothstep(6.5, 15.5, poolViewDist);
        float poolPomHitDepth = 0.0;
        vec3 poolPomWp = marchTriplanarTilePOM(
          vPoolWorldPos,
          poolFaceN,
          poolViewDirW,
          triW,
          uPomDepth,
          poolPomFade,
          uTilePitch,
          uGroutHalf,
          uBevel,
          ${isGlassStr},
          poolPomHitDepth
        );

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
          poolPomWp,
          vPoolWorldPos,
          triWn,
          triW,
          uTilePitch,
          uGroutHalf,
          uBevel,
          uNormalBoost,
          ${isGlassStr}
        );

        vec4 poolField = sampleLevelField(vPoolWorldPos.xz + triWn.xz * 0.68);
        vec4 poolFieldSelf = sampleLevelField(vPoolWorldPos.xz);
        float poolWaterNear = max(poolField.r, poolFieldSelf.r * 0.85);
        float poolSunlitWater = max(poolField.g, poolFieldSelf.g * 0.65);
        float poolWetStreak = 0.0;
        float poolWet = computeWetFactor(vPoolWorldPos, poolWaterNear, poolWetStreak);
        vec3 poolPerturbedWorldN = poolTile.worldNormal;
        float poolKernelRoughness = 0.0;`
      );

    if (invTileScale > 0) {
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <map_fragment>',
          `#ifdef USE_MAP
            float poolInvTile = uTileScale;
            vec4 triCol =
              texture2D(map, poolPomWp.zy * poolInvTile) * triW.x +
              texture2D(map, poolPomWp.xz * poolInvTile) * triW.y +
              texture2D(map, poolPomWp.xy * poolInvTile) * triW.z;

            // Blend razor-sharp infinite-res analytical grout & porcelain glaze over close-up texture to eliminate 170px magnification blur
            float closeSharp = 1.0 - smoothstep(0.012, 0.095, poolTile.filterWidth);
            vec3 crispTileCol = triCol.rgb * (1.02 + poolTile.toneVar);
            vec3 crispGroutCol = triCol.rgb * 0.94;
            triCol.rgb = mix(triCol.rgb, mix(crispGroutCol, crispTileCol, poolTile.groutMask), closeSharp * 0.68);
            diffuseColor *= triCol;
          #endif`
        )
        .replace(
          '#include <roughnessmap_fragment>',
          `float roughnessFactor = roughness;
          #ifdef USE_ROUGHNESSMAP
            float poolInvTileR = uTileScale;
            float triRough =
              texture2D(roughnessMap, poolPomWp.zy * poolInvTileR).g * triW.x +
              texture2D(roughnessMap, poolPomWp.xz * poolInvTileR).g * triW.y +
              texture2D(roughnessMap, poolPomWp.xy * poolInvTileR).g * triW.z;
            roughnessFactor *= triRough;
          #endif

          // Crisp dual-material separation: porous matte grout (0.89) vs glossy glazed ceramic face (0.105 ± var)
          float analyticalRough = mix(
            0.89,
            clamp(0.105 + poolTile.roughVar + (1.0 - poolTile.bevelProfile) * 0.055, 0.055, 0.28),
            poolTile.groutMask
          );
          float detailRoughBlend = 1.0 - smoothstep(0.04, 0.28, poolTile.filterWidth);
          roughnessFactor = mix(roughnessFactor, analyticalRough, detailRoughBlend * 0.82);

          // Realistic waterline capillary wetness & specular wet streaks
          float wetTargetRough = mix(0.20, 0.032, poolTile.groutMask);
          roughnessFactor = mix(roughnessFactor, wetTargetRough, clamp(poolWet * 0.92 + poolWetStreak * 0.35, 0.0, 0.96));`
        )
        .replace(
          '#include <normal_fragment_maps>',
          `#ifdef USE_NORMALMAP_TANGENTSPACE
            poolPerturbedWorldN = poolTile.worldNormal;
            normal = normalize((viewMatrix * vec4(poolPerturbedWorldN, 0.0)).xyz);
          #endif

          vec3 dndu = dFdx(poolPerturbedWorldN);
          vec3 dndv = dFdy(poolPerturbedWorldN);
          float normVariance = 0.38 * (dot(dndu, dndu) + dot(dndv, dndv));
          poolKernelRoughness = min(sqrt(normVariance), 0.24);
          float kernelRough2 = min(1.8 * normVariance, 0.18);
          roughnessFactor = sqrt(clamp(roughnessFactor * roughnessFactor + kernelRough2, 0.001, 1.0));`
        )
        .replace(
          '#include <clearcoat_normal_fragment_maps>',
          `#ifdef USE_CLEARCOAT_NORMALMAP
            // Clearcoat glaze has slightly smoother cushion curvature than underlying porcelain body
            vec3 ccWorldN = normalize(mix(triWn, poolTile.worldNormal, 0.76));
            clearcoatNormal = normalize((viewMatrix * vec4(ccWorldN, 0.0)).xyz);
          #endif`
        )
        .replace(
          '#include <lights_physical_fragment>',
          `#include <lights_physical_fragment>
          #ifdef USE_CLEARCOAT
            // Grout joints are matte porous cement when dry (clearcoat -> 0.03), becoming glossy water-filled meniscus when wet!
            float dryClearcoat = mix(0.03, clearcoat, poolTile.groutMask);
            material.clearcoat = clamp(mix(dryClearcoat, 0.98, clamp(poolWet * 0.92 + poolWetStreak * 0.45, 0.0, 1.0)), 0.0, 1.0);

            float tileCcRough = clamp(clearcoatRoughness + poolTile.roughVar * 0.55 + (1.0 - poolTile.bevelProfile) * 0.024, 0.030, 0.35);
            float dryCcRough = mix(0.65, tileCcRough, poolTile.groutMask);
            material.clearcoatRoughness = clamp(
              mix(dryCcRough, 0.028, clamp(poolWet * 0.92 + poolWetStreak * 0.40, 0.0, 1.0)) + poolKernelRoughness * 0.55,
              0.028,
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
        diffuseColor.rgb *= macroEnclosureAO * poolTile.cavityAO;

        if (uGrimeStrength > 0.01) {
          float dampPatch = poolValueNoise(poolPomWp.xz * 0.32 + poolPomWp.y * 0.34);
          float verticalStreak = poolValueNoise(vec2((poolPomWp.x + poolPomWp.z) * 1.75, poolPomWp.y * 0.15));
          float grimeMask = clamp((dampPatch * 0.62 + verticalStreak * 0.56 - 0.36) * 1.55, 0.0, 1.0) * uGrimeStrength;
          // Grime settles preferentially into recessed porous grout lines
          float groutGrimeBoost = mix(1.45, 0.65, poolTile.groutMask);
          float grimeHeight = mix(0.42, 1.0, poolWet) * grimeMask * groutGrimeBoost;
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.28, 0.34, 0.32), clamp(grimeHeight * 0.62, 0.0, 0.72));
        }

        // Physical wet-porcelain optics: porous cement grout darkens strongly when wet (0.48),
        // while non-porous glazed ceramic tiles stay crisp white (0.91) and gain mirror gloss!
        float wetAlbedoScale = mix(0.48, 0.91, poolTile.groutMask);
        diffuseColor.rgb *= mix(1.0, wetAlbedoScale, poolWet * 0.92);

        float subD = max(0.0, uWaterLevel - vPoolWorldPos.y) * poolWaterNear;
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
        reflectedLight.directSpecular *= mix(0.35, 1.0, poolPomShadow);
        #ifdef USE_CLEARCOAT
          clearcoatSpecularDirect *= mix(0.40, 1.0, poolPomShadow);
        #endif

        float directLitLuma = dot(reflectedLight.directDiffuse, vec3(0.3333));
        float lightGate = clamp(0.18 + directLitLuma * 1.38, 0.0, 1.42);

        float subDepthC = uWaterLevel - vPoolWorldPos.y;
        if (subDepthC > -0.04 && poolWaterNear > 0.1) {
          float underMask = smoothstep(-0.03, 0.14, subDepthC) * poolWaterNear;
          float depthFade = exp(-max(0.0, subDepthC) * 0.19);
          vec3 caustRgb = computeChromaticPoolCaustics(poolPomWp, triWn, uPoolTime);
          reflectedLight.directDiffuse += uCausticColor * caustRgb * (underMask * depthFade * lightGate * uCausticStrength * uCausticGain);
        }

        // Lumen-style upward turquoise/aqua water-to-ceiling & wall indirect radiosity + bounced caustics
        float aboveH = vPoolWorldPos.y - uWaterLevel;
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
    `triplanar-porcelain-pom-v7-${isGlassBlock}-${invTileScale > 0}`;
}

export async function createPoolMaterialsAsync(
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
    clearcoat: 0.94,
    clearcoatRoughness: 0.052,
    clearcoatNormalMap: whiteMaps.normalMap,
    clearcoatNormalScale: new THREE.Vector2(0.55, 0.55),
    ior: 1.53,
    vertexColors: true
  });
  injectTriplanarPorcelainShader(whiteTile, shared, {
    invTileScale: 1.0 / 2.4,
    tilesPerRepeat: 6.0,
    pomDepthMeters: 0.0155,
    groutHalfFrac: 0.028,
    bevelFrac: 0.105,
    normalBoost: 1.15,
    causticMultiplier: 1.0
  });

  const accentTile = new THREE.MeshPhysicalMaterial({
    map: accentMaps.albedoMap,
    normalMap: accentMaps.normalMap,
    normalScale: new THREE.Vector2(0.80, 0.80),
    roughnessMap: accentMaps.roughnessMap,
    roughness: 0.98,
    metalness: 0.02,
    clearcoat: 0.92,
    clearcoatRoughness: 0.058,
    clearcoatNormalMap: accentMaps.normalMap,
    clearcoatNormalScale: new THREE.Vector2(0.50, 0.50),
    ior: 1.53,
    vertexColors: true
  });
  injectTriplanarPorcelainShader(accentTile, shared, {
    invTileScale: 1.0 / 1.6,
    tilesPerRepeat: 8.0,
    pomDepthMeters: 0.0110,
    groutHalfFrac: 0.033,
    bevelFrac: 0.115,
    normalBoost: 1.10,
    causticMultiplier: 0.88
  });

  const cobaltMosaicTile = new THREE.MeshPhysicalMaterial({
    map: cobaltMaps.albedoMap,
    normalMap: cobaltMaps.normalMap,
    normalScale: new THREE.Vector2(0.88, 0.88),
    roughnessMap: cobaltMaps.roughnessMap,
    roughness: 0.92,
    metalness: 0.04,
    clearcoat: 0.95,
    clearcoatRoughness: 0.048,
    clearcoatNormalMap: cobaltMaps.normalMap,
    clearcoatNormalScale: new THREE.Vector2(0.56, 0.56),
    ior: 1.54,
    vertexColors: true
  });
  injectTriplanarPorcelainShader(cobaltMosaicTile, shared, {
    invTileScale: 1.0 / 1.4,
    tilesPerRepeat: 10.0,
    pomDepthMeters: 0.0085,
    groutHalfFrac: 0.036,
    bevelFrac: 0.125,
    normalBoost: 1.18,
    causticMultiplier: 0.92
  });

  const glassBlock = new THREE.MeshPhysicalMaterial({
    map: glassMaps.albedoMap,
    normalMap: glassMaps.normalMap,
    normalScale: new THREE.Vector2(0.95, 0.95),
    roughnessMap: glassMaps.roughnessMap,
    roughness: 0.28,
    metalness: 0.0,
    clearcoat: 0.96,
    clearcoatRoughness: 0.048,
    ior: 1.52,
    emissive: new THREE.Color(0xd2eaef),
    emissiveMap: glassMaps.albedoMap,
    emissiveIntensity: 0.45
  });
  injectTriplanarPorcelainShader(glassBlock, shared, {
    invTileScale: 1.0 / 0.88,
    tilesPerRepeat: 4.0,
    pomDepthMeters: 0.0175,
    groutHalfFrac: 0.044,
    bevelFrac: 0.145,
    normalBoost: 1.25,
    causticMultiplier: 0.35,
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
