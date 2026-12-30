export type TileKind = 'white' | 'accent' | 'cobalt' | 'glass';

export interface TilePixels {
  size: number;
  aData: Uint8ClampedArray<ArrayBuffer>;
  rData: Uint8ClampedArray<ArrayBuffer>;
  normalData: Uint8Array<ArrayBuffer>;
}

export function generateTilePixels(kind: TileKind): TilePixels {
  if (kind === 'glass') return generateGlassBlockMaps(512, 4);
  if (kind === 'white') return generatePorcelainTileMaps(1024, 6, [244, 246, 245], [142, 150, 154], 1.65);
  if (kind === 'accent') return generatePorcelainTileMaps(1024, 8, [118, 136, 140], [60, 70, 74], 1.55);
  const cobaltPalette: ReadonlyArray<[number, number, number]> = [
    [26, 86, 148],
    [34, 108, 168],
    [22, 68, 128],
    [48, 136, 182],
    [18, 56, 108],
    [62, 154, 194],
    [30, 96, 158]
  ];
  return generatePorcelainTileMaps(1024, 10, [32, 98, 156], [18, 38, 58], 1.68, cobaltPalette);
}

function hash2D(x: number, y: number, seed = 1337): number {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function generatePorcelainTileMaps(
  size = 1024,
  tilesPerSide = 6,
  baseRgb: [number, number, number] = [244, 246, 245],
  groutRgb: [number, number, number] = [142, 150, 154],
  normalStrength = 1.75,
  paletteVariants?: ReadonlyArray<[number, number, number]>
): TilePixels {
  const tilePx = size / tilesPerSide;
  const groutHalfPx = Math.max(1.8, tilePx * 0.021);
  const bevelPx = Math.max(3.8, tilePx * 0.048);

  const aData = new Uint8ClampedArray(size * size * 4);
  const rData = new Uint8ClampedArray(size * size * 4);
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

  for (let y = 0; y < size; y++) {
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

  const normalData = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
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

  return { size, aData, rData, normalData };
}

function generateGlassBlockMaps(size = 512, blocksPerSide = 4): TilePixels {
  const blockPx = size / blocksPerSide;
  const mortarHalfPx = blockPx * 0.045;

  const aData = new Uint8ClampedArray(size * size * 4);
  const rData = new Uint8ClampedArray(size * size * 4);
  const heights = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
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

  return { size, aData, rData, normalData };
}
