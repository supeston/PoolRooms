import * as THREE from 'three';
import { BuiltLevel, ZoneDefinition } from '../types';
import { PoolMaterialSet } from '../tileMaterial';
import { PoolLevelBuilder, yieldBuildFrame } from './levelUtils';

export async function buildStage02InfiniteCauseway(
  materials: PoolMaterialSet,
  onProgress?: (t: number, msg: string) => void
): Promise<BuiltLevel> {
  onProgress?.(0.04, 'FLOODING 520M INFINITE HORIZON SEA...');
  const b = new PoolLevelBuilder(materials, new THREE.Color(2.35, 2.58, 2.74));

  const shadowRig = b.createShadowKeyLight({
    color: 0xdff0f8,
    intensity: 2.35,
    offsetX: -28,
    offsetY: 74,
    offsetZ: 24,
    frustumHalfSize: 92
  });

  const abyssFloorY = -18.0;
  const wallTopY = 1.65;
  const lowCeilY = 14.0; // Lofty 14m ceiling so the LED grid forms a majestic infinite vanishing fan!
  const weirCeilY = 36.0;
  const weirDeckY = 22.0;

  // OPEN-HORIZON MAP: Visual LED ceiling & dark sea stretch 760m × 480m into seamless fog (ZERO visible box walls!)
  const horizonMinX = -380.0;
  const horizonMaxX = 380.0;
  const horizonSouthZ = 320.0;
  const seaWeirSplitZ = -96.0;
  const weirWallZ = -124.0;

  // Safe invisible boundary far out in dense mist so the player can never swim off the map edge
  const playBoundX = 148.0;
  const playBoundSouthZ = 136.0;
  b.colliders.push(
    { minX: -playBoundX - 2.0, maxX: -playBoundX, minY: abyssFloorY, maxY: lowCeilY + 2.0, minZ: weirWallZ - 4, maxZ: playBoundSouthZ + 2, climbable: false, blocksWater: false },
    { minX: playBoundX, maxX: playBoundX + 2.0, minY: abyssFloorY, maxY: lowCeilY + 2.0, minZ: weirWallZ - 4, maxZ: playBoundSouthZ + 2, climbable: false, blocksWater: false },
    { minX: -playBoundX - 2.0, maxX: playBoundX + 2.0, minY: abyssFloorY, maxY: lowCeilY + 2.0, minZ: playBoundSouthZ, maxZ: playBoundSouthZ + 2.0, climbable: false, blocksWater: false }
  );

  // Deep abyssal basin floor stretching far beneath the infinite sea
  b.addBlock(horizonMinX, horizonMaxX, abyssFloorY - 2.0, abyssFloorY, weirWallZ - 4, horizonSouthZ, materials.accentTile, {
    climbable: false
  });

  // Floating open-horizon arrival island (X: -9..+9, Z: 88..102) — turning around reveals infinite water & lights behind you too!
  b.addBlock(-9.0, 9.0, abyssFloorY, wallTopY, 88.0, 102.0, materials.whiteTile, { climbable: true });
  // Clean freestanding ladders on unobstructed flat faces (far from any wall junctions!)
  b.addChromePoolLadder({ x: -9.0, z: 95.0, normalX: -1, normalZ: 0, minY: -5.2, maxY: wallTopY, topExitOffset: 1.0, deckReturn: true, style: 'chrome' });
  b.addChromePoolLadder({ x: 9.0, z: 95.0, normalX: 1, normalZ: 0, minY: -5.2, maxY: wallTopY, topExitOffset: 1.0, deckReturn: true, style: 'chrome' });

  onProgress?.(0.18, 'CONSTRUCTING EXPANSIVE RAISED CAUSEWAY WALL-MAZE...');
  await yieldBuildFrame();

  const addCausewayWall = (
    x0: number,
    x1: number,
    z0: number,
    z1: number,
    underwaterArch?: { along: 'X' | 'Z'; center: number; width: number }
  ) => {
    const minX = Math.min(x0, x1);
    const maxX = Math.max(x0, x1);
    const minZ = Math.min(z0, z1);
    const maxZ = Math.max(z0, z1);

    if (!underwaterArch) {
      b.addBlock(minX, maxX, abyssFloorY, wallTopY, minZ, maxZ, materials.whiteTile, {
        climbable: true,
        blocksWater: true
      });
      return;
    }

    const hw = underwaterArch.width * 0.5;
    if (underwaterArch.along === 'X') {
      const a0 = Math.max(minX, underwaterArch.center - hw);
      const a1 = Math.min(maxX, underwaterArch.center + hw);
      if (a0 > minX + 0.1) b.addBlock(minX, a0, abyssFloorY, wallTopY, minZ, maxZ, materials.whiteTile, { climbable: true });
      if (maxX > a1 + 0.1) b.addBlock(a1, maxX, abyssFloorY, wallTopY, minZ, maxZ, materials.whiteTile, { climbable: true });
      b.addBlock(a0, a1, -1.2, wallTopY, minZ, maxZ, materials.whiteTile, { climbable: true, blocksWater: true });
      b.addBlock(a0, a1, abyssFloorY, -6.8, minZ, maxZ, materials.whiteTile, { climbable: false });
      b.addRecessedUnderwaterLamp({
        x: (a0 + a1) * 0.5,
        y: -2.6,
        z: maxZ + 0.02,
        normalX: 0,
        normalZ: 1,
        color: 0x6ceef2,
        intensity: 24,
        distance: 22
      });
    } else {
      const a0 = Math.max(minZ, underwaterArch.center - hw);
      const a1 = Math.min(maxZ, underwaterArch.center + hw);
      if (a0 > minZ + 0.1) b.addBlock(minX, maxX, abyssFloorY, wallTopY, minZ, a0, materials.whiteTile, { climbable: true });
      if (maxZ > a1 + 0.1) b.addBlock(minX, maxX, abyssFloorY, wallTopY, a1, maxZ, materials.whiteTile, { climbable: true });
      b.addBlock(minX, maxX, -1.2, wallTopY, a0, a1, materials.whiteTile, { climbable: true, blocksWater: true });
      b.addBlock(minX, maxX, abyssFloorY, -6.8, a0, a1, materials.whiteTile, { climbable: false });
      b.addRecessedUnderwaterLamp({
        x: maxX + 0.02,
        y: -2.6,
        z: (a0 + a1) * 0.5,
        normalX: 1,
        normalZ: 0,
        color: 0x6ceef2,
        intensity: 24,
        distance: 22
      });
    }
  };

  const wHalf = 0.92; // Crisp 1.84m raised tiled causeway wall crest (Photo 1 signature look!)

  // --- ICONIC ENTRY SPINE & FOREGROUND ZIGZAG (Photo 1 framing!) ---
  addCausewayWall(-wHalf, wHalf, 56.0, 88.0);
  // Central Entry Hub Island (X: -5..+5, Z: 51..61); West wall leaves at X=-5, Z=56; East wall clean & open!
  b.addBlock(-5.0, 5.0, abyssFloorY, wallTopY, 51.0, 61.0, materials.whiteTile, { climbable: true });
  // Ladders placed cleanly on the wide unobstructed EAST face (X=5, Z=56) and NORTH face (X=0, Z=51) — ZERO wall overlap!
  b.addChromePoolLadder({ x: 5.0, z: 56.0, normalX: 1, normalZ: 0, minY: -5.4, maxY: wallTopY, topExitOffset: 1.0, deckReturn: true, style: 'chrome' });
  b.addChromePoolLadder({ x: 0.0, z: 51.0, normalX: 0, normalZ: -1, minY: -5.4, maxY: wallTopY, topExitOffset: 1.0, deckReturn: true, style: 'chrome' });

  addCausewayWall(-38.0, -5.0, 56.0 - wHalf, 56.0 + wHalf, { along: 'X', center: -20.0, width: 6.4 });
  addCausewayWall(-38.0 - wHalf, -38.0 + wHalf, 26.0, 56.0 + wHalf);
  addCausewayWall(-38.0 - wHalf, 36.0, 26.0 - wHalf, 26.0 + wHalf, { along: 'X', center: 0.0, width: 7.4 });
  addCausewayWall(36.0 - wHalf, 36.0 + wHalf, 26.0 - wHalf, 72.0);
  addCausewayWall(14.0, 36.0 + wHalf, 72.0 - wHalf, 72.0 + wHalf);

  // --- CENTRAL SUNKEN TURQUOISE COURT (X: -12..+12, Z: -12..+12) ---
  b.addBlock(-12.0, 12.0, abyssFloorY, -0.36, -12.0, 12.0, materials.whiteTile, { climbable: true });
  b.addSubmergedPoolDrain(0, -0.36, 0, 2.2);
  b.addBlock(-19.0, -14.0, abyssFloorY, wallTopY, -16.0, 16.0, materials.whiteTile, { climbable: true });
  b.addBlock(14.0, 19.0, abyssFloorY, wallTopY, -16.0, 16.0, materials.whiteTile, { climbable: true });
  // Ladders strictly centered on clean 32m flat inner/outer faces!
  b.addChromePoolLadder({ x: -14.0, z: 0.0, normalX: 1, normalZ: 0, minY: -0.36, maxY: wallTopY, topExitOffset: 1.0, deckReturn: true, style: 'chrome' });
  b.addChromePoolLadder({ x: 14.0, z: 0.0, normalX: -1, normalZ: 0, minY: -0.36, maxY: wallTopY, topExitOffset: 1.0, deckReturn: true, style: 'chrome' });
  b.addChromePoolLadder({ x: -19.0, z: 0.0, normalX: -1, normalZ: 0, minY: -5.4, maxY: wallTopY, topExitOffset: 1.0, deckReturn: true, style: 'chrome' });
  b.addChromePoolLadder({ x: 19.0, z: 0.0, normalX: 1, normalZ: 0, minY: -5.4, maxY: wallTopY, topExitOffset: 1.0, deckReturn: true, style: 'chrome' });

  addCausewayWall(-16.5 - wHalf, -16.5 + wHalf, 16.0, 26.0);
  addCausewayWall(16.5 - wHalf, 16.5 + wHalf, 16.0, 26.0);

  // --- EXPANSIVE WEST & EAST HORIZON MAZE WINGS (reaching ±128m + distant phantom horizon walls!) ---
  // West Wing
  addCausewayWall(-78.0, -38.0, 56.0 - wHalf, 56.0 + wHalf);
  addCausewayWall(-78.0 - wHalf, -78.0 + wHalf, -18.0, 56.0 + wHalf, { along: 'Z', center: 18.0, width: 7.4 });
  addCausewayWall(-114.0, -78.0, 22.0 - wHalf, 22.0 + wHalf);
  addCausewayWall(-114.0 - wHalf, -114.0 + wHalf, -64.0, 68.0, { along: 'Z', center: -20.0, width: 7.4 });
  addCausewayWall(-114.0 - wHalf, -48.0, -64.0 - wHalf, -64.0 + wHalf);
  addCausewayWall(-78.0, -19.0, -16.0 - wHalf, -16.0 + wHalf, { along: 'X', center: -48.0, width: 7.0 });
  addCausewayWall(-48.0 - wHalf, -48.0 + wHalf, -84.0, -16.0 + wHalf, { along: 'Z', center: -44.0, width: 7.0 });
  b.addBlock(-83.0, -73.0, abyssFloorY, wallTopY, -23.0, -11.0, materials.whiteTile, { climbable: true });
  b.addChromePoolLadder({ x: -78.0, z: -23.0, normalX: 0, normalZ: -1, minY: -5.4, maxY: wallTopY, topExitOffset: 1.0, deckReturn: true, style: 'chrome' });

  // East Wing
  addCausewayWall(36.0, 78.0, 46.0 - wHalf, 46.0 + wHalf);
  addCausewayWall(78.0 - wHalf, 78.0 + wHalf, -28.0, 46.0 + wHalf, { along: 'Z', center: 10.0, width: 7.4 });
  addCausewayWall(78.0, 114.0, 10.0 - wHalf, 10.0 + wHalf);
  addCausewayWall(114.0 - wHalf, 114.0 + wHalf, -70.0, 74.0, { along: 'Z', center: -30.0, width: 7.4 });
  addCausewayWall(48.0, 114.0 + wHalf, -70.0 - wHalf, -70.0 + wHalf);
  addCausewayWall(19.0, 78.0, -28.0 - wHalf, -28.0 + wHalf, { along: 'X', center: 48.0, width: 7.0 });
  addCausewayWall(48.0 - wHalf, 48.0 + wHalf, -84.0, -28.0 + wHalf);
  b.addBlock(73.0, 83.0, abyssFloorY, wallTopY, -34.0, -22.0, materials.whiteTile, { climbable: true });
  b.addChromePoolLadder({ x: 78.0, z: -34.0, normalX: 0, normalZ: -1, minY: -5.4, maxY: wallTopY, topExitOffset: 1.0, deckReturn: true, style: 'chrome' });

  // Distant atmospheric silhouette causeway walls floating out in the mist (±165m & South +145m) reinforcing true infinity!
  for (const [wx0, wx1, wz0, wz1] of [
    [-195, -155, 40, 42],
    [-195, -193, -55, 42],
    [155, 195, 28, 30],
    [193, 195, -60, 30],
    [-65, 65, 148, 150],
    [-145, -75, 116, 118],
    [75, 145, 122, 124]
  ] as const) {
    b.addBlock(wx0, wx1, -4.0, wallTopY, wz0, wz1, materials.whiteTile, { collide: false, castShadow: false });
  }

  // --- NORTHERN MAZE CONVERGENCE & APPROACH TO THE SHEER WEIR ---
  addCausewayWall(-28.0 - wHalf, 28.0 + wHalf, -16.0 - wHalf, -16.0 + wHalf, { along: 'X', center: 0.0, width: 7.4 });
  addCausewayWall(-28.0 - wHalf, -28.0 + wHalf, -84.0, -16.0 + wHalf);
  addCausewayWall(28.0 - wHalf, 28.0 + wHalf, -84.0, -16.0 + wHalf);
  addCausewayWall(-48.0, 48.0, -52.0 - wHalf, -52.0 + wHalf, { along: 'X', center: 0.0, width: 8.4 });
  addCausewayWall(-48.0, 48.0, -84.0 - wHalf, -84.0 + wHalf);

  // Twin broad approach bridges crossing into the 36m North Weir Chasm
  addCausewayWall(-28.0 - 1.5, -28.0 + 1.5, weirWallZ + 4.0, -84.0);
  addCausewayWall(28.0 - 1.5, 28.0 + 1.5, weirWallZ + 4.0, -84.0);
  // Central observation pier jutting out toward the colossal glossy Weir Wall (Photo 4 viewpoint!)
  b.addBlock(-2.6, 2.6, abyssFloorY, wallTopY, -106.0, -84.0, materials.whiteTile, { climbable: true });
  b.addChromePoolLadder({ x: 0.0, z: -106.0, normalX: 0, normalZ: -1, minY: -5.4, maxY: wallTopY, topExitOffset: 1.0, deckReturn: true, style: 'chrome' });

  // --- 520M × 336M INFINITE GLOWING SQUARE LED CEILING GRID AT Y = 14.0M (Photos 1 & 3!) ---
  onProgress?.(0.36, 'INSTALLING 2,400+ INFINITE HORIZON LED PANELS AT 14M...');
  await yieldBuildFrame();

  b.addInfiniteCeilingLightGrid({
    minX: horizonMinX,
    maxX: horizonMaxX,
    minZ: seaWeirSplitZ,
    maxZ: horizonSouthZ,
    ceilingY: lowCeilY,
    spacingX: 8.6,
    spacingZ: 8.6,
    panelW: 2.85,
    panelD: 2.85,
    panelColor: new THREE.Color(2.45, 2.72, 2.88),
    lightColor: 0xecf7fc,
    lightIntensity: 95,
    lightDistance: 72,
    lightGridStride: 14,
    collide: false
  });
  // Lightweight ceiling collider across playable zone only
  b.colliders.push({
    minX: -playBoundX,
    maxX: playBoundX,
    minY: lowCeilY,
    maxY: lowCeilY + 1.2,
    minZ: seaWeirSplitZ,
    maxZ: playBoundSouthZ,
    climbable: false,
    blocksWater: false
  });

  // --- COLOSSAL 36M NORTH WEIR CHASM & TOWERING 22M GLOSSY LADDER WALL (Photo 4!) ---
  onProgress?.(0.50, 'ERECTING 36M NORTH WEIR CHASM & 22M VERTICAL LADDERS...');
  await yieldBuildFrame();

  // Soaring transverse ceiling step rising from 14m to 36m stretching into fog left & right!
  b.addBlock(horizonMinX, horizonMaxX, lowCeilY, weirCeilY + 1.4, seaWeirSplitZ - 1.8, seaWeirSplitZ + 0.4, materials.whiteTile, {
    climbable: false,
    blocksWater: false
  });

  // Colossal sheer white-tiled weir wall stretching 520m into fog left & right, rising from -18m underwater to Y = 22.0m!
  // Open stair bay carved cleanly at X = -84..-48 for the West Grand Stair Tower, backed solidly at Z = -139.6..-138.0!
  b.addBlock(-48.0, horizonMaxX, abyssFloorY, weirDeckY, weirWallZ - 14.0, weirWallZ, materials.whiteTile, { climbable: false });
  b.addBlock(horizonMinX, -84.0, abyssFloorY, weirDeckY, weirWallZ - 14.0, weirWallZ, materials.whiteTile, { climbable: false });
  b.addBlock(-84.0, -48.0, abyssFloorY, wallTopY, weirWallZ - 14.0, weirWallZ, materials.whiteTile, { climbable: false });
  b.addBlock(-85.0, -47.0, abyssFloorY, weirDeckY + 0.5, weirWallZ - 15.6, weirWallZ - 13.8, materials.whiteTile, { climbable: false });

  // Boarding docks & shallow luminous shelf along the base of the colossal glossy wall
  b.addBlock(-38.0, 38.0, abyssFloorY, -0.42, weirWallZ, weirWallZ + 4.8, materials.whiteTile, { climbable: true });
  b.addBlock(-34.0, -22.0, abyssFloorY, wallTopY, weirWallZ, weirWallZ + 4.8, materials.whiteTile, { climbable: true });
  b.addBlock(22.0, 34.0, abyssFloorY, wallTopY, weirWallZ, weirWallZ + 4.8, materials.whiteTile, { climbable: true });
  b.addStaircase({
    axis: '+X',
    startPos: -22.0,
    endPos: -16.0,
    crossMin: weirWallZ,
    crossMax: weirWallZ + 4.8,
    startY: wallTopY,
    endY: -0.42,
    baseY: -0.6,
    steps: 9
  });
  b.addStaircase({
    axis: '-X',
    startPos: 22.0,
    endPos: 16.0,
    crossMin: weirWallZ,
    crossMax: weirWallZ + 4.8,
    startY: wallTopY,
    endY: -0.42,
    baseY: -0.6,
    steps: 9
  });

  // Three monumental 22m-tall Photo-4 vertical ladders bolted cleanly onto the sheer glossy tiled wall!
  b.addChromePoolLadder({
    x: 0.0,
    z: weirWallZ,
    normalX: 0,
    normalZ: 1,
    minY: -4.8,
    maxY: weirDeckY,
    topExitX: 0.0,
    topExitZ: weirWallZ - 1.5,
    deckReturn: true,
    style: 'chrome'
  });
  b.addChromePoolLadder({
    x: -28.0,
    z: weirWallZ,
    normalX: 0,
    normalZ: 1,
    minY: wallTopY,
    maxY: weirDeckY,
    topExitX: -28.0,
    topExitZ: weirWallZ - 1.5,
    deckReturn: true,
    style: 'chrome'
  });
  b.addChromePoolLadder({
    x: 28.0,
    z: weirWallZ,
    normalX: 0,
    normalZ: 1,
    minY: wallTopY,
    maxY: weirDeckY,
    topExitX: 28.0,
    topExitZ: weirWallZ - 1.5,
    deckReturn: true,
    style: 'chrome'
  });

  // Alternate West Grand Stair Tower (-84..-48) climbing smoothly from wallTopY (1.65) -> mid (11.8) -> weirDeckY (22.0)!
  b.addBlock(-84.0, -46.0, abyssFloorY, wallTopY, weirWallZ, -84.0, materials.whiteTile, { climbable: true });
  b.addStaircase({
    axis: '-X',
    startPos: -48.0,
    endPos: -76.0,
    crossMin: -112.0,
    crossMax: -103.0,
    startY: wallTopY,
    endY: 11.8,
    baseY: 1.0,
    steps: 38
  });
  b.addBlock(-84.0, -76.0, 1.0, 11.8, weirWallZ - 14.0, -103.0, materials.whiteTile, { climbable: true, blocksWater: false });
  b.addStaircase({
    axis: '+X',
    startPos: -76.0,
    endPos: -48.0,
    crossMin: weirWallZ - 12.0,
    crossMax: weirWallZ - 2.0,
    startY: 11.8,
    endY: weirDeckY,
    baseY: 11.0,
    steps: 38
  });

  // Upper Weir Gallery Overlook handrails (generous openings at all 3 ladder exits X = -28, 0, +28)
  b.addChromeHandrail({ axis: 'X', crossPos: weirWallZ - 0.25, startAlong: -47.0, endAlong: -29.6, deckY: weirDeckY, collide: true });
  b.addChromeHandrail({ axis: 'X', crossPos: weirWallZ - 0.25, startAlong: -26.4, endAlong: -1.6, deckY: weirDeckY, collide: true });
  b.addChromeHandrail({ axis: 'X', crossPos: weirWallZ - 0.25, startAlong: 1.6, endAlong: 26.4, deckY: weirDeckY, collide: true });
  b.addChromeHandrail({ axis: 'X', crossPos: weirWallZ - 0.25, startAlong: 29.6, endAlong: 84.0, deckY: weirDeckY, collide: true });

  // 36m High LED Grid Ceiling over the North Weir Chasm stretching far into fog!
  b.addInfiniteCeilingLightGrid({
    minX: horizonMinX,
    maxX: horizonMaxX,
    minZ: weirWallZ - 14.0,
    maxZ: seaWeirSplitZ,
    ceilingY: weirCeilY,
    spacingX: 8.6,
    spacingZ: 8.6,
    panelW: 3.0,
    panelD: 3.0,
    panelColor: new THREE.Color(2.55, 2.78, 2.94),
    lightColor: 0xeef8ff,
    lightIntensity: 185,
    lightDistance: 92,
    lightGridStride: 10,
    collide: false
  });
  b.colliders.push({
    minX: -playBoundX,
    maxX: playBoundX,
    minY: weirCeilY,
    maxY: weirCeilY + 1.4,
    minZ: weirWallZ - 14.0,
    maxZ: seaWeirSplitZ,
    climbable: false,
    blocksWater: false
  });

  // --- NORTH LOCK DESCENT & EXIT PORTAL (Z: -138 .. -204) ---
  onProgress?.(0.64, 'CONSTRUCTING NORTH LOCK DESCENT & EXIT BASIN...');
  await yieldBuildFrame();

  const backWallZ = weirWallZ - 12.2; // -136.2 (overlapped by Weir Deck down to -138 so threshold floor is 100% flush!)
  b.addSmoothArchedWall({
    orientation: 'Z',
    planeMin: backWallZ - 1.8,
    planeMax: backWallZ,
    spanMin: horizonMinX,
    spanMax: horizonMaxX,
    openCenter: 0,
    openWidth: 10.4,
    floorY: weirDeckY,
    springY: weirDeckY + 5.2,
    topY: weirCeilY + 1.4
  });

  const stairStartZ = backWallZ - 1.8; // -138.0
  const stairEndZ = stairStartZ - 48.0; // -186.0
  const exitEndZ = stairEndZ - 16.0; // -202.0

  b.addStaircase({
    axis: '-Z',
    startPos: stairStartZ,
    endPos: stairEndZ,
    crossMin: -5.2,
    crossMax: 5.2,
    startY: weirDeckY,
    endY: -0.42,
    baseY: -1.4,
    steps: 84
  });
  b.addBlock(-5.6, 5.6, -1.6, -0.42, exitEndZ, stairEndZ, materials.whiteTile, { climbable: false });
  b.addBlock(-7.4, -5.2, -1.6, weirCeilY + 1.4, exitEndZ - 1.6, stairStartZ + 1.0, materials.whiteTile, { climbable: false });
  b.addBlock(5.2, 7.4, -1.6, weirCeilY + 1.4, exitEndZ - 1.6, stairStartZ + 1.0, materials.whiteTile, { climbable: false });
  b.addBlock(-7.4, 7.4, weirCeilY, weirCeilY + 1.4, exitEndZ - 1.6, stairStartZ + 1.0, materials.whiteTile, {
    climbable: false,
    blocksWater: false
  });
  b.addBlock(-5.8, 5.8, -1.6, 9.5, exitEndZ - 1.2, exitEndZ, materials.glassBlock, { climbable: false, castShadow: false });
  b.addBlock(-7.4, 7.4, 9.5, weirCeilY + 1.4, exitEndZ - 1.2, exitEndZ, materials.whiteTile, { climbable: false });

  b.addRecessedCeilingLight({ x: 0, ceilingY: weirCeilY, z: -156.0, w: 3.6, d: 3.6, color: 0xe6f6fc, intensity: 88, distance: 52 });
  b.addRecessedCeilingLight({ x: 0, ceilingY: weirCeilY, z: -178.0, w: 3.6, d: 3.6, color: 0xd0f4fa, intensity: 88, distance: 52 });
  b.addRecessedCeilingLight({ x: 0, ceilingY: 9.2, z: exitEndZ + 6.0, w: 3.6, d: 3.6, color: 0x9ef2fa, intensity: 52, distance: 28 });

  for (const [ux, uz] of [
    [-24, 42],
    [24, 42],
    [-54, -30],
    [54, -30],
    [0, -110]
  ] as const) {
    const deepGlow = new THREE.PointLight(0x46d8e0, 38, 42, 1.4);
    deepGlow.position.set(ux, -5.0, uz);
    b.group.add(deepGlow);
  }

  b.setGlobalWaterIllumination(0.72);

  const fieldData = await b.bakeLevelFieldAsync(
    (t) => onProgress?.(0.72 + t * 0.28, 'BAKING INFINITE HORIZON WATER FIELD...'),
    { centerX: 0, centerZ: -32, sizeX: 330, sizeZ: 380 }
  );

  const zones: ZoneDefinition[] = [
    { id: 's2-dock', label: 'STAGE 02 · INFINITE HORIZON PIER', minX: -14, maxX: 14, minZ: 84, maxZ: 106 },
    { id: 's2-center', label: 'STAGE 02 · SUNKEN TURQUOISE COURT', minX: -22, maxX: 22, minZ: -18, maxZ: 18 },
    { id: 's2-weir-top', label: 'STAGE 02 · NORTH WEIR OVERLOOK (22M)', minX: -94, maxX: 94, minZ: -140, maxZ: -122, minY: 18 },
    { id: 's2-weir', label: 'STAGE 02 · 36M GLOSSY WEIR CHASM', minX: -152, maxX: 152, minZ: -126, maxZ: -94 },
    { id: 's2-lock', label: 'STAGE 02 · NORTH LOCK DESCENT', minX: -9, maxX: 9, minZ: exitEndZ - 2, maxZ: -136 },
    { id: 's2-maze', label: 'STAGE 02 · THE INFINITE LED CAUSEWAY', minX: -160, maxX: 160, minZ: -100, maxZ: 145 }
  ];

  return {
    index: 1,
    code: 'STAGE 02',
    title: 'THE INFINITE LED CAUSEWAY',
    subtitle: 'OPEN INFINITE HORIZON // 14M FLUORESCENT SEA',
    group: b.group,
    colliders: b.colliders,
    cylinders: b.cylinders,
    ladders: b.ladders,
    currents: b.currents,
    zones,
    exitTrigger: {
      minX: -5.4,
      maxX: 5.4,
      minY: -1.6,
      maxY: 6.5,
      minZ: exitEndZ - 0.5,
      maxZ: exitEndZ + 5.5,
      nextLevelIndex: 2
    },
    spawnPosition: new THREE.Vector3(0, wallTopY, 87.5),
    spawnYaw: 0,
    fieldData,
    shadowRig,
    waterStyle: {
      agitationLevel: 2,
      absorption: [0.84, 0.24, 0.20],
      deepColor: [0.002, 0.015, 0.022],
      shallowColor: [0.07, 0.46, 0.50],
      reflectionTint: [0.96, 0.99, 1.0],
      waveAmplitude: 0.20,
      choppiness: 0.34,
      waveSpeed: 0.98,
      turbulence: 0.68,
      depthWaveDamping: 0.48,
      foamStrength: 0.0,
      sunDirection: [0.0, 0.98, -0.18],
      sunSpecularColor: [0.95, 1.0, 1.05],
      specularIntensity: 0.96,
      wetBandHeight: 0.66,
      causticStrength: 0.62,
      wallBounceCaustic: 0.34,
      underwaterFogColor: 0x021016,
      underwaterFogDensity: 0.115,
      planeCenter: [0, -32],
      planeSize: [680, 680]
    },
    envStyle: {
      fogColor: 0xc6d4dc,
      fogDensity: 0.0076,
      heightMistColor: 0xdce6ec,
      heightMistStartY: 26.0,
      heightMistEndY: 42.0,
      heightMistStrength: 0.28,
      indirectFillColor: 0xd8e6ee,
      indirectFillIntensity: 0.095,
      envPreset: 'infinite-grid',
      envIntensity: 0.36,
      baseExposure: 1.0,
      warmthGrade: 0.0,
      grimeStrength: 0.03,
      glassGlowColor: 0xd6f4fc,
      glassGlowIntensity: 0.68,
      ssaoIntensity: 0.90,
      bloomIntensity: 0.44,
      cameraFar: 1350,
      audioProfile: 'stage02-perforated-abyss',
      tileTint: 0xf6fafc,
      accentTint: 0x526a74,
      causticTint: 0x84eef2,
      defaultFlashlightOn: false
    },
    update(elapsedTime: number) {
      b.updateAnimatedShafts(elapsedTime);
    },
    dispose() {
      b.dispose();
    }
  };
}
