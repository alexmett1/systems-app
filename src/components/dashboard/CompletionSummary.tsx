import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { PILLARS } from '../../constants/pillars';
import { SystemWithStats } from '../../types/system.types';
import ProgressRing from '../progress/ProgressRing';

export default function CompletionSummary({ systemsWithStats }: { systemsWithStats: SystemWithStats[] }) {
  const { theme } = useTheme();
  return (
    <div style={{ display:'flex', justifyContent:'space-around', marginBottom:16 }}>
      {PILLARS.map((pillar) => {
        const ps = systemsWithStats.filter((s) => s.pillar === pillar.id);
        const done = ps.filter((s) => s.todayComplete).length;
        const total = ps.length;
        const color = theme.colors[pillar.colorKey];
        return (
          <div key={pillar.id} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:4 }}>
            <ProgressRing progress={total > 0 ? done/total : 0} size={64} strokeWidth={5} color={color} label={`${done}/${total}`} />
            <span style={{ fontSize:14 }}>{pillar.emoji}</span>
            <span style={{ color: theme.colors.textSecondary, ...theme.typography.caption, textTransform:'uppercase', letterSpacing:'0.05em' }}>{pillar.label}</span>
          </div>
        );
      })}
    </div>
  );
}
