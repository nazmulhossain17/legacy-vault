// ========================================
// File: app/(tabs)/index.tsx
// Dashboard / Home Screen
// ========================================

import { InfoCard, MenuItemCard, StatCard, StatusCard } from '@/components/ui/Card';
import { BorderRadius, FontSizes, FontWeights, Spacing } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { useTheme } from '@/context/ThemeContext';
import { useApp } from '@/context/AppContext';
import { router } from 'expo-router';
import React, { useMemo } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DashboardScreen() {
  const { user, vaultItems, beneficiaries, triggers, logout } = useApp();
  const Colors = useColors();
  const styles = useMemo(() => makeStyles(Colors), [Colors]);
  const { isDark, toggleTheme } = useTheme();

  // Greeting based on time of day
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  }, []);

  const firstName = user?.fullName?.split(' ')[0] ?? 'there';

  // Find the soonest expiring trigger
  const nearestTrigger = useMemo(() =>
    triggers
      .filter((t) => t.isEnabled && t.timeRemaining !== undefined)
      .sort((a, b) => (a.timeRemaining ?? 999) - (b.timeRemaining ?? 999))[0],
    [triggers]
  );

  const activeTriggerCount = triggers.filter((t) => t.status === 'active').length;

  const handleLogout = () => {
    Alert.alert('Lock Vault', 'Are you sure you want to lock your vault and sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Lock & Sign Out',
        style: 'destructive',
        onPress: async () => {
          // logout() clears user → tabs _layout.tsx detects user===null
          // and calls router.replace('/(auth)') — no double navigation needed
          await logout();
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.logoCircle}>
              <Text style={styles.shieldEmoji}>🛡️</Text>
            </View>
            <View>
              <Text style={styles.greeting}>{greeting}, {firstName}</Text>
              <Text style={styles.statusText}>Protected & Secure</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', gap: Spacing.sm }}>
            <TouchableOpacity style={styles.lockBtn} onPress={toggleTheme}>
              <Text style={styles.lockBtnEmoji}>{isDark ? '☀️' : '🌙'}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.lockBtn} onPress={handleLogout}>
              <Text style={styles.lockBtnEmoji}>🔒</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Status Card */}
        <StatusCard
          title={activeTriggerCount > 0 ? 'All Systems Secure' : 'No Active Triggers'}
          subtitle={activeTriggerCount > 0 ? 'Active Protection' : 'Add a trigger to protect your vault'}
          status={activeTriggerCount > 0 ? 'secure' : 'warning'}
          leftInfo={{
            label: 'Stored Items',
            value: String(vaultItems.length),
          }}
          rightInfo={{
            label: 'Next Trigger',
            value: nearestTrigger
              ? `${nearestTrigger.timeRemaining} days`
              : '—',
          }}
        />

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <StatCard value={vaultItems.length} label="Stored Items" />
          <StatCard value={beneficiaries.length} label="Beneficiaries" />
          <StatCard value={activeTriggerCount} label="Active Triggers" />
        </View>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          <MenuItemCard
            icon={<Text style={styles.menuIcon}>🔐</Text>}
            title="Digital Vault"
            subtitle="Passwords, files, and documents"
            badge={vaultItems.length}
            iconBackground={Colors.password + '20'}
            onPress={() => router.push('/(tabs)/vault' as any)}
          />
          <MenuItemCard
            icon={<Text style={styles.menuIcon}>👥</Text>}
            title="Beneficiaries"
            subtitle="Trusted contacts for your legacy"
            badge={beneficiaries.length}
            iconBackground={Colors.success + '20'}
            onPress={() => router.push('/(tabs)/beneficiaries' as any)}
          />
          <MenuItemCard
            icon={<Text style={styles.menuIcon}>⏰</Text>}
            title="Triggers & Rules"
            subtitle="Automated legacy distribution"
            badge={activeTriggerCount}
            iconBackground={Colors.warning + '20'}
            onPress={() => router.push('/(tabs)/triggers' as any)}
          />
        </View>

        {/* Info card */}
        <InfoCard
          icon={<Text style={styles.infoIcon}>🛡️</Text>}
          title="End-to-End Encrypted"
          description="Your vault is protected with bcrypt-hashed credentials and JWT-secured sessions. Only you and your designated beneficiaries can ever access it."
          iconColor={Colors.accent}
        />

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionRow}>
            <TouchableOpacity
              style={styles.quickAction}
              onPress={() => router.push('/(tabs)/vault' as any)}
            >
              <Text style={styles.quickActionEmoji}>➕</Text>
              <Text style={styles.quickActionText}>Add Item</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.quickAction}
              onPress={() => router.push('/(tabs)/beneficiaries' as any)}
            >
              <Text style={styles.quickActionEmoji}>👤</Text>
              <Text style={styles.quickActionText}>Add Contact</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.quickAction}
              onPress={() => router.push('/(tabs)/triggers' as any)}
            >
              <Text style={styles.quickActionEmoji}>⏱️</Text>
              <Text style={styles.quickActionText}>New Trigger</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Account info footer */}
        <View style={styles.accountCard}>
          <View style={styles.accountRow}>
            <Text style={styles.accountLabel}>Signed in as</Text>
            <Text style={styles.accountValue}>{user?.email}</Text>
          </View>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutText}>🔒 Lock Vault & Sign Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}


const makeStyles = (Colors: any) => StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scrollContent: { padding: Spacing.lg, paddingBottom: Spacing.xxxl },
  header: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: Spacing.xl,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  logoCircle: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  shieldEmoji: { fontSize: 22 },
  greeting: {
    fontSize: FontSizes.md, fontWeight: FontWeights.bold, color: Colors.textPrimary,
  },
  statusText: { fontSize: FontSizes.sm, color: Colors.textMuted },
  lockBtn: {
    width: 40, height: 40, borderRadius: BorderRadius.lg,
    backgroundColor: Colors.backgroundCard,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: Colors.border,
  },
  lockBtnEmoji: { fontSize: 18 },
  statsRow: { flexDirection: 'row', gap: Spacing.md, marginBottom: Spacing.xl },
  menuSection: { marginBottom: Spacing.lg },
  menuIcon: { fontSize: 22 },
  infoIcon: { fontSize: 18 },
  quickActions: { marginTop: Spacing.xl },
  sectionTitle: {
    fontSize: FontSizes.md, fontWeight: FontWeights.semibold,
    color: Colors.textPrimary, marginBottom: Spacing.md,
  },
  quickActionRow: { flexDirection: 'row', gap: Spacing.md },
  quickAction: {
    flex: 1, backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg, padding: Spacing.lg,
    alignItems: 'center', gap: Spacing.sm,
  },
  quickActionEmoji: { fontSize: 24 },
  quickActionText: { fontSize: FontSizes.sm, color: Colors.textSecondary },
  accountCard: {
    marginTop: Spacing.xl, backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.xl, padding: Spacing.lg,
    borderWidth: 1, borderColor: Colors.border,
  },
  accountRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: Spacing.md,
  },
  accountLabel: { fontSize: FontSizes.sm, color: Colors.textMuted },
  accountValue: {
    fontSize: FontSizes.sm, color: Colors.textSecondary,
    fontWeight: FontWeights.medium, flexShrink: 1, textAlign: 'right',
  },
  logoutButton: {
    borderRadius: BorderRadius.lg, paddingVertical: Spacing.md,
    alignItems: 'center', backgroundColor: Colors.error + '18',
    borderWidth: 1, borderColor: Colors.error + '40',
  },
  logoutText: {
    fontSize: FontSizes.md, color: Colors.error, fontWeight: FontWeights.medium,
  },
});
