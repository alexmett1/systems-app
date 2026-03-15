import { AppSettings } from '../types/system.types';
import { KEYS, readJSON, writeJSON } from './index';

const DEFAULTS: AppSettings = {
  themeMode: 'dark',
  globalNotificationsEnabled: true,
  defaultReminderTime: '08:00',
  isSeeded: false,
  schemaVersion: 1,
};

export function getSettings(): AppSettings {
  return { ...DEFAULTS, ...readJSON<Partial<AppSettings>>(KEYS.SETTINGS, {}) };
}

export function patchSettings(patch: Partial<AppSettings>): AppSettings {
  const updated = { ...getSettings(), ...patch };
  writeJSON(KEYS.SETTINGS, updated);
  return updated;
}
