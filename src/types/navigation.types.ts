// Web navigation uses React Router — these types define URL param shapes
import type { Pillar } from './system.types';

export interface CreateEditParams {
  systemId?: string;
  pillarPreset?: Pillar;
}
