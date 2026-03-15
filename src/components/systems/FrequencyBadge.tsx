import React from 'react';
import { Frequency } from '../../types/system.types';
import { FREQUENCY_LABELS } from '../../constants/pillars';
import { useTheme } from '../../context/ThemeContext';

export default function FrequencyBadge({ frequency }: { frequency: Frequency }) {
  const { theme } = useTheme();
  const colorMap = { daily: theme.colors.accent, weekly: theme.colors.pillarCareer, custom: theme.colors.warning };
  const bgMap = { daily: theme.colors.accentMuted, weekly:'rgba(123,97,255,0.15)', custom:'rgba(255,184,0,0.15)' };
  const c = colorMap[frequency];
  return (
    <span style={{ background: bgMap[frequency], color: c, padding:'2px 8px', borderRadius:999, ...theme.typography.caption, fontWeight:600, textTransform:'uppercase', letterSpacing:'0.05em' }}>
      {FREQUENCY_LABELS[frequency]}
    </span>
  );
}
