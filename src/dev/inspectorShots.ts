import type { BuiltLevel } from '../types';

interface ShotSpec {
  label: string;
  px: number;
  py: number;
  pz: number;
  tx: number;
  ty: number;
  tz: number;
  fov: number;
}

export function parseShots(raw: string | null, level: BuiltLevel): ShotSpec[] {
  if (raw && raw.trim().length > 0) {
    const out: ShotSpec[] = [];
    for (const part of raw.split('|')) {
      const segs = part.split(':');
      if (segs.length < 3) continue;
      const label = segs[0];
      const p = segs[1].split(',').map(Number);
      const t = segs[2].split(',').map(Number);
      const fov = segs[3] ? Number(segs[3]) : 76;
      if (p.length === 3 && t.length === 3 && p.every(Number.isFinite) && t.every(Number.isFinite)) {
        out.push({ label, px: p[0], py: p[1], pz: p[2], tx: t[0], ty: t[1], tz: t[2], fov: Number.isFinite(fov) ? fov : 76 });
      }
    }
    if (out.length > 0) return out;
  }

  const sp = level.spawnPosition;
  const fx = -Math.sin(level.spawnYaw);
  const fz = -Math.cos(level.spawnYaw);
  const ex = level.exitTrigger;
  const exX = (ex.minX + ex.maxX) * 0.5;
  const exY = (ex.minY + ex.maxY) * 0.5;
  const exZ = (ex.minZ + ex.maxZ) * 0.5;
  return [
    { label: 'SPAWN EYE', px: sp.x, py: sp.y + 1.54, pz: sp.z, tx: sp.x + fx * 30, ty: sp.y + 1.54, tz: sp.z + fz * 30, fov: 78 },
    { label: 'SPAWN LOOK UP', px: sp.x, py: sp.y + 1.54, pz: sp.z, tx: sp.x + fx * 12, ty: sp.y + 38, tz: sp.z + fz * 12, fov: 85 },
    { label: 'SPAWN HIGH', px: sp.x + 12, py: sp.y + 18, pz: sp.z + 10, tx: sp.x + fx * 40, ty: sp.y + 2, tz: sp.z + fz * 40, fov: 80 },
    { label: 'EXIT VIEW', px: exX, py: exY + 2, pz: exZ + 14, tx: exX, ty: exY, tz: exZ, fov: 76 }
  ];
}

export function labelCell(
  hud: CanvasRenderingContext2D, text: string, vx: number, hy: number, cellW: number, cellH: number
) {
  hud.strokeStyle = 'rgba(255,255,255,0.45)';
  hud.lineWidth = 2;
  hud.strokeRect(vx + 1, hy + 1, cellW - 2, cellH - 2);

  hud.font = 'bold 14px Consolas, monospace';
  const tw = hud.measureText(text).width;
  hud.fillStyle = 'rgba(10, 14, 18, 0.82)';
  hud.fillRect(vx + 6, hy + 6, tw + 14, 24);
  hud.fillStyle = '#8ef8ff';
  hud.fillText(text, vx + 13, hy + 23);
}
