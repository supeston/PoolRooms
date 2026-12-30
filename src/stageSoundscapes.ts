export type SpatialEmitterKind =
  | 'water-lap'
  | 'wave-surge'
  | 'abyss-resonance'
  | 'waterfall-curtain'
  | 'skylight-hum'
  | 'wind-draft'
  | 'ocean-swell'
  | 'cube-void-hum'
  | 'cathedral-stillness'
  | 'zenith-air';

export interface SpatialEmitterSpec {
  id: string;
  kind: SpatialEmitterKind;
  x: number;
  y: number;
  z: number;
  gain: number;
  refDistance: number;
  maxDistance: number;
  rolloffFactor: number;
  reverbSend: number;
  orbitRadius?: number;
  orbitSpeed?: number;
  orbitPhase?: number;
  pitchScale?: number;
}

export function getStageSoundscapeEmitters(): ReadonlyArray<SpatialEmitterSpec> {
  return [
    { id: 'inlet-lap', kind: 'water-lap', x: 1, y: .1, z: 387, gain: .48, refDistance: 9, maxDistance: 54, rolloffFactor: 1.15, reverbSend: .86 },
    { id: 'inlet-surge', kind: 'wave-surge', x: -4, y: .2, z: 333, gain: .55, refDistance: 12, maxDistance: 76, rolloffFactor: 1, reverbSend: .84 },
    { id: 'well-surge', kind: 'wave-surge', x: 0, y: .1, z: 268, gain: .7, refDistance: 23, maxDistance: 108, rolloffFactor: 1, reverbSend: .92, orbitRadius: 42, orbitSpeed: .07 },
    { id: 'well-air', kind: 'zenith-air', x: 0, y: 53, z: 268, gain: .54, refDistance: 24, maxDistance: 125, rolloffFactor: .94, reverbSend: .87 },
    { id: 'passage-draft', kind: 'wind-draft', x: 0, y: 23, z: 152, gain: .32, refDistance: 12, maxDistance: 78, rolloffFactor: 1, reverbSend: .79 },
    { id: 'gorge-wind', kind: 'wind-draft', x: 0.0, y: 24.0, z: 54.0, gain: 0.46, refDistance: 14.0, maxDistance: 115, rolloffFactor: 1.0, reverbSend: 0.84, pitchScale: 0.88 },
    { id: 'surge-w', kind: 'wave-surge', x: -46.0, y: 0.4, z: -56.0, gain: 0.68, refDistance: 16.0, maxDistance: 165, rolloffFactor: 0.95, reverbSend: 0.92, orbitRadius: 12.0, orbitSpeed: 0.09, orbitPhase: 0.0 },
    { id: 'surge-e', kind: 'wave-surge', x: 46.0, y: 0.4, z: -56.0, gain: 0.68, refDistance: 16.0, maxDistance: 165, rolloffFactor: 0.95, reverbSend: 0.92, orbitRadius: 12.0, orbitSpeed: -0.09, orbitPhase: 3.1 },
    { id: 'mono-casc-s', kind: 'waterfall-curtain', x: 0.0, y: 14.0, z: -37.0, gain: 0.62, refDistance: 12.0, maxDistance: 105, rolloffFactor: 1.05, reverbSend: 0.90, pitchScale: 0.94 },
    { id: 'mono-casc-n', kind: 'waterfall-curtain', x: 0.0, y: 14.0, z: -75.0, gain: 0.62, refDistance: 12.0, maxDistance: 105, rolloffFactor: 1.05, reverbSend: 0.90, pitchScale: 1.02 },
    { id: 'abyss-deep', kind: 'abyss-resonance', x: 0.0, y: -22.0, z: -56.0, gain: 0.72, refDistance: 22.0, maxDistance: 185, rolloffFactor: 0.85, reverbSend: 0.82, pitchScale: 0.82 },
    { id: 'chasm-updraft', kind: 'wind-draft', x: 0.0, y: 68.0, z: -56.0, gain: 0.48, refDistance: 22.0, maxDistance: 150, rolloffFactor: 0.95, reverbSend: 0.88, orbitRadius: 20.0, orbitSpeed: 0.07, orbitPhase: 1.2, pitchScale: 0.84 },
    { id: 'crown-still', kind: 'cathedral-stillness', x: 0.0, y: 38.0, z: -56.0, gain: 0.50, refDistance: 16.0, maxDistance: 120, rolloffFactor: 0.95, reverbSend: 0.92, pitchScale: 0.96 },
    { id: 'zenith-vault', kind: 'zenith-air', x: 0.0, y: 40.0, z: -150.0, gain: 0.56, refDistance: 14.0, maxDistance: 95, rolloffFactor: 1.0, reverbSend: 0.88, pitchScale: 1.04 }
  ];
}
