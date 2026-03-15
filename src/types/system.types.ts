// Core domain types for the Life OS app

export type Pillar = 'career' | 'health' | 'daily_goals';

export type Frequency = 'daily' | 'weekly' | 'custom';

export interface System {
  id: string;
  pillar: Pillar;
  name: string;
  description: string;
  frequency: Frequency;
  /** Day-of-week indices (0=Sun…6=Sat) — only used when frequency === 'custom' */
  customDays?: number[];
  targetValue: number;
  targetUnit: string;        // e.g. "min", "pages", "reps", "sessions"
  notificationTime?: string; // "HH:mm" 24h, or undefined for no reminder
  startDate: string;         // ISO date "YYYY-MM-DD"
  isArchived: boolean;
  createdAt: string;         // ISO datetime
  updatedAt: string;         // ISO datetime
}

export interface ProgressLog {
  id: string;
  systemId: string;
  value: number;
  note?: string;
  loggedAt: string;          // ISO datetime
}

/** System enriched with computed stats — used in UI */
export interface SystemWithStats extends System {
  currentStreak: number;
  longestStreak: number;
  completionRate7d: number;  // 0.0–1.0 based on last 7 scheduled days
  completionRate30d: number;
  totalLogs: number;
  lastLoggedAt: string | null;
  todayComplete: boolean;
}

export interface AppSettings {
  themeMode: 'dark' | 'light';
  globalNotificationsEnabled: boolean;
  defaultReminderTime: string;       // "HH:mm"
  isSeeded: boolean;                 // true after first-launch seed
  schemaVersion: number;
}
