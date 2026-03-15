import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SystemWithStats } from '../../types/system.types';
import { useTheme } from '../../context/ThemeContext';
import { PILLAR_MAP } from '../../constants/pillars';
import GlassCard from '../common/GlassCard';
import ProgressBar from '../progress/ProgressBar';

export default function TodayFocusCard({ systems }: { systems: SystemWithStats[] }) {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const focused = [...systems].sort((a,b) => (a.todayComplete?1:-1)).slice(0,3);
  if (!focused.length) return null;
  return (
    <GlassCard style={{ marginBottom:16 }}>
      <div style={{ color: theme.colors.text, ...theme.typography.headingSm, marginBottom:12 }}>⭐ Today's Focus</div>
      {focused.map((s) => {
        const pillar = PILLAR_MAP[s.pillar];
        const color = theme.colors[pillar.colorKey];
        return (
          <div key={s.id} onClick={() => navigate(`/system/${s.id}`)} style={{ marginBottom:12, cursor:'pointer' }}>
            <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6 }}>
              <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                <span style={{ fontSize:14 }}>{pillar.emoji}</span>
                <span style={{ color: theme.colors.text, ...theme.typography.label }}>{s.name}</span>
              </div>
              {s.todayComplete
                ? <span style={{ color, fontSize:12, fontWeight:600 }}>✓ Done</span>
                : <span style={{ color: theme.colors.textTertiary, fontSize:12 }}>{s.targetValue} {s.targetUnit}</span>}
            </div>
            <ProgressBar progress={s.completionRate7d} color={color} height={4} />
          </div>
        );
      })}
    </GlassCard>
  );
}
