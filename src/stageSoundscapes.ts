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

export function getStageSoundscapeEmitters(stageIndex: number): ReadonlyArray<SpatialEmitterSpec> {
  switch (stageIndex) {
    case 0:
      return [
        { id: 's1-lap-n', kind: 'water-lap', x: -11.5, y: 0.1, z: -12.0, gain: 0.44, refDistance: 4.5, maxDistance: 42, rolloffFactor: 1.25, reverbSend: 0.58, orbitRadius: 3.5, orbitSpeed: 0.14, orbitPhase: 0.0 },
        { id: 's1-lap-s', kind: 'water-lap', x: 11.5, y: 0.1, z: -28.0, gain: 0.44, refDistance: 4.5, maxDistance: 42, rolloffFactor: 1.25, reverbSend: 0.58, orbitRadius: 3.5, orbitSpeed: -0.12, orbitPhase: 1.9 },
        { id: 's1-lap-basin-w', kind: 'water-lap', x: -7.5, y: 0.1, z: -60.0, gain: 0.48, refDistance: 5.0, maxDistance: 48, rolloffFactor: 1.2, reverbSend: 0.65, orbitRadius: 2.5, orbitSpeed: 0.16, orbitPhase: 3.1 },
        { id: 's1-lap-basin-e', kind: 'water-lap', x: 7.5, y: 0.1, z: -78.0, gain: 0.48, refDistance: 5.0, maxDistance: 48, rolloffFactor: 1.2, reverbSend: 0.65, orbitRadius: 2.5, orbitSpeed: -0.15, orbitPhase: 4.8 },
        { id: 's1-glass-w', kind: 'skylight-hum', x: -16.5, y: 4.2, z: -14.0, gain: 0.20, refDistance: 3.5, maxDistance: 30, rolloffFactor: 1.4, reverbSend: 0.35, pitchScale: 1.0 },
        { id: 's1-glass-e', kind: 'skylight-hum', x: 16.5, y: 4.2, z: -26.0, gain: 0.20, refDistance: 3.5, maxDistance: 30, rolloffFactor: 1.4, reverbSend: 0.35, pitchScale: 1.04 },
        { id: 's1-sky-mid', kind: 'skylight-hum', x: 0.0, y: 9.4, z: -68.0, gain: 0.22, refDistance: 5.0, maxDistance: 38, rolloffFactor: 1.25, reverbSend: 0.48, pitchScale: 0.96 },
        { id: 's1-atrium-air', kind: 'cathedral-stillness', x: 0.0, y: 5.5, z: -95.0, gain: 0.24, refDistance: 6.0, maxDistance: 36, rolloffFactor: 1.2, reverbSend: 0.65, pitchScale: 1.12 },
        { id: 's1-corridor-hum', kind: 'skylight-hum', x: 0.0, y: 3.4, z: -116.0, gain: 0.20, refDistance: 3.0, maxDistance: 24, rolloffFactor: 1.5, reverbSend: 0.42, pitchScale: 0.92 }
      ];

    case 1:
      return [
        { id: 's2-grid-hum-s', kind: 'skylight-hum', x: 0.0, y: 6.8, z: 54.0, gain: 0.28, refDistance: 12.0, maxDistance: 120, rolloffFactor: 1.1, reverbSend: 0.52, pitchScale: 1.0 },
        { id: 's2-grid-hum-c', kind: 'skylight-hum', x: 0.0, y: 6.8, z: -6.0, gain: 0.28, refDistance: 12.0, maxDistance: 120, rolloffFactor: 1.1, reverbSend: 0.52, pitchScale: 0.98 },
        { id: 's2-grid-hum-n', kind: 'skylight-hum', x: 0.0, y: 6.8, z: -62.0, gain: 0.28, refDistance: 12.0, maxDistance: 120, rolloffFactor: 1.1, reverbSend: 0.52, pitchScale: 1.02 },
        { id: 's2-surge-w', kind: 'wave-surge', x: -48.0, y: 0.3, z: 12.0, gain: 0.56, refDistance: 10.0, maxDistance: 110, rolloffFactor: 1.05, reverbSend: 0.78, orbitRadius: 10.0, orbitSpeed: 0.11, orbitPhase: 0.0 },
        { id: 's2-surge-e', kind: 'wave-surge', x: 48.0, y: 0.3, z: -18.0, gain: 0.56, refDistance: 10.0, maxDistance: 110, rolloffFactor: 1.05, reverbSend: 0.78, orbitRadius: 10.0, orbitSpeed: -0.10, orbitPhase: 2.2 },
        { id: 's2-abyss-mid', kind: 'abyss-resonance', x: 0.0, y: -12.0, z: 0.0, gain: 0.52, refDistance: 14.0, maxDistance: 130, rolloffFactor: 0.95, reverbSend: 0.68, pitchScale: 0.92 },
        { id: 's2-weir-chasm', kind: 'wave-surge', x: 0.0, y: 0.4, z: -98.0, gain: 0.62, refDistance: 12.0, maxDistance: 120, rolloffFactor: 1.0, reverbSend: 0.84, orbitRadius: 14.0, orbitSpeed: 0.12, orbitPhase: 1.0 },
        { id: 's2-weir-air', kind: 'wind-draft', x: 0.0, y: 18.0, z: -112.0, gain: 0.34, refDistance: 10.0, maxDistance: 75, rolloffFactor: 1.15, reverbSend: 0.72, pitchScale: 1.05 }
      ];

    case 2:
      return [
        { id: 's3-surge-n', kind: 'wave-surge', x: 0.0, y: 0.4, z: -40.0, gain: 0.70, refDistance: 12.0, maxDistance: 175, rolloffFactor: 0.95, reverbSend: 0.92, orbitRadius: 8.0, orbitSpeed: 0.12, orbitPhase: 0.0 },
        { id: 's3-surge-s', kind: 'wave-surge', x: 0.0, y: 0.4, z: 38.0, gain: 0.68, refDistance: 12.0, maxDistance: 175, rolloffFactor: 0.95, reverbSend: 0.92, orbitRadius: 8.0, orbitSpeed: -0.11, orbitPhase: 2.4 },
        { id: 's3-surge-e', kind: 'wave-surge', x: 40.0, y: 0.4, z: 0.0, gain: 0.68, refDistance: 12.0, maxDistance: 175, rolloffFactor: 0.95, reverbSend: 0.92, orbitRadius: 7.0, orbitSpeed: 0.10, orbitPhase: 1.2 },
        { id: 's3-surge-w', kind: 'wave-surge', x: -40.0, y: 0.4, z: 0.0, gain: 0.68, refDistance: 12.0, maxDistance: 175, rolloffFactor: 0.95, reverbSend: 0.92, orbitRadius: 7.0, orbitSpeed: -0.13, orbitPhase: 4.1 },
        { id: 's3-abyss-pit', kind: 'abyss-resonance', x: 0.0, y: -18.0, z: 0.0, gain: 0.66, refDistance: 18.0, maxDistance: 180, rolloffFactor: 0.85, reverbSend: 0.78, pitchScale: 0.88 },
        { id: 's3-updraft-mid', kind: 'wind-draft', x: 0.0, y: 54.0, z: 0.0, gain: 0.40, refDistance: 18.0, maxDistance: 120, rolloffFactor: 1.0, reverbSend: 0.82, orbitRadius: 16.0, orbitSpeed: 0.08, orbitPhase: 0.5, pitchScale: 0.90 },
        { id: 's3-bridge-wind-w', kind: 'wind-draft', x: -18.0, y: 97.5, z: 0.0, gain: 0.58, refDistance: 10.0, maxDistance: 75, rolloffFactor: 1.1, reverbSend: 0.72, pitchScale: 1.18 },
        { id: 's3-bridge-wind-e', kind: 'wind-draft', x: 18.0, y: 97.5, z: 0.0, gain: 0.58, refDistance: 10.0, maxDistance: 75, rolloffFactor: 1.1, reverbSend: 0.72, pitchScale: 1.08 },
        { id: 's3-apex-wind', kind: 'zenith-air', x: 0.0, y: 157.0, z: 0.0, gain: 0.52, refDistance: 12.0, maxDistance: 85, rolloffFactor: 1.05, reverbSend: 0.78, pitchScale: 1.15 },
        { id: 's3-cube-void-a', kind: 'cube-void-hum', x: 96.0, y: 46.0, z: -6.0, gain: 0.54, refDistance: 12.0, maxDistance: 72, rolloffFactor: 1.15, reverbSend: 0.72, pitchScale: 1.0 },
        { id: 's3-cube-void-b', kind: 'cube-void-hum', x: 118.0, y: 52.0, z: 8.0, gain: 0.50, refDistance: 14.0, maxDistance: 78, rolloffFactor: 1.15, reverbSend: 0.76, pitchScale: 1.19 }
      ];

    case 3:
      return [
        { id: 's4-canal-s', kind: 'wave-surge', x: 0.0, y: 0.3, z: 78.0, gain: 0.58, refDistance: 10.0, maxDistance: 120, rolloffFactor: 1.05, reverbSend: 0.80, orbitRadius: 6.0, orbitSpeed: 0.12, orbitPhase: 0.0 },
        { id: 's4-canal-n', kind: 'wave-surge', x: 0.0, y: 0.3, z: -74.0, gain: 0.58, refDistance: 10.0, maxDistance: 120, rolloffFactor: 1.05, reverbSend: 0.80, orbitRadius: 6.0, orbitSpeed: -0.11, orbitPhase: 1.8 },
        { id: 's4-hum-s', kind: 'skylight-hum', x: 0.0, y: 9.8, z: 68.0, gain: 0.25, refDistance: 10.0, maxDistance: 95, rolloffFactor: 1.15, reverbSend: 0.50, pitchScale: 1.0 },
        { id: 's4-hum-n', kind: 'skylight-hum', x: 0.0, y: 9.8, z: -68.0, gain: 0.25, refDistance: 10.0, maxDistance: 95, rolloffFactor: 1.15, reverbSend: 0.50, pitchScale: 0.96 },
        { id: 's4-casc-w', kind: 'waterfall-curtain', x: -19.0, y: 2.5, z: 0.0, gain: 0.54, refDistance: 8.0, maxDistance: 72, rolloffFactor: 1.15, reverbSend: 0.85, pitchScale: 1.0 },
        { id: 's4-casc-e', kind: 'waterfall-curtain', x: 19.0, y: 2.5, z: 0.0, gain: 0.54, refDistance: 8.0, maxDistance: 72, rolloffFactor: 1.15, reverbSend: 0.85, pitchScale: 1.04 },
        { id: 's4-cross-still', kind: 'cathedral-stillness', x: 0.0, y: 16.0, z: 0.0, gain: 0.36, refDistance: 14.0, maxDistance: 96, rolloffFactor: 1.0, reverbSend: 0.84, pitchScale: 1.02 },
        { id: 's4-abyss-bed', kind: 'abyss-resonance', x: 0.0, y: -10.0, z: 0.0, gain: 0.48, refDistance: 14.0, maxDistance: 120, rolloffFactor: 0.95, reverbSend: 0.72, pitchScale: 0.94 }
      ];

    case 4:
      return [
        { id: 's5-colonnade-1', kind: 'cathedral-stillness', x: 0.0, y: 24.0, z: -24.0, gain: 0.46, refDistance: 18.0, maxDistance: 140, rolloffFactor: 0.95, reverbSend: 0.92, pitchScale: 0.96 },
        { id: 's5-colonnade-2', kind: 'cathedral-stillness', x: 0.0, y: 24.0, z: -84.0, gain: 0.46, refDistance: 18.0, maxDistance: 140, rolloffFactor: 0.95, reverbSend: 0.92, pitchScale: 1.04 },
        { id: 's5-lap-col-w', kind: 'water-lap', x: -24.0, y: 0.2, z: -48.0, gain: 0.44, refDistance: 10.0, maxDistance: 85, rolloffFactor: 1.15, reverbSend: 0.82, orbitRadius: 8.0, orbitSpeed: 0.09, orbitPhase: 0.5 },
        { id: 's5-lap-col-e', kind: 'water-lap', x: 24.0, y: 0.2, z: -72.0, gain: 0.44, refDistance: 10.0, maxDistance: 85, rolloffFactor: 1.15, reverbSend: 0.82, orbitRadius: 8.0, orbitSpeed: -0.08, orbitPhase: 2.6 },
        { id: 's5-amp-surge-w', kind: 'wave-surge', x: -34.0, y: 0.3, z: -176.0, gain: 0.62, refDistance: 14.0, maxDistance: 125, rolloffFactor: 1.0, reverbSend: 0.88, orbitRadius: 10.0, orbitSpeed: 0.10, orbitPhase: 0.0 },
        { id: 's5-amp-surge-e', kind: 'wave-surge', x: 34.0, y: 0.3, z: -176.0, gain: 0.62, refDistance: 14.0, maxDistance: 125, rolloffFactor: 1.0, reverbSend: 0.88, orbitRadius: 10.0, orbitSpeed: -0.10, orbitPhase: 3.1 },
        { id: 's5-casc-w', kind: 'waterfall-curtain', x: -48.0, y: 6.5, z: -176.0, gain: 0.54, refDistance: 10.0, maxDistance: 85, rolloffFactor: 1.1, reverbSend: 0.86, pitchScale: 0.98 },
        { id: 's5-casc-e', kind: 'waterfall-curtain', x: 48.0, y: 6.5, z: -176.0, gain: 0.54, refDistance: 10.0, maxDistance: 85, rolloffFactor: 1.1, reverbSend: 0.86, pitchScale: 1.04 },
        { id: 's5-rotunda-pit', kind: 'abyss-resonance', x: 0.0, y: -18.0, z: -176.0, gain: 0.56, refDistance: 16.0, maxDistance: 110, rolloffFactor: 0.95, reverbSend: 0.82, pitchScale: 0.86 },
        { id: 's5-zenith-air', kind: 'zenith-air', x: 0.0, y: 36.0, z: -302.0, gain: 0.46, refDistance: 14.0, maxDistance: 85, rolloffFactor: 1.05, reverbSend: 0.84, pitchScale: 1.02 }
      ];

    case 5:
      return [
        { id: 's6-lap-entry', kind: 'water-lap', x: 0.0, y: 0.1, z: 30.0, gain: 0.42, refDistance: 5.5, maxDistance: 48, rolloffFactor: 1.2, reverbSend: 0.66, orbitRadius: 3.5, orbitSpeed: 0.12, orbitPhase: 0.0 },
        { id: 's6-lap-cloister', kind: 'water-lap', x: 0.0, y: 0.1, z: -24.0, gain: 0.46, refDistance: 7.0, maxDistance: 62, rolloffFactor: 1.15, reverbSend: 0.72, orbitRadius: 5.0, orbitSpeed: -0.10, orbitPhase: 1.4 },
        { id: 's6-lap-w', kind: 'water-lap', x: -42.0, y: 0.1, z: 6.0, gain: 0.40, refDistance: 6.0, maxDistance: 54, rolloffFactor: 1.2, reverbSend: 0.65, orbitRadius: 4.0, orbitSpeed: 0.13, orbitPhase: 2.8 },
        { id: 's6-lap-e', kind: 'water-lap', x: 42.0, y: 0.1, z: 6.0, gain: 0.40, refDistance: 6.0, maxDistance: 54, rolloffFactor: 1.2, reverbSend: 0.65, orbitRadius: 4.0, orbitSpeed: -0.13, orbitPhase: 4.1 },
        { id: 's6-helix-still', kind: 'cathedral-stillness', x: 0.0, y: 12.0, z: -60.0, gain: 0.36, refDistance: 12.0, maxDistance: 88, rolloffFactor: 1.05, reverbSend: 0.82, pitchScale: 1.08 },
        { id: 's6-helix-lap', kind: 'water-lap', x: 0.0, y: 0.1, z: -60.0, gain: 0.46, refDistance: 8.0, maxDistance: 68, rolloffFactor: 1.15, reverbSend: 0.78, orbitRadius: 6.0, orbitSpeed: 0.11, orbitPhase: 0.7 },
        { id: 's6-crown-air', kind: 'zenith-air', x: 0.0, y: 16.0, z: -88.0, gain: 0.30, refDistance: 8.0, maxDistance: 52, rolloffFactor: 1.2, reverbSend: 0.70, pitchScale: 1.12 }
      ];

    case 6:
      return [
        { id: 's7-lap-entry', kind: 'water-lap', x: 0.0, y: 0.1, z: 32.0, gain: 0.40, refDistance: 5.5, maxDistance: 52, rolloffFactor: 1.2, reverbSend: 0.64, orbitRadius: 3.5, orbitSpeed: 0.11, orbitPhase: 0.0 },
        { id: 's7-west-sun', kind: 'cathedral-stillness', x: -54.0, y: 8.0, z: 2.0, gain: 0.32, refDistance: 10.0, maxDistance: 70, rolloffFactor: 1.1, reverbSend: 0.74, pitchScale: 1.06 },
        { id: 's7-west-lap', kind: 'water-lap', x: -54.0, y: 0.1, z: 2.0, gain: 0.44, refDistance: 7.0, maxDistance: 58, rolloffFactor: 1.15, reverbSend: 0.68, orbitRadius: 5.0, orbitSpeed: -0.12, orbitPhase: 1.5 },
        { id: 's7-rot-still', kind: 'cathedral-stillness', x: 0.0, y: 10.0, z: -24.0, gain: 0.38, refDistance: 12.0, maxDistance: 84, rolloffFactor: 1.05, reverbSend: 0.82, pitchScale: 1.02 },
        { id: 's7-rot-lap', kind: 'water-lap', x: 0.0, y: 0.1, z: -24.0, gain: 0.46, refDistance: 8.0, maxDistance: 64, rolloffFactor: 1.15, reverbSend: 0.76, orbitRadius: 6.0, orbitSpeed: 0.10, orbitPhase: 3.0 },
        { id: 's7-east-lap', kind: 'water-lap', x: 56.0, y: 0.1, z: -4.0, gain: 0.42, refDistance: 7.5, maxDistance: 62, rolloffFactor: 1.15, reverbSend: 0.70, orbitRadius: 4.5, orbitSpeed: -0.11, orbitPhase: 4.4 },
        { id: 's7-north-air', kind: 'zenith-air', x: 0.0, y: 5.0, z: -96.0, gain: 0.28, refDistance: 8.0, maxDistance: 52, rolloffFactor: 1.2, reverbSend: 0.68, pitchScale: 1.10 }
      ];

    case 7:
      return [
        { id: 's8-prim-lap', kind: 'water-lap', x: 0.0, y: 0.1, z: 24.0, gain: 0.42, refDistance: 6.5, maxDistance: 56, rolloffFactor: 1.2, reverbSend: 0.72, orbitRadius: 4.0, orbitSpeed: 0.11, orbitPhase: 0.0 },
        { id: 's8-west-lap', kind: 'water-lap', x: -46.0, y: 0.1, z: 22.0, gain: 0.42, refDistance: 7.5, maxDistance: 64, rolloffFactor: 1.15, reverbSend: 0.74, orbitRadius: 5.0, orbitSpeed: -0.10, orbitPhase: 1.6 },
        { id: 's8-east-lap', kind: 'water-lap', x: 46.0, y: 0.1, z: 22.0, gain: 0.42, refDistance: 7.5, maxDistance: 64, rolloffFactor: 1.15, reverbSend: 0.74, orbitRadius: 5.0, orbitSpeed: 0.12, orbitPhase: 3.2 },
        { id: 's8-prism-still', kind: 'cathedral-stillness', x: 0.0, y: 15.0, z: -72.0, gain: 0.44, refDistance: 14.0, maxDistance: 98, rolloffFactor: 1.0, reverbSend: 0.88, pitchScale: 1.04 },
        { id: 's8-prism-lap', kind: 'water-lap', x: 0.0, y: 0.1, z: -72.0, gain: 0.46, refDistance: 9.0, maxDistance: 76, rolloffFactor: 1.1, reverbSend: 0.80, orbitRadius: 7.0, orbitSpeed: -0.09, orbitPhase: 0.9 },
        { id: 's8-apex-air', kind: 'zenith-air', x: 0.0, y: 9.0, z: -120.0, gain: 0.34, refDistance: 10.0, maxDistance: 60, rolloffFactor: 1.15, reverbSend: 0.76, pitchScale: 1.08 }
      ];

    case 8:
      return [
        { id: 's9-plaza-lap-s', kind: 'water-lap', x: 0.0, y: 0.1, z: 36.0, gain: 0.44, refDistance: 8.0, maxDistance: 72, rolloffFactor: 1.15, reverbSend: 0.74, orbitRadius: 6.0, orbitSpeed: 0.10, orbitPhase: 0.0 },
        { id: 's9-plaza-lap-w', kind: 'water-lap', x: -38.0, y: 0.1, z: 0.0, gain: 0.44, refDistance: 8.0, maxDistance: 72, rolloffFactor: 1.15, reverbSend: 0.74, orbitRadius: 6.0, orbitSpeed: -0.11, orbitPhase: 1.8 },
        { id: 's9-plaza-lap-e', kind: 'water-lap', x: 38.0, y: 0.1, z: 0.0, gain: 0.44, refDistance: 8.0, maxDistance: 72, rolloffFactor: 1.15, reverbSend: 0.74, orbitRadius: 6.0, orbitSpeed: 0.11, orbitPhase: 3.6 },
        { id: 's9-atrium-still', kind: 'cathedral-stillness', x: 0.0, y: 16.0, z: 0.0, gain: 0.42, refDistance: 15.0, maxDistance: 108, rolloffFactor: 1.0, reverbSend: 0.86, pitchScale: 1.02 },
        { id: 's9-sky-air', kind: 'zenith-air', x: 0.0, y: 18.0, z: -64.0, gain: 0.36, refDistance: 12.0, maxDistance: 76, rolloffFactor: 1.1, reverbSend: 0.80, pitchScale: 1.06 }
      ];

    case 9:
    default:
      return [
        { id: 's10-gorge-wind', kind: 'wind-draft', x: 0.0, y: 24.0, z: 54.0, gain: 0.46, refDistance: 14.0, maxDistance: 115, rolloffFactor: 1.0, reverbSend: 0.84, pitchScale: 0.88 },
        { id: 's10-surge-w', kind: 'wave-surge', x: -46.0, y: 0.4, z: -56.0, gain: 0.68, refDistance: 16.0, maxDistance: 165, rolloffFactor: 0.95, reverbSend: 0.92, orbitRadius: 12.0, orbitSpeed: 0.09, orbitPhase: 0.0 },
        { id: 's10-surge-e', kind: 'wave-surge', x: 46.0, y: 0.4, z: -56.0, gain: 0.68, refDistance: 16.0, maxDistance: 165, rolloffFactor: 0.95, reverbSend: 0.92, orbitRadius: 12.0, orbitSpeed: -0.09, orbitPhase: 3.1 },
        { id: 's10-mono-casc-s', kind: 'waterfall-curtain', x: 0.0, y: 14.0, z: -37.0, gain: 0.62, refDistance: 12.0, maxDistance: 105, rolloffFactor: 1.05, reverbSend: 0.90, pitchScale: 0.94 },
        { id: 's10-mono-casc-n', kind: 'waterfall-curtain', x: 0.0, y: 14.0, z: -75.0, gain: 0.62, refDistance: 12.0, maxDistance: 105, rolloffFactor: 1.05, reverbSend: 0.90, pitchScale: 1.02 },
        { id: 's10-abyss-deep', kind: 'abyss-resonance', x: 0.0, y: -22.0, z: -56.0, gain: 0.72, refDistance: 22.0, maxDistance: 185, rolloffFactor: 0.85, reverbSend: 0.82, pitchScale: 0.82 },
        { id: 's10-chasm-updraft', kind: 'wind-draft', x: 0.0, y: 68.0, z: -56.0, gain: 0.48, refDistance: 22.0, maxDistance: 150, rolloffFactor: 0.95, reverbSend: 0.88, orbitRadius: 20.0, orbitSpeed: 0.07, orbitPhase: 1.2, pitchScale: 0.84 },
        { id: 's10-crown-still', kind: 'cathedral-stillness', x: 0.0, y: 38.0, z: -56.0, gain: 0.50, refDistance: 16.0, maxDistance: 120, rolloffFactor: 0.95, reverbSend: 0.92, pitchScale: 0.96 },
        { id: 's10-zenith-vault', kind: 'zenith-air', x: 0.0, y: 40.0, z: -150.0, gain: 0.56, refDistance: 14.0, maxDistance: 95, rolloffFactor: 1.0, reverbSend: 0.88, pitchScale: 1.04 }
      ];
  }
}
