// ========================================
// File: constants/theme.ts
// Design System Tokens
// ========================================

export const Colors = {
  // Core backgrounds (dark navy theme)
  background: '#111827',
  backgroundCard: '#1E2A3A',
  backgroundElevated: '#243447',
  backgroundStatus: '#1A2640',

  // Brand
  primary: '#6C5CE7',
  primaryLight: '#8B7FF0',
  primaryDark: '#5A4DD0',

  // Accent / Feature colors
  accent: '#6C5CE7',
  success: '#00B894',
  warning: '#FDCB6E',
  error: '#E17055',
  info: '#74B9FF',

  // Vault item type colors
  password: '#A29BFE',
  document: '#74B9FF',
  photo: '#55EFC4',
  card: '#FD79A8',

  // Text
  textPrimary: '#F8FAFC',
  textSecondary: '#CBD5E1',
  textMuted: '#64748B',

  // Borders
  border: '#243447',
  borderLight: '#2D3F55',

  // Status dot
  statusActive: '#00B894',
  statusWarning: '#FDCB6E',

  // For ThemeColors usage in tab layout
  light: {
    text: '#11181C',
    background: '#fff',
    tint: '#6C5CE7',
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: '#6C5CE7',
  },
  dark: {
    text: '#F8FAFC',
    background: '#111827',
    tint: '#6C5CE7',
    icon: '#64748B',
    tabIconDefault: '#64748B',
    tabIconSelected: '#6C5CE7',
  },
};

export const FontSizes = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  xxl: 24,
  xxxl: 28,
  display: 36,
};

export const FontWeights: Record<string, '400' | '500' | '600' | '700' | '800'> = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  xxxl: 40,
};

export const BorderRadius = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 18,
  xxl: 24,
  full: 999,
};

// Platform fonts (for backward compat)
import { Platform } from 'react-native';
export const Fonts = Platform.select({
  ios: { sans: 'system-ui', serif: 'ui-serif', rounded: 'ui-rounded', mono: 'ui-monospace' },
  default: { sans: 'normal', serif: 'serif', rounded: 'normal', mono: 'monospace' },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  },
});
