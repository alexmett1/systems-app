# Life OS — Personal Life Operating System

A beautifully designed React Native (Expo) app for tracking progress across Career, Health, and Daily Goals. Features a neon dark-mode design, SQLite persistence, and local push notifications.

## Tech Stack

- **Expo SDK 52** (React Native)
- **expo-sqlite** — local SQLite database
- **expo-notifications** — push notifications
- **expo-blur** — glassmorphism card effects
- **React Navigation** — stack + bottom tabs
- **Reanimated 3** — smooth animations
- **react-native-chart-kit** — progress charts
- **date-fns v4** — date utilities

---

## Quick Start (Running on Your Phone)

### Prerequisites

1. Install Node.js (v18+): https://nodejs.org
2. Install Expo CLI globally:
   ```bash
   npm install -g expo-cli
   ```
3. Install the **Expo Go** app on your phone (App Store / Play Store)

### Setup

```bash
# Navigate to the project
cd systems-app

# Install dependencies
npx expo install

# Start the dev server
npx expo start
```

4. Scan the QR code with your phone camera (iOS) or the Expo Go app (Android)

### Running via Tunnel (if on different networks)

```bash
npx expo start --tunnel
```

This uses ngrok to create a public tunnel — useful when your phone and computer are on different networks.

### Building for Production (native install)

For a proper native install that works without Expo Go:

```bash
# iOS (requires Mac + Xcode)
npx expo run:ios

# Android
npx expo run:android

# Or use EAS Build (cloud build service)
npx expo install eas-cli
eas build --platform ios
```

---

## Project Structure

```
src/
├── types/         — TypeScript interfaces
├── constants/     — Theme tokens, pillar metadata
├── database/      — SQLite schema, CRUD functions, seed data
├── context/       — ThemeContext, SystemsContext (app state)
├── utils/         — Streak calculation, date helpers, notifications
├── components/    — Reusable UI components
│   ├── common/    — GlassCard, NeonText, ProgressRing, etc.
│   ├── progress/  — Charts and progress visualizations
│   ├── systems/   — SystemCard, PillarTabBar
│   └── dashboard/ — StreakBanner, TodayFocusCard
├── screens/       — Full screen components
│   ├── Dashboard/
│   ├── Systems/
│   ├── CreateEditSystem/
│   ├── SystemDetail/
│   └── Settings/
└── navigation/    — React Navigation setup
```

---

## Features

### Dashboard
- Overview of all active systems with streak counters
- Pillar completion rings (Career, Health, Daily Goals)
- "Today's Focus" showing top 3 priority items
- Pull-to-refresh

### Systems Builder
- Create systems with name, description, pillar, frequency, and target metric
- Frequency: Daily, Weekly, or Custom days of week
- Per-system notification reminder times

### Progress Tracking
- Log progress with optional notes from any system detail screen
- 7-day and 30-day bar charts
- Full log history with delete support
- Streak calculation (respects daily/weekly/custom frequency)

### Notifications
- Immediate popup notification on every progress log
- Shows current streak, % toward weekly goal, and encouragement
- Daily reminder notifications per system
- Toggle in Settings

### Theme
- Dark mode (default): deep dark background with neon blue accents
- Light mode: clean white with neon blue accents
- Toggle in Settings → persisted to SQLite

---

## Notification Setup Note

Push notifications **require a physical device** — they do not work in the iOS Simulator or Android Emulator. They work in Expo Go on a real device.

On iOS, you'll be prompted for notification permission on first use. On Android 13+, the app requests `POST_NOTIFICATIONS` permission automatically.

---

## First Launch

On first launch, the app seeds your database with 3 example systems and realistic past logs so every screen looks populated immediately:

- **💼 Career**: Deep Work Sessions (daily, 120 min target)
- **💪 Health**: Morning Workout (daily, 30 min target)
- **⭐ Daily Goals**: Evening Reading (daily, 30 pages target)

You can edit, archive, or delete these at any time.

---

## Data Storage

All data is stored locally on your device in a SQLite database (`lifeos.db`). No cloud sync, no accounts — your data stays on your phone.

Database location (managed by Expo): `{DocumentDirectory}/SQLite/lifeos.db`
