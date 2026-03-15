import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Pillar, Frequency } from '../types/system.types';
import { useTheme } from '../context/ThemeContext';
import { useSystems } from '../context/SystemsContext';
import { PILLARS, FREQUENCY_LABELS, DAY_LABELS } from '../constants/pillars';
import GlassCard from '../components/common/GlassCard';

export default function CreateEditSystem() {
  const { theme } = useTheme();
  const { systems, createSystem, editSystem } = useSystems();
  const navigate = useNavigate();
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  const isEditing = !!id;
  const existing = systems.find((s) => s.id === id);
  const pillarPreset = (searchParams.get('pillar') ?? 'career') as Pillar;

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [pillar, setPillar] = useState<Pillar>(pillarPreset);
  const [frequency, setFrequency] = useState<Frequency>('daily');
  const [customDays, setCustomDays] = useState<number[]>([1,2,3,4,5]);
  const [targetValue, setTargetValue] = useState('30');
  const [targetUnit, setTargetUnit] = useState('min');
  const [notificationTime, setNotificationTime] = useState('08:00');
  const [error, setError] = useState('');

  useEffect(() => {
    if (existing) {
      setName(existing.name);
      setDescription(existing.description);
      setPillar(existing.pillar);
      setFrequency(existing.frequency);
      setCustomDays(existing.customDays ?? [1,2,3,4,5]);
      setTargetValue(String(existing.targetValue));
      setTargetUnit(existing.targetUnit);
      setNotificationTime(existing.notificationTime ?? '08:00');
    }
  }, [existing]);

  const toggleDay = (day: number) =>
    setCustomDays((prev) => prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]);

  const handleSave = () => {
    if (!name.trim()) { setError('Name is required.'); return; }
    const num = parseFloat(targetValue);
    if (isNaN(num) || num <= 0) { setError('Enter a valid target value.'); return; }

    const data = {
      pillar, name: name.trim(), description: description.trim(), frequency,
      customDays: frequency === 'custom' ? customDays : undefined,
      targetValue: num, targetUnit: targetUnit.trim() || 'session',
      notificationTime: notificationTime || undefined,
      startDate: existing?.startDate ?? new Date().toISOString().split('T')[0],
      isArchived: false,
    };

    if (isEditing && existing) editSystem({ ...existing, ...data });
    else createSystem(data);
    navigate(-1);
  };

  const c = theme.colors;
  const inputStyle: React.CSSProperties = {
    width: '100%', background: c.surfaceAlt, color: c.text, border: `1px solid ${c.border}`,
    borderRadius: 10, padding: '10px 14px', ...theme.typography.bodyLg, outline: 'none',
  };
  const labelStyle: React.CSSProperties = { color: c.textSecondary, ...theme.typography.label, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6, display: 'block' };

  return (
    <div className="page-enter" style={{ maxWidth: 600, margin: '0 auto', padding: 24 }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:24 }}>
        <button onClick={() => navigate(-1)} style={{ color: c.textSecondary, fontSize:16, cursor:'pointer', background:'none', border:'none' }}>‹ Cancel</button>
        <h1 style={{ color: c.text, ...theme.typography.headingLg }}>{isEditing ? 'Edit System' : 'New System'}</h1>
        <button onClick={handleSave} style={{ background: c.accent, color: c.background, border:'none', borderRadius:999, padding:'8px 18px', fontWeight:600, fontSize:14, cursor:'pointer' }}>Save</button>
      </div>

      {error && <div style={{ background:'rgba(255,68,102,0.15)', border:`1px solid ${c.error}`, borderRadius:8, padding:'10px 14px', color: c.error, marginBottom:16, fontSize:14 }}>{error}</div>}

      <GlassCard style={{ display:'flex', flexDirection:'column', gap:20 }}>
        {/* Name */}
        <div>
          <label style={labelStyle}>Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Morning Workout" maxLength={60}
            className="input-base" style={inputStyle} />
        </div>

        {/* Description */}
        <div>
          <label style={labelStyle}>Description</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)}
            placeholder="What does this system help you achieve?" maxLength={300} rows={3}
            className="input-base" style={{ ...inputStyle, resize:'vertical', minHeight:80 }} />
        </div>

        {/* Pillar */}
        <div>
          <label style={labelStyle}>Pillar</label>
          <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
            {PILLARS.map((p) => {
              const active = pillar === p.id;
              const pc = theme.colors[p.colorKey];
              return (
                <button key={p.id} onClick={() => setPillar(p.id)}
                  style={{ display:'flex', alignItems:'center', gap:6, padding:'8px 16px', borderRadius:999,
                    background: active ? pc+'22' : c.surfaceAlt, border: `1px solid ${active ? pc : c.border}`,
                    color: active ? pc : c.textSecondary, fontWeight: active ? 600 : 400, fontSize:14, cursor:'pointer', transition:'all 0.2s' }}>
                  <span>{p.emoji}</span>{p.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Frequency */}
        <div>
          <label style={labelStyle}>Frequency</label>
          <div style={{ display:'flex', gap:8, marginBottom: frequency === 'custom' ? 10 : 0 }}>
            {(['daily','weekly','custom'] as Frequency[]).map((f) => (
              <button key={f} onClick={() => setFrequency(f)}
                style={{ flex:1, padding:'10px 0', borderRadius:8, border:`1px solid ${frequency===f ? c.accent : c.border}`,
                  background: frequency===f ? c.accent : c.surfaceAlt, color: frequency===f ? c.background : c.textSecondary,
                  fontWeight: frequency===f ? 600 : 400, fontSize:14, cursor:'pointer', transition:'all 0.2s' }}>
                {FREQUENCY_LABELS[f]}
              </button>
            ))}
          </div>
          {frequency === 'custom' && (
            <div style={{ display:'flex', gap:6, flexWrap:'wrap', marginTop:8 }}>
              {DAY_LABELS.map((day, i) => (
                <button key={i} onClick={() => toggleDay(i)}
                  style={{ width:42, height:42, borderRadius:21, border:`1px solid ${customDays.includes(i) ? c.accent : c.border}`,
                    background: customDays.includes(i) ? c.accentMuted : c.surfaceAlt,
                    color: customDays.includes(i) ? c.accent : c.textSecondary, fontSize:11, fontWeight: customDays.includes(i) ? 600 : 400,
                    cursor:'pointer', textTransform:'uppercase', transition:'all 0.15s' }}>
                  {day}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Target */}
        <div>
          <label style={labelStyle}>Target per session</label>
          <div style={{ display:'flex', gap:10 }}>
            <input value={targetValue} onChange={(e) => setTargetValue(e.target.value)} type="number" min={0}
              className="input-base" style={{ ...inputStyle, width:90 }} />
            <input value={targetUnit} onChange={(e) => setTargetUnit(e.target.value)} placeholder="min / pages / reps"
              className="input-base" style={{ ...inputStyle, flex:1 }} />
          </div>
        </div>

        {/* Notification */}
        <div>
          <label style={labelStyle}>Daily reminder (HH:MM, optional)</label>
          <input value={notificationTime} onChange={(e) => setNotificationTime(e.target.value)}
            placeholder="08:00" maxLength={5} className="input-base" style={{ ...inputStyle, width:120 }} />
        </div>
      </GlassCard>
    </div>
  );
}
