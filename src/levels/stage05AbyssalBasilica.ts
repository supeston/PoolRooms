import * as THREE from 'three';
import { BuiltLevel, ZoneDefinition } from '../types';
import { PoolMaterialSet } from '../tileMaterial';
import { PoolLevelBuilder, yieldBuildFrame } from './levelUtils';

export async function buildStage05AbyssalBasilica(
  materials: PoolMaterialSet,
  onProgress?: (t: number, msg: string) => void
): Promise<BuiltLevel> {
  onProgress?.(0.04, 'RAISING 58M HYPOSTYLE BASILICA & SIDE COLONNADES...');
  const b = new PoolLevelBuilder(materials, new THREE.Color(2.12, 2.28, 2.34));

  const shadowRig = b.createShadowKeyLight({
    color: 0xeef6fa,
    intensity: 2.7,
    offsetX: -34,
    offsetY: 96,
    offsetZ: -20,
    frustumHalfSize: 100
  });

  const deepFloorY = -24.0;
  const basilicaCeilY = 58.0;
  const sideGalleryY = 6.5;

  // --- SECTION 1: GRAND HYPOSTYLE BASILICA NAVE (X: -66..+66, Z: -114..+40) ---
  b.addBlock(-66.0, 66.0, deepFloorY - 2.0, deepFloorY, -116.0, 42.0, materials.accentTile, { climbable: false });
  b.addBlock(-67.5, 67.5, deepFloorY, basilicaCeilY + 1.5, 38.5, 41.5, materials.whiteTile, { climbable: false });

  // Outer nave walls with recessed arched aisle niches & tall glass-block clerestory bays
  for (const side of [-1, 1] as const) {
    const outerMin = side < 0 ? -68.0 : 65.0;
    const outerMax = side < 0 ? -65.0 : 68.0;
    b.addBlock(outerMin, outerMax, deepFloorY, basilicaCeilY + 1.5, -116.0, 41.5, materials.whiteTile, { climbable: false });

    // Elevated lateral colonnade galleries (Y = 6.5m) overlooking the entire hypostyle nave!
    const gMin = side < 0 ? -65.0 : 51.0;
    const gMax = side < 0 ? -51.0 : 65.0;
    b.addBlock(gMin, gMax, sideGalleryY - 1.0, sideGalleryY, -114.0, 38.5, materials.whiteTile, {
      climbable: true,
      blocksWater: false
    });
    b.addChromeHandrail({
      axis: 'Z',
      crossPos: side < 0 ? -51.3 : 51.3,
      startAlong: -112.0,
      endAlong: 24.0,
      deckY: sideGalleryY,
      collide: true
    });

    // Recessed glass-block lancet bays lighting the side galleries
    for (const gz of [16.0, -16.0, -48.0, -80.0]) {
      b.addGlassBlockWall({
        axis: 'Z',
        planePos: side < 0 ? -64.8 : 64.8,
        startAlong: gz - 7.0,
        endAlong: gz + 7.0,
        minY: sideGalleryY + 1.2,
        maxY: sideGalleryY + 16.5,
        lightColor: 0xe6f5fa,
        lightIntensity: 42,
        lightDistance: 42,
        inwardSign: (side < 0 ? 1 : -1) as 1 | -1,
        withLights: gz === 16.0 || gz === -48.0
      });
    }

    // Sweeping lateral entry staircases climbing from spawn platform (Y=0.92) up to side galleries (Y=6.5)
    b.addStaircase({
      axis: side < 0 ? '-X' : '+X',
      startPos: side < 0 ? -16.0 : 16.0,
      endPos: side < 0 ? -51.0 : 51.0,
      crossMin: 26.0,
      crossMax: 34.0,
      startY: 0.92,
      endY: sideGalleryY,
      baseY: -0.5,
      steps: 24
    });
  }

  // Grand Entry Vestibule Platform (Z: 22..38.5, Y = 0.92)
  b.addBlock(-16.0, 16.0, deepFloorY, 0.92, 22.0, 38.5, materials.whiteTile, { climbable: true });
  b.addStaircase({
    axis: '-Z',
    startPos: 22.0,
    endPos: 17.5,
    crossMin: -6.5,
    crossMax: 6.5,
    startY: 0.92,
    endY: 0.56,
    baseY: -1.0,
    steps: 2
  });

  // Central causeway spine + cross-transept walkways hovering slightly above the turquoise hypostyle pool
  b.addBlock(-4.0, 4.0, -0.55, 0.56, -114.0, 17.5, materials.whiteTile, {
    climbable: true,
    blocksWater: false
  });
  for (const cz of [-6.0, -34.0, -62.0, -90.0]) {
    b.addBlock(-19.0, 19.0, -0.55, 0.56, cz - 2.6, cz + 2.6, materials.whiteTile, {
      climbable: true,
      blocksWater: false
    });
  }

  // Chrome U-ladders dropping into the submerged hypostyle crypt
  b.addChromePoolLadder({ x: -4.0, z: -20.0, normalX: -1, normalZ: 0, minY: -6.8, maxY: 0.56, topExitOffset: 0.9, deckReturn: true, style: 'chrome' });
  b.addChromePoolLadder({ x: 4.0, z: -48.0, normalX: 1, normalZ: 0, minY: -6.8, maxY: 0.56, topExitOffset: 0.9, deckReturn: true, style: 'chrome' });
  b.addChromePoolLadder({ x: -4.0, z: -76.0, normalX: -1, normalZ: 0, minY: -6.8, maxY: 0.56, topExitOffset: 0.9, deckReturn: true, style: 'chrome' });

  // Colossal 58m white-tiled colonnade piers
  for (const cx of [-40.0, -17.0, 17.0, 40.0]) {
    for (const cz of [6.0, -20.0, -46.0, -72.0, -98.0]) {
      b.addCylinderColumn(cx, cz, 2.8, deepFloorY, basilicaCeilY, materials.whiteTile, true, true, true, 32);
    }
  }

  // Submerged terraced crypt benches & vaulted underwater crossing arches
  b.addBlock(-65.0, -28.0, deepFloorY, -7.8, -110.0, 16.0, materials.whiteTile, { climbable: true });
  b.addBlock(28.0, 65.0, deepFloorY, -7.8, -110.0, 16.0, materials.whiteTile, { climbable: true });
  b.addBlock(-28.0, 28.0, deepFloorY, -15.5, -114.0, 14.0, materials.whiteTile, { climbable: true });
  for (const uz of [-16.0, -52.0, -88.0]) {
    b.addSmoothArchedWall({
      orientation: 'Z',
      planeMin: uz - 1.8,
      planeMax: uz + 1.8,
      spanMin: -28.0,
      spanMax: 28.0,
      openCenter: 0,
      openWidth: 19.0,
      floorY: -15.5,
      springY: -8.0,
      topY: -2.0,
      mat: materials.whiteTile
    });
    b.addRecessedUnderwaterLamp({ x: -27.8, y: -9.8, z: uz + 8.0, normalX: 1, normalZ: 0, color: 0x74ecf4, intensity: 42, distance: 38 });
    b.addRecessedUnderwaterLamp({ x: 27.8, y: -9.8, z: uz + 8.0, normalX: -1, normalZ: 0, color: 0x74ecf4, intensity: 42, distance: 38 });
  }

  onProgress?.(0.20, 'PIERCING CATHEDRAL OCULI & TRIUMPHAL PORTAL...');
  await yieldBuildFrame();

  const oculusCutouts = [
    { cx: 0, cz: -6.0, w: 12.0, d: 12.0 },
    { cx: 0, cz: -52.0, w: 12.0, d: 12.0 },
    { cx: 0, cz: -92.0, w: 12.0, d: 12.0 },
    { cx: -28.5, cz: -28.0, w: 8.8, d: 8.8 },
    { cx: 28.5, cz: -28.0, w: 8.8, d: 8.8 },
    { cx: -28.5, cz: -72.0, w: 8.8, d: 8.8 },
    { cx: 28.5, cz: -72.0, w: 8.8, d: 8.8 }
  ];
  b.addCeilingWithCutouts(-66.5, 66.5, -116.0, 39.5, basilicaCeilY, oculusCutouts, materials.whiteTile);
  for (const oc of oculusCutouts) {
    b.addSkylightWell({
      cx: oc.cx,
      cz: oc.cz,
      w: oc.w,
      d: oc.d,
      ceilingY: basilicaCeilY,
      wellHeight: 4.5,
      beamLength: basilicaCeilY + 1.0,
      lightColor: 0xe6f4fa,
      lightIntensity: 240,
      lightDistance: 108,
      bounceColor: 0xb6e8f0,
      bounceIntensity: 30,
      shaftColor: 0xdcf4fa,
      shaftOpacity: 0.085,
      underwaterBeamDepth: 16.0
    });
  }

  // Triumphal double-level portal wall separating Hypostyle Nave from the 120m Perforated Amphitheater!
  b.addSmoothArchedWall({
    orientation: 'Z',
    planeMin: -116.8,
    planeMax: -113.0,
    spanMin: -66.5,
    spanMax: 66.5,
    openCenter: 0,
    openWidth: 28.0,
    floorY: -2.0,
    springY: 18.0,
    topY: basilicaCeilY + 1.5,
    mat: materials.whiteTile
  });
  b.addSmoothArchedWall({
    orientation: 'Z',
    planeMin: -116.8,
    planeMax: -113.0,
    spanMin: -66.5,
    spanMax: 66.5,
    openCenter: 0,
    openWidth: 16.0,
    floorY: deepFloorY,
    springY: -10.5,
    topY: -2.0,
    mat: materials.whiteTile
  });

  // --- SECTION 2: 120M PERFORATED AMPHITHEATER ROTUNDA (Photos 7, 8, 11!) ---
  onProgress?.(0.36, 'CARVING 120M CURVED PERFORATED AMPHITHEATER (PHOTOS 7, 8, 11)...');
  await yieldBuildFrame();

  const rotZ = -176.0;
  const rotOuterR = 60.0;
  const rotCeilY = 76.0;
  const rotAbyssY = -34.0;
  const shelfInnerR = 32.0;
  const promInnerR = 44.0;

  // Pitch-black abyssal basin floor at -34m beneath the central circular plunge abyss
  b.addBlock(-rotOuterR - 6, rotOuterR + 6, rotAbyssY - 2.0, rotAbyssY, rotZ - rotOuterR - 6, rotZ + rotOuterR + 6, materials.accentTile, {
    climbable: false
  });

  // Lower solid curved base band (from -34m up to +3.6m, with South entry arch from Nave)
  b.addHollowCylinderShell({
    cx: 0,
    cz: rotZ,
    radius: rotOuterR,
    thickness: 2.8,
    minY: rotAbyssY,
    maxY: 3.6,
    segments: 84,
    mat: materials.whiteTile,
    openings: [{ angle: Math.PI * 0.5, halfArc: 0.26, minY: -18.0, maxY: 3.6 }],
    collide: true,
    castShadow: false
  });

  // Upper outer collision shell (Y = 3.6..76m) with openings for South Basilica Entry & North Grand Staircase Portal!
  b.cylinders.push({
    cx: 0,
    cz: rotZ,
    radius: rotOuterR,
    minY: 3.6,
    maxY: rotCeilY + 2.0,
    inverted: true,
    thickness: 2.8,
    openings: [
      { angle: Math.PI * 0.5, halfArc: 0.25, minY: 3.6, maxY: 32.0 },
      { angle: -Math.PI * 0.5, halfArc: 0.22, minY: 11.2, maxY: 42.0 }
    ]
  });

  // ICONIC PHOTO 7 & 11 SWEEPING CURVED PERFORATED WALL (84 niches per ring × 21 rows up to 76m!)
  b.addRecessedCylinderWallGrid({
    cx: 0,
    cz: rotZ,
    radius: rotOuterR,
    facingInward: true,
    minY: 3.6,
    maxY: rotCeilY,
    stepY: 3.4,
    countPerRing: 84,
    winW: 1.45,
    winH: 1.85,
    recessDepth: 2.4,
    mat: materials.whiteTile,
    excludeAngles: [
      { angle: Math.PI * 0.5, halfArc: 0.25, minY: 3.6, maxY: 32.0 },
      { angle: -Math.PI * 0.5, halfArc: 0.22, minY: 11.2, maxY: 42.0 }
    ],
    pinpointLightEveryN: 17,
    pinpointColor: 0xf4fafc
  });

  // --- ICONIC LUMINOUS SHALLOW TURQUOISE SHELF & SHARP ABYSS DROP-OFF (Photos 7 & 8!) ---
  // Bright shallow tiled wading apron (r = 32..44.2, Y = -0.34m) with razor-sharp drop into -34m black abyss!
  b.addCircularWalkwayRing({
    cx: 0,
    cz: rotZ,
    rInner: shelfInnerR,
    rOuter: promInnerR + 0.3,
    minY: rotAbyssY,
    maxY: -0.34,
    segments: 72,
    mat: materials.whiteTile,
    collide: true,
    blocksWater: false,
    useExactRing: true
  });
  // Raised dry perimeter promenade ring (r = 44..60, Y = +0.62m) wrapping around the curved perforated wall
  b.addCircularWalkwayRing({
    cx: 0,
    cz: rotZ,
    rInner: promInnerR,
    rOuter: rotOuterR + 0.2,
    minY: rotAbyssY,
    maxY: 0.62,
    segments: 72,
    mat: materials.whiteTile,
    collide: true,
    blocksWater: true,
    useExactRing: true
  });
  // Entry bridge connecting Basilica central spine seamlessly onto the amphitheater promenade & shallow shelf
  b.addBlock(-11.0, 11.0, -0.55, 0.62, rotZ + promInnerR - 0.5, -113.0, materials.whiteTile, {
    climbable: true,
    blocksWater: false
  });
  // Gently descending steps from promenade (Y=0.62) onto the luminous turquoise wading shelf (Y=-0.34)
  b.addStaircase({
    axis: '-Z',
    startPos: rotZ + promInnerR,
    endPos: rotZ + promInnerR - 3.6,
    crossMin: -8.0,
    crossMax: 8.0,
    startY: 0.62,
    endY: -0.34,
    baseY: -0.5,
    steps: 4
  });

  // SIX ICONIC CHROME U-LADDERS descending straight from the bright shallow tiled shelf into pitch-black abyssal water (Exact Photos 7 & 8!)
  for (let li = 0; li < 6; li++) {
    const ang = (li / 6) * Math.PI * 2 + Math.PI * 0.166;
    const lx = Math.cos(ang) * shelfInnerR;
    const lz = rotZ + Math.sin(ang) * shelfInnerR;
    b.addChromePoolLadder({
      x: lx,
      z: lz,
      normalX: -Math.cos(ang),
      normalZ: -Math.sin(ang),
      minY: -7.5,
      maxY: -0.34,
      topExitX: Math.cos(ang) * (shelfInnerR + 1.25),
      topExitZ: rotZ + Math.sin(ang) * (shelfInnerR + 1.25),
      deckReturn: true,
      style: 'chrome'
    });
    // Subtle underwater abyssal beacons at -12m down the vertical drop wall (every other ladder)
    if (li % 2 === 0) {
      b.addRecessedUnderwaterLamp({
        x: Math.cos(ang) * (shelfInnerR - 0.05),
        y: -10.5,
        z: rotZ + Math.sin(ang) * (shelfInnerR - 0.05),
        normalX: -Math.cos(ang),
        normalZ: -Math.sin(ang),
        color: 0x4adce4,
        intensity: 44,
        distance: 42,
        withBeam: false
      });
    }
  }

  // --- THREE OVERHANGING CURVED AMPHITHEATER TIERS & PHOTO-11 WALL LADDERS ---
  onProgress?.(0.50, 'CONSTRUCTING MULTI-TIER AMPHITHEATER BALCONIES & CASCADES...');
  await yieldBuildFrame();

  const tier1Y = 11.5;
  const tier2Y = 23.0;
  const tier3Y = 34.5;

  // Tier 1 Ring (full navigable panoramic ring at Y = 11.5m, r = 51..60m, linking directly to the North Grand Staircase!)
  b.addCircularWalkwayRing({
    cx: 0,
    cz: rotZ,
    rInner: 51.0,
    rOuter: rotOuterR + 0.15,
    minY: tier1Y - 0.95,
    maxY: tier1Y,
    startAngle: -Math.PI * 1.40,
    endAngle: Math.PI * 0.40,
    segments: 68,
    mat: materials.whiteTile,
    collide: true,
    blocksWater: false,
    useExactRing: true
  });
  // Tier 2 Overlook Balcony Ring (Y = 23.0m, r = 52.5..60m)
  b.addCircularWalkwayRing({
    cx: 0,
    cz: rotZ,
    rInner: 52.5,
    rOuter: rotOuterR + 0.15,
    minY: tier2Y - 0.95,
    maxY: tier2Y,
    startAngle: -Math.PI * 0.36,
    endAngle: Math.PI * 0.36,
    segments: 32,
    mat: materials.whiteTile,
    collide: true,
    blocksWater: false,
    useExactRing: true
  });
  b.addCircularWalkwayRing({
    cx: 0,
    cz: rotZ,
    rInner: 52.5,
    rOuter: rotOuterR + 0.15,
    minY: tier2Y - 0.95,
    maxY: tier2Y,
    startAngle: Math.PI * 0.64,
    endAngle: Math.PI * 1.36,
    segments: 32,
    mat: materials.whiteTile,
    collide: true,
    blocksWater: false,
    useExactRing: true
  });
  // Tier 3 High Overlook Ring (Y = 34.5m, r = 53.5..60m)
  b.addCircularWalkwayRing({
    cx: 0,
    cz: rotZ,
    rInner: 53.5,
    rOuter: rotOuterR + 0.15,
    minY: tier3Y - 0.95,
    maxY: tier3Y,
    startAngle: -Math.PI * 0.30,
    endAngle: Math.PI * 0.30,
    segments: 26,
    mat: materials.whiteTile,
    collide: true,
    blocksWater: false,
    useExactRing: true
  });

  // Sweeping twin curved staircases climbing smoothly along East & West rims from Promenade (Y=0.62) up to Tier 1 (Y=11.5)!
  b.addPrecisionSpiralStaircase({
    cx: 0,
    cz: rotZ,
    coreRadius: 45.2,
    outerRadius: 53.2,
    startAngle: Math.PI * 0.36,
    totalAngle: -Math.PI * 0.42,
    startY: 0.62,
    endY: tier1Y,
    steps: 44,
    mat: materials.whiteTile
  });
  b.addPrecisionSpiralStaircase({
    cx: 0,
    cz: rotZ,
    coreRadius: 45.2,
    outerRadius: 53.2,
    startAngle: Math.PI * 0.64,
    totalAngle: Math.PI * 0.42,
    startY: 0.62,
    endY: tier1Y,
    steps: 44,
    mat: materials.whiteTile
  });
  // Wide curved top landings bridging stair crests cleanly onto Tier 1 Ring
  b.addCircularWalkwayRing({
    cx: 0,
    cz: rotZ,
    rInner: 45.2,
    rOuter: 54.0,
    minY: tier1Y - 0.95,
    maxY: tier1Y,
    startAngle: -Math.PI * 0.14,
    endAngle: -Math.PI * 0.05,
    segments: 12,
    mat: materials.whiteTile,
    collide: true,
    blocksWater: false
  });
  b.addCircularWalkwayRing({
    cx: 0,
    cz: rotZ,
    rInner: 45.2,
    rOuter: 54.0,
    minY: tier1Y - 0.95,
    maxY: tier1Y,
    startAngle: Math.PI * 1.05,
    endAngle: Math.PI * 1.14,
    segments: 12,
    mat: materials.whiteTile,
    collide: true,
    blocksWater: false
  });

  // Tall weathered-steel wall ladders hugging the curved perforated amphitheater wall (placed cleanly clear of curved stairs!)
  for (const [ang, minY, maxY, exitR] of [
    [-0.22 * Math.PI, 0.62, tier1Y, 54.0],
    [1.22 * Math.PI, 0.62, tier1Y, 54.0],
    [-0.18 * Math.PI, tier1Y, tier2Y, 55.2],
    [1.18 * Math.PI, tier1Y, tier2Y, 55.2],
    [0.0, tier2Y, tier3Y, 56.2]
  ] as const) {
    const pilR = exitR - 3.2;
    const pilX = Math.cos(ang) * pilR;
    const pilZ = rotZ + Math.sin(ang) * pilR;
    b.addCylinderColumn(pilX, pilZ, 0.65, minY - 0.6, maxY, materials.whiteTile, true, true, false, 18);
    b.addChromePoolLadder({
      x: Math.cos(ang) * (pilR - 0.62),
      z: rotZ + Math.sin(ang) * (pilR - 0.62),
      normalX: -Math.cos(ang),
      normalZ: -Math.sin(ang),
      minY,
      maxY,
      topExitX: Math.cos(ang) * exitR,
      topExitZ: rotZ + Math.sin(ang) * exitR,
      deckReturn: true,
      style: 'steel'
    });
  }

  // Shimmering water cascades draping down from Tier 1 into the shallow turquoise shelf
  for (let wi = 0; wi < 8; wi++) {
    const a = (wi / 8) * Math.PI * 2 + Math.PI * 0.125;
    if (Math.abs(Math.sin(a)) > 0.88) continue;
    b.addWaterCascadeSheet({
      x: Math.cos(a) * 50.8,
      z: rotZ + Math.sin(a) * 50.8,
      width: 5.4,
      topY: tier1Y - 0.8,
      bottomY: 0.0,
      rotY: Math.atan2(-Math.cos(a), -Math.sin(a))
    });
  }

  // Soaring 76m Rotunda Roof pierced by a monumental 36m×36m central skylight oculus!
  b.addCeilingWithCutouts(-64.0, 64.0, rotZ - 64.0, rotZ + 64.0, rotCeilY, [
    { cx: 0, cz: rotZ, w: 36.0, d: 36.0 }
  ], materials.whiteTile);
  b.addSkylightWell({
    cx: 0,
    cz: rotZ,
    w: 36.0,
    d: 36.0,
    ceilingY: rotCeilY,
    wellHeight: 6.5,
    beamLength: rotCeilY + 4.0,
    lightColor: 0xf4f9fc,
    lightIntensity: 360,
    lightDistance: 155,
    bounceColor: 0xd4eef4,
    bounceIntensity: 56,
    shaftColor: 0xf0f8fa,
    shaftOpacity: 0.088,
    underwaterBeamDepth: 24.0
  });

  // Warm-cool balanced ring fill lights highlighting the sweeping curved perforated niches
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const pt = new THREE.PointLight(0xd8eef6, 75, 58, 1.25);
    pt.position.set(Math.cos(a) * 44.0, 26.0, rotZ + Math.sin(a) * 44.0);
    b.group.add(pt);
  }
  b.registerWaterLight(0, rotZ, 52.0, 0.92);

  // --- SECTION 3: GRAND VAULTED STAIRCASE & EMERALD-GOLD PORTAL TO STAGE 06 ---
  onProgress?.(0.64, 'RAISING GRAND VAULTED STAIRCASE & SANCTUARY PORTAL...');
  await yieldBuildFrame();

  const stairStartZ = rotZ - rotOuterR + 1.5; // -234.5
  const stairEndZ = stairStartZ - 52.0; // -286.5
  const zenithY = 26.5;
  const zenithCeilY = 64.0;

  // Landing connecting Tier 1 Ring (Y=11.5) cleanly into the North Grand Staircase
  b.addBlock(-15.0, 15.0, tier1Y - 1.2, tier1Y, stairStartZ - 2.0, rotZ - 50.5, materials.whiteTile, {
    climbable: true,
    blocksWater: false
  });
  b.addStaircase({
    axis: '-Z',
    startPos: stairStartZ,
    endPos: stairEndZ,
    crossMin: -10.5,
    crossMax: 10.5,
    startY: tier1Y,
    endY: zenithY,
    baseY: tier1Y - 1.5,
    steps: 56,
    mat: materials.whiteTile
  });

  const sanctEndZ = stairEndZ - 32.0; // -318.5
  b.addBlock(-18.5, -10.5, tier1Y - 1.5, zenithCeilY + 1.5, sanctEndZ - 2.0, stairStartZ + 3.0, materials.whiteTile, { climbable: false });
  b.addBlock(10.5, 18.5, tier1Y - 1.5, zenithCeilY + 1.5, sanctEndZ - 2.0, stairStartZ + 3.0, materials.whiteTile, { climbable: false });

  for (let si = 0; si < 4; si++) {
    const pz = stairStartZ - 7.5 - si * 12.2;
    const py = THREE.MathUtils.lerp(tier1Y + 1.5, zenithY, (si + 0.5) / 4);
    b.addCylinderColumn(-9.4, pz, 1.15, py - 2.5, zenithCeilY, materials.whiteTile, true, true, true, 24);
    b.addCylinderColumn(9.4, pz, 1.15, py - 2.5, zenithCeilY, materials.whiteTile, true, true, true, 24);
    b.addGlassBlockWall({
      axis: 'Z',
      planePos: -10.45,
      startAlong: pz - 4.0,
      endAlong: pz + 4.0,
      minY: py + 0.8,
      maxY: py + 14.0,
      lightColor: 0xfff5e0,
      lightIntensity: 48,
      lightDistance: 36,
      inwardSign: 1,
      withLights: si % 2 === 0
    });
    b.addGlassBlockWall({
      axis: 'Z',
      planePos: 10.45,
      startAlong: pz - 4.0,
      endAlong: pz + 4.0,
      minY: py + 0.8,
      maxY: py + 14.0,
      lightColor: 0xfff5e0,
      lightIntensity: 48,
      lightDistance: 36,
      inwardSign: -1,
      withLights: si % 2 === 1
    });
  }

  // Summit Sanctuary Deck (Y = 26.5m) & Luminous Portal Threshold to Stage 06!
  b.addBlock(-12.0, 12.0, zenithY - 1.8, zenithY, sanctEndZ, stairEndZ, materials.whiteTile, {
    climbable: true,
    blocksWater: false
  });
  b.addBlock(-18.5, 18.5, zenithY - 1.8, zenithCeilY + 1.5, sanctEndZ - 2.4, sanctEndZ, materials.whiteTile, { climbable: false });
  b.addSmoothArchedWall({
    orientation: 'Z',
    planeMin: sanctEndZ - 0.8,
    planeMax: sanctEndZ + 1.8,
    spanMin: -12.0,
    spanMax: 12.0,
    openCenter: 0,
    openWidth: 9.6,
    floorY: zenithY,
    springY: zenithY + 9.0,
    topY: zenithCeilY + 1.5,
    mat: materials.whiteTile
  });
  b.addBlock(-5.2, 5.2, zenithY, zenithY + 14.5, sanctEndZ - 0.6, sanctEndZ + 0.3, materials.glassBlock, {
    climbable: false,
    castShadow: false
  });

  const oculusZ = (stairEndZ + sanctEndZ) * 0.5 + 4.0;
  b.addCeilingWithCutouts(-19.5, 19.5, sanctEndZ - 2.5, stairStartZ + 4.0, zenithCeilY, [
    { cx: 0, cz: oculusZ, w: 16.0, d: 28.0 }
  ], materials.whiteTile);
  b.addSkylightWell({
    cx: 0,
    cz: oculusZ,
    w: 16.0,
    d: 28.0,
    ceilingY: zenithCeilY,
    wellHeight: 5.5,
    beamLength: 38.0,
    lightColor: 0xfff7e6,
    lightIntensity: 320,
    lightDistance: 110,
    bounceColor: 0xfff0d8,
    bounceIntensity: 54,
    shaftColor: 0xfff5e2,
    shaftOpacity: 0.11
  });

  const portalGlow = new THREE.PointLight(0xc4f6e8, 95, 48, 1.3);
  portalGlow.position.set(0, zenithY + 6.5, sanctEndZ + 4.0);
  b.group.add(portalGlow);

  b.setGlobalWaterIllumination(0.76);

  const fieldData = await b.bakeLevelFieldAsync(
    (t) => onProgress?.(0.72 + t * 0.28, 'BAKING AMPHITHEATER CAUSTIC & DEPTH FIELD...'),
    { centerX: 0, centerZ: -140, sizeX: 168, sizeZ: 390 }
  );

  const zones: ZoneDefinition[] = [
    { id: 's5-vestibule', label: 'STAGE 05 · BASILICA THRESHOLD', minX: -20, maxX: 20, minZ: 18, maxZ: 42 },
    { id: 's5-galleries', label: 'STAGE 05 · HYPOSTYLE COLONNADE GALLERIES', minX: -68, maxX: 68, minZ: -116, maxZ: 36, minY: 4.5 },
    { id: 's5-submerged', label: 'STAGE 05 · SUBMERGED BASILICA CRYPT', minX: -68, maxX: 68, minZ: -116, maxZ: 20, maxY: -1.5 },
    { id: 's5-colonnade', label: 'STAGE 05 · 58M HYPOSTYLE NAVE', minX: -68, maxX: 68, minZ: -116, maxZ: 20 },
    { id: 's5-amp-high', label: 'STAGE 05 · PERFORATED AMPHITHEATER TIERS', minX: -66, maxX: 66, minZ: -240, maxZ: -116, minY: 9.0 },
    { id: 's5-amphitheater', label: 'STAGE 05 · THE ABYSSAL AMPHITHEATER', minX: -66, maxX: 66, minZ: -240, maxZ: -116 },
    { id: 's5-stair', label: 'STAGE 05 · GRAND VAULTED STAIRCASE', minX: -20, maxX: 20, minZ: stairEndZ, maxZ: -234 },
    { id: 's5-sanctuary', label: 'STAGE 05 · EMERALD TRANSITION SANCTUARY', minX: -20, maxX: 20, minZ: sanctEndZ - 4, maxZ: stairEndZ }
  ];

  return {
    index: 4,
    code: 'STAGE 05',
    title: 'THE ABYSSAL AMPHITHEATER',
    subtitle: '120M PERFORATED ROTUNDA // ABYSSAL DROP-OFF SHELF',
    group: b.group,
    colliders: b.colliders,
    cylinders: b.cylinders,
    rings: b.rings,
    ladders: b.ladders,
    currents: b.currents,
    zones,
    exitTrigger: {
      minX: -5.4,
      maxX: 5.4,
      minY: zenithY - 0.5,
      maxY: zenithY + 12.0,
      minZ: sanctEndZ - 1.5,
      maxZ: sanctEndZ + 5.5,
      nextLevelIndex: 5
    },
    spawnPosition: new THREE.Vector3(0, 0.92, 31.0),
    spawnYaw: 0,
    fieldData,
    shadowRig,
    waterStyle: {
      agitationLevel: 2,
      absorption: [0.68, 0.17, 0.16],
      deepColor: [0.002, 0.016, 0.024],
      shallowColor: [0.10, 0.62, 0.64],
      reflectionTint: [0.96, 0.99, 1.0],
      waveAmplitude: 0.21,
      choppiness: 0.30,
      waveSpeed: 0.98,
      turbulence: 0.62,
      depthWaveDamping: 0.52,
      foamStrength: 0.0,
      sunDirection: [-0.24, 0.95, -0.20],
      sunSpecularColor: [0.98, 0.99, 1.0],
      specularIntensity: 0.94,
      wetBandHeight: 0.62,
      causticStrength: 0.78,
      wallBounceCaustic: 0.34,
      underwaterFogColor: 0x031a22,
      underwaterFogDensity: 0.072,
      planeCenter: [0, -140],
      planeSize: [380, 380]
    },
    envStyle: {
      fogColor: 0xbed0d8,
      fogDensity: 0.0038,
      heightMistColor: 0xe2ecef,
      heightMistStartY: 36.0,
      heightMistEndY: 76.0,
      heightMistStrength: 0.54,
      indirectFillColor: 0xe0ecee,
      indirectFillIntensity: 0.085,
      envPreset: 'basilica-zenith',
      envIntensity: 0.32,
      baseExposure: 1.0,
      warmthGrade: 0.08,
      grimeStrength: 0.04,
      glassGlowColor: 0xeaf4f2,
      glassGlowIntensity: 0.72,
      ssaoIntensity: 0.90,
      bloomIntensity: 0.40,
      cameraFar: 1100,
      audioProfile: 'stage05-abyssal-basilica',
      tileTint: 0xf6f8fa,
      accentTint: 0x627c86,
      causticTint: 0x86f2f4,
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
