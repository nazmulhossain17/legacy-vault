// ========================================
// File: app/(tabs)/beneficiaries.tsx
// Beneficiaries Screen
// ========================================

import { Card, StatCard } from '@/components/ui/Card';
import { BeneficiaryCard } from '@/components/ui/ItemCards';
import { BorderRadius, Colors, FontSizes, FontWeights, Spacing } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { router } from 'expo-router';
import React from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function BeneficiariesScreen() {
  const { beneficiaries, deleteBeneficiaryAction } = useApp();

  const verifiedCount = beneficiaries.filter((b) => b.isVerified).length;

  const handleDeleteBeneficiary = (id: string, name: string) => {
    Alert.alert(
      'Remove Beneficiary',
      `Are you sure you want to remove "${name}" as a beneficiary? They will lose access to any assigned items.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => deleteBeneficiaryAction(id),
        },
      ]
    );
  };

  const handleAddBeneficiary = () => {
    Alert.alert('Add Beneficiary', 'Add beneficiary functionality coming soon!');
  };

  const handleEditBeneficiary = (id: string) => {
    Alert.alert('Edit Beneficiary', 'Edit functionality coming soon!');
  };

  const handleAssignItems = (id: string) => {
    Alert.alert('Assign Items', 'Item assignment functionality coming soon!');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backEmoji}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Beneficiaries</Text>
        <TouchableOpacity style={styles.addButton} onPress={handleAddBeneficiary}>
          <Text style={styles.addEmoji}>+</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Info Card */}
        <Card style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <View style={styles.infoIcon}>
              <Text style={styles.shieldEmoji}>🛡️</Text>
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Trusted Legacy Recipients</Text>
              <Text style={styles.infoDescription}>
                These are the people who will receive your digital assets when your
                configured triggers activate. All transfers are secure and verified.
              </Text>
            </View>
          </View>
        </Card>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <StatCard value={beneficiaries.length} label="Total Beneficiaries" />
          <StatCard value={verifiedCount} label="Verified Contacts" />
        </View>

        {/* Beneficiaries List */}
        {beneficiaries.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>👥</Text>
            <Text style={styles.emptyTitle}>No beneficiaries yet</Text>
            <Text style={styles.emptySubtitle}>
              Add trusted contacts who will receive your digital legacy
            </Text>
            <TouchableOpacity
              style={styles.emptyButton}
              onPress={handleAddBeneficiary}
            >
              <Text style={styles.emptyButtonText}>+ Add Beneficiary</Text>
            </TouchableOpacity>
          </View>
        ) : (
          beneficiaries.map((beneficiary) => (
            <BeneficiaryCard
              key={beneficiary.id}
              beneficiary={beneficiary}
              onEdit={() => handleEditBeneficiary(beneficiary.id)}
              onAssignItems={() => handleAssignItems(beneficiary.id)}
              onDelete={() =>
                handleDeleteBeneficiary(beneficiary.id, beneficiary.fullName)
              }
            />
          ))
        )}

        {/* Help Section */}
        <View style={styles.helpSection}>
          <Text style={styles.helpTitle}>How it works</Text>
          <View style={styles.helpItem}>
            <Text style={styles.helpNumber}>1</Text>
            <View style={styles.helpContent}>
              <Text style={styles.helpItemTitle}>Add trusted contacts</Text>
              <Text style={styles.helpItemText}>
                Add family members or trusted friends as beneficiaries
              </Text>
            </View>
          </View>
          <View style={styles.helpItem}>
            <Text style={styles.helpNumber}>2</Text>
            <View style={styles.helpContent}>
              <Text style={styles.helpItemTitle}>Assign items</Text>
              <Text style={styles.helpItemText}>
                Choose which vault items each beneficiary should receive
              </Text>
            </View>
          </View>
          <View style={styles.helpItem}>
            <Text style={styles.helpNumber}>3</Text>
            <View style={styles.helpContent}>
              <Text style={styles.helpItemTitle}>Set up triggers</Text>
              <Text style={styles.helpItemText}>
                Configure when and how items are distributed
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Floating Add Button */}
      <TouchableOpacity style={styles.fab} onPress={handleAddBeneficiary}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  backEmoji: {
    fontSize: 24,
    color: Colors.textPrimary,
  },
  headerTitle: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.bold,
    color: Colors.textPrimary,
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addEmoji: {
    fontSize: 24,
    color: Colors.textPrimary,
    marginTop: -2,
  },
  scrollContent: {
    padding: Spacing.lg,
    paddingBottom: 100,
  },
  infoCard: {
    marginBottom: Spacing.lg,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  infoIcon: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.success + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldEmoji: {
    fontSize: 22,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  infoDescription: {
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
    lineHeight: 20,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing.xxxl,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: Spacing.lg,
  },
  emptyTitle: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.semibold,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  emptySubtitle: {
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
    textAlign: 'center',
    marginBottom: Spacing.xl,
    paddingHorizontal: Spacing.xl,
  },
  emptyButton: {
    backgroundColor: Colors.success,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  emptyButtonText: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.textPrimary,
  },
  helpSection: {
    marginTop: Spacing.xl,
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
  },
  helpTitle: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.textPrimary,
    marginBottom: Spacing.lg,
  },
  helpItem: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  helpNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primary + '20',
    color: Colors.primary,
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.bold,
    textAlign: 'center',
    lineHeight: 28,
  },
  helpContent: {
    flex: 1,
  },
  helpItemTitle: {
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.semibold,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  helpItemText: {
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
  },
  fab: {
    position: 'absolute',
    bottom: Spacing.xxl,
    right: Spacing.xl,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: Colors.success,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  fabText: {
    fontSize: 32,
    color: Colors.textPrimary,
    marginTop: -2,
  },
});