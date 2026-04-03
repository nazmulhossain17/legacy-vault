// ========================================
// File: constants/theme.ts
// Design System Tokens — dark + light modes
// ========================================

export const DarkColors = {
  background: '#111827',
  backgroundCard: '#1E2A3A',
  backgroundElevated: '#243447',
  backgroundStatus: '#1A2640',
  primary: '#6C5CE7',
  primaryLight: '#8B7FF0',
  primaryDark: '#5A4DD0',
  accent: '#6C5CE7',
  success: '#00B894',
  warning: '#FDCB6E',
  error: '#E17055',
  info: '#74B9FF',
  password: '#A29BFE',
  document: '#74B9FF',
  photo: '#55EFC4',
  card: '#FD79A8',
  textPrimary: '#F8FAFC',
  textSecondary: '#CBD5E1',
  textMuted: '#64748B',
  border: '#243447',
  borderLight: '#2D3F55',
  statusActive: '#00B894',
  statusWarning: '#FDCB6E',
  light: { text: '#11181C', background: '#fff', tint: '#6C5CE7', icon: '#687076', tabIconDefault: '#687076', tabIconSelected: '#6C5CE7' },
  dark:  { text: '#F8FAFC', background: '#111827', tint: '#6C5CE7', icon: '#64748B', tabIconDefault: '#64748B', tabIconSelected: '#6C5CE7' },
};

export const LightColors = {
  background: '#F0F4F8',
  backgroundCard: '#FFFFFF',
  backgroundElevated: '#E8EEF5',
  backgroundStatus: '#EAF0F8',
  primary: '#6C5CE7',
  primaryLight: '#8B7FF0',
  primaryDark: '#5A4DD0',
  accent: '#6C5CE7',
  success: '#00A884',
  warning: '#E6A817',
  error: '#D0604A',
  info: '#3A82D8',
  password: '#7C6FD4',
  document: '#3A82D8',
  photo: '#00A884',
  card: '#D44F88',
  textPrimary: '#0F172A',
  textSecondary: '#334155',
  textMuted: '#94A3B8',
  border: '#CBD5E1',
  borderLight: '#E2E8F0',
  statusActive: '#00A884',
  statusWarning: '#E6A817',
  light: { text: '#11181C', background: '#fff', tint: '#6C5CE7', icon: '#687076', tabIconDefault: '#687076', tabIconSelected: '#6C5CE7' },
  dark:  { text: '#F8FAFC', background: '#111827', tint: '#6C5CE7', icon: '#64748B', tabIconDefault: '#64748B', tabIconSelected: '#6C5CE7' },
};

// Default export for backwards-compat (dark mode)
export const Colors = DarkColors;

export const FontSizes = {
  xs: 11, sm: 13, md: 15, lg: 17,
  xl: 20, xxl: 24, xxxl: 28, display: 36,
};

export const FontWeights: Record<string, '400' | '500' | '600' | '700' | '800'> = {
  regular: '400', medium: '500', semibold: '600', bold: '700', extrabold: '800',
};

export const Spacing = {
  xs: 4, sm: 8, md: 12, lg: 16,
  xl: 20, xxl: 28, xxxl: 40,
};

export const BorderRadius = {
  sm: 6, md: 10, lg: 14,
  xl: 18, xxl: 24, full: 999,
};

import { Platform } from 'react-native';
export const Fonts = Platform.select({
  ios: { sans: 'system-ui', serif: 'ui-serif', rounded: 'ui-rounded', mono: 'ui-monospace' },
  default: { sans: 'normal', serif: 'serif', rounded: 'normal', mono: 'monospace' },
});
