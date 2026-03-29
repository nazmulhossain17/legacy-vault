// ========================================
// File: app/(tabs)/triggers.tsx
// Triggers & Rules Screen
// ========================================

import { Card, StatCard } from '@/components/ui/Card';
import { BorderRadius, Colors, FontSizes, FontWeights, Spacing } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { router } from 'expo-router';
import React from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function TriggersScreen() {
  const { triggers, beneficiaries, updateTriggerAction, deleteTriggerAction } = useApp();

  const activeTriggers = triggers.filter((t) => t.status === 'active').length;
  const pendingTriggers = triggers.filter((t) => t.status === 'pending').length;
  const totalItems = triggers.reduce((acc, t) => acc + t.actions.reduce((a, action) => a + action.itemIds.length, 0), 0);

  // Find the nearest trigger check
  const nearestTrigger = triggers
    .filter((t) => t.isEnabled && t.timeRemaining)
    .sort((a, b) => (a.timeRemaining || 999) - (b.timeRemaining || 999))[0];

  const handleToggleTrigger = async (id: string, isEnabled: boolean) => {
    await updateTriggerAction(id, { isEnabled });
  };

  const handleDeleteTrigger = (id: string, name: string) => {
    Alert.alert(
      'Delete Trigger',
      `Are you sure you want to delete "${name}"? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteTriggerAction(id),
        },
      ]
    );
  };

  const handleAddTrigger = () => {
    Alert.alert('Add Trigger', 'Add trigger functionality coming soon!');
  };

  const handleEditTrigger = (id: string) => {
    Alert.alert('Edit Trigger', 'Edit functionality coming soon!');
  };

  const getBeneficiaryName = (id?: string) => {
    if (!id) return 'Unknown';
    const beneficiary = beneficiaries.find((b) => b.id === id);
    return beneficiary?.fullName || 'Unknown';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return Colors.success;
      case 'pending':
        return Colors.warning;
      default:
        return Colors.textMuted;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backEmoji}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Triggers & Rules</Text>
        <TouchableOpacity style={styles.addButton} onPress={handleAddTrigger}>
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
              <Text style={styles.clockEmoji}>⏰</Text>
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Automated Legacy Distribution</Text>
              <Text style={styles.infoDescription}>
                Triggers automatically activate based on your activity. If you don't
                log in within the specified period, your designated actions will execute.
              </Text>
            </View>
          </View>
        </Card>

        {/* Next Trigger Check */}
        {nearestTrigger && (
          <View style={styles.nextCheckCard}>
            <View style={styles.nextCheckHeader}>
              <View style={styles.nextCheckIndicator}>
                <View style={styles.nextCheckDot} />
                <Text style={styles.nextCheckLabel}>Next Trigger Check</Text>
              </View>
              <TouchableOpacity style={styles.calendarButton}>
                <Text style={styles.calendarEmoji}>📅</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.nextCheckDays}>{nearestTrigger.timeRemaining} days</Text>
            <Text style={styles.nextCheckSubtext}>
              Your earliest trigger will check in {nearestTrigger.timeRemaining} days.
              Stay active to prevent activation.
            </Text>
          </View>
        )}

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <StatCard value={activeTriggers} label="Active" />
          <StatCard value={pendingTriggers} label="Pending" />
          <StatCard value={totalItems} label="Items" />
        </View>

        {/* Triggers List */}
        {triggers.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>⏱️</Text>
            <Text style={styles.emptyTitle}>No triggers yet</Text>
            <Text style={styles.emptySubtitle}>
              Create triggers to automate your legacy distribution
            </Text>
            <TouchableOpacity style={styles.emptyButton} onPress={handleAddTrigger}>
              <Text style={styles.emptyButtonText}>+ Create Trigger</Text>
            </TouchableOpacity>
          </View>
        ) : (
          triggers.map((trigger) => (
            <View key={trigger.id} style={styles.triggerCard}>
              {/* Trigger Header */}
              <View style={styles.triggerHeader}>
                <View style={[styles.triggerIcon, { backgroundColor: Colors.warning + '20' }]}>
                  <Text style={styles.triggerEmoji}>⏰</Text>
                </View>
                <View style={styles.triggerInfo}>
                  <Text style={styles.triggerName}>{trigger.name}</Text>
                  <Text style={styles.triggerDescription}>
                    No login for {trigger.inactivityPeriod} days
                  </Text>
                </View>
                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: getStatusColor(trigger.status) + '20' },
                  ]}
                >
                  <Text
                    style={[styles.statusText, { color: getStatusColor(trigger.status) }]}
                  >
                    {trigger.status}
                  </Text>
                </View>
              </View>

              {/* Time Remaining */}
              {trigger.timeRemaining && (
                <View style={styles.timeRow}>
                  <Text style={styles.timeLabel}>Time remaining</Text>
                  <Text style={styles.timeValue}>{trigger.timeRemaining} days</Text>
                </View>
              )}

              {/* Actions */}
              <View style={styles.actionsSection}>
                {trigger.actions.map((action, index) => (
                  <View key={index} style={styles.actionItem}>
                    <Text style={styles.actionIcon}>
                      {action.type === 'send' ? '📤' : action.type === 'delete' ? '🗑️' : '🔔'}
                    </Text>
                    <Text style={styles.actionText}>{action.description}</Text>
                  </View>
                ))}
                {trigger.actions.some((a) => a.targetBeneficiaryId) && (
                  <View style={styles.beneficiaryRow}>
                    <Text style={styles.beneficiaryIcon}>👤</Text>
                    <Text style={styles.beneficiaryName}>
                      {getBeneficiaryName(trigger.actions[0].targetBeneficiaryId)}
                    </Text>
                  </View>
                )}
                <View style={styles.itemTags}>
                  {trigger.actions[0]?.itemIds.slice(0, 2).map((_, idx) => (
                    <View key={idx} style={styles.itemTag}>
                      <Text style={styles.itemTagText}>
                        {idx === 0 ? 'Family Photos (2024)' : 'Vacation Photos'}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>

              {/* Footer */}
              <View style={styles.triggerFooter}>
                <View style={styles.enabledRow}>
                  <Text style={styles.enabledLabel}>Enabled</Text>
                  <Switch
                    value={trigger.isEnabled}
                    onValueChange={(value) => handleToggleTrigger(trigger.id, value)}
                    trackColor={{ false: Colors.border, true: Colors.success }}
                    thumbColor={Colors.textPrimary}
                  />
                </View>
                <View style={styles.footerButtons}>
                  <TouchableOpacity
                    style={styles.editButton}
                    onPress={() => handleEditTrigger(trigger.id)}
                  >
                    <Text style={styles.editButtonText}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => handleDeleteTrigger(trigger.id, trigger.name)}
                  >
                    <Text style={styles.deleteEmoji}>🗑️</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))
        )}

        {/* Help Section */}
        <View style={styles.helpCard}>
          <Text style={styles.helpTitle}>Understanding Triggers</Text>
          <View style={styles.helpItem}>
            <Text style={styles.helpIcon}>⏳</Text>
            <View style={styles.helpContent}>
              <Text style={styles.helpItemTitle}>Inactivity Triggers</Text>
              <Text style={styles.helpItemText}>
                Activate after a period of no login activity
              </Text>
            </View>
          </View>
          <View style={styles.helpItem}>
            <Text style={styles.helpIcon}>📅</Text>
            <View style={styles.helpContent}>
              <Text style={styles.helpItemTitle}>Date Triggers</Text>
              <Text style={styles.helpItemText}>
                Activate on a specific date you set
              </Text>
            </View>
          </View>
          <View style={styles.helpItem}>
            <Text style={styles.helpIcon}>🔔</Text>
            <View style={styles.helpContent}>
              <Text style={styles.helpItemTitle}>Notifications</Text>
              <Text style={styles.helpItemText}>
                You'll be notified before any trigger activates
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Floating Add Button */}
      <TouchableOpacity style={styles.fab} onPress={handleAddTrigger}>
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
    backgroundColor: Colors.warning,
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
    backgroundColor: Colors.warning + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clockEmoji: {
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
  nextCheckCard: {
    backgroundColor: Colors.warning + '15',
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.warning + '30',
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  nextCheckHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  nextCheckIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  nextCheckDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.warning,
  },
  nextCheckLabel: {
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.semibold,
    color: Colors.warning,
  },
  calendarButton: {
    padding: Spacing.xs,
  },
  calendarEmoji: {
    fontSize: 20,
  },
  nextCheckDays: {
    fontSize: 36,
    fontWeight: FontWeights.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  nextCheckSubtext: {
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
    lineHeight: 20,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  triggerCard: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  triggerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  triggerIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  triggerEmoji: {
    fontSize: 20,
  },
  triggerInfo: {
    flex: 1,
  },
  triggerName: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  triggerDescription: {
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
  },
  statusBadge: {
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  statusText: {
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.semibold,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  timeLabel: {
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
  },
  timeValue: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.bold,
    color: Colors.textPrimary,
  },
  actionsSection: {
    paddingVertical: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  actionIcon: {
    fontSize: 16,
    marginRight: Spacing.sm,
  },
  actionText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  beneficiaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  beneficiaryIcon: {
    fontSize: 14,
    marginRight: Spacing.sm,
  },
  beneficiaryName: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  itemTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  itemTag: {
    backgroundColor: Colors.backgroundElevated,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  itemTagText: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
  },
  triggerFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  enabledRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  enabledLabel: {
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
  },
  footerButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  editButton: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  editButtonText: {
    fontSize: FontSizes.sm,
    color: Colors.textPrimary,
  },
  deleteEmoji: {
    fontSize: 18,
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
  },
  emptyButton: {
    backgroundColor: Colors.warning,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  emptyButtonText: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.background,
  },
  helpCard: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginTop: Spacing.lg,
  },
  helpTitle: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.textPrimary,
    marginBottom: Spacing.lg,
  },
  helpItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.lg,
  },
  helpIcon: {
    fontSize: 20,
    marginRight: Spacing.md,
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
    backgroundColor: Colors.warning,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: Colors.warning,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  fabText: {
    fontSize: 32,
    color: Colors.background,
    marginTop: -2,
  },
});