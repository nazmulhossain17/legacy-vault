// hooks/use-colors.ts
// Returns the correct color palette based on the current theme.
import { DarkColors, LightColors } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';

export function useColors() {
  const { isDark } = useTheme();
  return isDark ? DarkColors : LightColors;
}
