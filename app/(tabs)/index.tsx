// ========================================
// File: app/(tabs)/index.tsx
// Dashboard / Home Screen
// ========================================

import { InfoCard, MenuItemCard, StatCard, StatusCard } from '@/components/ui/Card';
import { BorderRadius, Colors, FontSizes, FontWeights, Spacing } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { router } from 'expo-router';
import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function DashboardScreen() {
  const { user, stats, vaultItems, beneficiaries, triggers, logout } = useApp();

  const handleLogout = async () => {
    await logout();
    router.replace('/(auth)');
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
              <Text style={styles.appName}>Legacy Vault</Text>
              <Text style={styles.statusText}>Protected & Secure</Text>
            </View>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.iconButton}>
              <Text style={styles.buttonEmoji}>🔔</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Text style={styles.buttonEmoji}>☀️</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Status Card */}
        <StatusCard
          title="All Systems Secure"
          subtitle="Active Protection"
          status="secure"
          leftInfo={{
            label: 'Last Activity',
            value: '2 hours ago',
          }}
          rightInfo={{
            label: 'Next Check',
            value: '4 months, 12 days',
          }}
        />

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <StatCard value={vaultItems.length} label="Stored Items" />
          <StatCard value={beneficiaries.length} label="Beneficiaries" />
          <StatCard
            value={triggers.filter((t) => t.status === 'active').length}
            label="Active Triggers"
          />
        </View>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          <MenuItemCard
            icon={<Text style={styles.menuIcon}>🔐</Text>}
            title="Digital Vault"
            subtitle="Passwords, files, and documents"
            badge={vaultItems.length}
            iconBackground={Colors.password + '20'}
            onPress={() => router.push('/(tabs)/vault')}
          />

          <MenuItemCard
            icon={<Text style={styles.menuIcon}>👥</Text>}
            title="Beneficiaries"
            subtitle="Trusted contacts for your legacy"
            badge={beneficiaries.length}
            iconBackground={Colors.success + '20'}
            onPress={() => router.push('/(tabs)/beneficiaries')}
          />

          <MenuItemCard
            icon={<Text style={styles.menuIcon}>⏰</Text>}
            title="Triggers & Rules"
            subtitle="Automated legacy distribution"
            badge={triggers.filter((t) => t.status === 'active').length}
            iconBackground={Colors.warning + '20'}
            onPress={() => router.push('/(tabs)/triggers')}
          />
        </View>

        {/* Info Card */}
        <InfoCard
          icon={<Text style={styles.infoIcon}>🛡️</Text>}
          title="End-to-End Encryption"
          description="Your data is encrypted with military-grade security. Only you and your designated beneficiaries can access it."
          iconColor={Colors.accent}
        />

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionRow}>
            <TouchableOpacity
              style={styles.quickAction}
              onPress={() => router.push('/(tabs)/vault')}
            >
              <Text style={styles.quickActionEmoji}>➕</Text>
              <Text style={styles.quickActionText}>Add Item</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.quickAction}
              onPress={() => router.push('/(tabs)/beneficiaries')}
            >
              <Text style={styles.quickActionEmoji}>👤</Text>
              <Text style={styles.quickActionText}>Add Contact</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.quickAction}
              onPress={() => router.push('/(tabs)/triggers')}
            >
              <Text style={styles.quickActionEmoji}>⏱️</Text>
              <Text style={styles.quickActionText}>New Trigger</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>🔒 Lock Vault</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    padding: Spacing.lg,
    paddingBottom: Spacing.xxxl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  logoCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldEmoji: {
    fontSize: 22,
  },
  appName: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.bold,
    color: Colors.textPrimary,
  },
  statusText: {
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
  },
  headerRight: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.backgroundCard,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonEmoji: {
    fontSize: 18,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  menuSection: {
    marginBottom: Spacing.lg,
  },
  menuIcon: {
    fontSize: 22,
  },
  infoIcon: {
    fontSize: 18,
  },
  quickActions: {
    marginTop: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  quickActionRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  quickAction: {
    flex: 1,
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    alignItems: 'center',
    gap: Spacing.sm,
  },
  quickActionEmoji: {
    fontSize: 24,
  },
  quickActionText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  logoutButton: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    alignItems: 'center',
    marginTop: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  logoutText: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    fontWeight: FontWeights.medium,
  },
});