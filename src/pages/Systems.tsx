import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pillar } from '../types/system.types';
import { useTheme } from '../context/ThemeContext';
import { useSystems } from '../context/SystemsContext';
import PillarTabBar from '../components/systems/PillarTabBar';
import SystemCard from '../components/systems/SystemCard';
import EmptyState from '../components/common/EmptyState';
import LoadingSpinner from '../components/common/LoadingSpinner';

export default function Systems() {
  const { theme } = useTheme();
  const { systemsWithStats, isLoading } = useSystems();
  const navigate = useNavigate();
  const [activePillar, setActivePillar] = useState<Pillar>('career');

  if (isLoading) return <LoadingSpinner />;

  const filtered = systemsWithStats.filter((s) => s.pillar === activePillar);
  const counts = {
    career: systemsWithStats.filter((s) => s.pillar === 'career').length,
    health: systemsWithStats.filter((s) => s.pillar === 'health').length,
    daily_goals: systemsWithStats.filter((s) => s.pillar === 'daily_goals').length,
  };

  return (
    <div className="page-enter">
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'24px 24px 8px' }}>
        <h1 style={{ color: theme.colors.text, ...theme.typography.displaySm }}>Systems</h1>
        <button onClick={() => navigate(`/system/new?pillar=${activePillar}`)}
          style={{ background: theme.colors.accent, color: theme.colors.background, border:'none', borderRadius:999, padding:'8px 18px', fontWeight:600, fontSize:14, cursor:'pointer' }}>
          + New
        </button>
      </div>
      <PillarTabBar activePillar={activePillar} onSelect={setActivePillar} counts={counts} />
      <div style={{ padding:24 }}>
        {filtered.length === 0
          ? <EmptyState emoji="🎯" title="No systems yet" subtitle="Create your first system for this pillar."
              ctaLabel="+ Create System" onCta={() => navigate(`/system/new?pillar=${activePillar}`)} />
          : filtered.map((s) => <SystemCard key={s.id} system={s} onPress={() => navigate(`/system/${s.id}`)} />)
        }
      </div>
    </div>
  );
}
