import { ProgressLog } from '../types/system.types';
import { KEYS, readJSON, writeJSON } from './index';

export function getAllLogs(): Record<string, ProgressLog[]> {
  return readJSON<Record<string, ProgressLog[]>>(KEYS.LOGS, {});
}

export function getLogsBySystemId(systemId: string): ProgressLog[] {
  return getAllLogs()[systemId] ?? [];
}

export function addLog(log: ProgressLog): void {
  const all = getAllLogs();
  if (!all[log.systemId]) all[log.systemId] = [];
  all[log.systemId].unshift(log); // newest first
  writeJSON(KEYS.LOGS, all);
}

export function removeLog(logId: string, systemId: string): void {
  const all = getAllLogs();
  if (all[systemId]) {
    all[systemId] = all[systemId].filter((l) => l.id !== logId);
  }
  writeJSON(KEYS.LOGS, all);
}

export function deleteAllLogsForSystem(systemId: string): void {
  const all = getAllLogs();
  delete all[systemId];
  writeJSON(KEYS.LOGS, all);
}
