import { v4 as uuidv4 } from 'uuid';
import { format, subDays } from 'date-fns';
import { System, ProgressLog } from '../types/system.types';
import { saveSystems } from './systems.storage';
import { writeJSON } from './index';
import { KEYS } from './index';
import { patchSettings } from './settings.storage';

function isoDate(daysAgo = 0) {
  return format(subDays(new Date(), daysAgo), 'yyyy-MM-dd');
}

function isoDateTime(daysAgo = 0, hour = 9) {
  const d = subDays(new Date(), daysAgo);
  d.setHours(hour, Math.floor(Math.random() * 60), 0, 0);
  return d.toISOString();
}

export function seedStorage(): void {
  const now = new Date().toISOString();

  const systems: System[] = [
    {
      id: uuidv4(),
      pillar: 'career',
      name: 'Deep Work Sessions',
      description: 'Focused, distraction-free work on high-value projects',
      frequency: 'daily',
      targetValue: 120,
      targetUnit: 'min',
      notificationTime: '09:00',
      startDate: isoDate(30),
      isArchived: false,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: uuidv4(),
      pillar: 'health',
      name: 'Morning Workout',
      description: 'Strength training or cardio to start the day strong',
      frequency: 'daily',
      targetValue: 30,
      targetUnit: 'min',
      notificationTime: '07:00',
      startDate: isoDate(25),
      isArchived: false,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: uuidv4(),
      pillar: 'daily_goals',
      name: 'Evening Reading',
      description: 'Read books that expand knowledge and perspective',
      frequency: 'daily',
      targetValue: 30,
      targetUnit: 'pages',
      notificationTime: '20:00',
      startDate: isoDate(20),
      isArchived: false,
      createdAt: now,
      updatedAt: now,
    },
  ];

  saveSystems(systems);

  const careerDays   = [0, 1, 2, 3, 5, 6, 7, 9, 10, 11, 13];
  const healthDays   = [0, 1, 2, 4, 5, 6, 8, 9, 10, 12];
  const readingDays  = [0, 1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13];

  const careerNotes  = ['Crushed a feature spec', 'Code review marathon', 'Architecture planning', 'Shipped a PR', undefined, 'Deep research session', undefined];
  const healthNotes  = ['Felt great today!', 'Heavy leg day', undefined, 'Morning run 5k', undefined, 'HIIT circuit', undefined];
  const readingNotes = ['Atomic Habits ch. 4-6', undefined, 'Finished chapter 12', 'So many good insights', undefined, undefined, 'Slow but steady'];

  const sets = [
    { system: systems[0], days: careerDays,  notes: careerNotes,  range: [90, 150] as [number, number] },
    { system: systems[1], days: healthDays,  notes: healthNotes,  range: [25, 60]  as [number, number] },
    { system: systems[2], days: readingDays, notes: readingNotes, range: [20, 45]  as [number, number] },
  ];

  const logsMap: Record<string, ProgressLog[]> = {};

  for (const { system, days, notes, range } of sets) {
    const logs: ProgressLog[] = days.map((daysAgo, i) => ({
      id: uuidv4(),
      systemId: system.id,
      value: Math.floor(range[0] + Math.random() * (range[1] - range[0])),
      note: notes[i % notes.length],
      loggedAt: isoDateTime(daysAgo, 9 + Math.floor(Math.random() * 4)),
    }));
    logsMap[system.id] = logs;
  }

  writeJSON(KEYS.LOGS, logsMap);
  patchSettings({ isSeeded: true });
}
