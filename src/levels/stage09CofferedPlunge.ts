import * as THREE from 'three';
import { BuiltLevel, ZoneDefinition } from '../types';
import { PoolMaterialSet } from '../tileMaterial';
import { PoolLevelBuilder, yieldBuildFrame } from './levelUtils';

function createTiledBoxGeometry(w: number, h: number, d: number, aoBottom = 0.84, aoTop = 0.96): THREE.BoxGeometry {
  const geo = new THREE.BoxGeometry(w, h, d);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const halfH = Math.max(0.001, h * 0.5);
  for (let i = 0; i < pos.count; i++) {
    const t = THREE.MathUtils.clamp((pos.getY(i) + halfH) / h, 0, 1);
    const ao = THREE.MathUtils.lerp(aoBottom, aoTop, t);
    colors[i * 3] = ao;
    colors[i * 3 + 1] = ao;
    colors[i * 3 + 2] = ao;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geo;
}

function createTiledCylinderGeometry(
  radius: number,
  height: number,
  radialSegments = 16,
  aoBottom = 0.86,
  aoTop = 0.96
): THREE.CylinderGeometry {
  const geo = new THREE.CylinderGeometry(radius, radius, height, radialSegments, 1, true);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const halfH = Math.max(0.001, height * 0.5);
  for (let i = 0; i < pos.count; i++) {
    const t = THREE.MathUtils.clamp((pos.getY(i) + halfH) / height, 0, 1);
    const ao = THREE.MathUtils.lerp(aoBottom, aoTop, t);
    colors[i * 3] = ao;
    colors[i * 3 + 1] = ao;
    colors[i * 3 + 2] = ao;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geo;
}

export async function buildStage09CofferedPlunge(
  materials: PoolMaterialSet,
  onProgress?: (t: number, msg: string) => void
): Promise<BuiltLevel> {
  onProgress?.(0.04, 'CARVING WAFFLE-GRID PLUNGE DECK & UNDER-DECK TUNNELS (PHOTO 15)...');
  const b = new PoolLevelBuilder(materials, new THREE.Color(2.45, 2.40, 2.18));

  const shadowRig = b.createShadowKeyLight({
    color: 0xfff6e0,
    intensity: 2.75,
    offsetX: -32,
    offsetY: 88,
    offsetZ: 28,
    frustumHalfSize: 92
  });

  const underFloorY = -3.4;
  const deckY = 0.68;
  const ceil1Y = 7.2;
  const mezzY = 7.9;
  const ceil2Y = 14.4;
  const skyDeckY = 15.1;
  const vestibuleCeilY = 25.5;
  // OPEN INFINITELY UPWARD, STRICTLY CLOSED HORIZONTALLY:
  // Soaring infinite vertical shaft rises 680m straight into bright atmospheric mist with ZERO roof cap!
  const skyTowerTopY = 680.0;

  const hallMinX = -68.0;
  const hallMaxX = 68.0;
  const hallMinZ = -66.0;
  const hallMaxZ = 66.0;

  // Continuous deep tiled pool floor (-3.4m) allowing players to swim freely under the ENTIRE waffle deck!
  b.addBlock(hallMinX - 3, hallMaxX + 3, underFloorY - 1.5, underFloorY, hallMinZ - 3, hallMaxZ + 3, materials.accentTile, {
    climbable: false
  });

  // CLOSED HORIZONTALLY: Playable lower perimeter walls (airtight from -3.4m up to 26.5m)
  b.addBlock(hallMinX - 2.4, hallMinX, underFloorY, vestibuleCeilY + 1.0, hallMinZ - 2.4, hallMaxZ + 2.4, materials.whiteTile, { climbable: false });
  b.addBlock(hallMaxX, hallMaxX + 2.4, underFloorY, vestibuleCeilY + 1.0, hallMinZ - 2.4, hallMaxZ + 2.4, materials.whiteTile, { climbable: false });
  b.addBlock(hallMinX - 2.4, hallMaxX + 2.4, underFloorY, vestibuleCeilY + 1.0, hallMaxZ, hallMaxZ + 2.4, materials.whiteTile, { climbable: false });
  // North outer wall: solid below skyDeckY, open arched exit at X = -5.6..+5.6 above skyDeckY!
  b.addBlock(hallMinX - 2.4, hallMaxX + 2.4, underFloorY, skyDeckY, hallMinZ - 2.4, hallMinZ, materials.whiteTile, { climbable: false });
  b.addSmoothArchedWall({
    orientation: 'Z',
    planeMin: hallMinZ - 2.4,
    planeMax: hallMinZ,
    spanMin: hallMinX - 2.4,
    spanMax: hallMaxX + 2.4,
    openCenter: 0,
    openWidth: 11.2,
    floorY: skyDeckY,
    springY: skyDeckY + 4.4,
    topY: vestibuleCeilY + 1.0
  });

  // Upper perimeter shaft walls soaring straight from 25.5m up to 680m (no colliders needed above playable height, 100% enclosed horizontally!)
  const upperWallH = skyTowerTopY - vestibuleCeilY;
  const upperWallMidY = vestibuleCeilY + upperWallH * 0.5;
  const northSouthWallGeo = createTiledBoxGeometry(hallMaxX - hallMinX + 4.8, upperWallH, 2.4, 0.88, 0.96);
  const eastWestWallGeo = createTiledBoxGeometry(2.4, upperWallH, hallMaxZ - hallMinZ + 4.8, 0.88, 0.96);
  b.disposables.push(northSouthWallGeo, eastWestWallGeo);
  for (const wz of [hallMinZ - 1.2, hallMaxZ + 1.2]) {
    const m = new THREE.Mesh(northSouthWallGeo, materials.whiteTile);
    m.position.set(0, upperWallMidY, wz);
    m.frustumCulled = false;
    b.group.add(m);
  }
  for (const wx of [hallMinX - 1.2, hallMaxX + 1.2]) {
    const m = new THREE.Mesh(eastWestWallGeo, materials.whiteTile);
    m.position.set(wx, upperWallMidY, 0);
    m.frustumCulled = false;
    b.group.add(m);
  }

  // --- SECTION 1: ICONIC PHOTO-15 4×4 RECESSED PLUNGE POOL WAFFLE DECK (Y = 0.68m) ---
  const poolCutouts: Array<{ minX: number; maxX: number; minZ: number; maxZ: number }> = [];
  const colCentersX = [-42.0, -14.0, 14.0, 42.0];
  const rowCentersZ = [40.0, 14.0, -14.0, -40.0];
  const poolW = 19.0;
  const poolD = 18.0;

  for (let rz = 0; rz < rowCentersZ.length; rz++) {
    for (let cx = 0; cx < colCentersX.length; cx++) {
      if ((cx === 1 || cx === 2) && (rz === 1 || rz === 2)) continue;
      poolCutouts.push({
        minX: colCentersX[cx] - poolW * 0.5,
        maxX: colCentersX[cx] + poolW * 0.5,
        minZ: rowCentersZ[rz] - poolD * 0.5,
        maxZ: rowCentersZ[rz] + poolD * 0.5
      });
    }
  }
  // Four central pools surrounding the white-tiled cross-bridge inside the infinite central atrium!
  for (const sx of [-12.0, 12.0]) {
    for (const sz of [-12.0, 12.0]) {
      poolCutouts.push({
        minX: sx - 8.8,
        maxX: sx + 8.8,
        minZ: sz - 8.8,
        maxZ: sz + 8.8
      });
    }
  }

  b.addPerforatedDeckGrid({
    minX: hallMinX,
    maxX: hallMaxX,
    minZ: hallMinZ,
    maxZ: hallMaxZ,
    deckMinY: -0.35,
    deckMaxY: deckY,
    cutouts: poolCutouts,
    mat: materials.whiteTile,
    copingHeight: 0.14,
    copingWidth: 0.45,
    blocksWater: true
  });

  for (let i = 0; i < poolCutouts.length; i++) {
    const p = poolCutouts[i];
    const px = (p.minX + p.maxX) * 0.5;
    const pz = (p.minZ + p.maxZ) * 0.5;
    b.addSubmergedPoolDrain(px, underFloorY, pz, 1.8);
    b.addChromePoolLadder({
      x: px,
      z: p.maxZ,
      normalX: 0,
      normalZ: -1,
      minY: underFloorY + 0.25,
      maxY: deckY + 0.14,
      topExitOffset: 1.05,
      deckReturn: true,
      style: 'chrome'
    });
    if (i % 3 === 0) {
      b.addRecessedUnderwaterLamp({
        x: p.minX + 0.04,
        y: -1.8,
        z: pz,
        normalX: 1,
        normalZ: 0,
        color: 0x7ef2dc,
        intensity: 26,
        distance: 28,
        withBeam: false
      });
    }
  }

  onProgress?.(0.22, 'RAISING ENDLESS SKYWARD COLUMNS & MEZZANINE DECKS...');
  await yieldBuildFrame();

  // ICONIC PHOTO-15 CYLINDRICAL COLUMNS: Playable lower segments (colliding up to 26m) + infinite skyward shafts (25m..680m)!
  const pillarXs = [-55.0, -28.0, 0.0, 28.0, 55.0];
  const pillarZs = [53.0, 27.0, 0.0, -27.0, -53.0];
  const infiniteColPositions: Array<{ x: number; z: number; r: number }> = [];

  for (const px of pillarXs) {
    for (const pz of pillarZs) {
      if (px === 0 && (pz === 53.0 || pz === 0.0 || pz === -53.0)) continue;
      b.addCylinderColumn(px, pz, 1.25, underFloorY, 26.0, materials.whiteTile, true, true, true, 24);
      infiniteColPositions.push({ x: px, z: pz, r: 1.25 });
    }
  }
  for (const [cx, cz] of [
    [-14.0, 40.0],
    [14.0, 40.0],
    [-42.0, 14.0],
    [42.0, 14.0],
    [-42.0, -14.0],
    [42.0, -14.0],
    [-14.0, -40.0],
    [14.0, -40.0]
  ] as const) {
    b.addCylinderColumn(cx, cz, 1.08, underFloorY, 26.0, materials.whiteTile, true, true, true, 24);
    infiniteColPositions.push({ x: cx, z: cz, r: 1.08 });
  }

  // --- SECTION 2: MIRRORED COFFERED CEILING & MEZZANINE GALLERY DECK (Y = 8.45m) ---
  const outerCofferCutouts = poolCutouts.filter(
    (p) => !(p.minX > -26.0 && p.maxX < 26.0 && p.minZ > -26.0 && p.maxZ < 26.0)
  );
  b.addMirroredCofferedCeiling({
    minX: hallMinX,
    maxX: hallMaxX,
    minZ: hallMinZ,
    maxZ: hallMaxZ,
    ceilingY: ceil1Y,
    cofferDepth: 1.15,
    cutouts: outerCofferCutouts,
    openShafts: [
      { minX: -26.5, maxX: 26.5, minZ: -25.5, maxZ: 25.5 },
      { minX: hallMinX, maxX: -58.5, minZ: -16.0, maxZ: 46.0 },
      { minX: 58.5, maxX: hallMaxX, minZ: -16.0, maxZ: 46.0 }
    ],
    mat: materials.whiteTile,
    litCoffers: true,
    cofferLightColor: new THREE.Color(1.75, 1.72, 1.56)
  });

  b.addPerforatedDeckGrid({
    minX: hallMinX,
    maxX: hallMaxX,
    minZ: hallMinZ,
    maxZ: hallMaxZ,
    deckMinY: ceil1Y + 1.15,
    deckMaxY: mezzY + 0.55,
    cutouts: [
      { minX: -26.5, maxX: 26.5, minZ: -25.5, maxZ: 25.5 },
      { minX: hallMinX, maxX: -58.5, minZ: -10.0, maxZ: 46.0 },
      { minX: 58.5, maxX: hallMaxX, minZ: -10.0, maxZ: 46.0 }
    ],
    mat: materials.whiteTile,
    copingHeight: 0,
    blocksWater: false
  });
  const mezzTopY = mezzY + 0.55; // 8.45m

  b.addChromeHandrail({ axis: 'X', crossPos: 25.7, startAlong: -26.5, endAlong: 26.5, deckY: mezzTopY, collide: true });
  b.addChromeHandrail({ axis: 'X', crossPos: -25.7, startAlong: -26.5, endAlong: 26.5, deckY: mezzTopY, collide: true });
  b.addChromeHandrail({ axis: 'Z', crossPos: -26.7, startAlong: -25.5, endAlong: 25.5, deckY: mezzTopY, collide: true });
  b.addChromeHandrail({ axis: 'Z', crossPos: 26.7, startAlong: -25.5, endAlong: 25.5, deckY: mezzTopY, collide: true });

  // --- SECTION 3: SWEEPING DIAGONAL PERIMETER RAMPS (Stratum 0 -> 1 -> 2!) ---
  onProgress?.(0.38, 'SPANNING SWEEPING DIAGONAL GALLERY RAMPS...');
  await yieldBuildFrame();

  b.addSlopedRamp({
    axis: '-Z',
    startPos: 42.0,
    endPos: -10.0,
    crossMin: hallMinX + 0.2,
    crossMax: -58.8,
    startY: deckY,
    endY: mezzTopY,
    slabThickness: 0.95,
    blocksWater: false
  });
  b.addSlopedRamp({
    axis: '-Z',
    startPos: 42.0,
    endPos: -10.0,
    crossMin: 58.8,
    crossMax: hallMaxX - 0.2,
    startY: deckY,
    endY: mezzTopY,
    slabThickness: 0.95,
    blocksWater: false
  });
  b.addSlopedRamp({
    axis: '+X',
    startPos: -56.0,
    endPos: -11.5,
    crossMin: hallMinZ + 0.4,
    crossMax: hallMinZ + 6.4,
    startY: mezzTopY,
    endY: skyDeckY,
    slabThickness: 0.95,
    blocksWater: false
  });
  b.addSlopedRamp({
    axis: '-X',
    startPos: 56.0,
    endPos: 11.5,
    crossMin: hallMinZ + 0.4,
    crossMax: hallMinZ + 6.4,
    startY: mezzTopY,
    endY: skyDeckY,
    slabThickness: 0.95,
    blocksWater: false
  });

  // --- SECTION 4: UPPER COFFERED SKY-DECK & CROSS-BRIDGES (Y = 15.1m) ---
  b.addPerforatedDeckGrid({
    minX: hallMinX,
    maxX: hallMaxX,
    minZ: hallMinZ,
    maxZ: hallMaxZ,
    deckMinY: ceil2Y,
    deckMaxY: skyDeckY,
    cutouts: [
      { minX: -56.0, maxX: -12.0, minZ: hallMinZ, maxZ: hallMinZ + 7.2 },
      { minX: 12.0, maxX: 56.0, minZ: hallMinZ, maxZ: hallMinZ + 7.2 },
      { minX: -52.0, maxX: -3.2, minZ: 3.2, maxZ: 48.0 },
      { minX: 3.2, maxX: 52.0, minZ: 3.2, maxZ: 48.0 },
      { minX: -52.0, maxX: -3.2, minZ: -46.0, maxZ: -3.2 },
      { minX: 3.2, maxX: 52.0, minZ: -46.0, maxZ: -3.2 }
    ],
    mat: materials.whiteTile,
    copingHeight: 0,
    blocksWater: false
  });

  b.addChromeHandrail({ axis: 'Z', crossPos: -3.05, startAlong: -46.0, endAlong: -3.2, deckY: skyDeckY, collide: true });
  b.addChromeHandrail({ axis: 'Z', crossPos: 3.05, startAlong: -46.0, endAlong: -3.2, deckY: skyDeckY, collide: true });
  b.addChromeHandrail({ axis: 'Z', crossPos: -3.05, startAlong: 3.2, endAlong: 48.0, deckY: skyDeckY, collide: true });
  b.addChromeHandrail({ axis: 'Z', crossPos: 3.05, startAlong: 3.2, endAlong: 48.0, deckY: skyDeckY, collide: true });
  b.addChromeHandrail({ axis: 'X', crossPos: -3.05, startAlong: -52.0, endAlong: -3.2, deckY: skyDeckY, collide: true });
  b.addChromeHandrail({ axis: 'X', crossPos: 3.05, startAlong: -52.0, endAlong: -3.2, deckY: skyDeckY, collide: true });
  b.addChromeHandrail({ axis: 'X', crossPos: -3.05, startAlong: 3.2, endAlong: 52.0, deckY: skyDeckY, collide: true });
  b.addChromeHandrail({ axis: 'X', crossPos: 3.05, startAlong: 3.2, endAlong: 52.0, deckY: skyDeckY, collide: true });

  // Warm backlit glass-block clerestory windows along the West & East lower galleries
  for (const side of [-1, 1] as const) {
    for (const gz of [34.0, 0.0, -34.0]) {
      b.addGlassBlockWall({
        axis: 'Z',
        planePos: side < 0 ? hallMinX + 0.25 : hallMaxX - 0.25,
        startAlong: gz - 11.0,
        endAlong: gz + 11.0,
        minY: skyDeckY + 1.4,
        maxY: vestibuleCeilY - 1.8,
        lightColor: 0xfff4d6,
        lightIntensity: 48,
        lightDistance: 44,
        inwardSign: (side < 0 ? 1 : -1) as 1 | -1
      });
    }
  }

  // --- SECTION 5: INFINITE UPWARD LABYRINTH MEGASTRUCTURE (78 STORIES RISING TO 680M — ZERO ROOF!) ---
  onProgress?.(0.54, 'EXTENDING 78-STORY INFINITE VERTICAL LABYRINTH & SKY-LINES TO 680M...');
  await yieldBuildFrame();

  const dummy = new THREE.Object3D();

  // 5A: 31 colossal vertical columns shooting straight from Y=25m up to Y=680m!
  const skyColH = skyTowerTopY - 24.5;
  const skyColGeo = createTiledCylinderGeometry(1.0, skyColH, 16, 0.88, 0.96);
  b.disposables.push(skyColGeo);
  const skyColInst = new THREE.InstancedMesh(skyColGeo, materials.whiteTile, infiniteColPositions.length);
  for (let i = 0; i < infiniteColPositions.length; i++) {
    const c = infiniteColPositions[i];
    dummy.position.set(c.x, 24.5 + skyColH * 0.5, c.z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(c.r, 1, c.r);
    dummy.updateMatrix();
    skyColInst.setMatrixAt(i, dummy.matrix);
  }
  skyColInst.instanceMatrix.needsUpdate = true;
  skyColInst.frustumCulled = false;
  b.group.add(skyColInst);

  // 5B: 78 stacked upper stories (Y = 23.5m .. 670m, storyPitch = 8.4m) of criss-crossing sky-labyrinth lines,
  // perimeter gallery shelves, cantilevered bridge decks, vertical architectural fins, & zig-zag diagonal ramps!
  const storyCount = 78;
  const storyBaseY = 23.5;
  const storyPitch = 8.4;

  const boxMatrices: THREE.Matrix4[] = [];
  const pushBox = (
    cx: number,
    cy: number,
    cz: number,
    sx: number,
    sy: number,
    sz: number,
    rx = 0,
    ry = 0,
    rz = 0
  ) => {
    dummy.position.set(cx, cy, cz);
    dummy.rotation.set(rx, ry, rz);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    boxMatrices.push(dummy.matrix.clone());
  };

  const lightMatrices: THREE.Matrix4[] = [];
  const pushLightPanel = (cx: number, cy: number, cz: number, sx: number, sy: number, ry: number) => {
    dummy.position.set(cx, cy, cz);
    dummy.rotation.set(0, ry, 0);
    dummy.scale.set(sx, sy, 1);
    dummy.updateMatrix();
    lightMatrices.push(dummy.matrix.clone());
  };

  const rampLen = 46.0;
  const rampAngle = Math.atan2(storyPitch, rampLen);
  const rampDiagLen = Math.hypot(rampLen, storyPitch);

  for (let k = 0; k < storyCount; k++) {
    const y = storyBaseY + k * storyPitch;
    const mod4 = k % 4;
    const even = k % 2 === 0;

    // 1) Perimeter gallery ledges framing all 4 towering walls every single story (deep shadow rhythm!)
    pushBox(0, y, hallMinZ + 3.4, 136.0, 1.05, 6.8);
    pushBox(0, y, hallMaxZ - 3.4, 136.0, 1.05, 6.8);
    pushBox(hallMinX + 3.4, y, 0, 6.8, 1.05, 132.0);
    pushBox(hallMaxX - 3.4, y, 0, 6.8, 1.05, 132.0);

    // 2) Criss-crossing overhead labyrinth walkway lines & suspended bridges (staggered so sky stays deeply open!)
    if (even) {
      // X-spanning sky-lines along Z = ±27 and alternating outer/inner cross-walks
      pushBox(0, y, 27.0, 134.0, 1.15, 4.4);
      pushBox(0, y, -27.0, 134.0, 1.15, 4.4);
      // Offset Z-spanning cross-corridors creating a true Escher labyrinth lattice overhead
      const xOff = mod4 === 0 ? -14.0 : 14.0;
      pushBox(xOff, y, 0, 4.2, 1.15, 130.0);
      // Suspended square labyrinth partition fins rising partway between decks ("вот эти штуковины")
      pushBox(-28.0, y + 2.6, mod4 === 0 ? 13.5 : -13.5, 1.6, 4.2, 22.0);
      pushBox(28.0, y + 2.6, mod4 === 0 ? -13.5 : 13.5, 1.6, 4.2, 22.0);
    } else {
      // Z-spanning sky-lines along X = ±28
      pushBox(-28.0, y, 0, 4.4, 1.15, 130.0);
      pushBox(28.0, y, 0, 4.4, 1.15, 130.0);
      // Offset X-spanning sky-corridor
      const zOff = mod4 === 1 ? -14.0 : 14.0;
      pushBox(0, y, zOff, 134.0, 1.15, 4.2);
      // Suspended labyrinth archway baffles & floating gallery walls
      pushBox(mod4 === 1 ? -14.0 : 14.0, y + 2.6, 27.0, 22.0, 4.2, 1.6);
      pushBox(mod4 === 1 ? 14.0 : -14.0, y + 2.6, -27.0, 22.0, 4.2, 1.6);
    }

    // 3) Sweeping zig-zag diagonal ramp ribbons climbing endlessly along all 4 faces + alternating interior bays!
    const dir = even ? 1 : -1;
    const midY = y + storyPitch * 0.5;
    // North & South wall zig-zag diagonal ramps
    pushBox(dir * -26.0, midY, hallMinZ + 4.8, rampDiagLen, 0.95, 4.8, 0, 0, dir * rampAngle);
    pushBox(dir * 26.0, midY, hallMaxZ - 4.8, rampDiagLen, 0.95, 4.8, 0, 0, -dir * rampAngle);
    // West & East wall zig-zag diagonal ramps
    pushBox(hallMinX + 4.8, midY, dir * 24.0, 4.8, 0.95, rampDiagLen, -dir * rampAngle, 0, 0);
    pushBox(hallMaxX - 4.8, midY, dir * -24.0, 4.8, 0.95, rampDiagLen, dir * rampAngle, 0, 0);
    // Every 3rd floor, add a dramatic interior sky-ramp cutting diagonally between the central 28m columns!
    if (k % 3 === 0) {
      pushBox(0, midY, dir * 27.0, rampDiagLen * 1.05, 0.95, 4.2, 0, 0, dir * rampAngle);
    } else if (k % 3 === 1) {
      pushBox(dir * 28.0, midY, 0, 4.2, 0.95, rampDiagLen * 1.05, dir * rampAngle, 0, 0);
    }

    // 4) Recessed warm glowing clerestory gallery light bands along the towering perimeter walls (up to Y = 460m)
    if (k < 52 && k % 2 === 0) {
      const ly = y + storyPitch * 0.52;
      pushLightPanel(hallMinX + 0.18, ly, even ? 26.0 : -26.0, 26.0, 3.8, Math.PI * 0.5);
      pushLightPanel(hallMaxX - 0.18, ly, even ? -26.0 : 26.0, 26.0, 3.8, -Math.PI * 0.5);
      pushLightPanel(even ? -28.0 : 28.0, ly, hallMinZ + 0.18, 28.0, 3.8, 0);
      pushLightPanel(even ? 28.0 : -28.0, ly, hallMaxZ - 0.18, 28.0, 3.8, Math.PI);
    }
  }

  const unitBoxGeo = createTiledBoxGeometry(1, 1, 1, 0.80, 0.96);
  b.disposables.push(unitBoxGeo);
  const mazeInst = new THREE.InstancedMesh(unitBoxGeo, materials.whiteTile, boxMatrices.length);
  for (let i = 0; i < boxMatrices.length; i++) {
    mazeInst.setMatrixAt(i, boxMatrices[i]);
  }
  mazeInst.instanceMatrix.needsUpdate = true;
  mazeInst.frustumCulled = false;
  b.group.add(mazeInst);

  if (lightMatrices.length > 0) {
    const lpGeo = new THREE.PlaneGeometry(1, 1);
    const lpMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(1.95, 1.90, 1.72),
      toneMapped: false
    });
    b.disposables.push(lpGeo, lpMat);
    const lpInst = new THREE.InstancedMesh(lpGeo, lpMat, lightMatrices.length);
    for (let i = 0; i < lightMatrices.length; i++) {
      lpInst.setMatrixAt(i, lightMatrices[i]);
    }
    lpInst.instanceMatrix.needsUpdate = true;
    lpInst.frustumCulled = false;
    b.group.add(lpInst);
  }

  // Luminous atmospheric daylight pouring straight down from the infinite open shaft onto the emerald plunge pools!
  for (const [lx, lz, inten] of [
    [0, 0, 290],
    [-34, 28, 175],
    [34, 28, 175],
    [-34, -28, 175],
    [34, -28, 175]
  ] as const) {
    const skyLight = new THREE.PointLight(0xfff5dc, inten, 98, 1.25);
    skyLight.position.set(lx, 36.0, lz);
    b.group.add(skyLight);
    b.registerWaterLight(lx, lz, 28.0, 0.92);
  }

  // North Sky-Deck Arched Exit Vestibule (Z = -66..-86, Y = 15.1m..25.5m) -> Exit to Stage 10 Finale!
  b.addBlock(-6.2, 6.2, skyDeckY - 0.9, skyDeckY, -86.0, hallMinZ + 0.5, materials.whiteTile, { climbable: true, blocksWater: false });
  b.addBlock(-8.0, -5.8, skyDeckY - 0.9, vestibuleCeilY + 1.2, -87.0, hallMinZ, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addBlock(5.8, 8.0, skyDeckY - 0.9, vestibuleCeilY + 1.2, -87.0, hallMinZ, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addBlock(-8.0, 8.0, vestibuleCeilY, vestibuleCeilY + 1.2, -87.0, hallMinZ, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addBlock(-6.0, 6.0, skyDeckY, vestibuleCeilY + 0.2, -87.2, -86.0, materials.glassBlock, { climbable: false, castShadow: false });
  b.addRecessedCeilingLight({ x: 0, ceilingY: vestibuleCeilY, z: -77.0, w: 3.6, d: 5.0, color: 0xe6f4fa, intensity: 58, distance: 34 });

  b.setGlobalWaterIllumination(0.88);

  const fieldData = await b.bakeLevelFieldAsync(
    (t) => onProgress?.(0.74 + t * 0.26, 'BAKING INFINITE VERTICAL LABYRINTH WATER FIELD...'),
    { centerX: 0, centerZ: -6, sizeX: 160, sizeZ: 180 }
  );

  const zones: ZoneDefinition[] = [
    { id: 's9-under', label: 'STAGE 09 · SUBMERGED UNDER-DECK COLONNADE', minX: -70, maxX: 70, minZ: -68, maxZ: 68, maxY: -0.4 },
    { id: 's9-sky', label: 'STAGE 09 · SKY-DECK BRIDGES UNDER INFINITE LABYRINTH', minX: -70, maxX: 70, minZ: -88, maxZ: 68, minY: 13.8 },
    { id: 's9-mezz', label: 'STAGE 09 · DIAGONAL RAMP MEZZANINE (8.5M)', minX: -70, maxX: 70, minZ: -68, maxZ: 68, minY: 6.4, maxY: 13.8 },
    { id: 's9-plaza', label: 'STAGE 09 · INFINITE VERTICAL PLUNGE LABYRINTH', minX: -70, maxX: 70, minZ: -68, maxZ: 68 }
  ];

  return {
    index: 8,
    code: 'STAGE 09',
    title: 'THE INFINITE VERTICAL LABYRINTH',
    subtitle: 'COFFERED PLUNGE POOLS // ENDLESS SKYWARD BRIDGES & COLUMNS',
    group: b.group,
    colliders: b.colliders,
    cylinders: b.cylinders,
    ladders: b.ladders,
    currents: b.currents,
    zones,
    exitTrigger: {
      minX: -5.8,
      maxX: 5.8,
      minY: skyDeckY - 0.5,
      maxY: skyDeckY + 9.0,
      minZ: -86.2,
      maxZ: -80.0,
      nextLevelIndex: 9
    },
    spawnPosition: new THREE.Vector3(0, deckY, 56.5),
    spawnYaw: 0,
    fieldData,
    shadowRig,
    waterStyle: {
      agitationLevel: 1,
      absorption: [0.60, 0.12, 0.19],
      deepColor: [0.02, 0.24, 0.20],
      shallowColor: [0.12, 0.66, 0.52],
      reflectionTint: [0.99, 0.99, 0.94],
      waveAmplitude: 0.06,
      choppiness: 0.13,
      waveSpeed: 0.70,
      turbulence: 0.22,
      depthWaveDamping: 0.30,
      foamStrength: 0.0,
      sunDirection: [-0.35, 0.88, 0.32],
      sunSpecularColor: [1.0, 0.95, 0.84],
      specularIntensity: 0.78,
      wetBandHeight: 0.36,
      causticStrength: 0.90,
      wallBounceCaustic: 0.42,
      underwaterFogColor: 0x0b3e32,
      underwaterFogDensity: 0.056,
      planeCenter: [0, -6],
      planeSize: [380, 380]
    },
    envStyle: {
      fogColor: 0xe6e3d2,
      fogDensity: 0.0052,
      indirectFillColor: 0xf4f1e0,
      indirectFillIntensity: 0.13,
      envPreset: 'golden-gallery',
      envIntensity: 0.42,
      baseExposure: 0.90,
      warmthGrade: 0.38,
      grimeStrength: 0.02,
      glassGlowColor: 0xfff3d4,
      glassGlowIntensity: 0.76,
      ssaoIntensity: 0.84,
      bloomIntensity: 0.40,
      cameraFar: 1450,
      audioProfile: 'stage09-coffered-plunge',
      tileTint: 0xfcf7e6,
      accentTint: 0x628c7c,
      causticTint: 0xa0f4cc,
      defaultFlashlightOn: false,
      heightMistColor: 0xedeade,
      heightMistStartY: 52.0,
      heightMistEndY: 420.0,
      heightMistStrength: 0.96
    },
    update(elapsedTime: number) {
      b.updateAnimatedShafts(elapsedTime);
    },
    dispose() {
      b.dispose();
    }
  };
}
