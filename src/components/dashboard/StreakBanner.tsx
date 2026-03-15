import React, { useEffect, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';

interface StreakBannerProps { bestStreak: number; activeSystems: number; completedToday: number; }

export default function StreakBanner({ bestStreak, activeSystems, completedToday }: StreakBannerProps) {
  const { theme } = useTheme();
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const t = setInterval(() => setScale((s) => s === 1 ? 1.15 : 1), 900);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{ background: theme.colors.accentMuted, border:`1px solid ${theme.colors.borderGlow}`, borderRadius:theme.borderRadius.xl, padding:20, display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:16 }}>
      <div>
        <div style={{ color: theme.colors.accent, ...theme.typography.displayLg, lineHeight:1 }} className="neon">{bestStreak}</div>
        <div style={{ color: theme.colors.textSecondary, ...theme.typography.bodySm }}>best streak</div>
      </div>
      <span style={{ fontSize:40, display:'inline-block', transform:`scale(${scale})`, transition:'transform 0.4s ease' }}>🔥</span>
      <div style={{ textAlign:'right' }}>
        <div style={{ color: theme.colors.text, ...theme.typography.headingLg }}>{completedToday}/{activeSystems}</div>
        <div style={{ color: theme.colors.textSecondary, ...theme.typography.caption }}>done today</div>
      </div>
    </div>
  );
}
