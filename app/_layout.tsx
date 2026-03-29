// app/_layout.tsx

import { AppProvider } from '@/context/AppContext';
import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <ThemeProvider value={DarkTheme}>
          <StatusBar style="light" />
          <Slot />
        </ThemeProvider>
      </AppProvider>
    </SafeAreaProvider>
  );
}
