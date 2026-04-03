// app/(tabs)/_layout.tsx — Protected tab layout
import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useApp } from '@/context/AppContext';
import { useColors } from '@/hooks/use-colors';
import { router, Tabs } from 'expo-router';
import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

export default function TabLayout() {
  const Colors = useColors();
  const { user, isLoading } = useApp();

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace('/(auth)' as any);
    }
  }, [isLoading, user]);

  if (isLoading) {
    return (
      <View style={[styles.splash, { backgroundColor: Colors.background }]}>
        <Text style={styles.splashEmoji}>🛡️</Text>
        <ActivityIndicator color={Colors.primary} style={{ marginTop: 24 }} />
        <Text style={[styles.splashText, { color: Colors.textMuted }]}>Loading vault…</Text>
      </View>
    );
  }

  if (!user) return null;

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textMuted,
        tabBarStyle: {
          backgroundColor: Colors.backgroundCard,
          borderTopColor: Colors.border,
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '500' },
        headerShown: false,
        tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen name="index"         options={{ title: 'Home',     tabBarIcon: ({ color }) => <IconSymbol size={26} name="house.fill"     color={color} /> }} />
      <Tabs.Screen name="vault"         options={{ title: 'Vault',    tabBarIcon: ({ color }) => <IconSymbol size={26} name="lock.fill"      color={color} /> }} />
      <Tabs.Screen name="triggers"      options={{ title: 'Triggers', tabBarIcon: ({ color }) => <IconSymbol size={26} name="clock.fill"     color={color} /> }} />
      <Tabs.Screen name="beneficiaries" options={{ title: 'People',   tabBarIcon: ({ color }) => <IconSymbol size={26} name="person.2.fill"  color={color} /> }} />
      <Tabs.Screen name="explore" options={{ href: null }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  splash: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  splashEmoji: { fontSize: 56 },
  splashText: { marginTop: 12, fontSize: 14 },
});
