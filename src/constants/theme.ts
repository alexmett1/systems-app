import { Theme, ColorTokens, SpacingScale, TypographyScale, BorderRadiusScale } from '../types/theme.types';

const spacing: SpacingScale = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 };
const borderRadius: BorderRadiusScale = { sm: 6, md: 12, lg: 16, xl: 24, full: 9999 };

const typography: TypographyScale = {
  displayLg: { fontSize: '36px', fontWeight: '700', letterSpacing: '-0.04em' },
  displaySm: { fontSize: '28px', fontWeight: '700', letterSpacing: '-0.03em' },
  headingLg: { fontSize: '22px', fontWeight: '600', letterSpacing: '-0.02em' },
  headingSm: { fontSize: '18px', fontWeight: '600', letterSpacing: '-0.01em' },
  bodyLg:    { fontSize: '16px', fontWeight: '400' },
  bodySm:    { fontSize: '14px', fontWeight: '400' },
  label:     { fontSize: '13px', fontWeight: '500', letterSpacing: '0.02em' },
  caption:   { fontSize: '11px', fontWeight: '400', letterSpacing: '0.03em' },
};

const darkColors: ColorTokens = {
  background: '#0A0A0F', surface: '#12121A', surfaceAlt: '#1A1A26',
  accent: '#00D4FF', accentMuted: 'rgba(0,212,255,0.15)',
  text: '#F0F0F8', textSecondary: '#8888AA', textTertiary: '#555570',
  border: 'rgba(255,255,255,0.06)', borderGlow: 'rgba(0,212,255,0.35)',
  success: '#00FF88', warning: '#FFB800', error: '#FF4466',
  pillarCareer: '#7B61FF', pillarHealth: '#00FF88', pillarGoals: '#00D4FF',
};

const lightColors: ColorTokens = {
  background: '#F4F4F8', surface: '#FFFFFF', surfaceAlt: '#EEEEF4',
  accent: '#0099BB', accentMuted: 'rgba(0,153,187,0.12)',
  text: '#0A0A14', textSecondary: '#555570', textTertiary: '#9999AA',
  border: 'rgba(0,0,0,0.08)', borderGlow: 'rgba(0,153,187,0.30)',
  success: '#00AA55', warning: '#CC8800', error: '#DD2244',
  pillarCareer: '#6644EE', pillarHealth: '#00AA55', pillarGoals: '#0099BB',
};

export const darkTheme: Theme  = { mode: 'dark',  colors: darkColors,  spacing, typography, borderRadius };
export const lightTheme: Theme = { mode: 'light', colors: lightColors, spacing, typography, borderRadius };
