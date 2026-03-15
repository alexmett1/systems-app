import React, { CSSProperties } from 'react';
import { useTheme } from '../../context/ThemeContext';

interface GlassCardProps {
  children: React.ReactNode;
  style?: CSSProperties;
  glowColor?: string;
  noPadding?: boolean;
  className?: string;
  onClick?: () => void;
}

export default function GlassCard({ children, style, glowColor, noPadding = false, className = '', onClick }: GlassCardProps) {
  const { theme } = useTheme();
  return (
    <div
      className={`glass-card ${className}`}
      onClick={onClick}
      style={{
        borderColor: glowColor ?? theme.colors.borderGlow,
        padding: noPadding ? 0 : theme.spacing.md,
        cursor: onClick ? 'pointer' : 'default',
        ...style,
      }}
    >
      {children}
    </div>
  );
}
