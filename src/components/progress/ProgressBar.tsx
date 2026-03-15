import React, { CSSProperties } from 'react';
import { useTheme } from '../../context/ThemeContext';

interface ProgressBarProps { progress: number; color?: string; height?: number; style?: CSSProperties; }

export default function ProgressBar({ progress, color, height = 6, style }: ProgressBarProps) {
  const { theme } = useTheme();
  const barColor = color ?? theme.colors.accent;
  const pct = Math.round(Math.min(Math.max(progress, 0), 1) * 100);
  return (
    <div style={{ height, background: theme.colors.border, borderRadius: height/2, overflow:'hidden', width:'100%', ...style }}>
      <div style={{ height, width: `${pct}%`, background: barColor, borderRadius: height/2, transition: 'width 0.6s cubic-bezier(0.4,0,0.2,1)' }} />
    </div>
  );
}
