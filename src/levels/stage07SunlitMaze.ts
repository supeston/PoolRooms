import * as THREE from 'three';
import { BuiltLevel, ZoneDefinition } from '../types';
import { PoolMaterialSet } from '../tileMaterial';
import { PoolLevelBuilder, yieldBuildFrame } from './levelUtils';

export async function buildStage07SunlitMaze(
  materials: PoolMaterialSet,
  onProgress?: (t: number, msg: string) => void
): Promise<BuiltLevel> {
  onProgress?.(0.04, 'SHAPING SUBMERGED RAMP ENTRY & ROUNDED PILL-WALLS (PHOTO 13)...');
  const b = new PoolLevelBuilder(materials, new THREE.Color(2.35, 2.28, 2.02));

  const shadowRig = b.createShadowKeyLight({
    color: 0xfff4da,
    intensity: 2.65,
    offsetX: 28,
    offsetY: 54,
    offsetZ: 24,
    frustumHalfSize: 82
  });

  const shallowY = -0.44;
  const deepY = -1.75;
  const mazeCeilY = 5.4;
  const westCeilY = 14.5;
  const rotCeilY = 18.0;
  const eastCeilY = 12.8;

  // --- BASE FLOORING: Shallow emerald wading (-0.44m) with sunken deep basins (-1.75m) ---
  b.addBlock(-76.0, 76.0, -3.0, deepY, -104.0, 58.0, materials.accentTile, { climbable: false });
  b.addPerforatedDeckGrid({
    minX: -74.0,
    maxX: 74.0,
    minZ: -98.0,
    maxZ: 56.0,
    deckMinY: deepY,
    deckMaxY: shallowY,
    cutouts: [
      // West Sunwell Cistern deep pool
      { minX: -68.0, maxX: -40.0, minZ: -18.0, maxZ: 22.0 },
      // Central Cascade Rotunda deep central pool
      { minX: -14.0, maxX: 14.0, minZ: -38.0, maxZ: -10.0 },
      // East Flooded Cloister deep lane
      { minX: 46.0, maxX: 66.0, minZ: -32.0, maxZ: 26.0 },
      // North Lagoon deep basin before exit ramp
      { minX: -24.0, maxX: 24.0, minZ: -80.0, maxZ: -56.0 }
    ],
    mat: materials.whiteTile,
    copingHeight: 0,
    blocksWater: false
  });

  // Airtight outer perimeter walls (148m × 154m sprawling complex, split at North Exit Ramp X = -5.5..+5.5)
  b.addBlock(-76.0, -74.0, deepY, westCeilY + 1.2, -100.0, 58.0, materials.whiteTile, { climbable: false });
  b.addBlock(74.0, 76.0, deepY, eastCeilY + 1.2, -100.0, 58.0, materials.whiteTile, { climbable: false });
  b.addBlock(-76.0, 76.0, deepY, mazeCeilY + 1.2, 56.0, 58.0, materials.whiteTile, { climbable: false });
  b.addBlock(-76.0, -5.5, deepY, mazeCeilY + 1.2, -100.0, -98.0, materials.whiteTile, { climbable: false });
  b.addBlock(5.5, 76.0, deepY, mazeCeilY + 1.2, -100.0, -98.0, materials.whiteTile, { climbable: false });

  // --- SECTION 1: ICONIC PHOTO-13 SUBMERGED RAMP ENTRY VISTA (X: -18..+18, Z: +10..+56) ---
  // Dry sunlit spawn landing (Z: 44..56, Y = 0.36) sloping smoothly down a wide submerged ramp into emerald water!
  b.addBlock(-7.0, 7.0, deepY, 0.36, 44.0, 56.0, materials.whiteTile, { climbable: true });
  b.addSlopedRamp({
    axis: '-Z',
    startPos: 44.0,
    endPos: 26.0,
    crossMin: -3.2,
    crossMax: 3.2,
    startY: 0.36,
    endY: shallowY,
    baseY: deepY,
    mat: materials.whiteTile
  });
  // Photo-13 iconic fat cylindrical column on left foreground + thick rounded-end pill-wall divider on right midground!
  b.addCylinderColumn(-6.0, 37.5, 2.05, deepY, mazeCeilY, materials.whiteTile, true, true, false, 32);
  b.addPillWall({
    axis: 'Z',
    centerCross: 5.2,
    startAlong: 18.0,
    endAlong: 34.0,
    thickness: 2.8,
    minY: deepY,
    maxY: mazeCeilY,
    roundStart: true,
    roundEnd: true
  });
  // Flanking rounded framing walls creating Photo-13's luminous sunlit corner apertures!
  b.addPillWall({
    axis: 'Z',
    centerCross: -12.5,
    startAlong: 18.0,
    endAlong: 50.0,
    thickness: 2.6,
    minY: deepY,
    maxY: mazeCeilY,
    roundStart: true,
    roundEnd: false
  });
  b.addPillWall({
    axis: 'Z',
    centerCross: 14.5,
    startAlong: 18.0,
    endAlong: 50.0,
    thickness: 2.6,
    minY: deepY,
    maxY: mazeCeilY,
    roundStart: true,
    roundEnd: false
  });
  // Warm radiant sun-traps glowing directly around the left & right far openings (Photo 13!)
  b.addSkylightWell({
    cx: -9.5,
    cz: 11.5,
    w: 5.8,
    d: 5.8,
    ceilingY: mazeCeilY,
    wellHeight: 2.2,
    beamLength: 6.2,
    lightColor: 0xfff5d8,
    lightIntensity: 110,
    lightDistance: 34,
    bounceColor: 0xe6f6e4,
    bounceIntensity: 24,
    shaftColor: 0xfff2cc,
    shaftOpacity: 0.11
  });
  b.addSkylightWell({
    cx: 11.5,
    cz: 11.5,
    w: 5.8,
    d: 5.8,
    ceilingY: mazeCeilY,
    wellHeight: 2.2,
    beamLength: 6.2,
    lightColor: 0xfff5d8,
    lightIntensity: 110,
    lightDistance: 34,
    bounceColor: 0xe6f6e4,
    bounceIntensity: 24,
    shaftColor: 0xfff2cc,
    shaftOpacity: 0.11
  });

  // --- SECTION 2: SPRAWLING PILL-WALL & CURVED BAFFLE LABYRINTH ---
  onProgress?.(0.22, 'WEAVING SPRAWLING BULLNOSE PILL-WALL LABYRINTH...');
  await yieldBuildFrame();

  // Dozens of thick rounded-end pill-walls forming a rich, memorable multi-path flooded maze around all 3 courts!
  const pillSpecs: ReadonlyArray<{
    axis: 'X' | 'Z';
    c: number;
    a0: number;
    a1: number;
    t: number;
  }> = [
    // South-Central winding baffles
    { axis: 'X', c: 8.0, a0: -18.0, a1: 2.0, t: 2.6 },
    { axis: 'X', c: 1.0, a0: 4.0, a1: 26.0, t: 2.6 },
    { axis: 'Z', c: -24.0, a0: 6.0, a1: 38.0, t: 2.8 },
    { axis: 'Z', c: 26.0, a0: 4.0, a1: 42.0, t: 2.8 },
    { axis: 'X', c: 34.0, a0: -52.0, a1: -24.0, t: 2.6 },
    { axis: 'X', c: 44.0, a0: -68.0, a1: -34.0, t: 2.6 },
    { axis: 'X', c: 36.0, a0: 26.0, a1: 58.0, t: 2.6 },
    { axis: 'X', c: 46.0, a0: 36.0, a1: 68.0, t: 2.6 },
    // West approach meanders linking South-West & North-West to the West Sunwell Cistern
    { axis: 'Z', c: -36.0, a0: -48.0, a1: -22.0, t: 2.8 },
    { axis: 'X', c: -32.0, a0: -66.0, a1: -36.0, t: 2.6 },
    { axis: 'X', c: -46.0, a0: -70.0, a1: -44.0, t: 2.6 },
    { axis: 'Z', c: -54.0, a0: -88.0, a1: -52.0, t: 2.8 },
    // East approach meanders linking South-East & North-East to the East Flooded Cloister
    { axis: 'Z', c: 36.0, a0: -52.0, a1: -26.0, t: 2.8 },
    { axis: 'X', c: -42.0, a0: 36.0, a1: 68.0, t: 2.6 },
    { axis: 'X', c: -58.0, a0: 42.0, a1: 70.0, t: 2.6 },
    { axis: 'Z', c: 54.0, a0: -88.0, a1: -58.0, t: 2.8 },
    // North maze weave between Central Rotunda and North Sunlit Lagoon
    { axis: 'X', c: -52.0, a0: -32.0, a1: -8.0, t: 2.6 },
    { axis: 'X', c: -52.0, a0: 8.0, a1: 32.0, t: 2.6 },
    { axis: 'Z', c: -34.0, a0: -82.0, a1: -56.0, t: 2.8 },
    { axis: 'Z', c: 34.0, a0: -82.0, a1: -56.0, t: 2.8 },
    { axis: 'X', c: -68.0, a0: -54.0, a1: -26.0, t: 2.6 },
    { axis: 'X', c: -68.0, a0: 26.0, a1: 54.0, t: 2.6 }
  ];

  for (const ps of pillSpecs) {
    b.addPillWall({
      axis: ps.axis,
      centerCross: ps.c,
      startAlong: ps.a0,
      endAlong: ps.a1,
      thickness: ps.t,
      minY: deepY,
      maxY: mazeCeilY
    });
  }

  // Fat cylindrical landmark columns scattered smoothly through maze intersections
  for (const [cx, cz, r] of [
    [-30.0, 22.0, 1.85],
    [32.0, 22.0, 1.85],
    [-46.0, 40.0, 1.75],
    [48.0, 42.0, 1.75],
    [-28.0, -44.0, 1.85],
    [28.0, -44.0, 1.85],
    [-44.0, -76.0, 1.9],
    [44.0, -76.0, 1.9],
    [0.0, 14.0, 1.65]
  ] as const) {
    b.addCylinderColumn(cx, cz, r, deepY, mazeCeilY, materials.whiteTile, true, true, false, 28);
  }

  // --- SECTION 3: THREE HIDDEN MONUMENTAL SUNLIT COURTS (Dramatic Spatial Contrast!) ---
  onProgress?.(0.42, 'RAISING THREE HIDDEN MONUMENTAL SUNLIT COURTS...');
  await yieldBuildFrame();

  // COURT 1: WEST SUNWELL CISTERN (X: -72..-36, Z: -22..+26, Ceil: 14.5m)
  // Central dry sunlit plinth island reached by 4 smooth submerged tiled ramps!
  b.addBlock(-60.0, -48.0, deepY, 0.58, -4.0, 8.0, materials.whiteTile, { climbable: true });
  b.addSlopedRamp({ axis: '+X', startPos: -48.0, endPos: -40.0, crossMin: -1.6, crossMax: 5.6, startY: 0.58, endY: shallowY, baseY: deepY });
  b.addSlopedRamp({ axis: '-X', startPos: -60.0, endPos: -68.0, crossMin: -1.6, crossMax: 5.6, startY: 0.58, endY: shallowY, baseY: deepY });
  b.addSlopedRamp({ axis: '+Z', startPos: 8.0, endPos: 22.0, crossMin: -57.0, crossMax: -51.0, startY: 0.58, endY: shallowY, baseY: deepY });
  b.addSlopedRamp({ axis: '-Z', startPos: -4.0, endPos: -18.0, crossMin: -57.0, crossMax: -51.0, startY: 0.58, endY: shallowY, baseY: deepY });
  for (const [cx, cz] of [
    [-64, 14],
    [-44, 14],
    [-64, -10],
    [-44, -10]
  ] as const) {
    b.addCylinderColumn(cx, cz, 1.65, deepY, westCeilY, materials.whiteTile, true, true, true, 28);
  }
  // Upper enclosure ring rising from mazeCeilY (5.4) to westCeilY (14.5) around the West Court
  b.addBlock(-74.0, -34.0, mazeCeilY, westCeilY + 1.0, 26.0, 27.6, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addBlock(-74.0, -34.0, mazeCeilY, westCeilY + 1.0, -23.6, -22.0, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addBlock(-36.0, -34.4, mazeCeilY, westCeilY + 1.0, -23.6, 27.6, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addCeilingWithCutouts(-74.5, -34.4, -23.6, 27.6, westCeilY, [{ cx: -54.0, cz: 2.0, w: 18.0, d: 22.0 }]);
  b.addSkylightWell({
    cx: -54.0,
    cz: 2.0,
    w: 18.0,
    d: 22.0,
    ceilingY: westCeilY,
    wellHeight: 3.5,
    beamLength: 16.0,
    lightColor: 0xfff4d4,
    lightIntensity: 220,
    lightDistance: 64,
    bounceColor: 0xe6f4dc,
    bounceIntensity: 36,
    shaftColor: 0xfff0c4,
    shaftOpacity: 0.11,
    underwaterBeamDepth: 2.0
  });

  // COURT 2: CENTRAL CASCADE ROTUNDA (cx = 0, cz = -24, 44m×44m, Ceil: 18.0m)
  const rotMinX = -22.0;
  const rotMaxX = 22.0;
  const rotMinZ = -46.0;
  const rotMaxZ = -2.0;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + Math.PI / 12;
    b.addCylinderColumn(Math.cos(a) * 16.5, -24.0 + Math.sin(a) * 16.5, 1.45, deepY, rotCeilY, materials.whiteTile, true, true, true, 24);
  }
  // Submerged cross-ramps dipping gently into the central emerald plunge pool!
  b.addSlopedRamp({ axis: '-Z', startPos: -10.0, endPos: -17.0, crossMin: -3.4, crossMax: 3.4, startY: shallowY, endY: deepY, baseY: deepY - 0.4 });
  b.addSlopedRamp({ axis: '+Z', startPos: -38.0, endPos: -31.0, crossMin: -3.4, crossMax: 3.4, startY: shallowY, endY: deepY, baseY: deepY - 0.4 });
  b.addChromePoolLadder({ x: -14.0, z: -24.0, normalX: 1, normalZ: 0, minY: deepY, maxY: shallowY, topExitOffset: 0.9, deckReturn: true, style: 'chrome' });
  b.addChromePoolLadder({ x: 14.0, z: -24.0, normalX: -1, normalZ: 0, minY: deepY, maxY: shallowY, topExitOffset: 0.9, deckReturn: true, style: 'chrome' });
  // Rising rotunda shaft walls from mazeCeilY (5.4) to rotCeilY (18.0)
  b.addBlock(rotMinX - 1.6, rotMaxX + 1.6, mazeCeilY, rotCeilY + 1.0, rotMaxZ, rotMaxZ + 1.6, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addBlock(rotMinX - 1.6, rotMaxX + 1.6, mazeCeilY, rotCeilY + 1.0, rotMinZ - 1.6, rotMinZ, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addBlock(rotMinX - 1.6, rotMinX, mazeCeilY, rotCeilY + 1.0, rotMinZ, rotMaxZ, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addBlock(rotMaxX, rotMaxX + 1.6, mazeCeilY, rotCeilY + 1.0, rotMinZ, rotMaxZ, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addCeilingWithCutouts(rotMinX - 1.6, rotMaxX + 1.6, rotMinZ - 1.6, rotMaxZ + 1.6, rotCeilY, [{ cx: 0, cz: -24.0, w: 20.0, d: 20.0 }]);
  b.addSkylightWell({
    cx: 0,
    cz: -24.0,
    w: 20.0,
    d: 20.0,
    ceilingY: rotCeilY,
    wellHeight: 4.0,
    beamLength: 19.5,
    lightColor: 0xfff5d8,
    lightIntensity: 250,
    lightDistance: 74,
    bounceColor: 0xe0f5e6,
    bounceIntensity: 42,
    shaftColor: 0xfff2cc,
    shaftOpacity: 0.105,
    underwaterBeamDepth: 2.0
  });

  // COURT 3: EAST FLOODED CLOISTER (X: +38..+74, Z: -34..+28, Ceil: 12.8m)
  b.addBlock(38.0, 39.6, mazeCeilY, eastCeilY + 1.0, -35.6, 29.6, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addBlock(38.0, 74.5, mazeCeilY, eastCeilY + 1.0, 28.0, 29.6, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addBlock(38.0, 74.5, mazeCeilY, eastCeilY + 1.0, -35.6, -34.0, materials.whiteTile, { climbable: false, blocksWater: false });
  for (const gz of [16.0, -4.0, -24.0]) {
    b.addGlassBlockWall({
      axis: 'Z',
      planePos: 73.7,
      startAlong: gz - 7.0,
      endAlong: gz + 7.0,
      minY: 1.4,
      maxY: 10.6,
      lightColor: 0xfff2d2,
      lightIntensity: 42,
      lightDistance: 34,
      inwardSign: -1
    });
    b.addCylinderColumn(45.5, gz, 1.5, deepY, eastCeilY, materials.whiteTile, true, true, true, 24);
  }
  b.addSlopedRamp({ axis: '-Z', startPos: 26.0, endPos: 16.0, crossMin: 52.0, crossMax: 60.0, startY: shallowY, endY: deepY, baseY: deepY - 0.4 });
  b.addSlopedRamp({ axis: '+Z', startPos: -32.0, endPos: -22.0, crossMin: 52.0, crossMax: 60.0, startY: shallowY, endY: deepY, baseY: deepY - 0.4 });
  b.addCeilingWithCutouts(38.0, 74.5, -35.6, 29.6, eastCeilY, [
    { cx: 56.0, cz: 8.0, w: 12.0, d: 14.0 },
    { cx: 56.0, cz: -14.0, w: 12.0, d: 14.0 }
  ]);
  for (const sz of [8.0, -14.0]) {
    b.addSkylightWell({
      cx: 56.0,
      cz: sz,
      w: 12.0,
      d: 14.0,
      ceilingY: eastCeilY,
      wellHeight: 3.0,
      beamLength: 14.0,
      lightColor: 0xfff4d6,
      lightIntensity: 155,
      lightDistance: 54,
      shaftColor: 0xfff1c8,
      shaftOpacity: 0.095
    });
  }

  // --- SECTION 4: MAZE LOW CEILING WITH SUNLIT POCKET CUTOUTS ---
  onProgress?.(0.62, 'SEALING SUNLIT LABYRINTH CEILING & POCKET SKYLIGHTS...');
  await yieldBuildFrame();

  const mazeLightPockets = [
    { cx: -9.5, cz: 11.5, w: 5.8, d: 5.8 },
    { cx: 11.5, cz: 11.5, w: 5.8, d: 5.8 },
    { cx: -48.0, cz: 42.0, w: 6.4, d: 6.4 },
    { cx: 48.0, cz: 42.0, w: 6.4, d: 6.4 },
    { cx: -46.0, cz: -60.0, w: 7.0, d: 7.0 },
    { cx: 46.0, cz: -60.0, w: 7.0, d: 7.0 },
    { cx: 0.0, cz: -68.0, w: 14.0, d: 12.0 }
  ];

  // Cut out the 3 tall court footprints + light pockets + 11m Exit Ramp Nave from the low maze ceiling (Y = 5.4m)!
  b.addCeilingWithCutouts(-74.5, 74.5, -98.5, 56.5, mazeCeilY, [
    { cx: -54.5, cz: 2.0, w: 40.2, d: 49.0 },
    { cx: 0.0, cz: -24.0, w: 44.5, d: 44.5 },
    { cx: 56.2, cz: -3.0, w: 36.2, d: 63.0 },
    { cx: 0.0, cz: -88.25, w: 12.2, d: 20.5 },
    ...mazeLightPockets
  ]);
  // Proper 11.5m-tall Sunlit Exit Nave above the Exit Ramp (South/West/East upper walls; North side opens cleanly into the soaring Exit Arch!)
  b.addBlock(-7.8, -6.0, mazeCeilY, 11.6, -98.5, -77.6, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addBlock(6.0, 7.8, mazeCeilY, 11.6, -98.5, -77.6, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addBlock(-7.8, 7.8, mazeCeilY, 11.6, -79.2, -77.6, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addCeilingWithCutouts(-7.8, 7.8, -98.5, -77.6, 11.0, [{ cx: 0.0, cz: -88.0, w: 8.8, d: 14.0 }]);
  b.addSkylightWell({
    cx: 0.0,
    cz: -88.0,
    w: 8.8,
    d: 14.0,
    ceilingY: 11.0,
    wellHeight: 3.0,
    beamLength: 12.0,
    lightColor: 0xfff4d4,
    lightIntensity: 185,
    lightDistance: 48,
    shaftColor: 0xfff0c4,
    shaftOpacity: 0.11
  });

  for (const pk of mazeLightPockets.slice(2)) {
    b.addSkylightWell({
      cx: pk.cx,
      cz: pk.cz,
      w: pk.w,
      d: pk.d,
      ceilingY: mazeCeilY,
      wellHeight: 2.4,
      beamLength: 6.5,
      lightColor: 0xfff5d8,
      lightIntensity: 115,
      lightDistance: 38,
      bounceColor: 0xe6f5e2,
      bounceIntensity: 20,
      shaftColor: 0xfff0c8,
      shaftOpacity: 0.10
    });
  }

  // --- SECTION 5: GRAND SUNLIT EXIT RAMP & VAULTED PORTAL (Z: -72..-116) ---
  // Smooth submerged approach rising out of the North Lagoon (-1.75m -> -0.44m) flush onto a 1.4m wading landing, then up to +2.4m!
  b.addSlopedRamp({
    axis: '-Z',
    startPos: -72.0,
    endPos: -79.8,
    crossMin: -5.5,
    crossMax: 5.5,
    startY: deepY,
    endY: shallowY,
    baseY: deepY - 0.5,
    mat: materials.whiteTile
  });
  b.addSlopedRamp({
    axis: '-Z',
    startPos: -81.4,
    endPos: -96.5,
    crossMin: -5.5,
    crossMax: 5.5,
    startY: shallowY,
    endY: 2.4,
    baseY: deepY - 0.5,
    mat: materials.whiteTile
  });
  // Grand vaulted arched portal on north outer wall (-100..-98) at X = -5.4..+5.4 (fully unobstructed up to 10.7m!)
  b.addSmoothArchedWall({
    orientation: 'Z',
    planeMin: -100.4,
    planeMax: -98.0,
    spanMin: -16.0,
    spanMax: 16.0,
    openCenter: 0,
    openWidth: 10.6,
    floorY: 2.4,
    springY: 5.4,
    topY: 11.6
  });

  b.addBlock(-6.2, 6.2, deepY - 0.5, 2.4, -114.0, -96.0, materials.whiteTile, { climbable: true });
  b.addBlock(-8.0, -5.8, deepY - 0.5, 11.6, -115.0, -96.0, materials.whiteTile, { climbable: false });
  b.addBlock(5.8, 8.0, deepY - 0.5, 11.6, -115.0, -96.0, materials.whiteTile, { climbable: false });
  b.addBlock(-8.0, 8.0, 10.8, 11.8, -115.0, -96.0, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addBlock(-6.0, 6.0, 2.4, 11.0, -115.2, -114.0, materials.glassBlock, { climbable: false, castShadow: false });
  b.addRecessedCeilingLight({ x: 0, ceilingY: 10.6, z: -106.0, w: 3.4, d: 5.0, color: 0xfff2cf, intensity: 52, distance: 28 });

  const fieldData = await b.bakeLevelFieldAsync(
    (t) => onProgress?.(0.72 + t * 0.28, 'BAKING SUNLIT LABYRINTH WATER FIELD...'),
    { centerX: 0, centerZ: -26, sizeX: 170, sizeZ: 195 }
  );

  const zones: ZoneDefinition[] = [
    { id: 's7-entry', label: 'STAGE 07 · SUBMERGED RAMP VISTA', minX: -18, maxX: 18, minZ: 16, maxZ: 58 },
    { id: 's7-west', label: 'STAGE 07 · WEST SUNWELL CISTERN', minX: -75, maxX: -35, minZ: -24, maxZ: 28 },
    { id: 's7-rotunda', label: 'STAGE 07 · CENTRAL CASCADE ROTUNDA', minX: -24, maxX: 24, minZ: -48, maxZ: -2 },
    { id: 's7-east', label: 'STAGE 07 · EAST FLOODED CLOISTER', minX: 37, maxX: 75, minZ: -36, maxZ: 30 },
    { id: 's7-exit', label: 'STAGE 07 · SUNLIT RAMP THRESHOLD', minX: -10, maxX: 10, minZ: -116, maxZ: -78 },
    { id: 's7-maze', label: 'STAGE 07 · THE SUNLIT ROUNDED MAZE', minX: -76, maxX: 76, minZ: -100, maxZ: 58 }
  ];

  return {
    index: 6,
    code: 'STAGE 07',
    title: 'THE SUNLIT ROUNDED MAZE',
    subtitle: 'BULLNOSE PILL-WALL LABYRINTH // SUBMERGED RAMPS & SUNWELLS',
    group: b.group,
    colliders: b.colliders,
    cylinders: b.cylinders,
    ladders: b.ladders,
    currents: b.currents,
    zones,
    exitTrigger: {
      minX: -5.6,
      maxX: 5.6,
      minY: 1.8,
      maxY: 9.5,
      minZ: -114.2,
      maxZ: -108.0,
      nextLevelIndex: 7
    },
    spawnPosition: new THREE.Vector3(0, 0.36, 48.0),
    spawnYaw: 0,
    fieldData,
    shadowRig,
    waterStyle: {
      agitationLevel: 0,
      absorption: [0.62, 0.12, 0.20],
      deepColor: [0.018, 0.25, 0.21],
      shallowColor: [0.10, 0.66, 0.50],
      reflectionTint: [0.99, 0.99, 0.94],
      waveAmplitude: 0.056,
      choppiness: 0.12,
      waveSpeed: 0.68,
      turbulence: 0.20,
      depthWaveDamping: 0.35,
      foamStrength: 0.0,
      sunDirection: [0.38, 0.86, 0.34],
      sunSpecularColor: [1.0, 0.95, 0.82],
      specularIntensity: 0.74,
      wetBandHeight: 0.34,
      causticStrength: 0.88,
      wallBounceCaustic: 0.42,
      underwaterFogColor: 0x0d4234,
      underwaterFogDensity: 0.058,
      planeCenter: [0, -26],
      planeSize: [380, 380]
    },
    envStyle: {
      fogColor: 0xd9dec8,
      fogDensity: 0.0082,
      indirectFillColor: 0xeeeede,
      indirectFillIntensity: 0.112,
      envPreset: 'warm-emerald',
      envIntensity: 0.38,
      baseExposure: 1.03,
      warmthGrade: 0.44,
      grimeStrength: 0.02,
      glassGlowColor: 0xfff3d0,
      glassGlowIntensity: 0.76,
      ssaoIntensity: 0.84,
      bloomIntensity: 0.40,
      cameraFar: 780,
      audioProfile: 'stage07-sunlit-maze',
      tileTint: 0xfdf8ea,
      accentTint: 0x5c8e7c,
      causticTint: 0xa4f4cc,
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
