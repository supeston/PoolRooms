import * as THREE from 'three';
import { BuiltLevel, ZoneDefinition } from '../types';
import { PoolMaterialSet } from '../tileMaterial';
import { PoolLevelBuilder, yieldBuildFrame } from './levelUtils';

export async function buildStage04EndlessAqueduct(
  materials: PoolMaterialSet,
  onProgress?: (t: number, msg: string) => void
): Promise<BuiltLevel> {
  onProgress?.(0.04, 'CARVING 340M MONUMENTAL AQUEDUCT BOULEVARD...');
  const b = new PoolLevelBuilder(materials, new THREE.Color(2.3, 2.5, 2.65));

  const shadowRig = b.createShadowKeyLight({
    color: 0xe4f3fa,
    intensity: 2.45,
    offsetX: -24,
    offsetY: 78,
    offsetZ: 28,
    frustumHalfSize: 94
  });

  const deepFloorY = -13.0;
  const spineTopY = -0.32;
  const canalHalfW = 19.0; // Broad 38m monumental canal matching Photo 5 grandeur!
  const wallThick = 2.4;
  const canalCeilY = 13.2; // Lofty 13.2m infinite vanishing-point LED ceiling!
  const crossingCeilY = 26.0;
  const upperDeckY = 5.4;
  const galOuterOffset = 10.5; // 10.5m wide parallel observation galleries behind true 3D window piers!
  const southPlayZ = 144.0;
  const southVisualZ = 350.0; // Deep visual continuation behind spawn into seamless vanishing-point mist!
  const northEndZ = -140.0;
  const crossMinZ = -28.0;
  const crossMaxZ = 28.0;
  const wingOuterX = 60.0;

  // Deep canal seabed across the entire aqueduct + visual southern continuation
  b.addBlock(-wingOuterX - 4, wingOuterX + 4, deepFloorY - 2.0, deepFloorY, northEndZ - 26, southVisualZ + 4, materials.accentTile, {
    climbable: false
  });

  // Invisible safety wall behind spawn so players cannot walk back into the mist continuation
  b.colliders.push({
    minX: -canalHalfW - 14,
    maxX: canalHalfW + 14,
    minY: deepFloorY,
    maxY: canalCeilY + 2.0,
    minZ: southPlayZ,
    maxZ: southPlayZ + 2.0,
    climbable: false,
    blocksWater: false
  });

  // Spawn dock island centered in the canal (Z: 130..142) framing the exact Photo-5 vanishing-point vista!
  b.addBlock(-5.0, 5.0, deepFloorY, 0.56, 130.0, 142.0, materials.whiteTile, { climbable: true });
  b.addStaircase({
    axis: '-Z',
    startPos: 130.0,
    endPos: 126.0,
    crossMin: -3.4,
    crossMax: 3.4,
    startY: 0.56,
    endY: spineTopY,
    baseY: -0.6,
    steps: 4
  });

  // ICONIC LUMINOUS SUBMERGED CENTRAL SPINE WALKWAY stretching 260+ meters straight ahead (Photo 5!)
  b.addBlock(-2.6, 2.6, deepFloorY, spineTopY, northEndZ + 6.0, 126.0, materials.whiteTile, {
    climbable: true
  });
  // Visual spine continuation behind spawn into fog
  b.addBlock(-2.6, 2.6, deepFloorY, spineTopY, 142.0, southVisualZ, materials.whiteTile, { collide: false });
  for (let dz = -120; dz <= 120; dz += 24) {
    b.addSubmergedPoolDrain(0, spineTopY, dz, 1.5);
  }

  onProgress?.(0.18, 'BUILDING TRUE 3D DOUBLE-SIDED WINDOWED AQUEDUCT WALLS...');
  await yieldBuildFrame();

  // TRUE 3D SOLID ARCHITECTURAL WINDOWED WALL (ZERO single-sided black boxes sticking into galleries!)
  // Built cleanly from tiled piers + recessed lower alcoves + real open-sill upper gallery windows on an exact 7.0m module!
  const bayPitch = 7.0;
  const winWidth = 2.8;

  const buildTrueWindowedCanalReach = (
    zMin: number,
    zMax: number,
    openDoorCenters: readonly number[],
    ladderCenters: readonly number[],
    isVisualOnly = false
  ) => {
    const bayCount = Math.round((zMax - zMin) / bayPitch);
    const actualPitch = (zMax - zMin) / Math.max(1, bayCount);

    for (const side of [-1, 1] as const) {
      const xIn = side < 0 ? -canalHalfW : canalHalfW;
      const xMin = side < 0 ? xIn - wallThick : xIn;
      const xMax = side < 0 ? xIn : xIn + wallThick;
      // Back wall of lower recessed niches (kept strictly INSIDE the 2.4m wall thickness so NOTHING pokes out!)
      const backMin = side < 0 ? xIn - wallThick : xIn + wallThick - 0.45;
      const backMax = side < 0 ? xIn - wallThick + 0.45 : xIn + wallThick;

      // Solid lower base plinth (-13m .. +1.5m)
      b.addBlock(xMin, xMax, deepFloorY, 1.5, zMin, zMax, materials.whiteTile, {
        collide: !isVisualOnly,
        climbable: false
      });
      // Solid middle horizontal band separating lower recessed niches from upper open gallery windows (4.3m .. 5.4m)
      b.addBlock(xMin, xMax, 4.3, upperDeckY, zMin, zMax, materials.whiteTile, {
        collide: !isVisualOnly,
        climbable: false,
        blocksWater: false
      });
      // Solid upper header entablature above windows (9.4m .. 13.2m)
      b.addBlock(xMin, xMax, 9.4, canalCeilY + 0.4, zMin, zMax, materials.whiteTile, {
        collide: !isVisualOnly,
        climbable: false,
        blocksWater: false
      });
      // Clean sealed backing along the lower niche band (1.5m .. 4.3m) so water & galleries stay 100% watertight
      b.addBlock(backMin, backMax, 1.5, 4.3, zMin, zMax, materials.accentTile, {
        collide: !isVisualOnly,
        climbable: false,
        blocksWater: false,
        aoBottom: 0.25,
        aoTop: 0.35
      });

      for (let i = 0; i < bayCount; i++) {
        const bayZ0 = zMin + i * actualPitch;
        const bayZ1 = bayZ0 + actualPitch;
        const bayMid = (bayZ0 + bayZ1) * 0.5;
        const winZ0 = bayMid - winWidth * 0.5;
        const winZ1 = bayMid + winWidth * 0.5;

        // Crisp 3D pier segments flanking each window opening (full thickness 2.4m from Y = 1.5 .. 9.4m!)
        b.addBlock(xMin, xMax, 1.5, 9.4, bayZ0, winZ0, materials.whiteTile, {
          collide: !isVisualOnly,
          climbable: false,
          blocksWater: false
        });
        b.addBlock(xMin, xMax, 1.5, 9.4, winZ1, bayZ1, materials.whiteTile, {
          collide: !isVisualOnly,
          climbable: false,
          blocksWater: false
        });

        const isOpenPortal = openDoorCenters.some((dz) => Math.abs(dz - bayMid) < actualPitch * 0.42);
        const isLadderBay = ladderCenters.some((dz) => Math.abs(dz - bayMid) < actualPitch * 0.42);

        // On normal gallery windows (not open ladder/bridge doors), add a sleek 1.05m waist-high tiled window parapet sill!
        // Players inside the Upper Gallery can look right through these crisp 3D tiled windows over the flooded canal!
        if (!isOpenPortal && !isLadderBay && !isVisualOnly) {
          b.addBlock(xMin, xMax, upperDeckY, upperDeckY + 1.08, winZ0, winZ1, materials.whiteTile, {
            collide: true,
            climbable: false,
            blocksWater: false
          });
        } else if (isVisualOnly) {
          // Visual mist extension bays get clean recessed dark backs too
          b.addBlock(backMin, backMax, upperDeckY, 9.4, winZ0, winZ1, materials.accentTile, {
            collide: false,
            blocksWater: false,
            aoBottom: 0.25,
            aoTop: 0.35
          });
        }

        // Photo-6 weathered-steel wall ladder cleanly centered right beneath its open upper-gallery doorway!
        if (isLadderBay && !isVisualOnly) {
          // Solid flush white-tiled masonry backing behind the vertical steel ladder (Y = 1.5..4.3, no dark gap behind rungs!)
          b.addBlock(xMin, xMax, 1.5, 4.3, winZ0, winZ1, materials.whiteTile, {
            collide: true,
            climbable: false,
            blocksWater: false
          });
          // Shallow bright tiled boarding shelf beneath the ladder (cleanly aligned with bay!)
          const shMin = side < 0 ? xIn : xIn - 3.6;
          const shMax = side < 0 ? xIn + 3.6 : xIn;
          b.addBlock(shMin, shMax, deepFloorY, -0.40, bayZ0 + 0.4, bayZ1 - 0.4, materials.whiteTile, { climbable: true });

          b.addChromePoolLadder({
            x: xIn - side * 0.04,
            z: bayMid,
            normalX: -side,
            normalZ: 0,
            minY: -3.6,
            maxY: upperDeckY,
            topExitX: xIn + side * (wallThick + 1.2),
            topExitZ: bayMid,
            deckReturn: false,
            style: 'steel'
          });
        }
      }
    }
  };

  // South Canal Reach (Z = +28 .. +140 -> 16 exact 7m bays! Bay centers at 31.5, 38.5, 45.5, 52.5, 59.5, 66.5, 73.5, 80.5, 87.5, 94.5, 101.5, 108.5...)
  // Ladder bays at Z = 59.5 & 101.5; Elevated Skybridge door at Z = 80.5!
  buildTrueWindowedCanalReach(crossMaxZ, 140.0, [80.5], [59.5, 101.5], false);
  // Seamless visual mist continuation behind spawn (Z = 140 .. 238 -> 14 bays into vanishing haze!)
  buildTrueWindowedCanalReach(140.0, southVisualZ, [], [], true);

  // North Canal Reach (Z = -140 .. -28 -> 16 exact 7m bays! Bay centers at -31.5, ..., -59.5, -80.5, -101.5...)
  buildTrueWindowedCanalReach(northEndZ, crossMinZ, [-80.5], [-59.5, -101.5], false);

  // Cross-causeway submerged stepping piers linking center spine to the Photo-6 ladder shelves at Z = 59.5 & -59.5!
  for (const cz of [59.5, -59.5]) {
    b.addBlock(-canalHalfW, canalHalfW, deepFloorY, spineTopY, cz - 2.0, cz + 2.0, materials.whiteTile, { climbable: true });
  }

  // --- INFINITE VANISHING-POINT LED CEILING GRID OVER ENTIRE 376M AQUEDUCT BOULEVARD (Photo 5!) ---
  onProgress?.(0.34, 'INSTALLING ENDLESS VANISHING-POINT AQUEDUCT CEILING LIGHTS...');
  await yieldBuildFrame();

  b.addInfiniteCeilingLightGrid({
    minX: -canalHalfW - 0.5,
    maxX: canalHalfW + 0.5,
    minZ: crossMaxZ,
    maxZ: southVisualZ,
    ceilingY: canalCeilY,
    spacingX: 5.4,
    spacingZ: 5.6,
    panelW: 1.95,
    panelD: 1.95,
    panelColor: new THREE.Color(2.48, 2.70, 2.86),
    lightColor: 0xebf7fc,
    lightIntensity: 78,
    lightDistance: 52,
    lightGridStride: 7
  });

  b.addInfiniteCeilingLightGrid({
    minX: -canalHalfW - 0.5,
    maxX: canalHalfW + 0.5,
    minZ: northEndZ - 0.5,
    maxZ: crossMinZ,
    ceilingY: canalCeilY,
    spacingX: 5.4,
    spacingZ: 5.6,
    panelW: 1.95,
    panelD: 1.95,
    panelColor: new THREE.Color(2.48, 2.70, 2.86),
    lightColor: 0xebf7fc,
    lightIntensity: 78,
    lightDistance: 52,
    lightGridStride: 6
  });

  // Elevated Skybridges aligned cleanly to the exact 7m bay openings at Z = +80.5 and Z = -80.5!
  // Placed far enough down-canal so the initial Photo-5 spawn sightline looks majestic and unobstructed!
  for (const bz of [80.5, -80.5]) {
    b.addBlock(-canalHalfW - wallThick, canalHalfW + wallThick, upperDeckY - 0.65, upperDeckY, bz - 1.5, bz + 1.5, materials.whiteTile, {
      climbable: true,
      blocksWater: false
    });
    b.addChromeHandrail({ axis: 'X', crossPos: bz - 1.38, startAlong: -canalHalfW, endAlong: canalHalfW, deckY: upperDeckY, collide: true });
    b.addChromeHandrail({ axis: 'X', crossPos: bz + 1.38, startAlong: -canalHalfW, endAlong: canalHalfW, deckY: upperDeckY, collide: true });
  }

  // --- CLEAN ENCLOSED EAST & WEST UPPER OBSERVATION GALLERIES (ZERO protruding black boxes!) ---
  onProgress?.(0.48, 'BUILDING CLEAN ENCLOSED UPPER OBSERVATION GALLERIES...');
  await yieldBuildFrame();

  for (const side of [-1, 1] as const) {
    const xGalIn = side < 0 ? -canalHalfW - wallThick : canalHalfW + wallThick;
    const xGalOut = side < 0 ? xGalIn - galOuterOffset : xGalIn + galOuterOffset;
    const gMinX = Math.min(xGalIn, xGalOut);
    const gMaxX = Math.max(xGalIn, xGalOut);
    const wOutMin = side < 0 ? xGalOut - 1.6 : xGalOut;
    const wOutMax = side < 0 ? xGalOut : xGalOut + 1.6;

    for (const [z0, z1] of [
      [crossMaxZ - 1.0, 128.0],
      [-128.0, crossMinZ + 1.0]
    ] as const) {
      // Solid floor, clean tiled outer wall, solid ceiling — completely enclosed & bright!
      b.addBlock(gMinX, gMaxX, upperDeckY - 0.85, upperDeckY, z0, z1, materials.whiteTile, {
        climbable: true,
        blocksWater: false
      });
      b.addBlock(gMinX, gMaxX, canalCeilY - 1.2, canalCeilY + 0.4, z0, z1, materials.whiteTile, {
        climbable: false,
        blocksWater: false
      });
      b.addBlock(wOutMin, wOutMax, upperDeckY - 1.0, canalCeilY + 0.4, z0, z1, materials.whiteTile, {
        climbable: false,
        blocksWater: false
      });
    }
    // Clean sealed end walls at Z = +128 & Z = -128
    b.addBlock(gMinX - 1.6, gMaxX + 1.6, upperDeckY - 1.0, canalCeilY + 0.4, 128.0, 129.6, materials.whiteTile, { climbable: false, blocksWater: false });
    b.addBlock(gMinX - 1.6, gMaxX + 1.6, upperDeckY - 1.0, canalCeilY + 0.4, -129.6, -128.0, materials.whiteTile, { climbable: false, blocksWater: false });

    const midX = (gMinX + gMaxX) * 0.5;
    for (const gz of [110, 80, 50, -50, -80, -110]) {
      b.addRecessedCeilingLight({
        x: midX,
        ceilingY: canalCeilY - 1.2,
        z: gz,
        w: 2.0,
        d: 3.4,
        color: 0xe6f6fc,
        intensity: 26,
        distance: 32
      });
    }
    b.addLonelyDoor({
      x: side < 0 ? xGalOut + 0.04 : xGalOut - 0.04,
      floorY: upperDeckY,
      z: 94.0,
      normalX: -side,
      normalZ: 0
    });
    b.addLonelyDoor({
      x: side < 0 ? xGalOut + 0.04 : xGalOut - 0.04,
      floorY: upperDeckY,
      z: -94.0,
      normalX: -side,
      normalZ: 0
    });
  }

  // --- MONUMENTAL 26M GRAND AQUEDUCT CROSSING BASILICA (X: -60..+60, Z: -28..+28, 100% SEALED!) ---
  onProgress?.(0.60, 'RAISING 26M SEALED AQUEDUCT CROSSING BASILICA...');
  await yieldBuildFrame();

  const galEdgeOuter = canalHalfW + wallThick + galOuterOffset; // 31.9m
  // Solid airtight bulkhead walls separating the 13.2m canal ceiling from the 26.0m Crossing Vault (ZERO sky leaks!)
  for (const pz of [crossMaxZ, crossMinZ]) {
    // Solid upper wall spanning the full width from canalCeilY (13.2) up to crossingCeilY (26.0)
    b.addBlock(-wingOuterX - 2.0, wingOuterX + 2.0, canalCeilY - 0.2, crossingCeilY + 1.4, pz - 1.4, pz + 1.4, materials.whiteTile, {
      climbable: false,
      blocksWater: false
    });
    // Outer wing walls (X = ±31.9 .. ±62) solid top to bottom
    b.addBlock(-wingOuterX - 2.0, -galEdgeOuter, deepFloorY, canalCeilY, pz - 1.4, pz + 1.4, materials.whiteTile, { climbable: false });
    b.addBlock(galEdgeOuter, wingOuterX + 2.0, deepFloorY, canalCeilY, pz - 1.4, pz + 1.4, materials.whiteTile, { climbable: false });
    // Lower bulkhead beneath the open Upper Gallery portals (X = ±21.4 .. ±31.9, Y = -13 .. 4.55)
    b.addBlock(-galEdgeOuter, -canalHalfW - wallThick, deepFloorY, upperDeckY - 0.85, pz - 1.4, pz + 1.4, materials.whiteTile, { climbable: false });
    b.addBlock(canalHalfW + wallThick, galEdgeOuter, deepFloorY, upperDeckY - 0.85, pz - 1.4, pz + 1.4, materials.whiteTile, { climbable: false });
    // Solid corner piers framing the canal portal (X = ±19 .. ±21.4)
    b.addBlock(-canalHalfW - wallThick, -canalHalfW, deepFloorY, canalCeilY, pz - 1.4, pz + 1.4, materials.whiteTile, { climbable: false });
    b.addBlock(canalHalfW, canalHalfW + wallThick, deepFloorY, canalCeilY, pz - 1.4, pz + 1.4, materials.whiteTile, { climbable: false });
  }

  for (const side of [-1, 1] as const) {
    const ex = side * wingOuterX;
    const minW = side < 0 ? ex - 2.4 : ex;
    const maxW = side < 0 ? ex : ex + 2.4;
    b.addBlock(minW, maxW, deepFloorY, 3.6, crossMinZ - 2, crossMaxZ + 2, materials.whiteTile, { climbable: false });
    b.addBlock(minW, maxW, 19.0, crossingCeilY + 1.4, crossMinZ - 2, crossMaxZ + 2, materials.whiteTile, { climbable: false });
    b.addGlassBlockWall({
      axis: 'Z',
      planePos: ex - side * 0.4,
      startAlong: -22.0,
      endAlong: 22.0,
      minY: 3.6,
      maxY: 19.0,
      lightColor: 0xdcf4fa,
      lightIntensity: 48,
      lightDistance: 40,
      inwardSign: (side < 0 ? 1 : -1) as 1 | -1
    });

    // Tributary submerged walkways (Y = -0.32m) branching East & West from the central crossing spine
    b.addBlock(side < 0 ? ex + 2.0 : 2.6, side < 0 ? -2.6 : ex - 2.0, deepFloorY, spineTopY, -2.5, 2.5, materials.whiteTile, { climbable: true });

    // Raised tributary quays + twin staircases climbing smoothly to the Upper Mezzanine (Y = 5.4m)!
    const qMinX = side < 0 ? ex : ex - 10.5;
    const qMaxX = side < 0 ? ex + 10.5 : ex;
    b.addBlock(qMinX, qMaxX, deepFloorY, 0.72, -19.5, 19.5, materials.whiteTile, { climbable: true });
    b.addStaircase({
      axis: side < 0 ? '-X' : '+X',
      startPos: side < 0 ? ex + 14.0 : ex - 14.0,
      endPos: side < 0 ? ex + 10.5 : ex - 10.5,
      crossMin: -2.6,
      crossMax: 2.6,
      startY: spineTopY,
      endY: 0.72,
      baseY: -0.6,
      steps: 4
    });

    b.addStaircase({
      axis: '+Z',
      startPos: 6.0,
      endPos: 20.5,
      crossMin: side < 0 ? ex + 1.2 : ex - 7.6,
      crossMax: side < 0 ? ex + 7.6 : ex - 1.2,
      startY: 0.72,
      endY: upperDeckY,
      baseY: 0.2,
      steps: 20
    });
    b.addStaircase({
      axis: '-Z',
      startPos: -6.0,
      endPos: -20.5,
      crossMin: side < 0 ? ex + 1.2 : ex - 7.6,
      crossMax: side < 0 ? ex + 7.6 : ex - 1.2,
      startY: 0.72,
      endY: upperDeckY,
      baseY: 0.2,
      steps: 20
    });

    // Upper mezzanine balcony ring connecting stairs seamlessly into North & South Observation Galleries!
    b.addBlock(
      side < 0 ? ex : canalHalfW + wallThick,
      side < 0 ? -canalHalfW - wallThick : ex,
      upperDeckY - 0.85,
      upperDeckY,
      20.5,
      crossMaxZ,
      materials.whiteTile,
      { climbable: true, blocksWater: false }
    );
    b.addBlock(
      side < 0 ? ex : canalHalfW + wallThick,
      side < 0 ? -canalHalfW - wallThick : ex,
      upperDeckY - 0.85,
      upperDeckY,
      crossMinZ,
      -20.5,
      materials.whiteTile,
      { climbable: true, blocksWater: false }
    );
    b.addBlock(
      side < 0 ? -galEdgeOuter : canalHalfW + wallThick,
      side < 0 ? -canalHalfW - wallThick : galEdgeOuter,
      upperDeckY - 0.85,
      upperDeckY,
      -20.5,
      20.5,
      materials.whiteTile,
      { climbable: true, blocksWater: false }
    );
    b.addChromeHandrail({
      axis: 'Z',
      crossPos: side < 0 ? -canalHalfW - wallThick - 0.2 : canalHalfW + wallThick + 0.2,
      startAlong: -20.5,
      endAlong: 20.5,
      deckY: upperDeckY,
      collide: true
    });
  }

  // Four colossal cylindrical columns framing the 26m crossing vault
  for (const [cx, cz] of [
    [-18.5, -18.5],
    [18.5, -18.5],
    [-18.5, 18.5],
    [18.5, 18.5]
  ] as const) {
    b.addCylinderColumn(cx, cz, 2.35, deepFloorY, crossingCeilY, materials.whiteTile, true, true, true, 32);
    b.addRecessedUnderwaterLamp({
      x: cx + (cx < 0 ? 2.4 : -2.4),
      y: -3.2,
      z: cz,
      normalX: cx < 0 ? 1 : -1,
      normalZ: 0,
      color: 0x6aeef2,
      intensity: 34,
      distance: 34
    });
  }

  // Grand sealed crossing roof with 3 monumental skylight wells
  b.addCeilingWithCutouts(-wingOuterX - 1.5, wingOuterX + 1.5, crossMinZ - 1.4, crossMaxZ + 1.4, crossingCeilY, [
    { cx: 0, cz: 0, w: 24.0, d: 24.0 },
    { cx: -38.0, cz: 0, w: 10.0, d: 14.0 },
    { cx: 38.0, cz: 0, w: 10.0, d: 14.0 }
  ]);
  b.addSkylightWell({
    cx: 0,
    cz: 0,
    w: 24.0,
    d: 24.0,
    ceilingY: crossingCeilY,
    wellHeight: 4.8,
    beamLength: 27.0,
    lightColor: 0xe6f6fc,
    lightIntensity: 260,
    lightDistance: 88,
    bounceColor: 0xc2edf6,
    bounceIntensity: 42,
    shaftColor: 0xdcf4fa,
    shaftOpacity: 0.09,
    underwaterBeamDepth: 11.0
  });
  for (const sx of [-38.0, 38.0]) {
    b.addSkylightWell({
      cx: sx,
      cz: 0,
      w: 10.0,
      d: 14.0,
      ceilingY: crossingCeilY,
      wellHeight: 3.6,
      beamLength: 26.0,
      lightColor: 0xe4f5fa,
      lightIntensity: 145,
      lightDistance: 64,
      shaftColor: 0xdaf2f8,
      shaftOpacity: 0.075,
      underwaterBeamDepth: 8.0
    });
  }

  // --- NORTH SPILLWAY LOCK & EXIT PORTAL (Z: -140 .. -162) ---
  onProgress?.(0.72, 'SEALING NORTH SPILLWAY LOCK...');
  await yieldBuildFrame();

  b.addSmoothArchedWall({
    orientation: 'Z',
    planeMin: northEndZ - 1.8,
    planeMax: northEndZ,
    spanMin: -canalHalfW - wallThick - 1.0,
    spanMax: canalHalfW + wallThick + 1.0,
    openCenter: 0,
    openWidth: 9.2,
    floorY: -0.6,
    springY: 3.8,
    topY: canalCeilY + 1.2
  });
  b.addBlock(-canalHalfW - wallThick - 1.0, canalHalfW + wallThick + 1.0, deepFloorY, -0.6, northEndZ - 2.0, northEndZ + 0.5, materials.whiteTile, {
    climbable: false
  });
  b.addStaircase({
    axis: '-Z',
    startPos: northEndZ + 6.0,
    endPos: northEndZ + 0.4,
    crossMin: -3.4,
    crossMax: 3.4,
    startY: spineTopY,
    endY: 0.85,
    baseY: -0.6,
    steps: 5
  });
  b.addBlock(-5.0, 5.0, -1.0, 0.85, northEndZ - 18.0, northEndZ + 0.4, materials.whiteTile, { climbable: true });
  b.addBlock(-6.6, -4.8, -1.0, 10.0, northEndZ - 19.2, northEndZ, materials.whiteTile, { climbable: false });
  b.addBlock(4.8, 6.6, -1.0, 10.0, northEndZ - 19.2, northEndZ, materials.whiteTile, { climbable: false });
  b.addBlock(-6.6, 6.6, 9.0, 10.0, northEndZ - 19.2, northEndZ, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addBlock(-5.0, 5.0, -1.0, 9.2, northEndZ - 19.4, northEndZ - 18.0, materials.glassBlock, { climbable: false, castShadow: false });
  b.addRecessedCeilingLight({ x: 0, ceilingY: 9.0, z: northEndZ - 10.0, w: 3.0, d: 5.0, color: 0x9cf0f8, intensity: 48, distance: 28 });

  const fieldData = await b.bakeLevelFieldAsync(
    (t) => onProgress?.(0.76 + t * 0.24, 'BAKING AQUEDUCT HYDRODYNAMIC FIELD...'),
    { centerX: 0, centerZ: -6, sizeX: 156, sizeZ: 340 }
  );

  const zones: ZoneDefinition[] = [
    { id: 's4-spawn', label: 'STAGE 04 · SOUTH SLUICE THRESHOLD', minX: -20, maxX: 20, minZ: 122, maxZ: 146 },
    { id: 's4-galleries', label: 'STAGE 04 · WINDOWED OBSERVATION GALLERIES', minX: -40, maxX: 40, minZ: -130, maxZ: 130, minY: 4.2 },
    { id: 's4-crossing', label: 'STAGE 04 · 26M AQUEDUCT CROSSING BASILICA', minX: -62, maxX: 62, minZ: -30, maxZ: 30 },
    { id: 's4-exit', label: 'STAGE 04 · NORTH SPILLWAY LOCK', minX: -8, maxX: 8, minZ: northEndZ - 20, maxZ: northEndZ + 2 },
    { id: 's4-boulevard', label: 'STAGE 04 · THE ENDLESS AQUEDUCT BOULEVARD', minX: -22, maxX: 22, minZ: northEndZ, maxZ: southPlayZ }
  ];

  return {
    index: 3,
    code: 'STAGE 04',
    title: 'THE ENDLESS AQUEDUCT BOULEVARD',
    subtitle: 'VANISHING-POINT CANAL // 3D WINDOWED GALLERIES',
    group: b.group,
    colliders: b.colliders,
    cylinders: b.cylinders,
    ladders: b.ladders,
    currents: b.currents,
    zones,
    exitTrigger: {
      minX: -4.8,
      maxX: 4.8,
      minY: 0.0,
      maxY: 6.5,
      minZ: northEndZ - 18.2,
      maxZ: northEndZ - 12.2,
      nextLevelIndex: 4
    },
    spawnPosition: new THREE.Vector3(0, 0.56, 134.5),
    spawnYaw: 0,
    fieldData,
    shadowRig,
    waterStyle: {
      agitationLevel: 2,
      absorption: [0.74, 0.20, 0.18],
      deepColor: [0.003, 0.022, 0.032],
      shallowColor: [0.10, 0.58, 0.60],
      reflectionTint: [0.96, 0.99, 1.0],
      waveAmplitude: 0.22,
      choppiness: 0.34,
      waveSpeed: 1.02,
      turbulence: 0.66,
      depthWaveDamping: 0.60,
      foamStrength: 0.0,
      sunDirection: [0.0, 0.96, -0.26],
      sunSpecularColor: [0.96, 1.0, 1.04],
      specularIntensity: 0.94,
      wetBandHeight: 0.68,
      causticStrength: 0.72,
      wallBounceCaustic: 0.36,
      underwaterFogColor: 0x031820,
      underwaterFogDensity: 0.095,
      planeCenter: [0, -6],
      planeSize: [440, 440],
      flowVelocity: [0, -0.28]
    },
    envStyle: {
      fogColor: 0xc6d6de,
      fogDensity: 0.0056,
      heightMistColor: 0xdce6ec,
      heightMistStartY: 18.0,
      heightMistEndY: 30.0,
      heightMistStrength: 0.22,
      indirectFillColor: 0xd8e6ee,
      indirectFillIntensity: 0.095,
      envPreset: 'aqueduct-canal',
      envIntensity: 0.35,
      baseExposure: 1.0,
      warmthGrade: 0.02,
      grimeStrength: 0.04,
      glassGlowColor: 0xd8f4fc,
      glassGlowIntensity: 0.66,
      ssaoIntensity: 0.90,
      bloomIntensity: 0.42,
      cameraFar: 1200,
      audioProfile: 'stage04-azure-spires',
      tileTint: 0xf6fafc,
      accentTint: 0x5c7682,
      causticTint: 0x86f0f4,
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
