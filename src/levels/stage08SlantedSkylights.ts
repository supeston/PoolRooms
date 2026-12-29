import * as THREE from 'three';
import { BuiltLevel, ZoneDefinition } from '../types';
import { PoolMaterialSet } from '../tileMaterial';
import { PoolLevelBuilder, yieldBuildFrame } from './levelUtils';

export async function buildStage08SlantedSkylights(
  materials: PoolMaterialSet,
  onProgress?: (t: number, msg: string) => void
): Promise<BuiltLevel> {
  onProgress?.(0.04, 'CARVING SLANTED SKYLIGHT GALLERY & SPLIT POOLS (PHOTO 14)...');
  const b = new PoolLevelBuilder(materials, new THREE.Color(2.45, 2.34, 2.02));

  const shadowRig = b.createShadowKeyLight({
    color: 0xfff0cc,
    intensity: 2.7,
    offsetX: 38,
    offsetY: 62,
    offsetZ: 18,
    frustumHalfSize: 88
  });

  const poolFloorY = -1.65;
  const deckY = 0.72;
  const mezzY = 4.4;
  const wingCeilY = 13.8;
  const prismCeilY = 26.0;

  // Base tiled floor beneath the entire complex (132m × 188m)
  b.addBlock(-66.0, 66.0, poolFloorY - 1.5, poolFloorY, -132.0, 58.0, materials.accentTile, { climbable: false });

  // Outer perimeter airtight walls
  b.addBlock(-66.0, -64.0, poolFloorY, wingCeilY + 1.5, -132.0, 58.0, materials.whiteTile, { climbable: false });
  b.addBlock(64.0, 66.0, poolFloorY, wingCeilY + 1.5, -132.0, 58.0, materials.whiteTile, { climbable: false });
  b.addBlock(-66.0, 66.0, poolFloorY, wingCeilY + 1.5, 55.0, 58.0, materials.whiteTile, { climbable: false });

  // --- SECTION 1: ICONIC PHOTO-14 PRIMARY SLANTED SKYLIGHT GALLERY (X: -12..+12, Z: -6..+55) ---
  // Entry raised dock (Z: 48..55, Y = 0.72) + Iconic central white-tiled divider spine slicing twin emerald pools!
  b.addBlock(-12.0, 12.0, poolFloorY, deckY, 48.0, 55.0, materials.whiteTile, { climbable: true });
  // Crisp narrow central tiled divider spine (width 2.0m, Y = 0.72, running straight down the center!)
  b.addBlock(-1.0, 1.0, poolFloorY, deckY, 0.5, 48.0, materials.whiteTile, { climbable: true });
  // Perimeter curb ledge along West & East edges of the twin pools (just like Photo 14's rounded perimeter lip!)
  b.addBlock(-12.5, -9.6, poolFloorY, deckY, -6.0, 48.0, materials.whiteTile, { climbable: true });
  b.addBlock(9.6, 12.5, poolFloorY, deckY, -6.0, 48.0, materials.whiteTile, { climbable: true });
  // Stepped submerged pool benches along the right pool under the slanted skylights (exact Photo 14 submerged steps!)
  b.addBlock(7.6, 9.6, poolFloorY, -0.42, -2.0, 46.0, materials.whiteTile, { climbable: true });
  b.addBlock(5.8, 7.6, poolFloorY, -0.96, -2.0, 46.0, materials.whiteTile, { climbable: true });
  b.addBlock(-9.6, -7.8, poolFloorY, -0.42, -2.0, 46.0, materials.whiteTile, { climbable: true });
  // Chrome U-ladders for effortless exit from either twin emerald pool
  b.addChromePoolLadder({ x: -1.0, z: 24.0, normalX: -1, normalZ: 0, minY: poolFloorY, maxY: deckY, topExitOffset: 0.72, deckReturn: true, style: 'chrome' });
  b.addChromePoolLadder({ x: 1.0, z: 24.0, normalX: 1, normalZ: 0, minY: poolFloorY, maxY: deckY, topExitOffset: 0.72, deckReturn: true, style: 'chrome' });

  // Vertical left wall (X = -12) of the Primary Gallery + airtight base skirting beneath the slanted wall (X = 12..14.4)
  b.addBlock(-14.0, -12.0, poolFloorY, wingCeilY + 1.0, -7.8, 56.0, materials.whiteTile, { climbable: false });
  b.addBlock(11.8, 14.4, poolFloorY, deckY + 0.30, -7.8, 56.0, materials.whiteTile, { climbable: false });

  // ICONIC PHOTO-14 45-DEGREE SLANTED TILED WALL WITH 5 DEEPLY RECESSED SLANTED SKYLIGHTS ON THE RIGHT!
  b.addSlantedWallWithSkylights({
    alongAxis: 'Z',
    alongMin: -6.0,
    alongMax: 55.0,
    baseCross: 12.2,
    topCross: 2.0,
    minY: deckY,
    maxY: wingCeilY,
    outwardSign: 1,
    wallThickness: 2.2,
    skylights: [
      { start: 38.0, end: 46.0, tMin: 0.22, tMax: 0.78, recessDepth: 2.4, lightIntensity: 185, lightDistance: 54, shaftOpacity: 0.105 },
      { start: 27.0, end: 35.0, tMin: 0.22, tMax: 0.78, recessDepth: 2.4, lightIntensity: 0, shaftOpacity: 0.105 },
      { start: 16.0, end: 24.0, tMin: 0.22, tMax: 0.78, recessDepth: 2.4, lightIntensity: 185, lightDistance: 54, shaftOpacity: 0.105 },
      { start: 5.0, end: 13.0, tMin: 0.22, tMax: 0.78, recessDepth: 2.4, lightIntensity: 0, shaftOpacity: 0.105 },
      { start: -4.0, end: 2.5, tMin: 0.22, tMax: 0.78, recessDepth: 2.4, lightIntensity: 155, lightDistance: 48, shaftOpacity: 0.095 }
    ]
  });
  // Solid flat crown cap connecting vertical left wall (-12) to slanted top edge (+2)
  b.addBlock(-14.0, 4.4, wingCeilY, wingCeilY + 1.0, -7.8, 56.0, materials.whiteTile, { climbable: false, blocksWater: false });

  // CLOSED MAP: Seal the dead-zone bays between Primary Gallery (X = ±12) and West/East Wings (X = ±28) along Z = -7.8..-6.0!
  b.addBlock(-28.0, -12.0, poolFloorY, wingCeilY + 1.5, -7.8, -5.8, materials.whiteTile, { climbable: false });
  b.addBlock(12.0, 28.0, poolFloorY, wingCeilY + 1.5, -7.8, -5.8, materials.whiteTile, { climbable: false });

  // ICONIC PHOTO-14 FAR TRANSVERSE WALL WITH WIDE HORIZONTAL DARK OBSERVATION SLIT (Z = -6.0)!
  // Lower wall (deckY..4.4m) has twin clean portals at X = -10.8..-6.8 and X = +5.6..+9.0 (strictly clear of slanted cheek X=9.33 at y=4.4!)
  b.addBlock(-12.5, -10.8, poolFloorY, 4.4, -7.8, -6.0, materials.whiteTile, { climbable: false });
  b.addBlock(-6.8, 5.6, poolFloorY, 4.4, -7.8, -6.0, materials.whiteTile, { climbable: false });
  b.addBlock(9.0, 12.5, poolFloorY, 4.4, -7.8, -6.0, materials.whiteTile, { climbable: false });
  // Pier edges framing the horizontal slit (Y = 4.4..7.0)
  b.addBlock(-12.5, -8.2, 4.4, 7.0, -7.8, -6.0, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addBlock(5.8, 12.5, 4.4, 7.0, -7.8, -6.0, materials.whiteTile, { climbable: false, blocksWater: false });
  // Upper wall above the horizontal slit (7.0..wingCeilY)
  b.addBlock(-12.5, 12.5, 7.0, wingCeilY + 1.0, -7.8, -6.0, materials.whiteTile, { climbable: false, blocksWater: false });
  // Walkway curb linking central spine around to both arched exits AND flush across the -7.8..-6.0 portal thresholds!
  b.addBlock(-12.5, 12.5, poolFloorY, deckY, -8.0, 0.5, materials.whiteTile, { climbable: true });

  // --- SECTION 2: CENTRAL CROSS-GALLERY & WALKABLE HORIZONTAL-SLIT MEZZANINE (Z: -34..-7.8) ---
  onProgress?.(0.24, 'CONSTRUCTING HORIZONTAL-SLIT OBSERVATION MEZZANINES...');
  await yieldBuildFrame();

  // Wide central cross-concourse linking Primary Gallery to West & East Parallel Slanted Wings!
  b.addBlock(-64.0, 64.0, poolFloorY, deckY, -16.0, -7.8, materials.whiteTile, { climbable: true });
  b.addBlock(-64.0, 64.0, poolFloorY, -0.42, -34.0, -16.0, materials.whiteTile, { climbable: true });
  b.addStaircase({
    axis: '-Z',
    startPos: -16.0,
    endPos: -20.0,
    crossMin: -10.0,
    crossMax: 10.0,
    startY: deckY,
    endY: -0.42,
    baseY: -0.6,
    steps: 4
  });

  // Walkable Observation Mezzanine Corridor (Y = 4.4m) directly behind Photo-14's horizontal slit!
  b.addBlock(-25.0, 25.0, mezzY - 0.72, mezzY, -14.5, -7.8, materials.whiteTile, { climbable: true, blocksWater: false });
  b.addBlock(-25.0, 25.0, mezzY + 2.8, mezzY + 3.6, -14.5, -7.8, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addChromeHandrail({ axis: 'X', crossPos: -7.95, startAlong: -8.2, endAlong: 5.8, deckY: mezzY, collide: true });
  b.addChromeHandrail({ axis: 'X', crossPos: -14.3, startAlong: -20.0, endAlong: 20.0, deckY: mezzY, collide: true });

  // Twin staircases climbing smoothly from the Cross-Gallery (Y=0.72) up into the Horizontal-Slit Mezzanine (Y=4.4),
  // cleanly clear of both West & East Wing entrance arches (X = ±34..±50)!
  b.addStaircase({
    axis: '+X',
    startPos: -33.6,
    endPos: -24.8,
    crossMin: -14.0,
    crossMax: -8.4,
    startY: deckY,
    endY: mezzY,
    baseY: 0.4,
    steps: 16
  });
  b.addStaircase({
    axis: '-X',
    startPos: 33.6,
    endPos: 24.8,
    crossMin: -14.0,
    crossMax: -8.4,
    startY: deckY,
    endY: mezzY,
    baseY: 0.4,
    steps: 16
  });

  // Cross-gallery ceiling with warm recessed skylights
  b.addCeilingWithCutouts(-64.5, 64.5, -34.5, -7.4, wingCeilY, [
    { cx: 0, cz: -24.0, w: 16.0, d: 10.0 },
    { cx: -32.0, cz: -24.0, w: 12.0, d: 10.0 },
    { cx: 32.0, cz: -24.0, w: 12.0, d: 10.0 }
  ]);
  for (const sx of [-32.0, 0.0, 32.0]) {
    b.addSkylightWell({
      cx: sx,
      cz: -24.0,
      w: sx === 0 ? 16.0 : 12.0,
      d: 10.0,
      ceilingY: wingCeilY,
      wellHeight: 3.0,
      beamLength: 14.5,
      lightColor: 0xfff0cc,
      lightIntensity: 165,
      lightDistance: 54,
      shaftColor: 0xffebc0,
      shaftOpacity: 0.095
    });
  }

  // --- SECTION 3: WEST & EAST PARALLEL SLANTED SKYLIGHT WINGS (X: ±28..±64, Z: -7.8..+55) ---
  onProgress?.(0.42, 'RAISING PARALLEL WEST & EAST SLANTED SKYLIGHT WINGS...');
  await yieldBuildFrame();

  for (const side of [-1, 1] as const) {
    const innerEdge = side < 0 ? -28.0 : 28.0;
    const outerEdge = side < 0 ? -64.0 : 64.0;
    const midX = side * 46.0;

    // Inner divider wall separating each wing from the Primary Gallery
    b.addBlock(
      side < 0 ? innerEdge : innerEdge - 2.0,
      side < 0 ? innerEdge + 2.0 : innerEdge,
      poolFloorY,
      wingCeilY + 1.0,
      -7.8,
      55.0,
      materials.whiteTile,
      { climbable: false }
    );
    // Raised walkways + twin divider spines + solid outer pool curb grounding the slanted wall cleanly to the pool floor!
    b.addBlock(Math.min(innerEdge, outerEdge), Math.max(innerEdge, outerEdge), poolFloorY, deckY, 48.0, 55.0, materials.whiteTile, { climbable: true });
    b.addBlock(midX - 1.2, midX + 1.2, poolFloorY, deckY, -7.8, 48.0, materials.whiteTile, { climbable: true });
    b.addBlock(midX - 16.0, midX + 16.0, poolFloorY, deckY, 18.0, 21.5, materials.whiteTile, { climbable: true });
    // Continuous outer tiled pool curb + skirting wall sealing beneath the slanted roof-wall base (ZERO hover gap above water!)
    b.addBlock(
      side < 0 ? outerEdge - 0.5 : outerEdge - 2.6,
      side < 0 ? outerEdge + 2.6 : outerEdge + 0.5,
      poolFloorY,
      deckY + 0.25,
      -8.0,
      56.0,
      materials.whiteTile,
      { climbable: true }
    );
    // Grand monumental arched portal at Z = -8.2..-7.2 framing each Wing entrance AND sealing the slanted roof gable cavity (X = ±50..±64)!
    b.addSmoothArchedWall({
      orientation: 'Z',
      planeMin: -8.2,
      planeMax: -7.0,
      spanMin: Math.min(innerEdge, outerEdge),
      spanMax: Math.max(innerEdge, outerEdge),
      openCenter: side * 42.0,
      openWidth: 16.0,
      floorY: poolFloorY,
      springY: 5.2,
      topY: wingCeilY + 1.0
    });
    b.addChromePoolLadder({ x: midX + side * 1.2, z: 32.0, normalX: side, normalZ: 0, minY: poolFloorY, maxY: deckY, topExitOffset: 0.8, deckReturn: true, style: 'chrome' });
    b.addChromePoolLadder({ x: midX - side * 1.2, z: 6.0, normalX: -side, normalZ: 0, minY: poolFloorY, maxY: deckY, topExitOffset: 0.8, deckReturn: true, style: 'chrome' });

    // Dramatic angled roof-wall sloping inward from outer edge toward wing center with 4 huge slanted skylights!
    b.addSlantedWallWithSkylights({
      alongAxis: 'Z',
      alongMin: -7.8,
      alongMax: 55.0,
      baseCross: outerEdge - side * 0.5,
      topCross: midX + side * 4.0,
      minY: deckY,
      maxY: wingCeilY,
      outwardSign: side,
      wallThickness: 2.0,
      skylights: [
        { start: 36.0, end: 46.0, tMin: 0.24, tMax: 0.78, recessDepth: 2.2, lightIntensity: 175, lightDistance: 56, shaftOpacity: 0.095 },
        { start: 21.0, end: 31.0, tMin: 0.24, tMax: 0.78, recessDepth: 2.2, lightIntensity: 0, shaftOpacity: 0.095 },
        { start: 6.0, end: 16.0, tMin: 0.24, tMax: 0.78, recessDepth: 2.2, lightIntensity: 175, lightDistance: 56, shaftOpacity: 0.095 },
        { start: -6.0, end: 2.0, tMin: 0.24, tMax: 0.78, recessDepth: 2.2, lightIntensity: 0, shaftOpacity: 0.085 }
      ]
    });
    // Flat ceiling connecting inner edge to slanted top ridge
    b.addBlock(
      Math.min(innerEdge, midX + side * 5.0),
      Math.max(innerEdge, midX + side * 5.0),
      wingCeilY,
      wingCeilY + 1.0,
      -7.8,
      55.0,
      materials.whiteTile,
      { climbable: false, blocksWater: false }
    );
    b.addLonelyDoor({
      x: side < 0 ? innerEdge + 2.04 : innerEdge - 2.04,
      floorY: deckY,
      z: 51.0,
      normalX: -side,
      normalZ: 0
    });
  }

  // --- SECTION 4: THE GRAND PRISM A-FRAME CATHEDRAL (X: -28..+28, Z: -112..-34, Ceil: 26m, 100% SEALED!) ---
  onProgress?.(0.60, 'ERECTING 26M DOUBLE-SLANTED A-FRAME PRISM CATHEDRAL...');
  await yieldBuildFrame();

  // Transition bulkhead: arch crown (13.2m) fits strictly BELOW Cross-Gallery ceiling (13.8m) so zero exterior roof/sky shows above!
  b.addSmoothArchedWall({
    orientation: 'Z',
    planeMin: -36.2,
    planeMax: -34.0,
    spanMin: -65.0,
    spanMax: 65.0,
    openCenter: 0,
    openWidth: 18.0,
    floorY: -0.42,
    springY: 4.2,
    topY: prismCeilY + 1.5
  });
  b.addBlock(-65.0, -28.0, poolFloorY, prismCeilY + 1.5, -36.2, -34.0, materials.whiteTile, { climbable: false });
  b.addBlock(28.0, 65.0, poolFloorY, prismCeilY + 1.5, -36.2, -34.0, materials.whiteTile, { climbable: false });

  // Three parallel narrow white-tiled causeway spines + CONTINUOUS AIRTIGHT SIDE CURBS & SKIRTING WALLS grounding the A-frame!
  b.addStaircase({
    axis: '-Z',
    startPos: -30.5,
    endPos: -34.2,
    crossMin: -9.0,
    crossMax: 9.0,
    startY: -0.42,
    endY: deckY,
    baseY: poolFloorY,
    steps: 4
  });
  b.addBlock(-1.3, 1.3, poolFloorY, deckY, -104.0, -34.0, materials.whiteTile, { climbable: true });
  b.addBlock(-14.0, -11.6, poolFloorY, deckY, -104.0, -34.0, materials.whiteTile, { climbable: true });
  b.addBlock(11.6, 14.0, poolFloorY, deckY, -104.0, -34.0, materials.whiteTile, { climbable: true });
  b.addBlock(-28.0, 28.0, poolFloorY, deckY, -40.0, -34.0, materials.whiteTile, { climbable: true });
  b.addBlock(-28.0, 28.0, poolFloorY, deckY, -72.0, -68.0, materials.whiteTile, { climbable: true });
  b.addBlock(-28.0, 28.0, poolFloorY, deckY, -106.0, -100.0, materials.whiteTile, { climbable: true });
  // CLOSED MAP CRITICAL FIX: Solid continuous perimeter pool curbs + lower skirting walls along BOTH sides of the 78m A-Frame!
  // Completely eliminates the water-level gap beneath baseCross = ±27.5 so player can NEVER swim under or exit the cathedral!
  b.addBlock(-30.5, -25.0, poolFloorY, deckY + 0.20, -112.0, -34.0, materials.whiteTile, { climbable: true });
  b.addBlock(25.0, 30.5, poolFloorY, deckY + 0.20, -112.0, -34.0, materials.whiteTile, { climbable: true });
  b.addBlock(-30.5, -27.2, poolFloorY, 3.6, -112.0, -34.0, materials.whiteTile, { climbable: false });
  b.addBlock(27.2, 30.5, poolFloorY, 3.6, -112.0, -34.0, materials.whiteTile, { climbable: false });
  // Submerged step-benches inside the outer cathedral lanes
  b.addBlock(-25.0, -23.2, poolFloorY, -0.45, -100.0, -40.0, materials.whiteTile, { climbable: true });
  b.addBlock(23.2, 25.0, poolFloorY, -0.45, -100.0, -40.0, materials.whiteTile, { climbable: true });

  b.addChromePoolLadder({ x: -1.3, z: -54.0, normalX: -1, normalZ: 0, minY: poolFloorY, maxY: deckY, topExitOffset: 0.78, deckReturn: true, style: 'chrome' });
  b.addChromePoolLadder({ x: 1.3, z: -86.0, normalX: 1, normalZ: 0, minY: poolFloorY, maxY: deckY, topExitOffset: 0.78, deckReturn: true, style: 'chrome' });

  // SYMMETRICAL DOUBLE-SLANTED A-FRAME WALLS RISING 26M HIGH WITH 10 COLOSSAL OPPOSING SKYLIGHTS!
  const prismSkylightsLeft = [
    { start: -50.0, end: -40.0, tMin: 0.18, tMax: 0.80, recessDepth: 2.8, lightIntensity: 245, lightDistance: 74, shaftOpacity: 0.095 },
    { start: -64.0, end: -54.0, tMin: 0.18, tMax: 0.80, recessDepth: 2.8, lightIntensity: 0, shaftOpacity: 0.095 },
    { start: -78.0, end: -68.0, tMin: 0.18, tMax: 0.80, recessDepth: 2.8, lightIntensity: 245, lightDistance: 74, shaftOpacity: 0.095 },
    { start: -92.0, end: -82.0, tMin: 0.18, tMax: 0.80, recessDepth: 2.8, lightIntensity: 0, shaftOpacity: 0.095 },
    { start: -104.0, end: -96.0, tMin: 0.18, tMax: 0.80, recessDepth: 2.8, lightIntensity: 215, lightDistance: 68, shaftOpacity: 0.09 }
  ];
  const prismSkylightsRight = [
    { start: -50.0, end: -40.0, tMin: 0.18, tMax: 0.80, recessDepth: 2.8, lightIntensity: 0, shaftOpacity: 0.095 },
    { start: -64.0, end: -54.0, tMin: 0.18, tMax: 0.80, recessDepth: 2.8, lightIntensity: 245, lightDistance: 74, shaftOpacity: 0.095 },
    { start: -78.0, end: -68.0, tMin: 0.18, tMax: 0.80, recessDepth: 2.8, lightIntensity: 0, shaftOpacity: 0.095 },
    { start: -92.0, end: -82.0, tMin: 0.18, tMax: 0.80, recessDepth: 2.8, lightIntensity: 245, lightDistance: 74, shaftOpacity: 0.095 },
    { start: -104.0, end: -96.0, tMin: 0.18, tMax: 0.80, recessDepth: 2.8, lightIntensity: 0, shaftOpacity: 0.09 }
  ];

  b.addSlantedWallWithSkylights({
    alongAxis: 'Z',
    alongMin: -110.0,
    alongMax: -34.0,
    baseCross: -27.5,
    topCross: -5.5,
    minY: deckY,
    maxY: prismCeilY,
    outwardSign: -1,
    wallThickness: 2.4,
    skylights: prismSkylightsLeft
  });
  b.addSlantedWallWithSkylights({
    alongAxis: 'Z',
    alongMin: -110.0,
    alongMax: -34.0,
    baseCross: 27.5,
    topCross: 5.5,
    minY: deckY,
    maxY: prismCeilY,
    outwardSign: 1,
    wallThickness: 2.4,
    skylights: prismSkylightsRight
  });
  // Top ridge ceiling capping the 26m A-frame cathedral
  b.addBlock(-8.0, 8.0, prismCeilY, prismCeilY + 1.2, -110.0, -34.0, materials.whiteTile, { climbable: false, blocksWater: false });

  // Grand sunlit ramp ascending at the northern apex into the triangular-framed glass-block exit threshold!
  b.addSlopedRamp({
    axis: '-Z',
    startPos: -104.0,
    endPos: -116.0,
    crossMin: -5.5,
    crossMax: 5.5,
    startY: deckY,
    endY: 3.2,
    baseY: poolFloorY,
    mat: materials.whiteTile
  });
  b.addSmoothArchedWall({
    orientation: 'Z',
    planeMin: -111.8,
    planeMax: -109.6,
    spanMin: -30.5,
    spanMax: 30.5,
    openCenter: 0,
    openWidth: 11.2,
    floorY: deckY,
    springY: 6.5,
    topY: prismCeilY + 1.2
  });
  b.addBlock(-30.5, 30.5, poolFloorY, deckY, -111.8, -106.0, materials.whiteTile, { climbable: true });
  b.addBlock(-6.0, 6.0, poolFloorY, 3.2, -130.0, -116.0, materials.whiteTile, { climbable: true });
  b.addBlock(-8.0, -5.8, poolFloorY, 14.0, -131.0, -110.0, materials.whiteTile, { climbable: false });
  b.addBlock(5.8, 8.0, poolFloorY, 14.0, -131.0, -110.0, materials.whiteTile, { climbable: false });
  b.addBlock(-8.0, 8.0, 13.0, 14.0, -131.0, -110.0, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addBlock(-6.0, 6.0, 3.2, 13.2, -131.2, -130.0, materials.glassBlock, { climbable: false, castShadow: false });
  b.addRecessedCeilingLight({ x: 0, ceilingY: 13.0, z: -123.0, w: 3.4, d: 5.2, color: 0xffeec2, intensity: 56, distance: 30 });

  const fieldData = await b.bakeLevelFieldAsync(
    (t) => onProgress?.(0.74 + t * 0.26, 'BAKING GOLDEN SKYLIGHT WATER FIELD...'),
    { centerX: 0, centerZ: -38, sizeX: 150, sizeZ: 210 }
  );

  const zones: ZoneDefinition[] = [
    { id: 's8-primary', label: 'STAGE 08 · SLANTED SKYLIGHT GALLERY', minX: -14, maxX: 14, minZ: -6, maxZ: 56 },
    { id: 's8-slit', label: 'STAGE 08 · HORIZONTAL SLIT MEZZANINE', minX: -30, maxX: 30, minZ: -16, maxZ: -6, minY: 3.5 },
    { id: 's8-west', label: 'STAGE 08 · WEST PITCHED CANAL WING', minX: -66, maxX: -26, minZ: -8, maxZ: 56 },
    { id: 's8-east', label: 'STAGE 08 · EAST TERRACED WING', minX: 26, maxX: 66, minZ: -8, maxZ: 56 },
    { id: 's8-prism', label: 'STAGE 08 · 26M GRAND PRISM CATHEDRAL', minX: -30, maxX: 30, minZ: -112, maxZ: -34 },
    { id: 's8-exit', label: 'STAGE 08 · GOLDEN APEX THRESHOLD', minX: -10, maxX: 10, minZ: -132, maxZ: -110 },
    { id: 's8-all', label: 'STAGE 08 · THE SLANTED SKYLIGHT GALLERIES', minX: -66, maxX: 66, minZ: -132, maxZ: 58 }
  ];

  return {
    index: 7,
    code: 'STAGE 08',
    title: 'THE SLANTED SKYLIGHT GALLERIES',
    subtitle: 'ANGLED A-FRAME LIGHTWELLS // SPLIT EMERALD POOLS',
    group: b.group,
    colliders: b.colliders,
    cylinders: b.cylinders,
    ladders: b.ladders,
    currents: b.currents,
    zones,
    exitTrigger: {
      minX: -5.6,
      maxX: 5.6,
      minY: 2.2,
      maxY: 11.0,
      minZ: -130.2,
      maxZ: -124.0,
      nextLevelIndex: 8
    },
    spawnPosition: new THREE.Vector3(0, deckY, 45.5),
    spawnYaw: 0,
    fieldData,
    shadowRig,
    waterStyle: {
      agitationLevel: 0,
      absorption: [0.64, 0.16, 0.25],
      deepColor: [0.022, 0.20, 0.15],
      shallowColor: [0.14, 0.58, 0.42],
      reflectionTint: [1.0, 0.98, 0.92],
      waveAmplitude: 0.052,
      choppiness: 0.11,
      waveSpeed: 0.65,
      turbulence: 0.18,
      depthWaveDamping: 0.30,
      foamStrength: 0.0,
      sunDirection: [0.58, 0.78, 0.24],
      sunSpecularColor: [1.0, 0.94, 0.78],
      specularIntensity: 0.76,
      wetBandHeight: 0.34,
      causticStrength: 0.86,
      wallBounceCaustic: 0.44,
      underwaterFogColor: 0x0e3828,
      underwaterFogDensity: 0.062,
      planeCenter: [0, -38],
      planeSize: [380, 380]
    },
    envStyle: {
      fogColor: 0xdfd8be,
      fogDensity: 0.0068,
      indirectFillColor: 0xf4ecd6,
      indirectFillIntensity: 0.118,
      envPreset: 'golden-gallery',
      envIntensity: 0.38,
      baseExposure: 1.02,
      warmthGrade: 0.48,
      grimeStrength: 0.02,
      glassGlowColor: 0xffeec6,
      glassGlowIntensity: 0.78,
      ssaoIntensity: 0.85,
      bloomIntensity: 0.42,
      cameraFar: 820,
      audioProfile: 'stage08-slanted-skylights',
      tileTint: 0xfef5de,
      accentTint: 0x6a8668,
      causticTint: 0xaef0b8,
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
