import { Pillar } from '../types/system.types';

export interface PillarMeta {
  id: Pillar;
  label: string;
  emoji: string;
  colorKey: 'pillarCareer' | 'pillarHealth' | 'pillarGoals';
  description: string;
}

export const PILLARS: PillarMeta[] = [
  {
    id: 'career',
    label: 'Career',
    emoji: '💼',
    colorKey: 'pillarCareer',
    description: 'Work, skills, and professional growth',
  },
  {
    id: 'health',
    label: 'Health',
    emoji: '💪',
    colorKey: 'pillarHealth',
    description: 'Physical fitness, sleep, and wellbeing',
  },
  {
    id: 'daily_goals',
    label: 'Daily Goals',
    emoji: '⭐',
    colorKey: 'pillarGoals',
    description: 'Habits, learning, and personal development',
  },
];

export const PILLAR_MAP = Object.fromEntries(PILLARS.map((p) => [p.id, p])) as Record<Pillar, PillarMeta>;

export const FREQUENCY_LABELS: Record<string, string> = {
  daily: 'Daily',
  weekly: 'Weekly',
  custom: 'Custom',
};

export const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
