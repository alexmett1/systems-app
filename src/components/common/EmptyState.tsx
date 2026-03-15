import React from 'react';
import { useTheme } from '../../context/ThemeContext';

interface EmptyStateProps {
  emoji?: string;
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  onCta?: () => void;
}

export default function EmptyState({ emoji = '✨', title, subtitle, ctaLabel, onCta }: EmptyStateProps) {
  const { theme } = useTheme();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 48, flex: 1, minHeight: 300 }}>
      <span style={{ fontSize: 48, marginBottom: 16 }}>{emoji}</span>
      <h3 style={{ color: theme.colors.text, ...theme.typography.headingSm, marginBottom: 8, textAlign: 'center' }}>{title}</h3>
      {subtitle && <p style={{ color: theme.colors.textSecondary, ...theme.typography.bodySm, textAlign: 'center', maxWidth: 320, lineHeight: '1.5', marginBottom: 24 }}>{subtitle}</p>}
      {ctaLabel && onCta && (
        <button
          onClick={onCta}
          style={{ background: theme.colors.accent, color: theme.colors.background, border: 'none', borderRadius: 999, padding: '10px 24px', ...theme.typography.label, cursor: 'pointer' }}
        >
          {ctaLabel}
        </button>
      )}
    </div>
  );
}
