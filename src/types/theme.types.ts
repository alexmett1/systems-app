import type { CSSProperties } from 'react';

export type ThemeMode = 'dark' | 'light';

export interface ColorTokens {
  background: string;
  surface: string;
  surfaceAlt: string;
  accent: string;
  accentMuted: string;
  text: string;
  textSecondary: string;
  textTertiary: string;
  border: string;
  borderGlow: string;
  success: string;
  warning: string;
  error: string;
  pillarCareer: string;
  pillarHealth: string;
  pillarGoals: string;
}

export interface SpacingScale {
  xs: number; sm: number; md: number; lg: number; xl: number; xxl: number;
}

export type TypographyStyle = Pick<CSSProperties, 'fontSize' | 'fontWeight' | 'letterSpacing' | 'lineHeight'>;

export interface TypographyScale {
  displayLg: TypographyStyle;
  displaySm: TypographyStyle;
  headingLg: TypographyStyle;
  headingSm: TypographyStyle;
  bodyLg: TypographyStyle;
  bodySm: TypographyStyle;
  label: TypographyStyle;
  caption: TypographyStyle;
}

export interface BorderRadiusScale {
  sm: number; md: number; lg: number; xl: number; full: number;
}

export interface Theme {
  mode: ThemeMode;
  colors: ColorTokens;
  spacing: SpacingScale;
  typography: TypographyScale;
  borderRadius: BorderRadiusScale;
}
