import * as THREE from 'three';
import { BuiltLevel, ZoneDefinition } from '../types';
import { PoolMaterialSet } from '../tileMaterial';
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

export async function buildStage10MonolithicChasm(
  materials: PoolMaterialSet,
  onProgress?: (t: number, msg: string) => void
): Promise<BuiltLevel> {
  onProgress?.(0.04, 'EXCAVATING INFINITE CURVED PERFORATED GORGE (PHOTOS 9 & 10 — PURE GEOMETRY)...');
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

  const rotZ = -56.0;
  const chasmR = 76.0;
  const promInR = 64.0;
  const shelfInR = 52.0;

  // Pitch-black abyssal seabed beneath the entire 196m × 268m chasm
  b.addBlock(-98.0, 98.0, abyssY - 2.0, abyssY, -172.0, 96.0, materials.accentTile, { climbable: false });

  // --- SECTION 1: THE INFINITE TOWERING CURVED PERFORATED ENTRY GORGE (Photo 10 Megalophobia, ZERO STATUES!) ---
  const gorgeWallR = 54.0;
  const gorgeCenterZ = 56.0;
  const gorgeOffsetX = 63.0; // Leaves an awe-inspiring 18m-wide curving vertical chasm slot straight ahead!

  // Spawn causeway spine running down the bottom of the curving gorge (Z = +86 -> +8, Y = 0.72m)
  b.addBlock(-5.5, 5.5, abyssY, deckY, 72.0, 86.0, materials.whiteTile, { climbable: true });
  b.addBlock(-3.2, 3.2, abyssY, deckY, rotZ + promInR - 1.0, 72.0, materials.whiteTile, { climbable: true });
  // CLOSED HORIZONTALLY: Full-width airtight South Gorge bulkhead spanning X = -22..+22 (seals both ±18m curve edges behind spawn!)
  b.addBlock(-22.0, 22.0, abyssY, gorgeDetailTopY, 86.0, 89.2, materials.whiteTile, { climbable: false });
  // Seamless vertical junction buttresses sealing the Gorge-to-Rotunda breach seam at Z = +14..+26!
  b.addBlock(-28.0, -21.0, abyssY, gorgeDetailTopY, 13.5, 25.5, materials.whiteTile, { climbable: false });
  b.addBlock(21.0, 28.0, abyssY, gorgeDetailTopY, 13.5, 25.5, materials.whiteTile, { climbable: false });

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

  // --- SECTION 2: 152M COLOSSAL PERFORATED CHASM ROTUNDA (1,000 IDENTICAL 3.8M STORIES RISING TO 3,804M!) ---
  onProgress?.(0.22, 'CARVING 152M × 3,804M IDENTICAL 1,000-STORY PERFORATED CHASM...');
  await yieldBuildFrame();

  // Solid lower curved base band (-34m..+3.8m) with South Entry Gorge Breach!
  b.addHollowCylinderShell({
    cx: 0,
    cz: rotZ,
    radius: chasmR,
    thickness: 3.2,
    minY: abyssY,
    maxY: 3.8,
    segments: 96,
    mat: materials.whiteTile,
    openings: [{ angle: Math.PI * 0.5, halfArc: 0.29, minY: -18.0, maxY: 3.8 }],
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
    openings: [
      { angle: Math.PI * 0.5, halfArc: 0.29, minY: 3.8, maxY: chasmDetailTopY },
      { angle: -Math.PI * 0.5, halfArc: 0.15, minY: highRingY - 0.2, maxY: highRingY + 18.0 }
    ]
  });

  // Lower 42 detailed stories (Y = 3.8m .. 163.4m): full 3D recessed window modules with scattered pinpoint lights!
  const chasmCount = 96;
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
    excludeAngles: [
      { angle: Math.PI * 0.5, halfArc: 0.29, minY: 3.8, maxY: chasmDetailTopY },
      { angle: -Math.PI * 0.5, halfArc: 0.15, minY: highRingY - 0.2, maxY: highRingY + 18.0 }
    ],
    pinpointLightEveryN: 29,
    pinpointColor: 0xeaf4fa
  });

  // --- SECTION 2B: SEAMLESS 1,000-STORY SKYWARD EXTENSION (IDENTICAL WINDOW PROPORTIONS & ALIGNMENT FROM FLOOR 1 TO FLOOR 1,000!) ---
  onProgress?.(0.32, 'EXTENDING 1,000 IDENTICAL PERFORATED STORIES TO 3,804M...');
  await yieldBuildFrame();

  const dummy = new THREE.Object3D();
  const chasmUpperH = chasmSkyTopY - chasmDetailTopY;
  const chasmUpperMidY = chasmDetailTopY + chasmUpperH * 0.5;
  const chasmDeltaAng = (Math.PI * 2) / chasmCount;
  // Exact angular edges of the South Gorge breach in lower 96-column grid: modules 20..28 skipped -> edges at 19.5 and 28.5!
  const chasmArcStart = 28.5 * chasmDeltaAng;
  const chasmArcEnd = (96 + 19.5) * chasmDeltaAng;
  const chasmBandH = chasmStepY - chasmWinH; // 1.95m (EXACT match to lower horizontal spandrel!)
  const chasmChordW = 2.0 * chasmR * Math.sin(Math.PI / chasmCount); // 4.972m
  const chasmPierW = chasmChordW - chasmWinW + 0.08; // 3.60m (EXACT match to lower white piers between 1.45m windows!)

  // 1) Pitch-dark recessed backing cylinder at r = chasmR + chasmRecessD (matches lower backAo = 0.0 identically!)
  const breachHalfExact = 4.5 * chasmDeltaAng;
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
    segments: 87,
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
    segments: 87,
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

  // 4) EXACT 96-COLUMN VERTICAL WHITE PIERS (3.60m wide, 2.5m recessed window cheeks, aligned 100% with lower piers at (i + 0.5)*2π/96!)
  const chasmPierGeo = createExactPierBoxGeo(chasmPierW, chasmUpperH, chasmRecessD);
  b.disposables.push(chasmPierGeo);
  const chasmPierMats: THREE.Matrix4[] = [];
  // Half-piers at the exact breach borders (19.5 and 28.5) + full piers at every (i + 0.5) outside [19.5..28.5]
  for (let i = 0; i < chasmCount; i++) {
    if (i >= 19 && i <= 28) continue; // modules 20..28 are open South breach; 19.5 & 28.5 handled by half-piers below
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

  // Breach border half-piers at exact edges of modules 19 and 29 so the South breach rim is flush from bottom to top!
  const chasmHalfPierGeo = createExactPierBoxGeo(chasmPierW * 0.5, chasmUpperH, chasmRecessD);
  b.disposables.push(chasmHalfPierGeo);
  for (const edgeAng of [19.25 * chasmDeltaAng, 28.75 * chasmDeltaAng]) {
    const pr = chasmR + 0.008;
    const m = new THREE.Mesh(chasmHalfPierGeo, materials.whiteTile);
    m.position.set(Math.cos(edgeAng) * pr, chasmUpperMidY, rotZ + Math.sin(edgeAng) * pr);
    m.rotation.set(0, Math.atan2(-Math.cos(edgeAng), -Math.sin(edgeAng)), 0);
    m.frustumCulled = false;
    b.group.add(m);
  }

  // 5) Scattered distant lit corridor window pinpoints matching exact 96×1,000 window centers & lower pinpoint size (0.80m × 0.78m)!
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
      if (i >= 20 && i <= 28) continue;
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
  const buttressUpperGeo = createVertexColoredGeo(new THREE.BoxGeometry(7.0, gorgeUpperH, 12.0), 0.94, 0.96);
  b.disposables.push(southSealGeo, buttressUpperGeo);
  const southSealMesh = new THREE.Mesh(southSealGeo, materials.whiteTile);
  southSealMesh.position.set(0, gorgeUpperMidY, 87.6);
  southSealMesh.frustumCulled = false;
  b.group.add(southSealMesh);
  for (const bx of [-24.5, 24.5]) {
    const bm = new THREE.Mesh(buttressUpperGeo, materials.whiteTile);
    bm.position.set(bx, gorgeUpperMidY, 19.5);
    bm.frustumCulled = false;
    b.group.add(bm);
  }

  // --- PERIMETER RINGS WITH NATIVE EXACT SMOOTH CIRCULAR COLLISION (ZERO SQUARE CORNERS!) ---
  b.addCircularWalkwayRing({
    cx: 0,
    cz: rotZ,
    rInner: shelfInR,
    rOuter: promInR + 0.3,
    minY: abyssY,
    maxY: -0.34,
    segments: 80,
    mat: materials.whiteTile,
    collide: true,
    useExactRing: true,
    blocksWater: false
  });
  b.addCircularWalkwayRing({
    cx: 0,
    cz: rotZ,
    rInner: promInR,
    rOuter: chasmR + 0.2,
    minY: abyssY,
    maxY: deckY,
    segments: 84,
    mat: materials.whiteTile,
    collide: true,
    useExactRing: true,
    blocksWater: true
  });

  // Chrome U-ladders dropping off the bright turquoise rim into the -34m pitch-black chasm sea
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    b.addChromePoolLadder({
      x: Math.cos(a) * shelfInR,
      z: rotZ + Math.sin(a) * shelfInR,
      normalX: -Math.cos(a),
      normalZ: -Math.sin(a),
      minY: -7.5,
      maxY: -0.34,
      topExitX: Math.cos(a) * (shelfInR + 1.3),
      topExitZ: rotZ + Math.sin(a) * (shelfInR + 1.3),
      deckReturn: true,
      style: 'chrome'
    });
  }

  // --- SECTION 3: THE GRAND STEPPED WATER-MONOLITH (196M PURE GEOMETRIC CENTERPIECE — NO STATUE!) ---
  onProgress?.(0.50, 'ERECTING 196M GRAND STEPPED WATER-MONOLITH CORE...');
  await yieldBuildFrame();

  const monoHalf = 19.0;
  // Approach Bridge linking South Gorge Causeway straight across the abyss onto the Monolith Base Plinth!
  b.addBlock(-3.6, 3.6, -0.5, deckY, rotZ + monoHalf - 1.0, rotZ + promInR + 1.0, materials.whiteTile, {
    climbable: true,
    blocksWater: false
  });
  b.addPerforatedDeckGrid({
    minX: -monoHalf,
    maxX: monoHalf,
    minZ: rotZ - monoHalf,
    maxZ: rotZ + monoHalf,
    deckMinY: -0.6,
    deckMaxY: deckY,
    cutouts: [{ minX: -12.5, maxX: 12.5, minZ: rotZ - 12.5, maxZ: rotZ + 12.5 }],
    mat: materials.whiteTile,
    copingHeight: 0.14,
    copingWidth: 0.42,
    blocksWater: true
  });
  // Luminous shallow turquoise inner sanctum pool inside the base of the Monolith (Y = -0.38m)
  b.addBlock(-12.5, 12.5, abyssY, -0.38, rotZ - 12.5, rotZ + 12.5, materials.whiteTile, { climbable: true });
  b.addSubmergedPoolDrain(0, -0.38, rotZ, 3.2);
  b.addStaircase({
    axis: '-Z',
    startPos: rotZ + 12.5,
    endPos: rotZ + 9.0,
    crossMin: -4.2,
    crossMax: 4.2,
    startY: deckY,
    endY: -0.38,
    baseY: -0.6,
    steps: 4
  });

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

  // Four colossal arched water-gates spanning between the Monolith corner pylons (Y = 0..36m)
  for (const zGate of [rotZ + 14.8, rotZ - 14.8]) {
    b.addSmoothArchedWall({
      orientation: 'Z',
      planeMin: zGate - 2.0,
      planeMax: zGate + 2.0,
      spanMin: -12.0,
      spanMax: 12.0,
      openCenter: 0,
      openWidth: 16.0,
      floorY: -1.0,
      springY: 16.5,
      topY: 36.0,
      collide: false
    });
  }
  for (const xGate of [-14.8, 14.8]) {
    b.addSmoothArchedWall({
      orientation: 'X',
      planeMin: xGate - 2.0,
      planeMax: xGate + 2.0,
      spanMin: rotZ - 12.0,
      spanMax: rotZ + 12.0,
      openCenter: rotZ,
      openWidth: 16.0,
      floorY: -1.0,
      springY: 16.5,
      topY: 36.0,
      collide: false
    });
  }

  // Existing waterfall cascade curtains (shader upgrade flagged for dedicated 3D volumetric waterfall pass!)
  b.addWaterCascadeSheet({ x: 0, z: rotZ + 18.8, width: 9.0, topY: 34.0, bottomY: 0.0, rotY: 0 });
  b.addWaterCascadeSheet({ x: 0, z: rotZ - 18.8, width: 9.0, topY: 34.0, bottomY: 0.0, rotY: Math.PI });
  b.addWaterCascadeSheet({ x: -18.8, z: rotZ, width: 9.0, topY: 34.0, bottomY: 0.0, rotY: -Math.PI * 0.5 });
  b.addWaterCascadeSheet({ x: 18.8, z: rotZ, width: 9.0, topY: 34.0, bottomY: 0.0, rotY: Math.PI * 0.5 });

  // Inner Elevated Crown Sanctuary Deck suspended inside the hollow heart of the Monolith at Y = 34.5m!
  b.addBlock(-13.5, 13.5, highRingY - 1.1, highRingY, rotZ - 13.5, rotZ + 13.5, materials.whiteTile, {
    climbable: true,
    blocksWater: false
  });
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
  b.addChromeHandrail({ axis: 'X', crossPos: rotZ - 8.35, startAlong: -8.5, endAlong: 8.5, deckY: midRingY, collide: true });
  b.addChromeHandrail({ axis: 'X', crossPos: rotZ + 8.35, startAlong: -8.5, endAlong: 8.5, deckY: midRingY, collide: true });

  // --- SECTION 4: CURVED CLIFF ASCENT GALLERIES (EXACT RING COLLIDERS!) & CHASM SKY-BRIDGES ---
  onProgress?.(0.64, 'SPANNING CURVED CLIFF GALLERIES & 34.5M CHASM SKY-BRIDGES...');
  await yieldBuildFrame();

  b.addCircularWalkwayRing({
    cx: 0,
    cz: rotZ,
    rInner: 67.0,
    rOuter: chasmR + 0.2,
    minY: midRingY - 1.0,
    maxY: midRingY,
    startAngle: -Math.PI * 1.38,
    endAngle: Math.PI * 0.38,
    segments: 76,
    mat: materials.whiteTile,
    collide: true,
    useExactRing: true,
    blocksWater: false
  });

  b.addCircularWalkwayRing({
    cx: 0,
    cz: rotZ,
    rInner: 68.0,
    rOuter: chasmR + 0.2,
    minY: highRingY - 1.0,
    maxY: highRingY,
    startAngle: -Math.PI * 1.35,
    endAngle: Math.PI * 0.35,
    segments: 72,
    mat: materials.whiteTile,
    collide: true,
    useExactRing: true,
    blocksWater: false
  });

  // East Ascent 1 (0.72 -> 17.5): 0.38π -> 0.08π
  b.addPrecisionSpiralStaircase({
    cx: 0,
    cz: rotZ,
    coreRadius: 61.2,
    outerRadius: 68.2,
    startAngle: Math.PI * 0.38,
    totalAngle: -Math.PI * 0.30,
    startY: deckY,
    endY: midRingY,
    steps: 64,
    mat: materials.whiteTile
  });
  b.addCircularWalkwayRing({
    cx: 0,
    cz: rotZ,
    rInner: 61.2,
    rOuter: 69.0,
    minY: midRingY - 1.0,
    maxY: midRingY,
    startAngle: Math.PI * 0.02,
    endAngle: Math.PI * 0.08,
    segments: 10,
    mat: materials.whiteTile,
    collide: true,
    useExactRing: true,
    blocksWater: false
  });

  // West Ascent 1 (0.72 -> 17.5): 0.62π -> 0.92π
  b.addPrecisionSpiralStaircase({
    cx: 0,
    cz: rotZ,
    coreRadius: 61.2,
    outerRadius: 68.2,
    startAngle: Math.PI * 0.62,
    totalAngle: Math.PI * 0.30,
    startY: deckY,
    endY: midRingY,
    steps: 64,
    mat: materials.whiteTile
  });
  b.addCircularWalkwayRing({
    cx: 0,
    cz: rotZ,
    rInner: 61.2,
    rOuter: 69.0,
    minY: midRingY - 1.0,
    maxY: midRingY,
    startAngle: Math.PI * 0.92,
    endAngle: Math.PI * 0.98,
    segments: 10,
    mat: materials.whiteTile,
    collide: true,
    useExactRing: true,
    blocksWater: false
  });

  // Matching Mid-Ring departure aprons right at the foot of East & West Ascent 2 (100% gap-free entry across full 7m stair width!)
  b.addCircularWalkwayRing({
    cx: 0,
    cz: rotZ,
    rInner: 62.2,
    rOuter: 69.0,
    minY: midRingY - 1.0,
    maxY: midRingY,
    startAngle: -Math.PI * 0.08,
    endAngle: -Math.PI * 0.02,
    segments: 10,
    mat: materials.whiteTile,
    collide: true,
    useExactRing: true,
    blocksWater: false
  });
  b.addCircularWalkwayRing({
    cx: 0,
    cz: rotZ,
    rInner: 62.2,
    rOuter: 69.0,
    minY: midRingY - 1.0,
    maxY: midRingY,
    startAngle: Math.PI * 1.02,
    endAngle: Math.PI * 1.08,
    segments: 10,
    mat: materials.whiteTile,
    collide: true,
    useExactRing: true,
    blocksWater: false
  });

  // East Ascent 2 (Mid Ring 17.5 -> High Ring 34.5): -0.08π -> -0.44π
  b.addPrecisionSpiralStaircase({
    cx: 0,
    cz: rotZ,
    coreRadius: 62.2,
    outerRadius: 69.2,
    startAngle: -Math.PI * 0.08,
    totalAngle: -Math.PI * 0.36,
    startY: midRingY,
    endY: highRingY,
    steps: 64,
    solidBottomSteps: 0,
    mat: materials.whiteTile
  });
  b.addCircularWalkwayRing({
    cx: 0,
    cz: rotZ,
    rInner: 62.2,
    rOuter: 69.8,
    minY: highRingY - 1.0,
    maxY: highRingY,
    startAngle: -Math.PI * 0.56,
    endAngle: -Math.PI * 0.44,
    segments: 12,
    mat: materials.whiteTile,
    collide: true,
    useExactRing: true,
    blocksWater: false
  });

  // West Ascent 2 (Mid Ring 17.5 -> High Ring 34.5): 1.08π -> 1.44π
  b.addPrecisionSpiralStaircase({
    cx: 0,
    cz: rotZ,
    coreRadius: 62.2,
    outerRadius: 69.2,
    startAngle: Math.PI * 1.08,
    totalAngle: Math.PI * 0.36,
    startY: midRingY,
    endY: highRingY,
    steps: 64,
    solidBottomSteps: 0,
    mat: materials.whiteTile
  });

  // Express weathered-steel vertical cliff ladders placed 100% CLEAR of every curved staircase & bridge!
  // Lower pair (deckY..midRingY) sits on North half (-0.47π & -0.53π) where ZERO stairs exist;
  // Upper pair (midRingY..highRingY) sits on South half (+0.22π & +0.78π) where Ascent 1 already ended below midRingY!
  for (const [ang, minY, maxY, pilR, exitR] of [
    [-0.47 * Math.PI, deckY, midRingY, 66.2, 71.0],
    [-0.53 * Math.PI, deckY, midRingY, 66.2, 71.0],
    [0.22 * Math.PI, midRingY, highRingY, 67.2, 71.4],
    [0.78 * Math.PI, midRingY, highRingY, 67.2, 71.4]
  ] as const) {
    b.addCylinderColumn(Math.cos(ang) * pilR, rotZ + Math.sin(ang) * pilR, 0.7, minY - 0.6, maxY, materials.whiteTile, true, true, false, 18);
    b.addChromePoolLadder({
      x: Math.cos(ang) * (pilR - 0.68),
      z: rotZ + Math.sin(ang) * (pilR - 0.68),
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

  // FOUR DIZZYING CHASM SKY-BRIDGES connecting Outer Perforated Cliff Rings directly into the Grand Monolith!
  b.addBlock(-68.5, -13.5, midRingY - 0.9, midRingY, rotZ - 2.6, rotZ + 2.6, materials.whiteTile, { climbable: true, blocksWater: false });
  b.addBlock(13.5, 68.5, midRingY - 0.9, midRingY, rotZ - 2.6, rotZ + 2.6, materials.whiteTile, { climbable: true, blocksWater: false });
  b.addBlock(-69.5, -12.5, highRingY - 1.0, highRingY, rotZ - 2.8, rotZ + 2.8, materials.whiteTile, { climbable: true, blocksWater: false });
  b.addBlock(12.5, 69.5, highRingY - 1.0, highRingY, rotZ - 2.8, rotZ + 2.8, materials.whiteTile, { climbable: true, blocksWater: false });
  b.addBlock(-3.4, 3.4, highRingY - 1.0, highRingY, rotZ - chasmR - 1.0, rotZ - 12.5, materials.whiteTile, { climbable: true, blocksWater: false });

  for (const bx of [
    [-67.5, -19.5],
    [19.5, 67.5]
  ] as const) {
    b.addChromeHandrail({ axis: 'X', crossPos: rotZ - 2.65, startAlong: bx[0], endAlong: bx[1], deckY: highRingY, collide: true });
    b.addChromeHandrail({ axis: 'X', crossPos: rotZ + 2.65, startAlong: bx[0], endAlong: bx[1], deckY: highRingY, collide: true });
  }
  b.addChromeHandrail({ axis: 'Z', crossPos: -3.25, startAlong: rotZ - 67.5, endAlong: rotZ - 19.5, deckY: highRingY, collide: true });
  b.addChromeHandrail({ axis: 'Z', crossPos: 3.25, startAlong: rotZ - 67.5, endAlong: rotZ - 19.5, deckY: highRingY, collide: true });

  // --- SECTION 5: THE ZENITH ARCHIVE VAULT (FINAL EXIT OF THE 10-STAGE ARCHIVE!) ---
  onProgress?.(0.76, 'CONSTRUCTING ZENITH ARCHIVE VAULT & DRAMATIC CHASM LIGHTING...');
  await yieldBuildFrame();

  const vaultStartZ = rotZ - chasmR; // -132
  const vaultEndZ = vaultStartZ - 34.0; // -166
  const vaultCeilY = highRingY + 19.0; // 53.5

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

  const monoZenithLight = new THREE.PointLight(0xf6f8fc, 440, 210, 1.05);
  monoZenithLight.position.set(0, 74.0, rotZ);
  b.group.add(monoZenithLight);

  const monoCoreLight = new THREE.PointLight(0xfff4e0, 185, 92, 1.18);
  monoCoreLight.position.set(0, 46.0, rotZ);
  b.group.add(monoCoreLight);

  const monoLowerLight = new THREE.PointLight(0xa2e8f2, 145, 95, 1.22);
  monoLowerLight.position.set(0, 14.0, rotZ);
  b.group.add(monoLowerLight);

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const rl = new THREE.PointLight(0xc8e4f0, 125, 86, 1.2);
    rl.position.set(Math.cos(a) * 56.0, 26.0, rotZ + Math.sin(a) * 56.0);
    b.group.add(rl);
  }
  b.registerWaterLight(0, rotZ, 72.0, 0.90);
  b.registerWaterLight(0, 56.0, 36.0, 0.78);

  const fieldData = await b.bakeLevelFieldAsync(
    (t) => onProgress?.(0.78 + t * 0.22, 'BAKING MONOLITHIC CHASM FIELD...'),
    { centerX: 0, centerZ: -40, sizeX: 196, sizeZ: 280 }
  );

  const zones: ZoneDefinition[] = [
    { id: 's10-gorge', label: 'STAGE 10 · INFINITE PERFORATED CHASM GORGE', minX: -28, maxX: 28, minZ: 16, maxZ: 90 },
    { id: 's10-vault', label: 'STAGE 10 · ZENITH ARCHIVE VAULT', minX: -16, maxX: 16, minZ: vaultEndZ - 4, maxZ: vaultStartZ + 2, minY: 28 },
    { id: 's10-crown', label: 'STAGE 10 · GRAND MONOLITH SANCTUARY (34.5M)', minX: -24, maxX: 24, minZ: rotZ - 24, maxZ: rotZ + 24, minY: 28 },
    { id: 's10-high', label: 'STAGE 10 · HIGH CHASM SKY-RING (34.5M)', minX: -82, maxX: 82, minZ: rotZ - 82, maxZ: rotZ + 82, minY: 28 },
    { id: 's10-mid', label: 'STAGE 10 · MID-CHASM CLIFF GALLERIES (17.5M)', minX: -82, maxX: 82, minZ: rotZ - 82, maxZ: rotZ + 82, minY: 12, maxY: 28 },
    { id: 's10-chasm', label: 'STAGE 10 · THE INFINITE MONOLITHIC CHASM', minX: -94, maxX: 94, minZ: -170, maxZ: 90 }
  ];

  return {
    index: 9,
    code: 'STAGE 10',
    title: 'THE MONOLITHIC CHASM',
    subtitle: '1,360-STORY INFINITE ABYSS // GRAND STEPPED WATER-MONOLITH',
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
      maxZ: vaultEndZ + 5.5,
      nextLevelIndex: -1
    },
    spawnPosition: new THREE.Vector3(0, deckY, 75.0),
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
      planeCenter: [0, -40],
      planeSize: [380, 380]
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
      audioProfile: 'stage10-monolithic-chasm',
      tileTint: 0xf4f7fa,
      accentTint: 0x526872,
      causticTint: 0x80e8f0,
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
