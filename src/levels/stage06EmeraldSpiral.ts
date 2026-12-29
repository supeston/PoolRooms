import * as THREE from 'three';
import { BuiltLevel, ZoneDefinition } from '../types';
import { PoolMaterialSet } from '../tileMaterial';
import { PoolLevelBuilder, yieldBuildFrame } from './levelUtils';

export async function buildStage06EmeraldSpiral(
  materials: PoolMaterialSet,
  onProgress?: (t: number, msg: string) => void
): Promise<BuiltLevel> {
  onProgress?.(0.04, 'SHAPING SPIRAL COLUMN ARRIVAL HALL (PHOTO 12)...');
  const b = new PoolLevelBuilder(materials, new THREE.Color(2.15, 2.12, 1.92));

  const shadowRig = b.createShadowKeyLight({
    color: 0xfff5e0,
    intensity: 2.55,
    offsetX: -24,
    offsetY: 56,
    offsetZ: 22,
    frustumHalfSize: 78
  });

  const shallowY = -0.44;
  const deepY = -2.45;
  const ceil1Y = 6.2;
  const floor1Y = 6.8;
  const ceil2Y = 13.0;
  const floor2Y = 13.6;
  const atriumCeilY = 24.0;

  // --- CONTINUOUS GROUND FLOOR SLAB (Shallow emerald wading -0.44m with deep emerald pools) ---
  b.addBlock(-64.0, 64.0, -3.4, deepY, -86.0, 50.0, materials.accentTile, { climbable: false });
  b.addPerforatedDeckGrid({
    minX: -62.0,
    maxX: 62.0,
    minZ: -84.0,
    maxZ: 48.0,
    deckMinY: deepY,
    deckMaxY: shallowY,
    cutouts: [
      { minX: -14.0, maxX: 14.0, minZ: -34.0, maxZ: -14.0 },
      { minX: -24.0, maxX: 24.0, minZ: -74.0, maxZ: -46.0 }
    ],
    mat: materials.whiteTile,
    copingHeight: 0,
    blocksWater: false
  });

  // CLOSED MAP: Airtight outer perimeter walls (North wall opens cleanly at Floor 2 Exit Arch X=-36..+36 above floor2Y!)
  b.addBlock(-64.0, -62.0, deepY, ceil2Y + 1.0, -86.0, 50.0, materials.whiteTile, { climbable: false });
  b.addBlock(62.0, 64.0, deepY, ceil2Y + 1.0, -86.0, 50.0, materials.whiteTile, { climbable: false });
  b.addBlock(-64.0, 64.0, deepY, ceil2Y + 1.0, 48.0, 50.0, materials.whiteTile, { climbable: false });
  b.addBlock(-64.0, 64.0, deepY, floor2Y, -86.0, -84.0, materials.whiteTile, { climbable: false });
  b.addBlock(-64.0, -36.0, floor2Y, atriumCeilY + 1.2, -86.0, -84.0, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addBlock(36.0, 64.0, floor2Y, atriumCeilY + 1.2, -86.0, -84.0, materials.whiteTile, { climbable: false, blocksWater: false });

  // --- SECTION 1: ICONIC PHOTO-12 SPIRAL COLUMN ARRIVAL HALL (X: -16..+16, Z: +14..+48) ---
  b.addSmoothArchedWall({
    orientation: 'X',
    planeMin: -16.8,
    planeMax: -15.2,
    spanMin: 14.0,
    spanMax: 48.0,
    openCenter: 32.0,
    openWidth: 6.4,
    floorY: shallowY,
    springY: 2.2,
    topY: ceil1Y
  });
  b.addSmoothArchedWall({
    orientation: 'X',
    planeMin: 15.2,
    planeMax: 16.8,
    spanMin: 14.0,
    spanMax: 48.0,
    openCenter: 32.0,
    openWidth: 6.4,
    floorY: shallowY,
    springY: 2.2,
    topY: ceil1Y
  });

  // Exact Photo-12 colossal cylindrical tiled column with flush cantilevered spiral staircase!
  // Spirals from SW (+0.75π) counter-clockwise/clockwise -> finishes cleanly FLUSH against the North edge of its cutout (angle = -0.50π)!
  // Angle span: +0.75π -> -0.50π = -1.25π (225°): +0.75π (SW) -> +0.5π (S) -> 0 (E) -> -0.5π (N)!
  // Zero overhanging slab needed: the top tread meets the solid Floor 1 edge Z = entryColZ - 4.75 flush in level!
  const entryColX = -4.2;
  const entryColZ = 27.5;
  b.addCylinderColumn(entryColX, entryColZ, 2.25, shallowY - 0.5, ceil2Y, materials.whiteTile, true, true, false, 36);
  b.addPrecisionSpiralStaircase({
    cx: entryColX,
    cz: entryColZ,
    coreRadius: 2.25,
    outerRadius: 4.85,
    startAngle: Math.PI * 0.78,
    totalAngle: -Math.PI * 1.28,
    startY: shallowY,
    endY: floor1Y,
    steps: 32,
    treadThickness: 0.24,
    solidBottomSteps: 5,
    mat: materials.whiteTile
  });

  // Exact Photo-12 low dark semicircular arched tunnel opening right at water level on the far wall (Z = 14)!
  b.addSmoothArchedWall({
    orientation: 'Z',
    planeMin: 12.6,
    planeMax: 14.4,
    spanMin: -16.8,
    spanMax: 16.8,
    openCenter: 1.8,
    openWidth: 5.4,
    floorY: shallowY,
    springY: 0.45,
    topY: ceil1Y
  });

  b.addGlassBlockWall({
    axis: 'X',
    planePos: 47.7,
    startAlong: -11.0,
    endAlong: 11.0,
    minY: 1.2,
    maxY: 5.4,
    lightColor: 0xfff3d8,
    lightIntensity: 38,
    lightDistance: 32,
    inwardSign: -1
  });

  // Low arched water-tunnel running North from Arrival Hall (Z = 12.6 -> -10.0) into Central Cloister
  b.addBlock(-3.0, -0.9, shallowY, ceil1Y, -10.0, 13.0, materials.whiteTile, { climbable: false });
  b.addBlock(4.5, 6.6, shallowY, ceil1Y, -10.0, 13.0, materials.whiteTile, { climbable: false });
  b.addSmoothArchedWall({
    orientation: 'Z',
    planeMin: -10.4,
    planeMax: -8.6,
    spanMin: -22.0,
    spanMax: 22.0,
    openCenter: 1.8,
    openWidth: 5.4,
    floorY: shallowY,
    springY: 0.45,
    topY: ceil1Y
  });
  b.addRecessedCeilingLight({ x: 1.8, ceilingY: ceil1Y, z: 2.0, w: 1.6, d: 2.4, color: 0xe6f8ee, intensity: 16, distance: 18 });

  onProgress?.(0.22, 'CARVING CENTRAL EMERALD CLOISTER & ARCHED WINGS...');
  await yieldBuildFrame();

  // --- SECTION 2: CENTRAL EMERALD CLOISTER BASIN (X: -22..+22, Z: -38..-10) ---
  b.addStaircase({
    axis: '-Z',
    startPos: -10.4,
    endPos: -14.8,
    crossMin: -4.5,
    crossMax: 7.5,
    startY: shallowY,
    endY: deepY,
    baseY: deepY - 0.5,
    steps: 8
  });
  b.addChromePoolLadder({ x: -14.0, z: -24.0, normalX: 1, normalZ: 0, minY: deepY, maxY: shallowY, topExitOffset: 0.9, deckReturn: true, style: 'chrome' });
  b.addChromePoolLadder({ x: 14.0, z: -24.0, normalX: -1, normalZ: 0, minY: deepY, maxY: shallowY, topExitOffset: 0.9, deckReturn: true, style: 'chrome' });
  b.addSubmergedPoolDrain(0, deepY, -24.0, 2.0);

  b.addSmoothArchedWall({
    orientation: 'X',
    planeMin: -22.8,
    planeMax: -21.2,
    spanMin: -38.0,
    spanMax: -10.0,
    openCenter: -24.0,
    openWidth: 7.6,
    floorY: shallowY,
    springY: 2.1,
    topY: ceil1Y
  });
  b.addSmoothArchedWall({
    orientation: 'X',
    planeMin: 21.2,
    planeMax: 22.8,
    spanMin: -38.0,
    spanMax: -10.0,
    openCenter: -24.0,
    openWidth: 7.6,
    floorY: shallowY,
    springY: 2.1,
    topY: ceil1Y
  });
  b.addSmoothArchedWall({
    orientation: 'Z',
    planeMin: -38.8,
    planeMax: -37.2,
    spanMin: -22.8,
    spanMax: 22.8,
    openCenter: 0.0,
    openWidth: 10.4,
    floorY: shallowY,
    springY: 1.6,
    topY: ceil1Y
  });

  // --- SECTION 3: WEST & EAST SPRAWLING ARCHED LABYRINTH WINGS (Ground Floor) ---
  for (const side of [-1, 1] as const) {
    const innerX = side < 0 ? -22.0 : 22.0;
    const midX = side < 0 ? -42.0 : 42.0;
    const outerX = side < 0 ? -62.0 : 62.0;

    for (const [pz, openC] of [
      [18.0, midX + side * 4.0],
      [-6.0, midX - side * 4.0],
      [-38.0, midX]
    ] as const) {
      b.addSmoothArchedWall({
        orientation: 'Z',
        planeMin: pz - 0.85,
        planeMax: pz + 0.85,
        spanMin: Math.min(innerX, outerX),
        spanMax: Math.max(innerX, outerX),
        openCenter: openC,
        openWidth: 7.4,
        floorY: shallowY,
        springY: 1.8,
        topY: ceil1Y
      });
    }

    b.addSmoothArchedWall({
      orientation: 'X',
      planeMin: midX - 0.85,
      planeMax: midX + 0.85,
      spanMin: -38.0,
      spanMax: -6.0,
      openCenter: -22.0,
      openWidth: 6.4,
      floorY: shallowY,
      springY: 1.6,
      topY: ceil1Y
    });

    for (const [cx, cz] of [
      [midX - side * 8.0, 32.0],
      [midX + side * 8.0, 6.0],
      [midX - side * 9.0, -22.0]
    ] as const) {
      b.addCylinderColumn(cx, cz, 1.35, shallowY - 0.5, ceil1Y, materials.whiteTile, true, true, true, 24);
    }

    for (const gz of [34.0, 6.0, -22.0]) {
      b.addGlassBlockWall({
        axis: 'Z',
        planePos: outerX - side * 0.25,
        startAlong: gz - 5.5,
        endAlong: gz + 5.5,
        minY: 1.2,
        maxY: 5.4,
        lightColor: 0xfff4dc,
        lightIntensity: 32,
        lightDistance: 30,
        inwardSign: (side < 0 ? 1 : -1) as 1 | -1
      });
    }
  }

  // LANDMARK SPIRAL STAIRCASES WEST (-42, 32) & EAST (+42, 32) — clean flush arrival at North cutout edge (-0.50π), ZERO overhanging patch!
  for (const sx of [-42.0, 42.0]) {
    b.addCylinderColumn(sx, 32.0, 2.0, shallowY - 0.5, ceil2Y, materials.whiteTile, true, true, false, 32);
    b.addPrecisionSpiralStaircase({
      cx: sx,
      cz: 32.0,
      coreRadius: 2.0,
      outerRadius: 4.85,
      startAngle: sx < 0 ? Math.PI * 0.22 : Math.PI * 0.78,
      totalAngle: sx < 0 ? Math.PI * 1.28 : -Math.PI * 1.28,
      startY: shallowY,
      endY: floor1Y,
      steps: 32,
      treadThickness: 0.24,
      mat: materials.whiteTile
    });
  }

  // --- SECTION 4: RICH, ARCHITECTURAL FLOOR 1 MEZZANINE LABYRINTH (Y = 6.8m..13.0m) ---
  onProgress?.(0.42, 'CRAFTING ARCHED SECOND-STORY GALLERIES, COLONNADES & LIGHTWELLS...');
  await yieldBuildFrame();

  // Floor 1 Deck with crisp L-shaped flush openings around all 3 spiral staircases + Central Cloister + 4 emerald-pool lightwells!
  // Each spiral terminates at angle -0.50π (North ray) moving straight sideways onto its solid NW (or NE for West spiral) quadrant,
  // so the ENTIRE 2.6m width of the top tread joins the solid Floor 1 slab seamlessly with ZERO gap and ZERO overhanging tab!
  b.addPerforatedDeckGrid({
    minX: -62.0,
    maxX: 62.0,
    minZ: -38.0,
    maxZ: 48.0,
    deckMinY: ceil1Y,
    deckMaxY: floor1Y,
    cutouts: [
      // Entry Spiral L-cutout (South half + NE quadrant open; NW quadrant solid Floor 1 deck right up to x = entryColX!)
      { minX: entryColX - 5.0, maxX: entryColX + 5.0, minZ: entryColZ - 0.6, maxZ: entryColZ + 5.0 },
      { minX: entryColX, maxX: entryColX + 5.0, minZ: entryColZ - 5.0, maxZ: entryColZ - 0.6 },
      // West Spiral L-cutout (sweeps SE -> S -> W -> N, arriving walking EAST onto solid NE quadrant x >= -42!)
      { minX: -47.0, maxX: -37.0, minZ: 31.4, maxZ: 37.0 },
      { minX: -47.0, maxX: -42.0, minZ: 27.0, maxZ: 31.4 },
      // East Spiral L-cutout (sweeps SW -> S -> E -> N, arriving walking WEST onto solid NW quadrant x <= +42!)
      { minX: 37.0, maxX: 47.0, minZ: 31.4, maxZ: 37.0 },
      { minX: 42.0, maxX: 47.0, minZ: 27.0, maxZ: 31.4 },
      // Central Cloister wide overlook opening
      { minX: -14.0, maxX: 14.0, minZ: -34.0, maxZ: -14.0 },
      // Four scenic emerald-pool floor lightwells along West & East galleries!
      { minX: -48.0, maxX: -36.0, minZ: -2.0, maxZ: 12.0 },
      { minX: 36.0, maxX: 48.0, minZ: -2.0, maxZ: 12.0 },
      { minX: -48.0, maxX: -36.0, minZ: -28.0, maxZ: -16.0 },
      { minX: 36.0, maxX: 48.0, minZ: -28.0, maxZ: -16.0 }
    ],
    mat: materials.whiteTile,
    copingHeight: 0,
    blocksWater: false
  });

  // Handrails around the Central Cloister & scenic emerald lightwells on Floor 1
  for (const w of [
    { minX: -14.0, maxX: 14.0, minZ: -34.0, maxZ: -14.0 },
    { minX: -48.0, maxX: -36.0, minZ: -2.0, maxZ: 12.0 },
    { minX: 36.0, maxX: 48.0, minZ: -2.0, maxZ: 12.0 },
    { minX: -48.0, maxX: -36.0, minZ: -28.0, maxZ: -16.0 },
    { minX: 36.0, maxX: 48.0, minZ: -28.0, maxZ: -16.0 }
  ]) {
    b.addChromeHandrail({ axis: 'X', crossPos: w.maxZ + 0.15, startAlong: w.minX, endAlong: w.maxX, deckY: floor1Y, collide: true });
    b.addChromeHandrail({ axis: 'X', crossPos: w.minZ - 0.15, startAlong: w.minX, endAlong: w.maxX, deckY: floor1Y, collide: true });
    b.addChromeHandrail({ axis: 'Z', crossPos: w.minX - 0.15, startAlong: w.minZ, endAlong: w.maxZ, deckY: floor1Y, collide: true });
    b.addChromeHandrail({ axis: 'Z', crossPos: w.maxX + 0.15, startAlong: w.minZ, endAlong: w.maxZ, deckY: floor1Y, collide: true });
  }
  // Exact L-cutout handrails around the 3 Spiral Wells (protecting every drop-off while leaving the entire arrival mouth open!)
  for (const sp of [
    { cx: entryColX, cz: entryColZ, colR: 2.25, solidWest: true },
    { cx: -42.0, cz: 32.0, colR: 2.0, solidWest: false },
    { cx: 42.0, cz: 32.0, colR: 2.0, solidWest: true }
  ]) {
    // Full South guardrail
    b.addChromeHandrail({ axis: 'X', crossPos: sp.cz + 5.15, startAlong: sp.cx - 5.1, endAlong: sp.cx + 5.1, deckY: floor1Y, collide: true });
    if (sp.solidWest) {
      // Open on NE, solid on NW -> East full rail, North NE-half rail, West South-half rail, Inner step-back rail
      b.addChromeHandrail({ axis: 'Z', crossPos: sp.cx + 5.15, startAlong: sp.cz - 5.1, endAlong: sp.cz + 5.1, deckY: floor1Y, collide: true });
      b.addChromeHandrail({ axis: 'X', crossPos: sp.cz - 5.15, startAlong: sp.cx, endAlong: sp.cx + 5.1, deckY: floor1Y, collide: true });
      b.addChromeHandrail({ axis: 'Z', crossPos: sp.cx - 5.15, startAlong: sp.cz - 0.6, endAlong: sp.cz + 5.1, deckY: floor1Y, collide: true });
      b.addChromeHandrail({ axis: 'X', crossPos: sp.cz - 0.75, startAlong: sp.cx - 5.1, endAlong: sp.cx - sp.colR, deckY: floor1Y, collide: true });
    } else {
      // Open on NW, solid on NE -> West full rail, North NW-half rail, East South-half rail, Inner step-back rail
      b.addChromeHandrail({ axis: 'Z', crossPos: sp.cx - 5.15, startAlong: sp.cz - 5.1, endAlong: sp.cz + 5.1, deckY: floor1Y, collide: true });
      b.addChromeHandrail({ axis: 'X', crossPos: sp.cz - 5.15, startAlong: sp.cx - 5.1, endAlong: sp.cx, deckY: floor1Y, collide: true });
      b.addChromeHandrail({ axis: 'Z', crossPos: sp.cx + 5.15, startAlong: sp.cz - 0.6, endAlong: sp.cz + 5.1, deckY: floor1Y, collide: true });
      b.addChromeHandrail({ axis: 'X', crossPos: sp.cz - 0.75, startAlong: sp.cx + sp.colR, endAlong: sp.cx + 5.1, deckY: floor1Y, collide: true });
    }
  }

  // RICH SECOND-FLOOR ARCHITECTURE (Cleanly proportioned arches: springY + halfW <= ceil2Y - 0.4!)
  for (const [zPos, openCenters] of [
    [16.0, [-42.0, -4.0, 42.0]],
    [-8.0, [-42.0, 0.0, 42.0]],
    [-37.5, [-42.0, 0.0, 42.0]]
  ] as const) {
    // West Wing arch (-62..-22)
    b.addSmoothArchedWall({
      orientation: 'Z',
      planeMin: zPos - 0.75,
      planeMax: zPos + 0.75,
      spanMin: -62.0,
      spanMax: -22.0,
      openCenter: openCenters[0],
      openWidth: 7.4,
      floorY: floor1Y,
      springY: floor1Y + 2.0,
      topY: ceil2Y
    });
    // Central Gallery arch (-22..+22)
    b.addSmoothArchedWall({
      orientation: 'Z',
      planeMin: zPos - 0.75,
      planeMax: zPos + 0.75,
      spanMin: -22.0,
      spanMax: 22.0,
      openCenter: openCenters[1],
      openWidth: zPos === -37.5 ? 11.6 : 8.4,
      floorY: floor1Y,
      springY: zPos === -37.5 ? floor1Y + 1.6 : floor1Y + 1.8,
      topY: ceil2Y
    });
    // East Wing arch (+22..+62)
    b.addSmoothArchedWall({
      orientation: 'Z',
      planeMin: zPos - 0.75,
      planeMax: zPos + 0.75,
      spanMin: 22.0,
      spanMax: 62.0,
      openCenter: openCenters[2],
      openWidth: 7.4,
      floorY: floor1Y,
      springY: floor1Y + 2.0,
      topY: ceil2Y
    });
  }

  // Longitudinal arched colonnades separating Central Gallery from West & East Mezzanine Wings (X = ±22)
  for (const sx of [-22.0, 22.0]) {
    b.addSmoothArchedWall({
      orientation: 'X',
      planeMin: sx - 0.75,
      planeMax: sx + 0.75,
      spanMin: 16.0,
      spanMax: 48.0,
      openCenter: 32.0,
      openWidth: 7.4,
      floorY: floor1Y,
      springY: floor1Y + 2.0,
      topY: ceil2Y
    });
    b.addSmoothArchedWall({
      orientation: 'X',
      planeMin: sx - 0.75,
      planeMax: sx + 0.75,
      spanMin: -8.0,
      spanMax: 16.0,
      openCenter: 4.0,
      openWidth: 7.4,
      floorY: floor1Y,
      springY: floor1Y + 2.0,
      topY: ceil2Y
    });
    b.addSmoothArchedWall({
      orientation: 'X',
      planeMin: sx - 0.75,
      planeMax: sx + 0.75,
      spanMin: -37.5,
      spanMax: -8.0,
      openCenter: -22.5,
      openWidth: 7.8,
      floorY: floor1Y,
      springY: floor1Y + 1.9,
      topY: ceil2Y
    });
  }

  // Sculptural cylindrical columns & lonely painted doors articulating the Floor 1 galleries!
  for (const [cx, cz] of [
    [-14.5, 38.0],
    [14.5, 38.0],
    [10.0, 26.0],
    [-14.5, 4.0],
    [14.5, 4.0],
    [-54.0, 18.0],
    [54.0, 18.0],
    [-54.0, -14.0],
    [54.0, -14.0]
  ] as const) {
    b.addCylinderColumn(cx, cz, 1.05, floor1Y, ceil2Y, materials.whiteTile, true, true, true, 24);
  }
  b.addLonelyDoor({ x: -61.95, floorY: floor1Y, z: 32.0, normalX: 1, normalZ: 0 });
  b.addLonelyDoor({ x: 61.95, floorY: floor1Y, z: 32.0, normalX: -1, normalZ: 0 });
  b.addGlassBlockWall({
    axis: 'X',
    planePos: 47.7,
    startAlong: -12.0,
    endAlong: 12.0,
    minY: floor1Y + 1.0,
    maxY: ceil2Y - 0.8,
    lightColor: 0xfff5dc,
    lightIntensity: 28,
    lightDistance: 32,
    inwardSign: -1
  });

  // Floor 1 ceiling (Y = 13.0) with warm sunlit skylight wells over Central Cloister & Spiral Wells!
  const floor1Skylights = [
    { cx: 0, cz: -24.0, w: 18.0, d: 14.0 },
    { cx: entryColX, cz: entryColZ, w: 8.5, d: 8.5 },
    { cx: -42.0, cz: 32.0, w: 8.0, d: 8.0 },
    { cx: 42.0, cz: 32.0, w: 8.0, d: 8.0 },
    { cx: -42.0, cz: 4.0, w: 9.0, d: 10.0 },
    { cx: 42.0, cz: 4.0, w: 9.0, d: 10.0 }
  ];
  b.addCeilingWithCutouts(-63.0, 63.0, -38.5, 49.0, ceil2Y, floor1Skylights, materials.whiteTile);
  for (const sk of floor1Skylights) {
    b.addSkylightWell({
      cx: sk.cx,
      cz: sk.cz,
      w: sk.w,
      d: sk.d,
      ceilingY: ceil2Y,
      wellHeight: 2.6,
      beamLength: 13.5,
      lightColor: 0xfff5dc,
      lightIntensity: 96,
      lightDistance: 40,
      bounceColor: 0xdff2e4,
      bounceIntensity: 18,
      shaftColor: 0xfff2d2,
      shaftOpacity: 0.085,
      underwaterBeamDepth: 2.2
    });
  }

  // --- SECTION 5: NORTH TWIN-HELIX GRAND COURT & FLOOR 2 SANCTUARY (Z: -84..-38, Ceil: 24m) ---
  onProgress?.(0.62, 'CONSTRUCTING 24M TWIN-HELIX SUNLIT CATHEDRAL COURT...');
  await yieldBuildFrame();

  b.addBlock(-64.0, 64.0, ceil2Y, atriumCeilY + 1.2, -39.0, -37.2, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addBlock(-64.0, -62.0, ceil2Y, atriumCeilY + 1.2, -86.0, -37.2, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addBlock(62.0, 64.0, ceil2Y, atriumCeilY + 1.2, -86.0, -37.2, materials.whiteTile, { climbable: false, blocksWater: false });

  // Chrome U-ladders cleanly clear of Twin Helix columns
  b.addChromePoolLadder({ x: -24.0, z: -50.0, normalX: 1, normalZ: 0, minY: deepY, maxY: shallowY, topExitOffset: 0.9, deckReturn: true, style: 'chrome' });
  b.addChromePoolLadder({ x: 24.0, z: -50.0, normalX: -1, normalZ: 0, minY: deepY, maxY: shallowY, topExitOffset: 0.9, deckReturn: true, style: 'chrome' });

  // Floor 1 Perimeter Balcony framing the Twin-Helix Court (Y = 6.8m):
  // Cutout covers ONLY the North half (Z = -66..-60) where the Lower Helix rises up to angle 0 / -π!
  // South of Z = -60 is 100% solid Floor 1 balcony meeting the Lower Helix top tread flush across its full 3.3m width!
  b.addPerforatedDeckGrid({
    minX: -62.0,
    maxX: -28.0,
    minZ: -84.0,
    maxZ: -38.0,
    deckMinY: ceil1Y,
    deckMaxY: floor1Y,
    cutouts: [{ minX: -32.6, maxX: -28.0, minZ: -66.0, maxZ: -60.0 }],
    mat: materials.whiteTile,
    copingHeight: 0,
    blocksWater: false
  });
  b.addPerforatedDeckGrid({
    minX: 28.0,
    maxX: 62.0,
    minZ: -84.0,
    maxZ: -38.0,
    deckMinY: ceil1Y,
    deckMaxY: floor1Y,
    cutouts: [{ minX: 28.0, maxX: 32.6, minZ: -66.0, maxZ: -60.0 }],
    mat: materials.whiteTile,
    copingHeight: 0,
    blocksWater: false
  });
  b.addBlock(-28.0, 28.0, ceil1Y, floor1Y, -44.0, -38.0, materials.whiteTile, { climbable: true, blocksWater: false });

  // TWIN COLOSSAL HELIX COLUMNS (X = ±26.5, Z = -60) with continuous single-sense helices & 100% flush deck junctions!
  for (const side of [-1, 1] as const) {
    const hx = side * 26.5;
    const hz = -60.0;
    b.addCylinderColumn(hx, hz, 2.6, deepY, atriumCeilY, materials.whiteTile, true, true, false, 36);
    b.addBlock(hx - 6.2, hx + 6.2, deepY, shallowY, hz - 6.2, hz + 6.2, materials.whiteTile, { climbable: true });

    // Lower Helix: South (+0.5π) -> Outer ray (-π West / 0 East) walking straight SOUTH onto solid Floor 1 Balcony edge Z = -60.0!
    b.addPrecisionSpiralStaircase({
      cx: hx,
      cz: hz,
      coreRadius: 2.6,
      outerRadius: 5.9,
      startAngle: Math.PI * 0.5,
      totalAngle: side < 0 ? -Math.PI * 1.5 : Math.PI * 1.5,
      startY: shallowY,
      endY: floor1Y,
      steps: 32,
      treadThickness: 0.26,
      mat: materials.whiteTile
    });

    // Upper Helix: continues smoothly in the same direction -> finishes at North ray (-0.5π) walking straight OUTWARD onto Floor 2 Arrival Aprons!
    b.addPrecisionSpiralStaircase({
      cx: hx,
      cz: hz,
      coreRadius: 2.6,
      outerRadius: 5.9,
      startAngle: side < 0 ? -Math.PI : 0.0,
      totalAngle: side < 0 ? -Math.PI * 1.5 : Math.PI * 1.5,
      startY: floor1Y,
      endY: floor2Y,
      steps: 30,
      treadThickness: 0.26,
      solidBottomSteps: 0,
      mat: materials.whiteTile
    });
  }

  // Floor 2 Crown Sanctuary Deck (Z = -84..-66.0) + Flush West/East Helix Arrival Aprons (X = ±26.5..±36.0, Z = -66.0..-60.0)!
  b.addBlock(-36.0, 36.0, floor2Y - 0.85, floor2Y, -84.0, -66.0, materials.whiteTile, {
    climbable: true,
    blocksWater: false
  });
  b.addBlock(-36.0, -26.5, floor2Y - 0.85, floor2Y, -66.0, -60.0, materials.whiteTile, {
    climbable: true,
    blocksWater: false
  });
  b.addBlock(26.5, 36.0, floor2Y - 0.85, floor2Y, -66.0, -60.0, materials.whiteTile, {
    climbable: true,
    blocksWater: false
  });
  // Clean guardrails along Floor 2 overlook & apron outer edges (leaving both X = ±26.5 spiral mouths wide open!)
  b.addChromeHandrail({ axis: 'X', crossPos: -66.15, startAlong: -26.5, endAlong: 26.5, deckY: floor2Y, collide: true });
  b.addChromeHandrail({ axis: 'X', crossPos: -60.15, startAlong: -35.8, endAlong: -29.1, deckY: floor2Y, collide: true });
  b.addChromeHandrail({ axis: 'X', crossPos: -60.15, startAlong: 29.1, endAlong: 35.8, deckY: floor2Y, collide: true });
  b.addChromeHandrail({ axis: 'Z', crossPos: -35.85, startAlong: -83.8, endAlong: -60.1, deckY: floor2Y, collide: true });
  b.addChromeHandrail({ axis: 'Z', crossPos: 35.85, startAlong: -83.8, endAlong: -60.1, deckY: floor2Y, collide: true });

  b.addCeilingWithCutouts(-63.0, 63.0, -85.0, -37.5, atriumCeilY, [
    { cx: 0, cz: -60.0, w: 28.0, d: 22.0 },
    { cx: -38.0, cz: -60.0, w: 12.0, d: 18.0 },
    { cx: 38.0, cz: -60.0, w: 12.0, d: 18.0 }
  ]);
  b.addSkylightWell({
    cx: 0,
    cz: -60.0,
    w: 28.0,
    d: 22.0,
    ceilingY: atriumCeilY,
    wellHeight: 4.5,
    beamLength: 25.0,
    lightColor: 0xfff5d8,
    lightIntensity: 260,
    lightDistance: 86,
    bounceColor: 0xdff4e4,
    bounceIntensity: 42,
    shaftColor: 0xfff2cc,
    shaftOpacity: 0.10,
    underwaterBeamDepth: 2.2
  });

  // Grand Arched Exit Sanctuary off Floor 2 Crown Deck (Z: -84..-104)
  b.addSmoothArchedWall({
    orientation: 'Z',
    planeMin: -85.8,
    planeMax: -84.0,
    spanMin: -36.0,
    spanMax: 36.0,
    openCenter: 0,
    openWidth: 9.2,
    floorY: floor2Y,
    springY: floor2Y + 3.8,
    topY: atriumCeilY + 1.0
  });
  b.addBlock(-5.4, 5.4, floor2Y - 0.9, floor2Y, -104.0, -84.0, materials.whiteTile, { climbable: true, blocksWater: false });
  b.addBlock(-7.0, -5.2, floor2Y - 0.9, atriumCeilY + 1.0, -105.0, -84.0, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addBlock(5.2, 7.0, floor2Y - 0.9, atriumCeilY + 1.0, -105.0, -84.0, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addBlock(-7.0, 7.0, floor2Y + 8.6, atriumCeilY + 1.0, -105.0, -84.0, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addBlock(-5.4, 5.4, floor2Y, floor2Y + 8.8, -105.2, -104.0, materials.glassBlock, { climbable: false, castShadow: false });
  b.addRecessedCeilingLight({ x: 0, ceilingY: floor2Y + 8.6, z: -94.0, w: 3.0, d: 4.5, color: 0xfff4d6, intensity: 46, distance: 26 });

  const fieldData = await b.bakeLevelFieldAsync(
    (t) => onProgress?.(0.72 + t * 0.28, 'BAKING EMERALD SPIRAL LIGHT FIELD...'),
    { centerX: 0, centerZ: -24, sizeX: 150, sizeZ: 175 }
  );

  const zones: ZoneDefinition[] = [
    { id: 's6-arrival', label: 'STAGE 06 · SPIRAL COLUMN ARRIVAL HALL', minX: -18, maxX: 18, minZ: 13, maxZ: 50, maxY: 6.2 },
    { id: 's6-tunnel', label: 'STAGE 06 · LOW ARCHED WATER TUNNEL', minX: -5, maxX: 8, minZ: -11, maxZ: 13, maxY: 6.2 },
    { id: 's6-crown', label: 'STAGE 06 · THIRD-TIER HELIX SANCTUARY', minX: -40, maxX: 40, minZ: -106, maxZ: -52, minY: 12.2 },
    { id: 's6-mezz', label: 'STAGE 06 · MEZZANINE ARCHWAY GALLERIES', minX: -64, maxX: 64, minZ: -86, maxZ: 50, minY: 5.8, maxY: 12.2 },
    { id: 's6-helix', label: 'STAGE 06 · TWIN-HELIX GRAND COURT', minX: -64, maxX: 64, minZ: -86, maxZ: -38 },
    { id: 's6-labyrinth', label: 'STAGE 06 · THE EMERALD SPIRAL LABYRINTH', minX: -64, maxX: 64, minZ: -86, maxZ: 50 }
  ];

  return {
    index: 5,
    code: 'STAGE 06',
    title: 'THE EMERALD SPIRAL LABYRINTH',
    subtitle: 'CANTILEVERED HELIX COLUMNS // THREE-TIER FLOODED ARCHES',
    group: b.group,
    colliders: b.colliders,
    cylinders: b.cylinders,
    ladders: b.ladders,
    currents: b.currents,
    zones,
    exitTrigger: {
      minX: -5.2,
      maxX: 5.2,
      minY: floor2Y - 0.5,
      maxY: floor2Y + 8.0,
      minZ: -104.2,
      maxZ: -98.0,
      nextLevelIndex: 6
    },
    spawnPosition: new THREE.Vector3(3.4, shallowY, 42.0),
    spawnYaw: 0.14,
    fieldData,
    shadowRig,
    waterStyle: {
      agitationLevel: 1,
      absorption: [0.64, 0.14, 0.22],
      deepColor: [0.015, 0.22, 0.18],
      shallowColor: [0.12, 0.62, 0.46],
      reflectionTint: [0.98, 0.99, 0.95],
      waveAmplitude: 0.068,
      choppiness: 0.14,
      waveSpeed: 0.72,
      turbulence: 0.24,
      depthWaveDamping: 0.35,
      foamStrength: 0.0,
      sunDirection: [-0.36, 0.88, 0.30],
      sunSpecularColor: [1.0, 0.96, 0.84],
      specularIntensity: 0.72,
      wetBandHeight: 0.36,
      causticStrength: 0.84,
      wallBounceCaustic: 0.38,
      underwaterFogColor: 0x0b3a2e,
      underwaterFogDensity: 0.064,
      planeCenter: [0, -24],
      planeSize: [380, 380]
    },
    envStyle: {
      fogColor: 0xd0d8c8,
      fogDensity: 0.0086,
      indirectFillColor: 0xe6e8d8,
      indirectFillIntensity: 0.105,
      envPreset: 'warm-emerald',
      envIntensity: 0.36,
      baseExposure: 1.02,
      warmthGrade: 0.38,
      grimeStrength: 0.03,
      glassGlowColor: 0xfff4d8,
      glassGlowIntensity: 0.72,
      ssaoIntensity: 0.86,
      bloomIntensity: 0.38,
      cameraFar: 780,
      audioProfile: 'stage06-emerald-spiral',
      tileTint: 0xfbf7ea,
      accentTint: 0x628c7a,
      causticTint: 0x9cf0c8,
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
