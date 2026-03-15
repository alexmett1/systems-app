import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { getSettings, patchSettings } from '../storage/settings.storage';
import { useSystems } from '../context/SystemsContext';
import { requestNotificationPermissions } from '../utils/notifications';
import GlassCard from '../components/common/GlassCard';

export default function Settings() {
  const { theme, themeMode, toggleTheme } = useTheme();
  const { systems } = useSystems();
  const [notifEnabled, setNotifEnabled] = useState(true);
  const c = theme.colors;

  useEffect(() => {
    setNotifEnabled(getSettings().globalNotificationsEnabled);
  }, []);

  const toggleNotif = async (val: boolean) => {
    setNotifEnabled(val);
    patchSettings({ globalNotificationsEnabled: val });
    if (val) await requestNotificationPermissions();
  };

  const activeSystems = systems.filter((s) => !s.isArchived && s.notificationTime);
  const rowStyle: React.CSSProperties = { display:'flex', justifyContent:'space-between', alignItems:'center', minHeight:48 };
  const labelStyle: React.CSSProperties = { color:c.textSecondary, ...theme.typography.label, textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:12, display:'block' };

  return (
    <div className="page-enter" style={{ maxWidth:600, margin:'0 auto', padding:24 }}>
      <h1 style={{ color:c.text, ...theme.typography.displaySm, marginBottom:24 }}>Settings</h1>

      <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
        {/* Appearance */}
        <GlassCard>
          <span style={labelStyle}>Appearance</span>
          <div style={rowStyle}>
            <div>
              <div style={{ color:c.text, ...theme.typography.bodyLg }}>Dark Mode</div>
              <div style={{ color:c.textSecondary, ...theme.typography.caption }}>{themeMode === 'dark' ? 'Neon dark theme active' : 'Light theme active'}</div>
            </div>
            <button onClick={toggleTheme} style={{
              width:48, height:26, borderRadius:13, border:'none', cursor:'pointer', position:'relative', transition:'background 0.3s',
              background: themeMode === 'dark' ? c.accent : c.border,
            }}>
              <div style={{
                position:'absolute', top:3, left: themeMode === 'dark' ? 24 : 3,
                width:20, height:20, borderRadius:10, background:'white', transition:'left 0.3s',
              }} />
            </button>
          </div>
        </GlassCard>

        {/* Notifications */}
        <GlassCard>
          <span style={labelStyle}>Notifications</span>
          <div style={rowStyle}>
            <div>
              <div style={{ color:c.text, ...theme.typography.bodyLg }}>Enable Notifications</div>
              <div style={{ color:c.textSecondary, ...theme.typography.caption }}>Progress confirmations (browser)</div>
            </div>
            <button onClick={() => toggleNotif(!notifEnabled)} style={{
              width:48, height:26, borderRadius:13, border:'none', cursor:'pointer', position:'relative', transition:'background 0.3s',
              background: notifEnabled ? c.accent : c.border,
            }}>
              <div style={{
                position:'absolute', top:3, left: notifEnabled ? 24 : 3,
                width:20, height:20, borderRadius:10, background:'white', transition:'left 0.3s',
              }} />
            </button>
          </div>
          {Notification.permission === 'denied' && (
            <div style={{ marginTop:8, color:c.warning, fontSize:13, padding:'8px 12px', background:'rgba(255,184,0,0.1)', borderRadius:8 }}>
              ⚠️ Browser notifications are blocked. Update your browser settings to allow them.
            </div>
          )}
        </GlassCard>

        {/* Active reminders */}
        {activeSystems.length > 0 && (
          <GlassCard>
            <span style={labelStyle}>Active Reminders</span>
            {activeSystems.map((s) => (
              <div key={s.id} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', paddingBottom:8 }}>
                <span style={{ color:c.text, ...theme.typography.bodySm }}>{s.name}</span>
                <span style={{ color:c.accent, ...theme.typography.label }}>⏰ {s.notificationTime}</span>
              </div>
            ))}
          </GlassCard>
        )}

        {/* Data */}
        <GlassCard>
          <span style={labelStyle}>Data</span>
          <p style={{ color:c.textSecondary, ...theme.typography.bodySm, lineHeight:1.5 }}>
            All data is stored locally in your browser's localStorage. No account or cloud sync required.
          </p>
        </GlassCard>

        <p style={{ color:c.textTertiary, ...theme.typography.caption, textAlign:'center', marginTop:8 }}>
          Life OS v1.0.0 · Built with Vite + React
        </p>
      </div>
    </div>
  );
}
