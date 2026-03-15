import React from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { useTheme } from '../context/ThemeContext';
import { useSystems } from '../context/SystemsContext';
import StreakBanner from '../components/dashboard/StreakBanner';
import CompletionSummary from '../components/dashboard/CompletionSummary';
import TodayFocusCard from '../components/dashboard/TodayFocusCard';
import SystemCard from '../components/systems/SystemCard';
import EmptyState from '../components/common/EmptyState';
import LoadingSpinner from '../components/common/LoadingSpinner';

export default function Dashboard() {
  const { theme } = useTheme();
  const { systemsWithStats, isLoading } = useSystems();
  const navigate = useNavigate();

  if (isLoading) return <LoadingSpinner />;

  const active = systemsWithStats.filter((s) => !s.isArchived);
  const bestStreak = active.reduce((m, s) => Math.max(m, s.currentStreak), 0);
  const completedToday = active.filter((s) => s.todayComplete).length;
  const sorted = [...active].sort((a,b) => (a.todayComplete?1:-1) || b.currentStreak - a.currentStreak);

  return (
    <div className="page-enter" style={{ padding: 24, maxWidth: 720, margin: '0 auto' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:24 }}>
        <div>
          <div style={{ color: theme.colors.textSecondary, ...theme.typography.bodySm }}>{format(new Date(), 'EEEE, MMM d')}</div>
          <h1 style={{ color: theme.colors.text, ...theme.typography.displaySm }}>Life OS ⚡</h1>
        </div>
        <button onClick={() => navigate('/system/new')}
          style={{ background: theme.colors.accent, color: theme.colors.background, border:'none', borderRadius:999, padding:'8px 18px', fontWeight:600, fontSize:14, cursor:'pointer' }}>
          + New System
        </button>
      </div>

      {active.length === 0 ? (
        <EmptyState emoji="🚀" title="Welcome to Life OS"
          subtitle="Start building your personal operating system by creating your first system."
          ctaLabel="Create First System" onCta={() => navigate('/system/new')} />
      ) : (
        <>
          <StreakBanner bestStreak={bestStreak} activeSystems={active.length} completedToday={completedToday} />
          <CompletionSummary systemsWithStats={active} />
          <TodayFocusCard systems={active} />
          <h2 style={{ color: theme.colors.text, ...theme.typography.headingSm, marginBottom:12 }}>All Systems</h2>
          {sorted.map((s) => <SystemCard key={s.id} system={s} onPress={() => navigate(`/system/${s.id}`)} />)}
        </>
      )}
    </div>
  );
}
