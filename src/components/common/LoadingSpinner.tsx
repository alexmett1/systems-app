import React from 'react';
import { useTheme } from '../../context/ThemeContext';

export default function LoadingSpinner() {
  const { theme } = useTheme();
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flex: 1, minHeight: 200 }}>
      <div style={{
        width: 32, height: 32, borderRadius: '50%',
        border: `3px solid ${theme.colors.accentMuted}`,
        borderTopColor: theme.colors.accent,
        animation: 'spin 0.7s linear infinite',
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
