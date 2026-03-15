import { System } from '../types/system.types';
import { KEYS, readJSON, writeJSON } from './index';

export function getSystems(): System[] {
  return readJSON<System[]>(KEYS.SYSTEMS, []);
}

export function saveSystems(systems: System[]): void {
  writeJSON(KEYS.SYSTEMS, systems);
}

export function upsertSystem(system: System): void {
  const all = getSystems();
  const idx = all.findIndex((s) => s.id === system.id);
  if (idx >= 0) all[idx] = system;
  else all.push(system);
  saveSystems(all);
}

export function deleteSystemById(id: string): void {
  saveSystems(getSystems().filter((s) => s.id !== id));
}
