import React, { CSSProperties } from 'react';
import { useTheme } from '../../context/ThemeContext';

interface NeonTextProps {
  children: React.ReactNode;
  style?: CSSProperties;
  color?: string;
  as?: keyof JSX.IntrinsicElements;
}

export default function NeonText({ children, style, color, as: Tag = 'span' }: NeonTextProps) {
  const { theme } = useTheme();
  const glowColor = color ?? theme.colors.accent;
  return (
    <Tag style={{ color: glowColor, textShadow: `0 0 10px ${glowColor}, 0 0 20px ${glowColor}40`, ...style }}>
      {children}
    </Tag>
  );
}
