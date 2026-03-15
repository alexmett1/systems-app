import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { format, subDays, startOfDay, isSameDay } from 'date-fns';
import { ProgressLog } from '../../types/system.types';
import { useTheme } from '../../context/ThemeContext';
import { parseDate } from '../../utils/dateHelpers';

interface WeeklyChartProps {
  logs: ProgressLog[];
  targetValue: number;
  color?: string;
  days?: number;
}

export default function WeeklyChart({ logs, targetValue, color, days = 7 }: WeeklyChartProps) {
  const { theme } = useTheme();
  const barColor = color ?? theme.colors.accent;

  const data = useMemo(() => {
    const buckets = Array.from({ length: days }, (_, i) => ({
      date: startOfDay(subDays(new Date(), days - 1 - i)),
      total: 0,
    }));
    for (const log of logs) {
      const logDay = startOfDay(parseDate(log.loggedAt));
      const b = buckets.find((b) => isSameDay(b.date, logDay));
      if (b) b.total += log.value;
    }
    return buckets.map((b) => ({ name: format(b.date, days > 7 ? 'MMM d' : 'EEE'), value: b.total }));
  }, [logs, days]);

  const hasData = data.some((d) => d.value > 0);

  if (!hasData) {
    return (
      <div style={{ height: 180, display:'flex', alignItems:'center', justifyContent:'center', background: theme.colors.surfaceAlt, borderRadius:12 }}>
        <span style={{ color: theme.colors.textTertiary, fontSize:14 }}>No data yet — start logging!</span>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={180}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
        <XAxis dataKey="name" tick={{ fill: theme.colors.textSecondary, fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: theme.colors.textSecondary, fontSize: 11 }} axisLine={false} tickLine={false} />
        <Tooltip
          contentStyle={{ background: theme.colors.surface, border: `1px solid ${theme.colors.border}`, borderRadius: 8, color: theme.colors.text, fontSize: 12 }}
          cursor={{ fill: theme.colors.accentMuted }}
        />
        <ReferenceLine y={targetValue} stroke={theme.colors.warning} strokeDasharray="4 4" strokeOpacity={0.6} />
        <Bar dataKey="value" fill={barColor} radius={[4,4,0,0]} fillOpacity={0.9} />
      </BarChart>
    </ResponsiveContainer>
  );
}
