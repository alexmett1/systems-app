import { getSettings } from '../storage/settings.storage';

const ENCOURAGEMENTS = [
  "You're on fire! 🔥",
  'Keep the momentum going! 💪',
  'Consistency is your superpower! ⚡',
  'Another step toward mastery! 🎯',
  'Progress over perfection! 🚀',
  "You showed up. That's everything. ✨",
  'Small wins compound into big results! 📈',
];

function randomEncouragement() {
  return ENCOURAGEMENTS[Math.floor(Math.random() * ENCOURAGEMENTS.length)];
}

export async function requestNotificationPermissions(): Promise<boolean> {
  if (!('Notification' in window)) return false;
  if (Notification.permission === 'granted') return true;
  if (Notification.permission === 'denied') return false;
  const result = await Notification.requestPermission();
  return result === 'granted';
}

export async function triggerLoggedNotification(
  systemName: string,
  currentStreak: number,
  completionPct: number
): Promise<void> {
  const settings = getSettings();
  if (!settings.globalNotificationsEnabled) return;
  const granted = await requestNotificationPermissions();
  if (!granted) return;

  const pct = Math.round(completionPct * 100);
  const streakStr = currentStreak > 0 ? currentStreak + ' day streak 🔥' : 'First log!';

  new Notification('✅ ' + systemName + ' logged!', {
    body: streakStr + ' — ' + pct + '% toward your weekly goal. ' + randomEncouragement(),
    icon: '/favicon.ico',
  });
}
