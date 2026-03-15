import React, { CSSProperties } from 'react';
import { useTheme } from '../../context/ThemeContext';

interface Props { children: React.ReactNode; style?: CSSProperties; }

export default function ScreenWrapper({ children, style }: Props) {
  const { theme } = useTheme();
  return (
    <div style={{ background: theme.colors.background, minHeight: '100%', ...style }}>
      {children}
    </div>
  );
}
