import React from 'react';
import { Pillar } from '../../types/system.types';
import { PILLARS } from '../../constants/pillars';
import { useTheme } from '../../context/ThemeContext';

interface PillarTabBarProps {
  activePillar: Pillar;
  onSelect: (p: Pillar) => void;
  counts?: Record<Pillar, number>;
}

export default function PillarTabBar({ activePillar, onSelect, counts }: PillarTabBarProps) {
  const { theme } = useTheme();
  return (
    <div style={{ display:'flex', borderBottom:`1px solid ${theme.colors.border}`, padding:'0 16px' }}>
      {PILLARS.map((pillar) => {
        const active = activePillar === pillar.id;
        const color = theme.colors[pillar.colorKey];
        const count = counts?.[pillar.id] ?? 0;
        return (
          <button key={pillar.id} onClick={() => onSelect(pillar.id)}
            style={{ display:'flex', alignItems:'center', gap:6, padding:'12px 16px', border:'none', background:'none', cursor:'pointer', position:'relative',
              color: active ? color : theme.colors.textSecondary, fontWeight: active ? 600 : 400, ...theme.typography.bodySm,
              borderBottom: active ? `2px solid ${color}` : '2px solid transparent', marginBottom:'-1px', transition:'color 0.2s' }}>
            <span style={{ fontSize:16 }}>{pillar.emoji}</span>
            {pillar.label}
            {count > 0 && (
              <span style={{ background: active ? color : theme.colors.surfaceAlt, color: active ? theme.colors.background : theme.colors.textSecondary,
                borderRadius:999, padding:'1px 6px', fontSize:11, fontWeight:600 }}>{count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
