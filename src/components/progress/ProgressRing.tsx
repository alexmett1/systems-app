import React, { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

interface ProgressRingProps {
  progress: number;
  size: number;
  strokeWidth?: number;
  color?: string;
  label?: string;
}

export default function ProgressRing({ progress, size, strokeWidth = 4, color, label }: ProgressRingProps) {
  const { theme } = useTheme();
  const ringColor = color ?? theme.colors.accent;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - Math.min(Math.max(progress, 0), 1));
  const circleRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    if (circleRef.current) {
      circleRef.current.style.transition = 'stroke-dashoffset 0.6s cubic-bezier(0.4,0,0.2,1)';
      circleRef.current.style.strokeDashoffset = String(offset);
    }
  }, [offset]);

  return (
    <div style={{ position:'relative', width:size, height:size, display:'flex', alignItems:'center', justifyContent:'center' }}>
      <svg width={size} height={size} style={{ position:'absolute', top:0, left:0 }}>
        <circle cx={size/2} cy={size/2} r={radius} fill="transparent" stroke={theme.colors.border} strokeWidth={strokeWidth} />
        <circle ref={circleRef} cx={size/2} cy={size/2} r={radius} fill="transparent"
          stroke={ringColor} strokeWidth={strokeWidth}
          strokeDasharray={circumference} strokeDashoffset={offset}
          strokeLinecap="round" transform={`rotate(-90 ${size/2} ${size/2})`}
          style={{ transition: 'stroke-dashoffset 0.6s cubic-bezier(0.4,0,0.2,1)' }}
        />
      </svg>
      {label && <span style={{ color: ringColor, fontSize: size * 0.22, fontWeight: 700, zIndex:1 }}>{label}</span>}
    </div>
  );
}
