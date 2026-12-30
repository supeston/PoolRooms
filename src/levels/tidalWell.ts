import * as THREE from 'three';
import type { ZoneDefinition } from '../types';
import { applyWorldTileUVsAndAO, PoolLevelBuilder } from './levelUtils';

const centerZ = 268;
const radius = 76;
const stairR = 64;
const landingR = 67;
const bayCount = 24;
const tau = 2 * Math.PI;
const pitch = 6;
const firstDeck = 6.72;
const decks = 6;
const crown = firstDeck + (decks - 1) * pitch;
const shallows = -.72;
const inlet = centerZ + radius;
const outlet = centerZ - radius;
const back = inlet + 64;

export const wellSpawn = new THREE.Vector3(0, shallows, back - 6);
export const wellZones: ZoneDefinition[] = [
  { id: 'inlet', label: 'STAGE 01 · FLOODED PASSAGE', minX: -6, maxX: 6, minZ: inlet, maxZ: back },
  { id: 'descent', label: 'STAGE 01 · THE LIGHT TUNNEL', minX: -6, maxX: 6, minZ: 86, maxZ: outlet },
  { id: 'crown', label: 'STAGE 01 · THE LAST GALLERY', minX: -radius, maxX: radius, minZ: outlet, maxZ: inlet, minY: crown - .1 },
  { id: 'arcades', label: 'STAGE 01 · THE RISING ARCADES', minX: -radius, maxX: radius, minZ: outlet, maxZ: inlet, minY: 1 },
  { id: 'well', label: 'STAGE 01 · THE TIDAL WELL', minX: -radius, maxX: radius, minZ: outlet, maxZ: inlet }
];

const trim = { collide: false, castShadow: false };
const wall = { climbable: false };
const point = (r: number, a: number, y: number) =>
  new THREE.Vector3(r * Math.cos(a), y, centerZ + r * Math.sin(a));

function floodedPassage(b: PoolLevelBuilder) {
  const { accentTile, cobaltMosaicTile, stainlessGrate, whiteTile } = b.materials;
  b.addBlock(-4, 4, -2, shallows, inlet, back, whiteTile);
  b.addBlock(-5, 5, -2, 6, back, back + 1, accentTile, wall);
  b.addSmoothArchedWall({
    orientation: 'Z', planeMin: inlet - .15, planeMax: back, spanMin: -5, spanMax: 5,
    openCenter: 0, openWidth: 8, floorY: -2, springY: 2.4, topY: 6
  });
  for (const side of [-1, 1]) {
    const x = 3.98 * side;
    b.addBlock(x - .03, x + .03, -.74, .48, inlet, back, cobaltMosaicTile, trim);
    b.addBlock(x - .04, x + .04, .52, .61, inlet, back, accentTile, trim);
    const lane = 2.55 * side;
    b.addBlock(lane - .12, lane + .12, shallows, shallows + .012, inlet, back, cobaltMosaicTile, trim);
    b.addChromeHandrail({ axis: 'Z', crossPos: 3.38 * side, startAlong: inlet + .6, endAlong: back - .4,
      deckY: shallows, height: 1.48, collide: true });
  }
  for (let i = 0; i < 8; i++) {
    const z = inlet + i * 8;
    b.addSmoothArchedWall({
      orientation: 'Z', planeMin: z, planeMax: z + .56, spanMin: -4.2, spanMax: 4.2,
      openCenter: 0, openWidth: 7.2, floorY: shallows, springY: 2.2, topY: 5.7,
      mat: i % 4 === 0 ? accentTile : whiteTile
    });
    b.addBlock(-3.6, 3.6, shallows, shallows + .016, z + .14, z + .42, stainlessGrate, trim);
    b.addRecessedCeilingLight({ x: 0, z: z + 4, ceilingY: 5.69, w: .54, d: 4.8,
      color: i % 2 ? 0xfff2cb : 0xd5ffff, hdrScale: 3, intensity: 0 });
    for (const side of [-1, 1]) {
      const x = side * 3.59;
      b.addBlock(x - .04, x + .04, .95, 1.78, z + .18, z + .38, b.skylightMat, trim);
    }
    b.registerWaterLight(0, z + 4, 8, .72);
  }
}

const stairHead = outlet - 4;
const entranceHalf = 1.2;
const exitHalf = .8;
const deckOverhang = .08;
const deckSegments = 192;

function lightTunnel(b: PoolLevelBuilder, deckY: number) {
  const { whiteTile, accentTile } = b.materials;
  const mouth = 86.4;
  const foot = mouth + 4.8;
  const throat = outlet - .4;
  const spring = 2;
  const steps = 192;
  const widthAt = (z: number) => THREE.MathUtils.lerp(exitHalf, entranceHalf,
    THREE.MathUtils.smoothstep(z, foot, foot + 42));
  const floorAt = (z: number) => THREE.MathUtils.lerp(deckY, crown,
    THREE.MathUtils.clamp((z - foot) / (stairHead - foot), 0, 1));
  const shade = (z: number) => .19 + .61 * Math.exp(-Math.min(z - mouth, throat - z) / 2.3);

  b.addSmoothArchedWall({ orientation: 'Z', planeMin: throat, planeMax: outlet - .04,
    spanMin: -1.6, spanMax: 1.6, openCenter: 0, openWidth: 2 * entranceHalf,
    floorY: crown, springY: crown + spring, topY: crown + 3.6, mat: accentTile });
  b.addSmoothArchedWall({ orientation: 'Z', planeMin: 86, planeMax: mouth,
    spanMin: -22, spanMax: 22, openCenter: 0, openWidth: 2 * exitHalf,
    floorY: deckY, springY: deckY + spring, topY: deckY + 8 });

  // The landing ends on the two polygon edges of the gallery, not under its floor.
  const rim = outlet - deckOverhang;
  const corner = rim + entranceHalf * Math.tan(Math.PI / deckSegments);
  const apron = new THREE.Shape([
    new THREE.Vector2(-entranceHalf, -stairHead), new THREE.Vector2(entranceHalf, -stairHead),
    new THREE.Vector2(entranceHalf, -corner), new THREE.Vector2(0, -rim),
    new THREE.Vector2(-entranceHalf, -corner)
  ]);
  const landing = new THREE.ExtrudeGeometry(apron, { depth: .94, bevelEnabled: false });
  landing.rotateX(-Math.PI / 2).translate(0, crown - .94, 0);
  b.colliders.push({ minX: -entranceHalf, maxX: entranceHalf, minY: crown - .94, maxY: crown,
    minZ: stairHead, maxZ: outlet, climbable: true });

  // Sweep one continuous vault over the steps. Its two end profiles match
  // the 28-segment-per-quadrant arches at the gallery and the causeway.
  const positions: number[] = [], indices: number[] = [];
  const curve = 56;
  const stride = curve + 3;
  const sections = [mouth, mouth + .6, mouth + 1.2, mouth + 2.4, foot];
  for (let i = 1; i <= steps; i++) sections.push(THREE.MathUtils.lerp(foot, stairHead, i / steps));
  sections.push(stairHead + 1.2, throat - 1.2, throat - .6, throat);
  for (const [i, z] of sections.entries()) {
    const r = widthAt(z), y = floorAt(z);
    positions.push(-r, y - .25, z);
    for (let k = 0; k <= curve; k++) {
      const a = k * Math.PI / curve;
      positions.push(-r * Math.cos(a), y + spring + r * Math.sin(a), z);
    }
    positions.push(r, y - .25, z);
    if (!i) continue;
    const prev = sections[i - 1];
    for (let j = 0; j < stride - 1; j++) {
      const k = (i - 1) * stride + j;
      indices.push(k, k + 1, k + stride, k + 1, k + stride + 1, k + stride);
    }
    if (prev < stairHead) {
      const ao = shade((prev + z) / 2);
      b.addBlock(-r, r, -.5, floorAt(prev), prev, z, whiteTile, { aoTop: ao, aoBottom: ao });
    }
    const half = widthAt(prev);
    for (const side of [-1, 1]) {
      b.colliders.push({ minX: side < 0 ? -2 : half, maxX: side < 0 ? -half : 2,
        minY: floorAt(prev), maxY: y + 4, minZ: prev, maxZ: z, climbable: false });
    }
    b.colliders.push({ minX: -r, maxX: r, minY: floorAt(prev) + spring + half - .18,
      maxY: y + 4, minZ: prev, maxZ: z, climbable: false, blocksWater: false });
  }
  const vault = new THREE.BufferGeometry();
  vault.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  vault.setIndex(indices);
  for (const geo of [landing, vault]) {
    applyWorldTileUVsAndAO(geo, 0, 0, 0, deckY, crown);
    const {position, color} = geo.attributes;
    for (let i = 0; i < position.count; i++) {
      const ao = shade(Math.min(position.getZ(i), throat));
      color.setXYZ(i, ao, ao, ao);
    }
    const mesh = new THREE.Mesh(geo, whiteTile);
    mesh.castShadow = mesh.receiveShadow = true;
    b.group.add(mesh);
    b.disposables.push(geo);
  }
}

function arcades(b: PoolLevelBuilder) {
  const { whiteTile, cobaltMosaicTile } = b.materials;
  const step = tau / bayCount;
  const pierR = 72;
  const half = pierR * Math.tan(step / 2);
  const shape = new THREE.Shape();
  shape.moveTo(-half, 0);
  shape.lineTo(-half + .95, 0);
  shape.lineTo(-half + .95, 2.45);
  shape.absellipse(0, 2.45, half - .95, 2.36, Math.PI, 0, true, 0);
  shape.lineTo(half - .95, 0);
  shape.lineTo(half, 0);
  shape.lineTo(half, pitch);
  shape.lineTo(-half, pitch);
  shape.closePath();
  const arch = new THREE.ExtrudeGeometry(shape, {depth: 1.3, bevelEnabled: false, curveSegments: 12});
  applyWorldTileUVsAndAO(arch, 0, 0, 0, 0, pitch, .68, .95);
  const arches = new THREE.InstancedMesh(arch, whiteTile, bayCount * decks);
  arches.castShadow = arches.receiveShadow = true;
  const lamp = new THREE.BoxGeometry(4.8, .08, .35);
  const lamps = new THREE.InstancedMesh(lamp, b.skylightMat, bayCount * decks - 1);
  let lampIndex = 0;
  const dummy = new THREE.Object3D();
  b.group.add(arches, lamps);
  b.disposables.push(arch, lamp, arches, lamps);
  for (let n = 0; n < decks; n++) {
    const y = firstDeck + n * pitch;
    b.addCircularWalkwayRing({cx: 0, cz: centerZ, rInner: landingR, rOuter: radius + deckOverhang,
      minY: y - .94, maxY: y, segments: deckSegments, useExactRing: true });
    b.addCircularWalkwayRing({cx: 0, cz: centerZ, rInner: landingR - .04, rOuter: landingR + .1,
      minY: y - .74, maxY: y - .46, segments: 192, collide: false, castShadow: false, mat: cobaltMosaicTile });
    for (let i = 0; i < bayCount; i++) {
      const a = i * step;
      const idx = n * bayCount + i;
      dummy.rotation.y = -Math.PI / 2 - a;
      dummy.position.copy(point(pierR, a, y));
      dummy.updateMatrix();
      arches.setMatrixAt(idx, dummy.matrix);
      if (n === decks - 1 && i === bayCount * .75) continue;
      dummy.position.copy(point(74, a, y + 5.02));
      dummy.updateMatrix();
      lamps.setMatrixAt(lampIndex++, dummy.matrix);
    }
  }
  for (let i = 0; i < bayCount; i++) {
    const p = point((pierR - .65) / Math.cos(step / 2), (i + .5) * step, 0);
    b.cylinders.push({cx:p.x, cz:p.z, minY:firstDeck, maxY:crown + pitch, radius:1.12});
  }

  // Only the open front, underside and floor are visible from below the upper galleries.
  // Reuse that profile all the way to the vanishing point.
  const rows = 634;
  const profile = [new THREE.Vector2(76.1, -.94), new THREE.Vector2(67, -.94),
    new THREE.Vector2(67, 0), new THREE.Vector2(76.1, 0)];
  const band = new THREE.LatheGeometry(profile.reverse(), 96);
  const colors = new Float32Array(band.attributes.position.count * 3);
  for (let i = 0; i < colors.length; i += 3) {
    const r = Math.hypot(band.attributes.position.getX(i / 3), band.attributes.position.getZ(i / 3));
    colors.fill(r < 70 ? .96 : .1, i, i + 3);
  }
  band.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const stack = new THREE.InstancedMesh(band, whiteTile, rows);
  for (let i = 0; i < rows; i++) {
    stack.setMatrixAt(i, new THREE.Matrix4().makeTranslation(0, crown + (i + 1) * pitch, centerZ));
  }
  b.group.add(stack);
  b.disposables.push(stack, band);
  const top = crown + rows * pitch;
  const recess = new THREE.MeshBasicMaterial({color:0x192b34, side:THREE.BackSide});
  const lining = new THREE.CylinderGeometry(radius, radius, top - crown - pitch, 96, 1, true);
  const shaft = new THREE.Mesh(lining, recess);
  shaft.position.set(0, (top + crown + pitch) / 2, centerZ);
  b.group.add(shaft);
  b.disposables.push(recess, lining);
  for (let i = 0; i < bayCount; i++) {
    const a = (i + .5) * step;
    const p = point(pierR, a, 0);
    b.addCylinderColumn(p.x, p.z, 1.1, crown + pitch, top, whiteTile, false, false, false, 10);
  }
}

// Both stair ribbons branch off the submerged shelf. The outside of each
// landing stays open so every balcony can be walked for a complete lap.
function ascent(b: PoolLevelBuilder) {
  const { whiteTile, chromeMetal } = b.materials;
  const pipe = new THREE.CylinderGeometry(.051, .051, 1, 8, 1, true);
  b.disposables.push(pipe);
  const up = new THREE.Vector3(0, 1, 0);
  const rail = (a: THREE.Vector3, end: THREE.Vector3) => {
    const m = new THREE.Mesh(pipe, chromeMetal);
    m.position.lerpVectors(a, end, .5);
    m.scale.y = a.distanceTo(end);
    m.quaternion.setFromUnitVectors(up, end.clone().sub(a).normalize());
    b.group.add(m);
  };
  for (const side of [-1, 1]) {
    const angle = (d: number) => Math.PI / 2 - side * d / stairR;
    const sector = (from: number, to: number, y: number) => {
      const a = angle(from), end = angle(to);
      b.addCircularWalkwayRing({
        cx: 0, cz: centerZ, rInner: 61, rOuter: landingR + .015, minY: y - .62, maxY: y,
        startAngle: Math.min(a, end), endAngle: Math.max(a, end), useExactRing: true, segments: 8
      });
    };
    const guard = (r: number, from: number, to: number, bottom: number, top: number) => {
      const spans = Math.ceil((to - from) / 2);
      let prev = point(r, angle(from), bottom + 1);
      for (let i = 0; i <= spans; i++) {
        const a = angle(THREE.MathUtils.lerp(from, to, i / spans));
        const y = THREE.MathUtils.lerp(bottom, top, i / spans);
        const tip = point(r, a, y + 1);
        rail(point(r, a, y - .08), tip);
        if (i) {
          rail(prev, tip);
          const startAngle = angle(THREE.MathUtils.lerp(from, to, (i - 1) / spans));
          b.rings.push({ cx:0, cz:centerZ, rInner:r - .05, rOuter:r + .05,
            startAngle:Math.min(startAngle, a), endAngle:Math.max(startAngle, a),
            minY:prev.y - 1, maxY:y + 1, climbable:false, blocksWater:false });
        }
        prev = tip;
      }
    };
    let distance = 6;
    let y = shallows;
    for (let n = 0; n < decks; n++) {
      const floor = firstDeck + n * pitch;
      const steps = n === 0 ? 14 : 12;
      const rise = (floor - y) / (steps * 3);
      for (let f = 0; f < 3; f++) {
        const run = 8;
        const end = distance + run;
        const top = f === 2 ? floor : y + steps * rise;
        for (let i = 0; i < steps; i++) {
          sector(distance + i * run / steps, distance + (i + 1) * run / steps, y + (i + 1) * rise);
        }
        const landing = end + (f === 2 ? 3 : 2);
        sector(end, landing, top);
        for (const r of [61.18, 66.8]) {
          guard(r, distance, end, y, top);
          if (r < stairR || f < 2) guard(r, end, landing, top, top);
        }
        if (f === 2) {
          const p = point(stairR, angle((end + landing) / 2), top);
          b.addCylinderColumn(p.x, p.z, .85, -12, top - .62, whiteTile, true, true, false);
        }
        y = top;
        distance = landing;
      }
    }
    sector(distance, Math.PI * stairR, crown);
    guard(61.18, distance, Math.PI * stairR, crown, crown);
  }
}

export function addTidalWell(b: PoolLevelBuilder, deckY: number) {
  const { accentTile, whiteTile } = b.materials;
  const pool = {cx: 0, cz: centerZ};
  b.addBlock(-77, 77, -13, -12, outlet - 1, inlet + 1, accentTile, wall);
  b.addHollowCylinderShell({
    ...pool, radius, thickness: 2, minY: -12, maxY: firstDeck, segments: 192,
    openings: [
      {angle: Math.PI / 2, halfArc: Math.asin(4 / radius), minY: shallows, maxY: 5.8}
    ]
  });
  b.addHollowCylinderShell({
    ...pool, radius, thickness: 2, minY: firstDeck, maxY: crown + pitch, segments: 192, mat: accentTile,
    openings: [
      {angle: -Math.PI / 2, halfArc: Math.asin(entranceHalf / radius), minY: crown - .45, maxY: crown + 3.4}
    ]
  });
  b.addCircularWalkwayRing({...pool, rInner: 59, rOuter: radius + .1, minY: -12, maxY: shallows,
    mat: whiteTile, segments: 192, useExactRing: true});
  for (let i = 0; i < 5; i++) {
    b.addCircularWalkwayRing({...pool, rInner: 58.5 - i * .5, rOuter: 59 - i * .5,
      minY: -12, maxY: shallows - (i + 1) * .18, segments: 192, useExactRing: true});
  }
  for (let i = 0; i < 8; i++) {
    const a = i * tau / 8;
    const p = point(56.5, a, 0);
    b.addChromePoolLadder({ x: p.x, z:p.z, normalX:-Math.cos(a), normalZ:-Math.sin(a),
      minY:-3.8, maxY:shallows - .54, topExitOffset:1.12 });
  }
  b.registerWaterLight(0, centerZ, 93, 1);
  b.registerWaterLight(0, centerZ + stairR, 22, .88);
  floodedPassage(b);
  arcades(b);
  ascent(b);
  lightTunnel(b, deckY);
}

// The descending passage occludes both distant chambers. Keep the number of
// active lights constant so crossing it cannot request another shader variant.
export function connectChambers(b: PoolLevelBuilder, rotundaLights: THREE.PointLight[]) {
  const light = (z: number, y: number, color: number, power: number, range: number) => {
    const l = new THREE.PointLight(color, power, range, 1.35);
    l.position.set(0, y, z);
    b.group.add(l);
    return l;
  };
  const wellLights = [
    light(398, 3.6, 0xb1f1ff, 21, 19), light(378, 3.6, 0xffe6bd, 21, 19),
    light(358, 3.6, 0xb1f1ff, 21, 19), light(331, 9, 0xc3f5ff, 92, 47),
    light(266, 48, 0xfff9e6, 510, 140), light(225, 40.4, 0xffeac5, 80, 42)
  ];

  const well: THREE.Mesh[] = [], chasm: THREE.Mesh[] = [];
  const box = new THREE.Box3();
  for (const obj of b.group.children) {
    if (!(obj instanceof THREE.Mesh)) continue;
    box.setFromObject(obj);
    if (box.min.z > 185) well.push(obj);
    if (box.max.z < 90) chasm.push(obj);
  }
  // Keep the distant geometry visible during the first warm-up draw so
  // vertex buffers are already resident on the first walk down the stairs.
  const wellPower = wellLights.map(l => l.intensity);
  const rotundaPower = rotundaLights.map(l => l.intensity);
  for (const l of rotundaLights) l.visible = false;
  let showWell = true, showChasm = true;
  return (z: number) => {
    if (showWell !== (z > 82)) {
      showWell = z > 82;
      for (const m of well) m.visible = showWell;
    }
    if (showChasm !== (z < 208)) {
      showChasm = z < 208;
      for (const m of chasm) m.visible = showChasm;
    }
    const inWell = z > 148;
    const power = THREE.MathUtils.smoothstep(Math.abs(z - 148), 0, 18);
    for (let i = 0; i < wellLights.length; i++) {
      wellLights[i].visible = inWell;
      rotundaLights[i].visible = !inWell;
      wellLights[i].intensity = wellPower[i] * power;
      rotundaLights[i].intensity = rotundaPower[i] * power;
    }
  };
}
