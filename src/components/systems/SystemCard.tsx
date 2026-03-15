import React from 'react';
import { SystemWithStats } from '../../types/system.types';
import { useTheme } from '../../context/ThemeContext';
import { PILLAR_MAP } from '../../constants/pillars';
import GlassCard from '../common/GlassCard';
import ProgressRing from '../progress/ProgressRing';
import FrequencyBadge from './FrequencyBadge';
import { formatDisplayDate } from '../../utils/dateHelpers';

interface SystemCardProps {
  system: SystemWithStats;
  onPress: () => void;
}

export default function SystemCard({ system, onPress }: SystemCardProps) {
  const { theme } = useTheme();
  const pillar = PILLAR_MAP[system.pillar];
  const pillarColor = theme.colors[pillar.colorKey];

  return (
    <GlassCard
      className="pressable"
      onClick={onPress}
      noPadding
      glowColor={system.todayComplete ? pillarColor + '55' : theme.colors.border}
      style={{ display:'flex', marginBottom:12 }}
    >
      <div style={{ width:4, background: pillarColor, borderRadius:'16px 0 0 16px', flexShrink:0 }} />
      <div style={{ flex:1, padding:'14px 16px' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:12 }}>
          <div style={{ flex:1, marginRight:12 }}>
            <div style={{ color: theme.colors.text, ...theme.typography.headingSm, marginBottom:6, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>
              {system.name}
            </div>
            <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
              <FrequencyBadge frequency={system.frequency} />
              {system.todayComplete && (
                <span style={{ background: pillarColor+'22', color: pillarColor, padding:'2px 8px', borderRadius:999, fontSize:11, fontWeight:600 }}>✓ Done</span>
              )}
            </div>
          </div>
          <ProgressRing progress={system.completionRate7d} size={52} strokeWidth={4} color={pillarColor}
            label={`${Math.round(system.completionRate7d*100)}%`} />
        </div>
        <div style={{ display:'flex', gap:20, marginBottom:6 }}>
          {[
            { val: system.currentStreak, label: 'day streak 🔥' },
            { val: system.totalLogs, label: 'total logs' },
            { val: system.targetValue, label: system.targetUnit + '/session' },
          ].map(({ val, label }) => (
            <div key={label}>
              <div style={{ color: pillarColor, ...theme.typography.headingLg }}>{val}</div>
              <div style={{ color: theme.colors.textSecondary, ...theme.typography.caption }}>{label}</div>
            </div>
          ))}
        </div>
        {system.lastLoggedAt && (
          <div style={{ color: theme.colors.textTertiary, ...theme.typography.caption }}>
            Last: {formatDisplayDate(system.lastLoggedAt)}
          </div>
        )}
      </div>
    </GlassCard>
  );
}
