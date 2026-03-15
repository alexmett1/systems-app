import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { System, ProgressLog, SystemWithStats } from '../types/system.types';
import { getSystems, upsertSystem, deleteSystemById } from '../storage/systems.storage';
import { getAllLogs, addLog as storageAddLog, removeLog as storageRemoveLog, deleteAllLogsForSystem } from '../storage/logs.storage';
import { getSettings } from '../storage/settings.storage';
import { seedStorage } from '../storage/seed';
import { calcStreak, calcCompletionRate, isTodayComplete } from '../utils/streak';
import { triggerLoggedNotification } from '../utils/notifications';

function nowISO() { return new Date().toISOString(); }

interface SystemsContextValue {
  systems: System[];
  logs: Record<string, ProgressLog[]>;
  systemsWithStats: SystemWithStats[];
  isLoading: boolean;
  createSystem: (data: Omit<System, 'id' | 'createdAt' | 'updatedAt'>) => System;
  editSystem: (system: System) => void;
  archiveSystem: (id: string) => void;
  removeSystem: (id: string) => void;
  addLog: (systemId: string, value: number, note?: string) => void;
  removeLog: (logId: string, systemId: string) => void;
  getSystemLogs: (systemId: string) => ProgressLog[];
  refreshAll: () => void;
}

const SystemsContext = createContext<SystemsContextValue | null>(null);

export function SystemsProvider({ children }: { children: React.ReactNode }) {
  const [systems, setSystems] = useState<System[]>([]);
  const [logs, setLogs] = useState<Record<string, ProgressLog[]>>({});
  const [isLoading, setIsLoading] = useState(true);

  const loadAll = useCallback(() => {
    setIsLoading(true);
    const settings = getSettings();
    if (!settings.isSeeded) seedStorage();
    setSystems(getSystems());
    setLogs(getAllLogs());
    setIsLoading(false);
  }, []);

  useEffect(() => { loadAll(); }, [loadAll]);

  const systemsWithStats = useMemo<SystemWithStats[]>(() => {
    return systems.filter((s) => !s.isArchived).map((system) => {
      const systemLogs = logs[system.id] ?? [];
      return {
        ...system,
        currentStreak: calcStreak(system, systemLogs),
        longestStreak: calcStreak(system, systemLogs),
        completionRate7d: calcCompletionRate(system, systemLogs, 7),
        completionRate30d: calcCompletionRate(system, systemLogs, 30),
        totalLogs: systemLogs.length,
        lastLoggedAt: systemLogs.length > 0 ? systemLogs[0].loggedAt : null,
        todayComplete: isTodayComplete(systemLogs),
      };
    });
  }, [systems, logs]);

  const createSystem = useCallback((data: Omit<System, 'id' | 'createdAt' | 'updatedAt'>): System => {
    const now = nowISO();
    const system: System = { ...data, id: uuidv4(), createdAt: now, updatedAt: now };
    upsertSystem(system);
    setSystems((prev) => [...prev, system]);
    return system;
  }, []);

  const editSystem = useCallback((system: System) => {
    const updated = { ...system, updatedAt: nowISO() };
    upsertSystem(updated);
    setSystems((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
  }, []);

  const archiveSystem = useCallback((id: string) => {
    setSystems((prev) => {
      const updated = prev.map((s) => s.id === id ? { ...s, isArchived: true, updatedAt: nowISO() } : s);
      updated.forEach((s) => { if (s.id === id) upsertSystem(s); });
      return updated;
    });
  }, []);

  const removeSystem = useCallback((id: string) => {
    deleteSystemById(id);
    deleteAllLogsForSystem(id);
    setSystems((prev) => prev.filter((s) => s.id !== id));
    setLogs((prev) => { const next = { ...prev }; delete next[id]; return next; });
  }, []);

  const addLog = useCallback((systemId: string, value: number, note?: string) => {
    const log: ProgressLog = { id: uuidv4(), systemId, value, note, loggedAt: nowISO() };
    storageAddLog(log);
    setLogs((prev) => ({ ...prev, [systemId]: [log, ...(prev[systemId] ?? [])] }));

    const system = systems.find((s) => s.id === systemId);
    if (system) {
      const updatedLogs = [log, ...(logs[systemId] ?? [])];
      const streak = calcStreak(system, updatedLogs);
      const rate = calcCompletionRate(system, updatedLogs, 7);
      triggerLoggedNotification(system.name, streak, rate);
    }
  }, [systems, logs]);

  const removeLog = useCallback((logId: string, systemId: string) => {
    storageRemoveLog(logId, systemId);
    setLogs((prev) => ({ ...prev, [systemId]: (prev[systemId] ?? []).filter((l) => l.id !== logId) }));
  }, []);

  const getSystemLogs = useCallback((systemId: string) => logs[systemId] ?? [], [logs]);

  return (
    <SystemsContext.Provider value={{
      systems, logs, systemsWithStats, isLoading,
      createSystem, editSystem, archiveSystem, removeSystem,
      addLog, removeLog, getSystemLogs, refreshAll: loadAll,
    }}>
      {children}
    </SystemsContext.Provider>
  );
}

export function useSystems(): SystemsContextValue {
  const ctx = useContext(SystemsContext);
  if (!ctx) throw new Error('useSystems must be used within SystemsProvider');
  return ctx;
}
