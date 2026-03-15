import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useSystems } from '../context/SystemsContext';
import { PILLAR_MAP } from '../constants/pillars';
import GlassCard from '../components/common/GlassCard';
import ProgressRing from '../components/progress/ProgressRing';
import WeeklyChart from '../components/progress/WeeklyChart';
import FrequencyBadge from '../components/systems/FrequencyBadge';
import { formatDisplayDateTime } from '../utils/dateHelpers';

function LogModal({ systemId, systemName, targetValue, targetUnit, onClose }: {
  systemId: string; systemName: string; targetValue: number; targetUnit: string; onClose: () => void;
}) {
  const { theme } = useTheme();
  const { addLog } = useSystems();
  const [value, setValue] = useState(String(targetValue));
  const [note, setNote] = useState('');
  const [done, setDone] = useState(false);

  const submit = () => {
    const num = parseFloat(value);
    if (isNaN(num) || num <= 0) return;
    addLog(systemId, num, note.trim() || undefined);
    setDone(true);
    setTimeout(onClose, 900);
  };

  const c = theme.colors;
  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.65)', display:'flex', alignItems:'flex-end', justifyContent:'center', zIndex:200 }}
      onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} style={{
        background: c.surface, borderTop:`1px solid ${c.borderGlow}`, borderRadius:'24px 24px 0 0',
        padding:32, paddingBottom:48, width:'100%', maxWidth:560,
        animation: 'slideUp 0.25s ease', position:'relative',
      }}>
        <style>{`@keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }`}</style>
        <div style={{ width:36, height:4, background:c.textTertiary, borderRadius:2, margin:'0 auto 20px' }} />
        {done ? (
          <div style={{ textAlign:'center', padding:'20px 0' }}>
            <div style={{ fontSize:48, marginBottom:8 }}>✅</div>
            <div style={{ color: c.success, ...theme.typography.headingLg }}>Logged!</div>
          </div>
        ) : (
          <>
            <h2 style={{ color:c.text, ...theme.typography.headingLg, marginBottom:4 }}>Log Progress</h2>
            <p style={{ color:c.textSecondary, ...theme.typography.bodySm, marginBottom:24 }}>
              {systemName} · Target: {targetValue} {targetUnit}
            </p>
            <div style={{ marginBottom:16 }}>
              <label style={{ color:c.textSecondary, ...theme.typography.label, textTransform:'uppercase', letterSpacing:'0.08em', display:'block', marginBottom:8 }}>
                Value ({targetUnit})
              </label>
              <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                <input type="number" value={value} onChange={(e) => setValue(e.target.value)} autoFocus
                  className="input-base"
                  style={{ background:c.accentMuted, color:c.accent, border:`1px solid ${c.borderGlow}`, borderRadius:12, padding:'12px 20px', ...theme.typography.displaySm, width:140, textAlign:'center', outline:'none' }} />
                <span style={{ color:c.textSecondary }}>{targetUnit}</span>
              </div>
            </div>
            <div style={{ marginBottom:20 }}>
              <label style={{ color:c.textSecondary, ...theme.typography.label, textTransform:'uppercase', letterSpacing:'0.08em', display:'block', marginBottom:8 }}>Note (optional)</label>
              <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} placeholder="How did it go?"
                className="input-base"
                style={{ width:'100%', background:c.surfaceAlt, color:c.text, border:`1px solid ${c.border}`, borderRadius:10, padding:'10px 14px', resize:'vertical', ...theme.typography.bodyLg, outline:'none' }} />
            </div>
            <button onClick={submit} disabled={isNaN(parseFloat(value)) || parseFloat(value) <= 0}
              style={{ width:'100%', background: parseFloat(value) > 0 ? c.accent : c.surfaceAlt,
                color: parseFloat(value) > 0 ? c.background : c.textTertiary,
                border:'none', borderRadius:14, padding:'15px 0', ...theme.typography.headingSm, cursor:'pointer', transition:'all 0.2s' }}>
              Log Progress ✓
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default function SystemDetail() {
  const { id } = useParams<{ id: string }>();
  const { theme } = useTheme();
  const { systemsWithStats, getSystemLogs, archiveSystem, removeSystem } = useSystems();
  const navigate = useNavigate();
  const [logOpen, setLogOpen] = useState(false);
  const [chartDays, setChartDays] = useState<7|30>(7);

  const system = systemsWithStats.find((s) => s.id === id);
  const logs = getSystemLogs(id ?? '');

  if (!system) return (
    <div style={{ padding:32, textAlign:'center' }}>
      <p style={{ color: theme.colors.textSecondary }}>System not found.</p>
      <button onClick={() => navigate('/')} style={{ color: theme.colors.accent, background:'none', border:'none', cursor:'pointer', marginTop:8 }}>Go home</button>
    </div>
  );

  const pillar = PILLAR_MAP[system.pillar];
  const pc = theme.colors[pillar.colorKey];
  const c = theme.colors;

  const handleDelete = () => {
    if (confirm(`Delete "${system.name}" and all its logs? This cannot be undone.`)) {
      removeSystem(system.id);
      navigate('/systems');
    }
  };

  return (
    <div className="page-enter" style={{ maxWidth:720, margin:'0 auto', padding:24, paddingBottom:100 }}>
      {/* Header */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:24 }}>
        <button onClick={() => navigate(-1)} style={{ color:c.accent, background:'none', border:'none', cursor:'pointer', fontSize:17 }}>‹ Back</button>
        <div style={{ display:'flex', gap:8 }}>
          <button onClick={() => navigate(`/system/${system.id}/edit`)}
            style={{ color:c.textSecondary, background:c.surfaceAlt, border:`1px solid ${c.border}`, borderRadius:8, padding:'6px 12px', fontSize:13, cursor:'pointer' }}>Edit</button>
          <button onClick={handleDelete}
            style={{ color:c.error, background:'rgba(255,68,102,0.12)', border:`1px solid ${c.error}40`, borderRadius:8, padding:'6px 12px', fontSize:13, cursor:'pointer' }}>Delete</button>
        </div>
      </div>

      {/* Title */}
      <div style={{ marginBottom:20 }}>
        <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:8 }}>
          <span style={{ fontSize:14 }}>{pillar.emoji}</span>
          <span style={{ color:pc, ...theme.typography.label, textTransform:'uppercase', letterSpacing:'0.08em' }}>{pillar.label}</span>
        </div>
        <h1 style={{ color:c.text, ...theme.typography.displaySm, marginBottom:6 }}>{system.name}</h1>
        {system.description && <p style={{ color:c.textSecondary, ...theme.typography.bodyLg, lineHeight:1.5, marginBottom:10 }}>{system.description}</p>}
        <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
          <FrequencyBadge frequency={system.frequency} />
          {system.todayComplete && <span style={{ background:pc+'22', color:pc, padding:'2px 10px', borderRadius:999, fontSize:12, fontWeight:600 }}>✓ Done today</span>}
        </div>
      </div>

      {/* Stats */}
      <GlassCard glowColor={pc+'44'} style={{ marginBottom:20 }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-around' }}>
          <div style={{ textAlign:'center' }}>
            <div style={{ color:pc, ...theme.typography.displaySm, textShadow:`0 0 12px ${pc}80` }}>{system.currentStreak}</div>
            <div style={{ color:c.textSecondary, ...theme.typography.caption, textTransform:'uppercase', letterSpacing:'0.04em' }}>day streak 🔥</div>
          </div>
          <div style={{ width:1, height:60, background:c.border }} />
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:4 }}>
            <ProgressRing progress={system.completionRate7d} size={56} strokeWidth={5} color={pc}
              label={`${Math.round(system.completionRate7d*100)}%`} />
            <div style={{ color:c.textSecondary, ...theme.typography.caption, textTransform:'uppercase', letterSpacing:'0.04em' }}>7-day rate</div>
          </div>
          <div style={{ width:1, height:60, background:c.border }} />
          <div style={{ textAlign:'center' }}>
            <div style={{ color:c.text, ...theme.typography.displaySm }}>{system.totalLogs}</div>
            <div style={{ color:c.textSecondary, ...theme.typography.caption, textTransform:'uppercase', letterSpacing:'0.04em' }}>total logs</div>
          </div>
        </div>
      </GlassCard>

      {/* Chart */}
      <div style={{ marginBottom:24 }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
          <h2 style={{ color:c.text, ...theme.typography.headingSm }}>Progress Chart</h2>
          <div style={{ display:'flex', gap:6 }}>
            {([7,30] as const).map((d) => (
              <button key={d} onClick={() => setChartDays(d)}
                style={{ padding:'4px 12px', borderRadius:6, border:`1px solid ${chartDays===d ? c.accent : c.border}`,
                  background: chartDays===d ? c.accentMuted : 'transparent', color: chartDays===d ? c.accent : c.textSecondary,
                  fontSize:12, cursor:'pointer', transition:'all 0.2s' }}>{d}d</button>
            ))}
          </div>
        </div>
        <GlassCard noPadding style={{ padding:16 }}>
          <WeeklyChart logs={logs} targetValue={system.targetValue} color={pc} days={chartDays} />
        </GlassCard>
      </div>

      {/* Log history */}
      <div>
        <h2 style={{ color:c.text, ...theme.typography.headingSm, marginBottom:12 }}>Log History</h2>
        <GlassCard noPadding>
          {logs.length === 0 ? (
            <p style={{ color:c.textTertiary, padding:16, textAlign:'center', fontSize:14 }}>No logs yet — tap Log Progress to get started.</p>
          ) : logs.map((log) => (
            <div key={log.id} style={{ display:'flex', alignItems:'flex-start', gap:10, padding:'12px 16px', borderBottom:`1px solid ${c.border}` }}>
              <div style={{ width:8, height:8, borderRadius:4, background:pc, marginTop:6, flexShrink:0 }} />
              <div style={{ flex:1 }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom:2 }}>
                  <span style={{ color:pc, ...theme.typography.headingSm }}>{log.value} <span style={{ color:c.textSecondary, ...theme.typography.bodySm }}>{system.targetUnit}</span></span>
                  <span style={{ color:c.textTertiary, ...theme.typography.caption }}>{formatDisplayDateTime(log.loggedAt)}</span>
                </div>
                {log.note && <p style={{ color:c.textSecondary, fontSize:13, lineHeight:1.4 }}>{log.note}</p>}
              </div>
            </div>
          ))}
        </GlassCard>
      </div>

      {/* FAB */}
      <div style={{ position:'fixed', bottom:32, left:'50%', transform:'translateX(-50%)', zIndex:50 }}>
        <button onClick={() => setLogOpen(true)}
          style={{ background: system.todayComplete ? pc : c.accent, color:c.background, border:'none', borderRadius:999,
            padding:'14px 28px', fontSize:16, fontWeight:700, cursor:'pointer',
            boxShadow:`0 4px 20px ${(system.todayComplete ? pc : c.accent)}66`, transition:'all 0.2s' }}>
          {system.todayComplete ? '+ Log Again' : '+ Log Progress'}
        </button>
      </div>

      {logOpen && (
        <LogModal systemId={system.id} systemName={system.name}
          targetValue={system.targetValue} targetUnit={system.targetUnit}
          onClose={() => setLogOpen(false)} />
      )}
    </div>
  );
}
