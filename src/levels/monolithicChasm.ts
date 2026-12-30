import * as THREE from 'three';
import { BuiltLevel, ZoneDefinition } from '../types';
import { PoolMaterialSet } from '../tileMaterial';
import { addTidalWell, connectChambers, wellSpawn, wellZones } from './tidalWell';
import { PoolLevelBuilder, yieldBuildFrame } from './levelUtils';

function createVertexColoredGeo<T extends THREE.BufferGeometry>(geo: T, aoBottom: number, aoTop: number): T {
  const pos = geo.attributes.position;
  geo.computeBoundingBox();
  const bb = geo.boundingBox!;
  const minY = bb.min.y;
  const spanY = Math.max(0.001, bb.max.y - bb.min.y);
  const colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const t = THREE.MathUtils.clamp((pos.getY(i) - minY) / spanY, 0, 1);
    const ao = THREE.MathUtils.lerp(aoBottom, aoTop, t);
    colors[i * 3] = ao;
    colors[i * 3 + 1] = ao;
    colors[i * 3 + 2] = ao;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geo;
}

// Builds a single horizontal spandrel ring band (visible cylindrical front face + deep recessed bottom soffit)
// matching createRecessedCavityModuleGeometry's EXACT radius, normals, UVs, and AO gradient (0.96 front, 0.88 -> 0.0 soffit)!
function createExactSpandrelArcGeo(params: {
  radius: number;
  bandHeight: number;
  recessDepth: number;
  startAngle: number;
  endAngle: number;
  segments: number;
  facingInward: boolean;
  includeBottomSoffit?: boolean;
}): THREE.BufferGeometry {
  const {
    radius,
    bandHeight,
    recessDepth,
    startAngle,
    endAngle,
    segments,
    facingInward,
    includeBottomSoffit = true
  } = params;

  const y0 = -bandHeight * 0.5;
  const y1 = bandHeight * 0.5;
  const rBack = facingInward ? radius + recessDepth : radius - recessDepth;
  const tileScale = 0.4;

  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const colors: number[] = [];

  const pushTri = (
    a: [number, number, number], aoA: number, uvA: [number, number], nA: [number, number, number],
    b: [number, number, number], aoB: number, uvB: [number, number], nB: [number, number, number],
    c: [number, number, number], aoC: number, uvC: [number, number], nC: [number, number, number]
  ) => {
    positions.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    normals.push(nA[0], nA[1], nA[2], nB[0], nB[1], nB[2], nC[0], nC[1], nC[2]);
    uvs.push(uvA[0], uvA[1], uvB[0], uvB[1], uvC[0], uvC[1]);
    colors.push(aoA, aoA, aoA, aoB, aoB, aoB, aoC, aoC, aoC);
  };

  for (let s = 0; s < segments; s++) {
    const a0 = THREE.MathUtils.lerp(startAngle, endAngle, s / segments);
    const a1 = THREE.MathUtils.lerp(startAngle, endAngle, (s + 1) / segments);
    const c0 = Math.cos(a0), s0 = Math.sin(a0);
    const c1 = Math.cos(a1), s1 = Math.sin(a1);

    const f00: [number, number, number] = [c0 * radius, y0, s0 * radius];
    const f10: [number, number, number] = [c1 * radius, y0, s1 * radius];
    const f11: [number, number, number] = [c1 * radius, y1, s1 * radius];
    const f01: [number, number, number] = [c0 * radius, y1, s0 * radius];

    const u0 = (a0 * radius) / tileScale;
    const u1 = (a1 * radius) / tileScale;
    const v0 = y0 / tileScale;
    const v1 = y1 / tileScale;

    const n0: [number, number, number] = facingInward ? [-c0, 0, -s0] : [c0, 0, s0];
    const n1: [number, number, number] = facingInward ? [-c1, 0, -s1] : [c1, 0, s1];

    // Front cylindrical face (CCW from viewer side)
    if (facingInward) {
      pushTri(f00, 0.96, [u0, v0], n0, f10, 0.96, [u1, v0], n1, f11, 0.96, [u1, v1], n1);
      pushTri(f00, 0.96, [u0, v0], n0, f11, 0.96, [u1, v1], n1, f01, 0.96, [u0, v1], n0);
    } else {
      pushTri(f00, 0.96, [u0, v0], n0, f11, 0.96, [u1, v1], n1, f10, 0.96, [u1, v0], n1);
      pushTri(f00, 0.96, [u0, v0], n0, f01, 0.96, [u0, v1], n0, f11, 0.96, [u1, v1], n1);
    }

    // Bottom horizontal soffit (window head lintel visible when looking straight up!)
    if (includeBottomSoffit) {
      const b0: [number, number, number] = [c0 * rBack, y0, s0 * rBack];
      const b1: [number, number, number] = [c1 * rBack, y0, s1 * rBack];
      const dn: [number, number, number] = [0, -1, 0];
      const vBack = recessDepth / tileScale;
      if (facingInward) {
        pushTri(f00, 0.88, [u0, 0], dn, b1, 0.0, [u1, vBack], dn, f10, 0.88, [u1, 0], dn);
        pushTri(f00, 0.88, [u0, 0], dn, b0, 0.0, [u0, vBack], dn, b1, 0.0, [u1, vBack], dn);
      } else {
        pushTri(f00, 0.88, [u0, 0], dn, f10, 0.88, [u1, 0], dn, b1, 0.0, [u1, vBack], dn);
        pushTri(f00, 0.88, [u0, 0], dn, b1, 0.0, [u1, vBack], dn, b0, 0.0, [u0, vBack], dn);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  return geo;
}

// Builds a single vertical tiled pier with bright front face (0.96) and shaded recessed window cheeks (0.88 -> 0.0)!
function createExactPierBoxGeo(width: number, height: number, depth: number): THREE.BufferGeometry {
  const hw = width * 0.5;
  const hh = height * 0.5;
  const tileScale = 0.4;
  // Local +Z faces viewer (front face at z = 0), recess extends back to z = -depth
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const colors: number[] = [];

  const pushQuad = (
    p0: [number, number, number], ao0: number,
    p1: [number, number, number], ao1: number,
    p2: [number, number, number], ao2: number,
    p3: [number, number, number], ao3: number,
    nx: number, ny: number, nz: number
  ) => {
    const verts: Array<[[number, number, number], number]> = [
      [p0, ao0], [p1, ao1], [p2, ao2],
      [p0, ao0], [p2, ao2], [p3, ao3]
    ];
    for (const [p, ao] of verts) {
      positions.push(p[0], p[1], p[2]);
      normals.push(nx, ny, nz);
      if (Math.abs(nx) > 0.5) {
        uvs.push(p[2] / tileScale, p[1] / tileScale);
      } else {
        uvs.push(p[0] / tileScale, p[1] / tileScale);
      }
      colors.push(ao, ao, ao);
    }
  };

  // Front face (facing +Z toward viewer)
  pushQuad([-hw, -hh, 0], 0.96, [hw, -hh, 0], 0.96, [hw, hh, 0], 0.96, [-hw, hh, 0], 0.96, 0, 0, 1);
  // Left recessed window cheek (facing -X)
  pushQuad([-hw, -hh, -depth], 0.0, [-hw, -hh, 0], 0.88, [-hw, hh, 0], 0.88, [-hw, hh, -depth], 0.0, -1, 0, 0);
  // Right recessed window cheek (facing +X)
  pushQuad([hw, -hh, 0], 0.88, [hw, -hh, -depth], 0.0, [hw, hh, -depth], 0.0, [hw, hh, 0], 0.88, 1, 0, 0);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  return geo;
}

export async function buildMonolithicChasm(
  materials: PoolMaterialSet,
  onProgress?: (t: number, msg: string) => void
): Promise<BuiltLevel> {
  onProgress?.(0.04, 'CARVING THE GORGE...');
  const b = new PoolLevelBuilder(materials, new THREE.Color(2.45, 2.52, 2.58));

  const shadowRig = b.createShadowKeyLight({
    color: 0xe6f2fa,
    intensity: 2.5,
    offsetX: -24,
    offsetY: 145,
    offsetZ: 28,
    frustumHalfSize: 108
  });

  const abyssY = -34.0;
  const deckY = 0.72;
  const midRingY = 17.5;
  const highRingY = 34.5;
  // Exact integer multiples of row heights so lower detailed grid & upper 1,000-story instanced grid align to 0.000m!
  const chasmStepY = 3.8;
  const chasmDetailTopY = 3.8 + 42 * chasmStepY; // 163.4m (exact 42 rows × 3.8m)
  const chasmUpperStories = 958; // 42 + 958 = EXACTLY 1,000 identical 3.8m stories rising to 3,803.8m!
  const chasmSkyTopY = chasmDetailTopY + chasmUpperStories * chasmStepY; // 3,803.8m

  const gorgeStepY = 3.6;
  const gorgeDetailTopY = 2.0 + 45 * gorgeStepY; // 164.0m (exact 45 rows × 3.6m)
  const gorgeUpperStories = 1000; // 45 + 1,000 = 1,045 identical 3.6m stories rising to 3,764.0m!
  const gorgeSkyTopY = gorgeDetailTopY + gorgeUpperStories * gorgeStepY; // 3,764.0m

  const chasmR = 152;
  const rotZ = 8 - chasmR;
  const promInR = chasmR - 13;
  const shelfInR = promInR - 9;
  const chasmCount = 192;
  const chasmDeltaAng = 2 * Math.PI / chasmCount;
  const south = chasmCount / 4;
  const breachHalfExact = 4.5 * chasmDeltaAng;
  const entry = { angle: Math.PI / 2, halfArc: breachHalfExact, minY: abyssY, maxY: chasmDetailTopY };
  const portal = { angle: -Math.PI / 2, halfArc: 2.5 * chasmDeltaAng, minY: highRingY - 0.2, maxY: highRingY + 18 };
  const vaultStartZ = rotZ - chasmR;
  const vaultEndZ = vaultStartZ - 34;
  // Double both axes and resolution to keep the original field's texel centers.
  const bounds = { centerX: 0, centerZ: 98, sizeX: 640, sizeZ: 872, resolution: 384 };

  b.addBlock(-160, 160, abyssY - 2, abyssY, vaultEndZ - 8, 98, materials.accentTile, { climbable: false });

  const gorgeWallR = 54.0;
  const gorgeCenterZ = 56.0;
  const gorgeOffsetX = 63.0; // Leaves an awe-inspiring 18m-wide curving vertical chasm slot straight ahead!

  b.addBlock(-5.5, 5.5, abyssY, deckY, 72, 86);
  b.addBlock(-3.2, 3.2, abyssY, deckY, rotZ + chasmR - 0.1, 72);
  b.addBlock(-22, 22, deckY + 8, gorgeDetailTopY, 86, 86.4, materials.whiteTile, { climbable: false });
  b.addBlock(-22, 22, abyssY, deckY, 86, 86.4, materials.whiteTile, { climbable: false });
  for (const x of [-28.5, 28.5]) {
    b.addBlock(x - 7.5, x + 7.5, abyssY, gorgeDetailTopY, 5, 26, materials.whiteTile, { climbable: false });
  }

  b.addChromePoolLadder({ x: -3.2, z: 54.0, normalX: -1, normalZ: 0, minY: -6.0, maxY: deckY, topExitOffset: 0.9, deckReturn: true, style: 'chrome' });
  b.addChromePoolLadder({ x: 3.2, z: 54.0, normalX: 1, normalZ: 0, minY: -6.0, maxY: deckY, topExitOffset: 0.9, deckReturn: true, style: 'chrome' });

  // Left titanic curved canyon cliff (lower 45 detailed stories + colliding core cylinder)
  b.addCylinderColumn(-gorgeOffsetX, gorgeCenterZ, gorgeWallR - 2.2, abyssY, gorgeDetailTopY, materials.whiteTile, true, false, false, 48);
  b.addRecessedCylinderWallGrid({
    cx: -gorgeOffsetX,
    cz: gorgeCenterZ,
    radius: gorgeWallR,
    facingInward: false,
    minY: 2.0,
    maxY: gorgeDetailTopY,
    stepY: gorgeStepY,
    countPerRing: 72,
    winW: 1.35,
    winH: 1.75,
    recessDepth: 2.2,
    mat: materials.whiteTile,
    startAngle: -Math.PI * 0.42,
    endAngle: Math.PI * 0.42
  });

  // Right titanic curved canyon cliff (lower 45 detailed stories + colliding core cylinder)
  b.addCylinderColumn(gorgeOffsetX, gorgeCenterZ, gorgeWallR - 2.2, abyssY, gorgeDetailTopY, materials.whiteTile, true, false, false, 48);
  b.addRecessedCylinderWallGrid({
    cx: gorgeOffsetX,
    cz: gorgeCenterZ,
    radius: gorgeWallR,
    facingInward: false,
    minY: 2.0,
    maxY: gorgeDetailTopY,
    stepY: gorgeStepY,
    countPerRing: 72,
    winW: 1.35,
    winH: 1.75,
    recessDepth: 2.2,
    mat: materials.whiteTile,
    startAngle: Math.PI * 0.58,
    endAngle: Math.PI * 1.42
  });

  onProgress?.(0.22, 'CARVING THE 304M ROTUNDA...');
  await yieldBuildFrame();

  b.addHollowCylinderShell({
    cx: 0,
    cz: rotZ,
    radius: chasmR,
    thickness: 3.2,
    minY: abyssY,
    maxY: 3.8,
    segments: chasmCount,
    mat: materials.whiteTile,
    openings: [entry],
    collide: true,
    castShadow: false
  });

  // Outer inverted collision cylinder for playable chasm height, open at South Gorge & North High Sanctum Portal!
  b.cylinders.push({
    cx: 0,
    cz: rotZ,
    radius: chasmR,
    minY: 3.8,
    maxY: chasmDetailTopY + 2.0,
    inverted: true,
    thickness: 3.2,
    openings: [entry, portal]
  });

  // Lower 42 detailed stories (Y = 3.8m .. 163.4m): full 3D recessed window modules with scattered pinpoint lights!
  const chasmWinW = 1.45;
  const chasmWinH = 1.85;
  const chasmRecessD = 2.5;
  b.addRecessedCylinderWallGrid({
    cx: 0,
    cz: rotZ,
    radius: chasmR,
    facingInward: true,
    minY: 3.8,
    maxY: chasmDetailTopY,
    stepY: chasmStepY,
    countPerRing: chasmCount,
    winW: chasmWinW,
    winH: chasmWinH,
    recessDepth: chasmRecessD,
    mat: materials.whiteTile,
    excludeAngles: [entry, portal],
    pinpointLightEveryN: 29,
    pinpointColor: 0xeaf4fa
  });

  // --- SECTION 2B: SEAMLESS 1,000-STORY SKYWARD EXTENSION (IDENTICAL WINDOW PROPORTIONS & ALIGNMENT FROM FLOOR 1 TO FLOOR 1,000!) ---
  onProgress?.(0.32, 'EXTENDING 1,000 IDENTICAL PERFORATED STORIES TO 3,804M...');
  await yieldBuildFrame();

  const dummy = new THREE.Object3D();
  const chasmUpperH = chasmSkyTopY - chasmDetailTopY;
  const chasmUpperMidY = chasmDetailTopY + chasmUpperH * 0.5;
  const chasmArcStart = entry.angle + breachHalfExact;
  const chasmArcEnd = entry.angle + Math.PI * 2 - breachHalfExact;
  const chasmBandH = chasmStepY - chasmWinH;
  const chasmChordW = 2 * chasmR * Math.sin(Math.PI / chasmCount);
  const chasmPierW = chasmChordW - chasmWinW + 0.08;

  const chasmBackGeo = createVertexColoredGeo(
    new THREE.CylinderGeometry(chasmR + chasmRecessD, chasmR + chasmRecessD, chasmUpperH, 64, 1, true, breachHalfExact, Math.PI * 2 - breachHalfExact * 2),
    0.0,
    0.0
  );
  const backMat = materials.accentTile.clone();
  backMat.side = THREE.BackSide;
  b.disposables.push(chasmBackGeo, backMat);
  const chasmBackMesh = new THREE.Mesh(chasmBackGeo, backMat);
  chasmBackMesh.position.set(0, chasmUpperMidY, rotZ);
  chasmBackMesh.frustumCulled = false;
  b.group.add(chasmBackMesh);

  // 2) Seam half-band at Y = 163.4..164.375 (joins cleanly with row 41 top half-spandrel 162.425..163.4 with ZERO overlap!)
  const chasmHalfBandGeo = createExactSpandrelArcGeo({
    radius: chasmR,
    bandHeight: chasmBandH * 0.5,
    recessDepth: chasmRecessD,
    startAngle: chasmArcStart,
    endAngle: chasmArcEnd,
    segments: chasmCount - 9,
    facingInward: true,
    includeBottomSoffit: false
  });
  b.disposables.push(chasmHalfBandGeo);
  const chasmSeamBand = new THREE.Mesh(chasmHalfBandGeo, materials.whiteTile);
  chasmSeamBand.position.set(0, chasmDetailTopY + chasmBandH * 0.25, rotZ);
  chasmSeamBand.frustumCulled = false;
  b.group.add(chasmSeamBand);

  // 3) 958 IDENTICAL HORIZONTAL SPANDREL RINGS (1.95m tall + 2.5m deep soffit every 3.80m -> 1,000 total stories!)
  const chasmBandGeo = createExactSpandrelArcGeo({
    radius: chasmR,
    bandHeight: chasmBandH,
    recessDepth: chasmRecessD,
    startAngle: chasmArcStart,
    endAngle: chasmArcEnd,
    segments: chasmCount - 9,
    facingInward: true,
    includeBottomSoffit: true
  });
  b.disposables.push(chasmBandGeo);
  const chasmRingsInst = new THREE.InstancedMesh(chasmBandGeo, materials.whiteTile, chasmUpperStories);
  for (let i = 0; i < chasmUpperStories; i++) {
    const ry = chasmDetailTopY + (i + 1) * chasmStepY;
    dummy.position.set(0, ry, rotZ);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    chasmRingsInst.setMatrixAt(i, dummy.matrix);
  }
  chasmRingsInst.instanceMatrix.needsUpdate = true;
  chasmRingsInst.frustumCulled = false;
  b.group.add(chasmRingsInst);

  const chasmPierGeo = createExactPierBoxGeo(chasmPierW, chasmUpperH, chasmRecessD);
  b.disposables.push(chasmPierGeo);
  const chasmPierMats: THREE.Matrix4[] = [];
  for (let i = 0; i < chasmCount; i++) {
    if (Math.abs(i + .5 - south) <= 4.5) continue;
    const ang = (i + 0.5) * chasmDeltaAng;
    const pr = chasmR + 0.008; // 8mm behind spandrel inner face -> zero z-fighting & invisible up close!
    dummy.position.set(Math.cos(ang) * pr, chasmUpperMidY, rotZ + Math.sin(ang) * pr);
    dummy.rotation.set(0, Math.atan2(-Math.cos(ang), -Math.sin(ang)), 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    chasmPierMats.push(dummy.matrix.clone());
  }
  const chasmPiersInst = new THREE.InstancedMesh(chasmPierGeo, materials.whiteTile, chasmPierMats.length);
  for (let i = 0; i < chasmPierMats.length; i++) chasmPiersInst.setMatrixAt(i, chasmPierMats[i]);
  chasmPiersInst.instanceMatrix.needsUpdate = true;
  chasmPiersInst.frustumCulled = false;
  b.group.add(chasmPiersInst);

  const chasmHalfPierGeo = createExactPierBoxGeo(chasmPierW * 0.5, chasmUpperH, chasmRecessD);
  b.disposables.push(chasmHalfPierGeo);
  for (const edgeAng of [chasmArcEnd - chasmDeltaAng / 4, chasmArcStart + chasmDeltaAng / 4]) {
    const pr = chasmR + 0.008;
    const m = new THREE.Mesh(chasmHalfPierGeo, materials.whiteTile);
    m.position.set(Math.cos(edgeAng) * pr, chasmUpperMidY, rotZ + Math.sin(edgeAng) * pr);
    m.rotation.set(0, Math.atan2(-Math.cos(edgeAng), -Math.sin(edgeAng)), 0);
    m.frustumCulled = false;
    b.group.add(m);
  }

  // 5) Scattered distant lit corridor window pinpoints matching exact 192×1,000 window centers & lower pinpoint size (0.80m × 0.78m)!
  const winGlowGeo = new THREE.PlaneGeometry(chasmWinW * 0.55, chasmWinH * 0.42);
  const winGlowMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(1.9, 2.05, 2.18),
    toneMapped: false
  });
  b.disposables.push(winGlowGeo, winGlowMat);
  const winGlowMats: THREE.Matrix4[] = [];
  for (let r = 0; r < Math.min(chasmUpperStories, 760); r++) {
    const wy = chasmDetailTopY + (r + 0.5) * chasmStepY;
    for (let i = 0; i < chasmCount; i++) {
      if (Math.abs(i - south) <= 4) continue;
      if ((i + (r + 42) * 5) % 29 !== 0) continue;
      const ang = i * chasmDeltaAng;
      const wr = chasmR + chasmRecessD * 0.65;
      dummy.position.set(Math.cos(ang) * wr, wy, rotZ + Math.sin(ang) * wr);
      dummy.rotation.set(0, Math.atan2(-Math.cos(ang), -Math.sin(ang)), 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      winGlowMats.push(dummy.matrix.clone());
    }
  }
  const winGlowInst = new THREE.InstancedMesh(winGlowGeo, winGlowMat, winGlowMats.length);
  for (let i = 0; i < winGlowMats.length; i++) winGlowInst.setMatrixAt(i, winGlowMats[i]);
  winGlowInst.instanceMatrix.needsUpdate = true;
  winGlowInst.frustumCulled = false;
  b.group.add(winGlowInst);

  // 6) SEAMLESS 1,000-STORY ENTRY GORGE CURVED CANYON WALLS (EXACT 72-COLUMN / 3.6M-PITCH / 1.35×1.75M WINDOWS MATCHING FLOOR 1!)
  const gorgeUpperH = gorgeSkyTopY - gorgeDetailTopY;
  const gorgeUpperMidY = gorgeDetailTopY + gorgeUpperH * 0.5;
  const gorgeCount = 72;
  const gorgeDeltaAng = (Math.PI * 2) / gorgeCount;
  const gorgeWinW = 1.35;
  const gorgeWinH = 1.75;
  const gorgeRecessD = 2.2;
  const gorgeBandH = gorgeStepY - gorgeWinH; // 1.85m
  const gorgeChordW = 2.0 * gorgeWallR * Math.sin(Math.PI / gorgeCount); // 4.711m
  const gorgePierW = gorgeChordW - gorgeWinW + 0.08; // 3.44m

  // Pitch-dark recessed backing cylinders for Left & Right curving Gorge walls (r = gorgeWallR - 2.2, ao = 0.0)
  const gorgeBackGeo = createVertexColoredGeo(
    new THREE.CylinderGeometry(gorgeWallR - gorgeRecessD, gorgeWallR - gorgeRecessD, gorgeUpperH, 48, 1, true),
    0.0,
    0.0
  );
  b.disposables.push(gorgeBackGeo);
  for (const gx of [-gorgeOffsetX, gorgeOffsetX]) {
    const gm = new THREE.Mesh(gorgeBackGeo, materials.accentTile);
    gm.position.set(gx, gorgeUpperMidY, gorgeCenterZ);
    gm.frustumCulled = false;
    b.group.add(gm);
  }

  // Exact lower drawn arcs: Left modules [-15..+15] -> [-15.5..+15.5]*dA; Right modules [21..51] -> [20.5..51.5]*dA!
  const gorgeArcSpecs = [
    { gx: -gorgeOffsetX, a0: -15.5 * gorgeDeltaAng, a1: 15.5 * gorgeDeltaAng, iMin: -15, iMax: 14, edgeA: -15.25 * gorgeDeltaAng, edgeB: 15.25 * gorgeDeltaAng },
    { gx: gorgeOffsetX, a0: 20.5 * gorgeDeltaAng, a1: 51.5 * gorgeDeltaAng, iMin: 21, iMax: 50, edgeA: 20.75 * gorgeDeltaAng, edgeB: 51.25 * gorgeDeltaAng }
  ] as const;

  const gorgePierGeo = createExactPierBoxGeo(gorgePierW, gorgeUpperH, gorgeRecessD);
  const gorgeHalfPierGeo = createExactPierBoxGeo(gorgePierW * 0.5, gorgeUpperH, gorgeRecessD);
  b.disposables.push(gorgePierGeo, gorgeHalfPierGeo);
  const gmMats: THREE.Matrix4[] = [];

  for (const gs of gorgeArcSpecs) {
    // Seam half-band at Y = 164.0..164.925
    const gHalfBand = createExactSpandrelArcGeo({
      radius: gorgeWallR,
      bandHeight: gorgeBandH * 0.5,
      recessDepth: gorgeRecessD,
      startAngle: gs.a0,
      endAngle: gs.a1,
      segments: 31,
      facingInward: false,
      includeBottomSoffit: false
    });
    const gBandGeo = createExactSpandrelArcGeo({
      radius: gorgeWallR,
      bandHeight: gorgeBandH,
      recessDepth: gorgeRecessD,
      startAngle: gs.a0,
      endAngle: gs.a1,
      segments: 31,
      facingInward: false,
      includeBottomSoffit: true
    });
    b.disposables.push(gHalfBand, gBandGeo);

    const gSeamMesh = new THREE.Mesh(gHalfBand, materials.whiteTile);
    gSeamMesh.position.set(gs.gx, gorgeDetailTopY + gorgeBandH * 0.25, gorgeCenterZ);
    gSeamMesh.frustumCulled = false;
    b.group.add(gSeamMesh);

    const gRingsInst = new THREE.InstancedMesh(gBandGeo, materials.whiteTile, gorgeUpperStories);
    for (let i = 0; i < gorgeUpperStories; i++) {
      dummy.position.set(gs.gx, gorgeDetailTopY + (i + 1) * gorgeStepY, gorgeCenterZ);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      gRingsInst.setMatrixAt(i, dummy.matrix);
    }
    gRingsInst.instanceMatrix.needsUpdate = true;
    gRingsInst.frustumCulled = false;
    b.group.add(gRingsInst);

    // Full vertical piers between every pair of windows at exact (i + 0.5) * gorgeDeltaAng
    for (let i = gs.iMin; i <= gs.iMax; i++) {
      const ang = (i + 0.5) * gorgeDeltaAng;
      const pr = gorgeWallR - 0.008;
      dummy.position.set(gs.gx + Math.cos(ang) * pr, gorgeUpperMidY, gorgeCenterZ + Math.sin(ang) * pr);
      dummy.rotation.set(0, Math.atan2(Math.cos(ang), Math.sin(ang)), 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      gmMats.push(dummy.matrix.clone());
    }
    // Edge half-piers at arc boundaries
    for (const ea of [gs.edgeA, gs.edgeB]) {
      const pr = gorgeWallR - 0.008;
      const em = new THREE.Mesh(gorgeHalfPierGeo, materials.whiteTile);
      em.position.set(gs.gx + Math.cos(ea) * pr, gorgeUpperMidY, gorgeCenterZ + Math.sin(ea) * pr);
      em.rotation.set(0, Math.atan2(Math.cos(ea), Math.sin(ea)), 0);
      em.frustumCulled = false;
      b.group.add(em);
    }
  }

  const gorgePiersInst = new THREE.InstancedMesh(gorgePierGeo, materials.whiteTile, gmMats.length);
  for (let i = 0; i < gmMats.length; i++) gorgePiersInst.setMatrixAt(i, gmMats[i]);
  gorgePiersInst.instanceMatrix.needsUpdate = true;
  gorgePiersInst.frustumCulled = false;
  b.group.add(gorgePiersInst);

  // Upper South Gorge seal wall & Gorge-Rotunda buttresses rising identically to 3,764m
  const southSealGeo = createVertexColoredGeo(new THREE.BoxGeometry(44.0, gorgeUpperH, 3.2), 0.94, 0.96);
  const buttressUpperGeo = createVertexColoredGeo(new THREE.BoxGeometry(15, gorgeUpperH, 21), 0.94, 0.96);
  b.disposables.push(southSealGeo, buttressUpperGeo);
  const southSealMesh = new THREE.Mesh(southSealGeo, materials.whiteTile);
  southSealMesh.position.set(0, gorgeUpperMidY, 87.6);
  southSealMesh.frustumCulled = false;
  b.group.add(southSealMesh);
  for (const bx of [-28.5, 28.5]) {
    const bm = new THREE.Mesh(buttressUpperGeo, materials.whiteTile);
    bm.position.set(bx, gorgeUpperMidY, 15.5);
    bm.frustumCulled = false;
    b.group.add(bm);
  }

  const ring = (rInner: number, rOuter: number, minY: number, maxY: number,
    startAngle = 0, endAngle = Math.PI * 2) => {
    b.addCircularWalkwayRing({
      cx: 0, cz: rotZ, rInner, rOuter, minY, maxY, startAngle, endAngle,
      segments: Math.max(2, Math.ceil((endAngle - startAngle) * rOuter / 3)),
      useExactRing: true, blocksWater: minY < 0 && maxY > 0
    });
  };
  ring(shelfInR, promInR + .2, abyssY, -.36);
  ring(promInR, chasmR + .15, abyssY, deckY);
  // Continuous submerged ledges let swimmers walk back onto the promenade anywhere.
  for (let i = 1; i < 6; i++) {
    ring(promInR - (6 - i) * .42, promInR - (5 - i) * .42, -.38, -.36 + i * .18);
  }
  for (let i = 0; i < 16; i++) {
    if (i === 4) continue;
    const a = i * Math.PI / 8;
    const x = Math.cos(a), z = Math.sin(a);
    b.addChromePoolLadder({
      x: x * shelfInR, z: rotZ + z * shelfInR, normalX: -x, normalZ: -z,
      minY: -2.4, maxY: -.36, topExitOffset: 1
    });
  }

  onProgress?.(0.50, 'FILLING THE SUNKEN BATHS...');
  await yieldBuildFrame();

  const monoHalf = 19;
  b.addBlock(-3.2, 3.2, -.54, deckY, rotZ + monoHalf, rotZ + promInR + .1);
  for (const distance of [45, 92]) {
    const z = rotZ + distance;
    for (const side of [-1, 1]) {
      const x = side * 5.6;
      b.addBlock(x - 2.4, x + 2.4, -.54, deckY, z - 4, z + 4);
      b.addChromePoolLadder({ x: side * 8, z, normalX: side, normalZ: 0, minY: -2.2, maxY: deckY });
      b.addCylinderColumn(x, z, 1.15, abyssY, -.54, materials.whiteTile);
    }
  }

  const pipeGeo = new THREE.CylinderGeometry(.027, .027, 1, 8, 1, true);
  const up = new THREE.Vector3(0, 1, 0);
  b.disposables.push(pipeGeo);
  function rail(a: THREE.Vector3, end: THREE.Vector3) {
    const pipe = new THREE.Mesh(pipeGeo, materials.chromeMetal);
    pipe.position.lerpVectors(a, end, .5);
    pipe.scale.y = a.distanceTo(end);
    pipe.quaternion.setFromUnitVectors(up, end.clone().sub(a).normalize());
    b.group.add(pipe);
  }

  const upperBath = { x: 0, z: rotZ, width: 10, length: 14, surfaceY: highRingY - .18, floorY: highRingY - 1.02 };
  function bath(halfX: number, halfZ: number, deck: number, floor: number, steps: number) {
    const base = floor - .65;
    const cutouts = [{ minX: -halfX, maxX: halfX, minZ: rotZ - halfZ, maxZ: rotZ + halfZ }];
    if (deck === highRingY) {
      for (const x of [-6.5, 6.5]) {
        cutouts.push({ minX: x - .9, maxX: x + .9, minZ: rotZ - 11, maxZ: rotZ - 9 });
        for (const side of [-1, 1]) {
          b.addChromeHandrail({ axis: 'Z', crossPos: x + side * .96, startAlong: rotZ - 11,
            endAlong: rotZ - 8.94, deckY: deck, collide: true });
        }
        b.addChromeHandrail({ axis: 'X', crossPos: rotZ - 8.94, startAlong: x - .96, endAlong: x + .96,
          deckY: deck, collide: true });
      }
    }
    b.addPerforatedDeckGrid({
      minX: -monoHalf, maxX: monoHalf, minZ: rotZ - monoHalf, maxZ: rotZ + monoHalf,
      deckMinY: base, deckMaxY: deck, copingHeight: 0,
      cutouts
    });
    const lining = deck === highRingY ? .08 : 0;
    b.addBlock(-halfX, halfX, base, floor - lining, rotZ - halfZ, rotZ + halfZ);
    if (lining) b.addBlock(-halfX, halfX, floor - lining, floor, rotZ - halfZ, rotZ + halfZ, materials.accentTile);
    const run = .4 * (steps - 1);
    const rise = (deck - floor) / steps;
    for (const side of [-1, 1]) {
      const z = rotZ + side * halfZ;
      b.addStaircase({
        axis: side > 0 ? '-Z' : '+Z', startPos: z, endPos: z - side * run,
        crossMin: -halfX, crossMax: halfX, startY: deck, endY: floor + rise, baseY: base, steps: steps - 1
      });
      const trim = { collide: false, castShadow: false };
      const drainZ = z + side * .37;
      b.addBlock(-halfX - .45, halfX + .45, deck, deck + .012, drainZ - .085, drainZ + .085,
        materials.stainlessGrate, trim);
      const drainX = side * (halfX + .37);
      b.addBlock(drainX - .085, drainX + .085, deck, deck + .012, rotZ - halfZ - .28, rotZ + halfZ + .28,
        materials.stainlessGrate, trim);
      for (const hx of [-halfX + 1, halfX - 1]) {
        const start = new THREE.Vector3(hx, deck, z + side * .6);
        const lip = new THREE.Vector3(hx, deck + .94, z);
        const foot = new THREE.Vector3(hx, floor + .94, z - side * run);
        rail(start, new THREE.Vector3(hx, lip.y, start.z));
        rail(new THREE.Vector3(hx, lip.y, start.z), lip);
        rail(lip, foot);
        rail(foot, new THREE.Vector3(hx, floor, foot.z));
      }
      b.addSubmergedPoolDrain(0, floor, z - side * (run + 1), .55);
      const x = side * halfX;
      b.addRecessedUnderwaterLamp({
        x, z: rotZ, y: floor + .32, normalX: -side, normalZ: 0, intensity: 4, distance: 9, withBeam: false
      });
      const inset = x - side * .55;
      b.addBlock(inset - .1, inset + .1, floor, floor + .008, rotZ - halfZ + run, rotZ + halfZ - run,
        materials.cobaltMosaicTile, trim);
    }
  }
  bath(10, 12, deckY, -.54, 7);
  bath(upperBath.width / 2, upperBath.length / 2, highRingY, upperBath.floorY, 6);
  for (const side of [-1, 1]) {
    b.addChromePoolLadder({ x: side * 10, z: rotZ + 4, normalX: -side, normalZ: 0, minY: -.5, maxY: deckY });
    b.addChromePoolLadder({ x: side * 5, z: rotZ + 2, normalX: -side, normalZ: 0, minY: upperBath.floorY, maxY: highRingY });
    b.addChromePoolLadder({ x: side * monoHalf, z: rotZ, normalX: side, normalZ: 0, minY: -2.3, maxY: deckY });
  }

  // Four monumental stepped corner pylons soaring 196m high (4 setbacks — pure monumental geometry, ZERO statues!)
  for (const [sx, sz] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1]
  ] as const) {
    // Tier 1 Pylon Base (-34m .. 36m)
    b.addBlock(sx < 0 ? -19.0 : 10.5, sx < 0 ? -10.5 : 19.0, abyssY, 36.0, rotZ + (sz < 0 ? -19.0 : 10.5), rotZ + (sz < 0 ? -10.5 : 19.0), materials.whiteTile, { climbable: false });
    // Tier 2 Stepped Obelisk Shaft (36m .. 78m)
    b.addBlock(sx < 0 ? -16.5 : 9.5, sx < 0 ? -9.5 : 16.5, 36.0, 78.0, rotZ + (sz < 0 ? -16.5 : 9.5), rotZ + (sz < 0 ? -9.5 : 16.5), materials.whiteTile, { climbable: false, blocksWater: false });
    // Tier 3 Soaring Crown Spires (78m .. 132m)
    b.addBlock(sx < 0 ? -13.8 : 8.5, sx < 0 ? -8.5 : 13.8, 78.0, 132.0, rotZ + (sz < 0 ? -13.8 : 8.5), rotZ + (sz < 0 ? -8.5 : 13.8), materials.whiteTile, { climbable: false, blocksWater: false });
    // Tier 4 Needle Monolith Pinnacles (132m .. 196m)
    b.addBlock(sx < 0 ? -11.4 : 7.8, sx < 0 ? -7.8 : 11.4, 132.0, 196.0, rotZ + (sz < 0 ? -11.4 : 7.8), rotZ + (sz < 0 ? -7.8 : 11.4), materials.whiteTile, { climbable: false, blocksWater: false, collide: false });
  }

  for (const side of [-1, 1]) {
    const offset = side * 15;
    for (const orientation of ['X', 'Z'] as const) {
      const plane = offset + (orientation === 'Z' ? rotZ : 0);
      const center = orientation === 'X' ? rotZ : 0;
      b.addSmoothArchedWall({
        orientation, planeMin: plane - 2, planeMax: plane + 2,
        spanMin: center - 11, spanMax: center + 11, openCenter: center, openWidth: 16,
        floorY: deckY, springY: 19, topY: upperBath.floorY - .65
      });
    }
    // Spillways at the sides leave the centre of each bridge clear.
    for (const dz of [-6, 6]) {
      b.addBlock(Math.min(side * 17, side * 19.4), Math.max(side * 17, side * 19.4),
        31.8, 32.9, rotZ + dz - 1.2, rotZ + dz + 1.2);
      b.addWaterCascadeSheet({ x: side * 19.36, z: rotZ + dz, width: 2, topY: 32.6,
        bottomY: -.3, rotY: side * Math.PI / 2 });
    }
  }

  b.addPerforatedDeckGrid({
    minX: -14.5,
    maxX: 14.5,
    minZ: rotZ - 14.5,
    maxZ: rotZ + 14.5,
    deckMinY: midRingY - 0.9,
    deckMaxY: midRingY,
    cutouts: [{ minX: -8.5, maxX: 8.5, minZ: rotZ - 8.5, maxZ: rotZ + 8.5 }],
    mat: materials.whiteTile,
    copingHeight: 0,
    blocksWater: false
  });
  b.addChromeHandrail({ axis: 'X', crossPos: rotZ - 8.65, startAlong: -8.5, endAlong: 8.5, deckY: midRingY, collide: true });
  b.addChromeHandrail({ axis: 'X', crossPos: rotZ + 8.65, startAlong: -8.5, endAlong: 8.5, deckY: midRingY, collide: true });

  onProgress?.(0.64, 'LINKING THE GALLERIES AND ROOFTOP BATH...');
  await yieldBuildFrame();

  const galleryR = chasmR - 7;
  const stairR = galleryR - 2.5;
  const angleAt = (side: number, distance: number) => Math.PI / 2 - side * distance / stairR;
  function guard(radius: number, from: number, to: number, bottom: number, top: number) {
    const point = (a: number, y: number) => new THREE.Vector3(radius * Math.cos(a), y, rotZ + radius * Math.sin(a));
    const count = Math.ceil(Math.abs(to - from) * radius / 2.4);
    let prev = point(from, bottom + 1);
    for (let i = 0; i <= count; i++) {
      const a = THREE.MathUtils.lerp(from, to, i / count);
      const y = THREE.MathUtils.lerp(bottom, top, i / count);
      const tip = point(a, y + 1);
      rail(point(a, y - .02), tip);
      if (i) {
        rail(prev, tip);
        const mid = tip.clone();
        mid.y -= .48;
        prev.y -= .48;
        rail(prev, mid);
      }
      prev = tip;
    }
    // Split sloped handrails into short collision spans following the pitch.
    const spans = Math.max(1, Math.ceil(Math.abs(top - bottom) / .4));
    for (let i = 0; i < spans; i++) {
      const a = THREE.MathUtils.lerp(from, to, i / spans);
      const end = THREE.MathUtils.lerp(from, to, (i + 1) / spans);
      b.rings.push({
        cx: 0, cz: rotZ, rInner: radius - .045, rOuter: radius + .045,
        startAngle: Math.min(a, end), endAngle: Math.max(a, end),
        minY: THREE.MathUtils.lerp(bottom, top, i / spans),
        maxY: THREE.MathUtils.lerp(bottom, top, (i + 1) / spans) + 1,
        climbable: false, blocksWater: false
      });
    }
  }
  function ascent(side: number, distance: number, y0: number, y1: number) {
    const flights = 6, steps = 16, tread = .38, landing = 2.32;
    const rise = (y1 - y0) / (flights * steps);
    const sector = (from: number, to: number, y: number) => {
      const a = angleAt(side, from), end = angleAt(side, to);
      ring(stairR - 2.5, galleryR, y - .52, y, Math.min(a, end), Math.max(a, end));
    };
    for (let f = 0; f < flights; f++) {
      const bottom = y0 + f * steps * rise;
      const top = bottom + steps * rise;
      const end = distance + steps * tread;
      for (let i = 0; i < steps; i++) {
        sector(distance + i * tread, distance + (i + 1) * tread, bottom + (i + 1) * rise);
      }
      sector(end, end + landing, top);
      const a = angleAt(side, end + landing / 2);
      b.addCylinderColumn(stairR * Math.cos(a), rotZ + stairR * Math.sin(a),
        .52, deckY, top - .52, materials.whiteTile, true, true, false);
      for (const radius of [stairR - 2.32, stairR + 2.32]) {
        guard(radius, angleAt(side, distance), angleAt(side, end), bottom, top);
        if (f < flights - 1 || radius < stairR) {
          guard(radius, angleAt(side, end), angleAt(side, end + landing), top, top);
        }
      }
      distance = end + landing;
    }
  }

  for (const y of [midRingY, highRingY]) {
    const start = y === midRingY ? 60 : 116;
    const radius = galleryR + .14;
    const gap = 2.7 / radius;
    const north = Math.PI * 1.5;
    guard(radius, angleAt(-1, start + 14), Math.PI - gap, y, y);
    guard(radius, 2 * Math.PI + gap, angleAt(1, start + 14) + 2 * Math.PI, y, y);
    if (y === midRingY) {
      guard(radius, Math.PI + gap, 2 * Math.PI - gap, y, y);
    } else {
      guard(radius, Math.PI + gap, north - 3.4 / radius, y, y);
      guard(radius, north + 3.4 / radius, 2 * Math.PI - gap, y, y);
    }
    ring(galleryR, chasmR + .1, y - 1, y, angleAt(-1, start), angleAt(1, start) + 2 * Math.PI);
  }

  for (const side of [-1, 1]) {
    b.addChromeHandrail({ axis: 'Z', crossPos: side * 8.65, startAlong: rotZ - 8.65,
      endAlong: rotZ + 8.65, deckY: midRingY, collide: true });
    ascent(side, 16, deckY, midRingY);
    const a = angleAt(side, 66.4), end = angleAt(side, 72);
    ring(stairR - 2.5, galleryR, midRingY - .7, midRingY, Math.min(a, end), Math.max(a, end));
    ascent(side, 72, midRingY, highRingY);
    const exitStart = angleAt(side, 122.4), exitEnd = angleAt(side, 130);
    ring(stairR - 2.5, galleryR, highRingY - .7, highRingY, Math.min(exitStart, exitEnd), Math.max(exitStart, exitEnd));

    // A shorter climb from the main causeway, with a stop on the open mezzanine.
    for (const [bottom, top, dz] of [[deckY, midRingY, 14.5], [midRingY, highRingY, -11]]) {
      const x = side * 6.5;
      b.addBlock(x - .63, x + .63, bottom, top - .8, rotZ + dz - .75, rotZ + dz);
      b.addChromePoolLadder({
        x, z: rotZ + dz, normalX: 0, normalZ: 1, minY: bottom, maxY: top,
        topExitOffset: 1.1, style: 'steel'
      });
    }

    for (const y of [midRingY, highRingY]) {
      const start = side * (y === highRingY ? monoHalf : 14.5);
      const finish = side * (galleryR + .1);
      b.addBlock(Math.min(start, finish), Math.max(start, finish), y - .9, y, rotZ - 2.6, rotZ + 2.6);
      for (const dz of [-2.48, 2.48]) {
        b.addChromeHandrail({ axis: 'X', crossPos: rotZ + dz, startAlong: side * 19,
          endAlong: side * galleryR, deckY: y, collide: true });
      }
    }
    b.addChromeHandrail({ axis: 'Z', crossPos: side * 3.15, startAlong: rotZ - galleryR,
      endAlong: rotZ - monoHalf, deckY: highRingY, collide: true });
    for (const z of [rotZ - 61, rotZ - 105]) {
      b.addCylinderColumn(side * 2.72, z, .68, abyssY, highRingY - 1, materials.whiteTile);
    }
    for (const dx of [-1, 1]) {
      const x = side * 78, z = rotZ + dx * 2.18;
      b.addCylinderColumn(x, z, .6, abyssY, midRingY - .9, materials.whiteTile);
      b.addCylinderColumn(x, z, .42, midRingY, highRingY - .9, materials.whiteTile);
    }
  }
  b.addBlock(-3.3, 3.3, highRingY - 1, highRingY, rotZ - galleryR - .1, rotZ - monoHalf);
  b.addChromeHandrail({ axis: 'X', crossPos: rotZ + monoHalf - .14, startAlong: -10.5,
    endAlong: 10.5, deckY: highRingY, collide: true });

  // --- SECTION 5: THE ZENITH ARCHIVE VAULT ---
  onProgress?.(0.76, 'CONSTRUCTING ZENITH ARCHIVE VAULT & DRAMATIC CHASM LIGHTING...');
  await yieldBuildFrame();

  const vaultCeilY = highRingY + 18.7;

  b.addBlock(-11.0, 11.0, highRingY - 1.2, highRingY, vaultEndZ, vaultStartZ + 8.5, materials.whiteTile, { climbable: true, blocksWater: false });
  b.addBlock(-13.0, -10.8, highRingY - 1.2, vaultCeilY + 1.5, vaultEndZ - 2.0, vaultStartZ + 1.0, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addBlock(10.8, 13.0, highRingY - 1.2, vaultCeilY + 1.5, vaultEndZ - 2.0, vaultStartZ + 1.0, materials.whiteTile, { climbable: false, blocksWater: false });
  b.addBlock(-13.0, 13.0, highRingY - 1.2, vaultCeilY + 1.5, vaultEndZ - 2.4, vaultEndZ, materials.whiteTile, { climbable: false, blocksWater: false });

  b.addSmoothArchedWall({
    orientation: 'Z',
    planeMin: vaultEndZ - 0.8,
    planeMax: vaultEndZ + 2.0,
    spanMin: -11.0,
    spanMax: 11.0,
    openCenter: 0,
    openWidth: 9.8,
    floorY: highRingY,
    springY: highRingY + 8.5,
    topY: vaultCeilY + 1.5
  });
  b.addBlock(-5.4, 5.4, highRingY, highRingY + 14.5, vaultEndZ - 0.5, vaultEndZ + 0.4, materials.glassBlock, {
    climbable: false,
    castShadow: false
  });
  b.addCeilingWithCutouts(-13.5, 13.5, vaultEndZ - 2.0, vaultStartZ + 1.5, vaultCeilY, [
    { cx: 0, cz: (vaultStartZ + vaultEndZ) * 0.5, w: 14.0, d: 22.0 }
  ]);
  b.addSkylightWell({
    cx: 0,
    cz: (vaultStartZ + vaultEndZ) * 0.5,
    w: 14.0,
    d: 22.0,
    ceilingY: vaultCeilY,
    wellHeight: 5.5,
    beamLength: 24.0,
    lightColor: 0xfff8ec,
    lightIntensity: 320,
    lightDistance: 86,
    bounceColor: 0xf4f0e4,
    bounceIntensity: 56,
    shaftColor: 0xfff8ea,
    shaftOpacity: 0.13
  });

  // Dramatic theatrical lighting sculpting the infinite chasm & 196m Grand Monolith!
  const gorgeLight = new THREE.PointLight(0xdceef6, 180, 115, 1.15);
  gorgeLight.position.set(0, 32.0, 54.0);
  b.group.add(gorgeLight);

  const monoZenithLight = new THREE.PointLight(0xf6f8fc, 155, 210, 1.12);
  monoZenithLight.position.set(0, 74.0, rotZ);
  b.group.add(monoZenithLight);

  const monoCoreLight = new THREE.PointLight(0xfff4e0, 28, 72, 1.23);
  monoCoreLight.position.set(0, 46.0, rotZ);
  b.group.add(monoCoreLight);

  const monoLowerLight = new THREE.PointLight(0xa2e8f2, 83, 75, 1.22);
  monoLowerLight.position.set(0, 14.0, rotZ);
  b.group.add(monoLowerLight);

  const rotundaLights: THREE.PointLight[] = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const rl = new THREE.PointLight(0xc8e4f0, 145, 118, 1.2);
    rl.position.set(Math.cos(a) * 110, 26, rotZ + Math.sin(a) * 110);
    b.group.add(rl);
    rotundaLights.push(rl);
  }
  b.registerWaterLight(0, rotZ, 72.0, 0.90);
  b.registerWaterLight(0, 56.0, 36.0, 0.78);

  onProgress?.(.78, 'RAISING THE TIDAL WELL...');
  await yieldBuildFrame();
  addTidalWell(b, deckY);
  const fieldData = await b.bakeLevelFieldAsync(
    (t) => onProgress?.(0.84 + t * 0.16, 'BAKING MONOLITHIC CHASM FIELD...'),
    bounds
  );

  const updateChambers = connectChambers(b, rotundaLights);
  const zones: ZoneDefinition[] = [
    ...wellZones,
    { id: 's1-gorge', label: 'STAGE 01 · INFINITE PERFORATED CHASM GORGE', minX: -28, maxX: 28, minZ: 8, maxZ: 90 },
    { id: 's1-vault', label: 'STAGE 01 · ZENITH ARCHIVE VAULT', minX: -16, maxX: 16, minZ: vaultEndZ - 4, maxZ: vaultStartZ + 2, minY: 28 },
    { id: 's1-crown', label: 'STAGE 01 · ROOFTOP BATH (34.5M)', minX: -24, maxX: 24, minZ: rotZ - 24, maxZ: rotZ + 24, minY: 28 },
    { id: 's1-high', label: 'STAGE 01 · HIGH CHASM SKY-RING (34.5M)', minX: -chasmR, maxX: chasmR, minZ: vaultStartZ, maxZ: 8, minY: 28 },
    { id: 's1-mid', label: 'STAGE 01 · MID-CHASM CLIFF GALLERIES (17.5M)', minX: -chasmR, maxX: chasmR, minZ: vaultStartZ, maxZ: 8, minY: 12, maxY: 28 },
    { id: 's1-bath', label: 'STAGE 01 · SUNKEN BATH', minX: -14, maxX: 14, minZ: rotZ - 14, maxZ: rotZ + 14, minY: -1 },
    { id: 's1-chasm', label: 'STAGE 01 · THE INFINITE MONOLITHIC CHASM', minX: -160, maxX: 160, minZ: vaultStartZ - 4, maxZ: 90 }
  ];

  return {
    index: 0,
    code: 'STAGE 01',
    title: 'THE MONOLITHIC CHASM',
    subtitle: 'THE TIDAL WELL // FOLLOW THE RISING ARCADES',
    group: b.group,
    colliders: b.colliders,
    cylinders: b.cylinders,
    rings: b.rings,
    ladders: b.ladders,
    currents: b.currents,
    zones,
    exitTrigger: {
      minX: -5.6,
      maxX: 5.6,
      minY: highRingY - 0.5,
      maxY: highRingY + 13.0,
      minZ: vaultEndZ - 1.5,
      maxZ: vaultEndZ + 5.5
    },
    spawnPosition: wellSpawn.clone(),
    spawnYaw: 0,
    fieldData,
    shadowRig,
    waterStyle: {
      agitationLevel: 3,
      absorption: [0.84, 0.24, 0.20],
      deepColor: [0.002, 0.014, 0.022],
      shallowColor: [0.08, 0.54, 0.58],
      reflectionTint: [0.92, 0.96, 1.0],
      waveAmplitude: 0.24,
      choppiness: 0.34,
      waveSpeed: 1.04,
      turbulence: 0.72,
      depthWaveDamping: 0.48,
      foamStrength: 0.0,
      sunDirection: [-0.20, 0.96, 0.18],
      sunSpecularColor: [0.94, 0.98, 1.04],
      specularIntensity: 0.92,
      wetBandHeight: 0.72,
      causticStrength: 0.68,
      wallBounceCaustic: 0.28,
      underwaterFogColor: 0x020f16,
      underwaterFogDensity: 0.112,
      planeCenter: [0, bounds.centerZ],
      planeSize: [660, 820],
      upperBath
    },
    envStyle: {
      fogColor: 0x8ea8b8,
      fogDensity: 0.00105,
      heightMistColor: 0x9ab4c4,
      heightMistStartY: 180.0,
      heightMistEndY: 2200.0,
      heightMistStrength: 0.94,
      indirectFillColor: 0xc2d4de,
      indirectFillIntensity: 0.105,
      envPreset: 'monolith-chasm',
      envIntensity: 0.36,
      baseExposure: 0.78,
      warmthGrade: 0.04,
      grimeStrength: 0.06,
      glassGlowColor: 0xfff4e0,
      glassGlowIntensity: 0.82,
      ssaoIntensity: 0.94,
      bloomIntensity: 0.44,
      cameraFar: 4600,
      tileTint: 0xf4f7fa,
      accentTint: 0x526872,
      causticTint: 0x80e8f0,
      defaultFlashlightOn: false
    },
    update(elapsedTime: number, cameraPos: THREE.Vector3) {
      updateChambers(cameraPos.z);
      b.updateAnimatedShafts(elapsedTime);
    },
    dispose() {
      b.dispose();
    }
  };
}
