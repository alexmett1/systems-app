import React from 'react';
import { Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { useTheme } from './context/ThemeContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import Dashboard from './pages/Dashboard';
import Systems from './pages/Systems';
import SystemDetail from './pages/SystemDetail';
import CreateEditSystem from './pages/CreateEditSystem';
import Settings from './pages/Settings';

const NAV_ITEMS = [
  { to: '/',        label: 'Dashboard', icon: '⚡' },
  { to: '/systems', label: 'Systems',   icon: '🎯' },
  { to: '/settings',label: 'Settings',  icon: '⚙️' },
];

function Sidebar() {
  const { theme } = useTheme();
  const c = theme.colors;
  return (
    <nav className="sidebar">
      <div style={{ color:c.accent, fontWeight:700, fontSize:18, letterSpacing:'-0.02em', marginBottom:32, padding:'0 12px' }}>
        Life OS ⚡
      </div>
      {NAV_ITEMS.map(({ to, label, icon }) => (
        <NavLink key={to} to={to} end={to === '/'} style={({ isActive }) => ({
          display:'flex', alignItems:'center', gap:10, padding:'10px 12px', borderRadius:10, marginBottom:4,
          color: isActive ? c.accent : c.textSecondary, background: isActive ? c.accentMuted : 'transparent',
          fontWeight: isActive ? 600 : 400, fontSize:15, textDecoration:'none', transition:'all 0.2s',
        })}>
          <span style={{ fontSize:18 }}>{icon}</span>
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

function BottomNav() {
  const { theme } = useTheme();
  const c = theme.colors;
  return (
    <nav className="bottom-nav" style={{ background:c.surface, borderTopColor:c.border }}>
      {NAV_ITEMS.map(({ to, label, icon }) => (
        <NavLink key={to} to={to} end={to === '/'} style={({ isActive }) => ({
          flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:2,
          color: isActive ? c.accent : c.textTertiary, textDecoration:'none', fontSize:11, fontWeight: isActive ? 600 : 400,
        })}>
          <span style={{ fontSize:20 }}>{icon}</span>
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

export default function App() {
  const { theme } = useTheme();
  return (
    <ErrorBoundary>
      <div className="app-layout" style={{ background: theme.colors.background, color: theme.colors.text }}>
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/systems" element={<Systems />} />
            <Route path="/system/new" element={<CreateEditSystem />} />
            <Route path="/system/:id" element={<SystemDetail />} />
            <Route path="/system/:id/edit" element={<CreateEditSystem />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
        <BottomNav />
      </div>
    </ErrorBoundary>
  );
}
