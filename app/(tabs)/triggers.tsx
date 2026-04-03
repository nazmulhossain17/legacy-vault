// ========================================
// File: app/(tabs)/triggers.tsx
// Triggers & Rules Screen — full CRUD with AsyncStorage
// ========================================

import { Card, StatCard } from '@/components/ui/Card';
import { BorderRadius, FontSizes, FontWeights, Spacing } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { Trigger, useApp } from '@/context/AppContext';
import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PERIOD_OPTIONS = [
  { label: '30 days', days: 30 },
  { label: '3 months', days: 90 },
  { label: '6 months', days: 180 },
  { label: '1 year', days: 365 },
  { label: '2 years', days: 730 },
];

const ACTION_TYPES = ['send', 'notify', 'delete'] as const;

const EMPTY_FORM = {
  name: '',
  inactivityPeriod: 180,
  status: 'active' as Trigger['status'],
  isEnabled: true,
  timeRemaining: 180,
  actionType: 'send' as 'send' | 'notify' | 'delete',
  actionDescription: '',
  targetBeneficiaryId: '',
};

export default function TriggersScreen() {
  const { triggers, beneficiaries, addTrigger, updateTriggerAction, deleteTriggerAction } = useApp();
  const Colors = useColors();
  const styles = useMemo(() => makeStyles(Colors), [Colors]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<Trigger | null>(null);
  const [form, setForm] = useState({ ...EMPTY_FORM });

  const activeTriggers = triggers.filter((t) => t.status === 'active').length;
  const pendingTriggers = triggers.filter((t) => t.status === 'pending').length;
  const totalItems = triggers.reduce(
    (acc, t) => acc + t.actions.reduce((a, act) => a + act.itemIds.length, 0),
    0
  );

  const nearestTrigger = triggers
    .filter((t) => t.isEnabled && t.timeRemaining)
    .sort((a, b) => (a.timeRemaining || 999) - (b.timeRemaining || 999))[0];

  const getBeneficiaryName = (id?: string) => {
    if (!id) return 'All';
    return beneficiaries.find((b) => b.id === id)?.fullName || 'Unknown';
  };

  const getStatusColor = (status: string) => {
    if (status === 'active') return Colors.success;
    if (status === 'pending') return Colors.warning;
    return Colors.textMuted;
  };

  const openAdd = () => {
    setEditingItem(null);
    setForm({ ...EMPTY_FORM });
    setModalVisible(true);
  };

  const openEdit = (t: Trigger) => {
    setEditingItem(t);
    const firstAction = t.actions[0];
    setForm({
      name: t.name,
      inactivityPeriod: t.inactivityPeriod,
      status: t.status,
      isEnabled: t.isEnabled,
      timeRemaining: t.timeRemaining ?? t.inactivityPeriod,
      actionType: (firstAction?.type as 'send' | 'notify' | 'delete') || 'send',
      actionDescription: firstAction?.description || '',
      targetBeneficiaryId: firstAction?.targetBeneficiaryId || '',
    });
    setModalVisible(true);
  };

  const handleSave = async () => {
    if (!form.name.trim()) { Alert.alert('Validation', 'Trigger name is required.'); return; }

    const triggerData: Omit<Trigger, 'id'> = {
      name: form.name.trim(),
      inactivityPeriod: form.inactivityPeriod,
      status: form.status,
      isEnabled: form.isEnabled,
      timeRemaining: form.timeRemaining,
      actions: [
        {
          type: form.actionType,
          description: form.actionDescription.trim() || `${form.actionType} action`,
          targetBeneficiaryId: form.targetBeneficiaryId || undefined,
          itemIds: [],
        },
      ],
    };

    try {
      if (editingItem) {
        await updateTriggerAction(editingItem._id ?? editingItem.id!, triggerData);
      } else {
        await addTrigger(triggerData);
      }
      setModalVisible(false);
    } catch {
      Alert.alert('Error', 'Could not save trigger. Check your connection and try again.');
    }
  };

  const handleToggle = async (id: string, isEnabled: boolean) => {
    try {
      await updateTriggerAction(id, { isEnabled });
    } catch {
      Alert.alert('Error', 'Could not update trigger.');
    }
  };

  const handleDelete = (id: string, name: string) => {
    Alert.alert(
      'Delete Trigger',
      `Are you sure you want to delete "${name}"? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: async () => { try { await deleteTriggerAction(id); } catch { Alert.alert('Error', 'Could not delete trigger.'); } } },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backEmoji}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Triggers & Rules</Text>
        <TouchableOpacity style={styles.addButton} onPress={openAdd}>
          <Text style={styles.addEmoji}>+</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Info Card */}
        <Card style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <View style={styles.infoIcon}><Text style={styles.clockEmoji}>⏰</Text></View>
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Automated Legacy Rules</Text>
              <Text style={styles.infoDescription}>
                Triggers automatically distribute your vault items when conditions are met, such as inactivity or specific dates.
              </Text>
            </View>
          </View>
        </Card>

        {/* Stats */}
        <View style={styles.statsRow}>
          <StatCard value={activeTriggers} label="Active Triggers" />
          <StatCard value={pendingTriggers} label="Pending" />
          <StatCard value={totalItems} label="Items Covered" />
        </View>

        {/* Nearest trigger countdown */}
        {nearestTrigger && (
          <Card style={styles.countdownCard}>
            <Text style={styles.countdownTitle}>⚡ Next Check In</Text>
            <Text style={styles.countdownDays}>{nearestTrigger.timeRemaining} days</Text>
            <Text style={styles.countdownLabel}>{nearestTrigger.name}</Text>
          </Card>
        )}

        {/* Triggers list */}
        {triggers.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>⏰</Text>
            <Text style={styles.emptyTitle}>No triggers yet</Text>
            <Text style={styles.emptySubtitle}>
              Set up automated rules to distribute your vault items to beneficiaries
            </Text>
            <TouchableOpacity style={styles.emptyButton} onPress={openAdd}>
              <Text style={styles.emptyButtonText}>+ Add Trigger</Text>
            </TouchableOpacity>
          </View>
        ) : (
          triggers.map((trigger) => (
            <Card key={trigger.id} style={styles.triggerCard}>
              <View style={styles.triggerHeader}>
                <View style={styles.triggerTitleRow}>
                  <View style={[styles.statusDot, { backgroundColor: getStatusColor(trigger.status) }]} />
                  <Text style={styles.triggerName}>{trigger.name}</Text>
                </View>
                <Switch
                  value={trigger.isEnabled}
                  onValueChange={(v) => handleToggle(trigger.id, v)}
                  trackColor={{ false: Colors.border, true: Colors.primary + '60' }}
                  thumbColor={trigger.isEnabled ? Colors.primary : Colors.textMuted}
                />
              </View>

              {trigger.timeRemaining !== undefined && (
                <View style={styles.timeRow}>
                  <Text style={styles.timeLabel}>⏳</Text>
                  <Text style={styles.timeValue}>{trigger.timeRemaining} days remaining</Text>
                </View>
              )}

              <View style={styles.actionsSection}>
                {trigger.actions.map((action, i) => (
                  <View key={i} style={styles.actionChip}>
                    <Text style={styles.actionEmoji}>
                      {action.type === 'send' ? '📤' : action.type === 'notify' ? '🔔' : '🗑️'}
                    </Text>
                    <Text style={styles.actionText}>
                      {action.description}
                      {action.targetBeneficiaryId
                        ? ` → ${getBeneficiaryName(action.targetBeneficiaryId)}`
                        : ''}
                    </Text>
                  </View>
                ))}
              </View>

              <View style={styles.triggerActions}>
                <TouchableOpacity style={styles.editBtn} onPress={() => openEdit(trigger)}>
                  <Text style={styles.editBtnText}>✏️ Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDelete(trigger.id, trigger.name)}>
                  <Text style={styles.deleteBtnText}>🗑️ Delete</Text>
                </TouchableOpacity>
              </View>
            </Card>
          ))
        )}
      </ScrollView>

      <TouchableOpacity style={styles.fab} onPress={openAdd}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      {/* Add / Edit Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent onRequestClose={() => setModalVisible(false)}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{editingItem ? 'Edit Trigger' : 'New Trigger'}</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.modalClose}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
              <Text style={styles.fieldLabel}>Trigger Name *</Text>
              <TextInput
                style={styles.input}
                value={form.name}
                onChangeText={(v) => setForm((f) => ({ ...f, name: v }))}
                placeholder="e.g. Inactivity - 6 Months"
                placeholderTextColor={Colors.textMuted}
              />

              <Text style={styles.fieldLabel}>Inactivity Period</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: Spacing.md }}>
                {PERIOD_OPTIONS.map((opt) => (
                  <TouchableOpacity
                    key={opt.days}
                    style={[styles.chip, form.inactivityPeriod === opt.days && styles.chipActive]}
                    onPress={() => setForm((f) => ({ ...f, inactivityPeriod: opt.days, timeRemaining: opt.days }))}
                  >
                    <Text style={[styles.chipLabel, form.inactivityPeriod === opt.days && styles.chipLabelActive]}>
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <Text style={styles.fieldLabel}>Action Type</Text>
              <View style={styles.actionRow}>
                {ACTION_TYPES.map((type) => (
                  <TouchableOpacity
                    key={type}
                    style={[styles.actionTypeChip, form.actionType === type && styles.actionTypeChipActive]}
                    onPress={() => setForm((f) => ({ ...f, actionType: type }))}
                  >
                    <Text style={styles.actionTypeEmoji}>
                      {type === 'send' ? '📤' : type === 'notify' ? '🔔' : '🗑️'}
                    </Text>
                    <Text style={[styles.chipLabel, form.actionType === type && styles.chipLabelActive]}>
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.fieldLabel}>Action Description</Text>
              <TextInput
                style={styles.input}
                value={form.actionDescription}
                onChangeText={(v) => setForm((f) => ({ ...f, actionDescription: v }))}
                placeholder="e.g. Send all financial docs"
                placeholderTextColor={Colors.textMuted}
              />

              {beneficiaries.length > 0 && (
                <>
                  <Text style={styles.fieldLabel}>Target Beneficiary</Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: Spacing.md }}>
                    <TouchableOpacity
                      style={[styles.chip, !form.targetBeneficiaryId && styles.chipActive]}
                      onPress={() => setForm((f) => ({ ...f, targetBeneficiaryId: '' }))}
                    >
                      <Text style={[styles.chipLabel, !form.targetBeneficiaryId && styles.chipLabelActive]}>All</Text>
                    </TouchableOpacity>
                    {beneficiaries.map((b) => (
                      <TouchableOpacity
                        key={b.id}
                        style={[styles.chip, form.targetBeneficiaryId === b.id && styles.chipActive]}
                        onPress={() => setForm((f) => ({ ...f, targetBeneficiaryId: b.id }))}
                      >
                        <Text style={[styles.chipLabel, form.targetBeneficiaryId === b.id && styles.chipLabelActive]}>
                          {b.fullName}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </>
              )}

              <View style={styles.enableRow}>
                <Text style={styles.enableLabel}>Enable trigger immediately</Text>
                <Switch
                  value={form.isEnabled}
                  onValueChange={(v) => setForm((f) => ({ ...f, isEnabled: v }))}
                  trackColor={{ false: Colors.border, true: Colors.primary + '60' }}
                  thumbColor={form.isEnabled ? Colors.primary : Colors.textMuted}
                />
              </View>

              <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>{editingItem ? '✓ Save Changes' : '+ Create Trigger'}</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}


const makeStyles = (Colors: any) => StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md },
  backEmoji: { fontSize: 24, color: Colors.textPrimary },
  headerTitle: { fontSize: FontSizes.xl, fontWeight: FontWeights.bold, color: Colors.textPrimary },
  addButton: { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.warning, alignItems: 'center', justifyContent: 'center' },
  addEmoji: { fontSize: 24, color: Colors.textPrimary, marginTop: -2 },
  scrollContent: { padding: Spacing.lg, paddingBottom: 100 },
  infoCard: { marginBottom: Spacing.lg },
  infoHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md },
  infoIcon: { width: 44, height: 44, borderRadius: BorderRadius.lg, backgroundColor: Colors.warning + '20', alignItems: 'center', justifyContent: 'center' },
  clockEmoji: { fontSize: 22 },
  infoContent: { flex: 1 },
  infoTitle: { fontSize: FontSizes.md, fontWeight: FontWeights.semibold, color: Colors.textPrimary, marginBottom: Spacing.xs },
  infoDescription: { fontSize: FontSizes.sm, color: Colors.textMuted, lineHeight: 20 },
  statsRow: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.xl },
  countdownCard: { marginBottom: Spacing.xl, alignItems: 'center', paddingVertical: Spacing.xl },
  countdownTitle: { fontSize: FontSizes.sm, color: Colors.textMuted, marginBottom: Spacing.sm },
  countdownDays: { fontSize: 42, fontWeight: FontWeights.bold, color: Colors.primary },
  countdownLabel: { fontSize: FontSizes.sm, color: Colors.textSecondary, marginTop: Spacing.xs },
  emptyState: { alignItems: 'center', paddingVertical: Spacing.xxxl },
  emptyEmoji: { fontSize: 48, marginBottom: Spacing.lg },
  emptyTitle: { fontSize: FontSizes.lg, fontWeight: FontWeights.semibold, color: Colors.textPrimary, marginBottom: Spacing.sm },
  emptySubtitle: { fontSize: FontSizes.sm, color: Colors.textMuted, textAlign: 'center', marginBottom: Spacing.xl, paddingHorizontal: Spacing.xl },
  emptyButton: { backgroundColor: Colors.warning, borderRadius: BorderRadius.lg, paddingHorizontal: Spacing.xl, paddingVertical: Spacing.md },
  emptyButtonText: { fontSize: FontSizes.md, fontWeight: FontWeights.semibold, color: Colors.textPrimary },
  triggerCard: { marginBottom: Spacing.md },
  triggerHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.sm },
  triggerTitleRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, flex: 1 },
  statusDot: { width: 8, height: 8, borderRadius: 4 },
  triggerName: { fontSize: FontSizes.md, fontWeight: FontWeights.semibold, color: Colors.textPrimary, flex: 1 },
  timeRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, marginBottom: Spacing.sm },
  timeLabel: { fontSize: 14 },
  timeValue: { fontSize: FontSizes.sm, color: Colors.textSecondary },
  actionsSection: { gap: Spacing.xs, marginBottom: Spacing.md },
  actionChip: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, backgroundColor: Colors.background, borderRadius: BorderRadius.sm, padding: Spacing.sm },
  actionEmoji: { fontSize: 14 },
  actionText: { fontSize: FontSizes.sm, color: Colors.textSecondary, flex: 1 },
  triggerActions: { flexDirection: 'row', gap: Spacing.sm },
  editBtn: { flex: 1, paddingVertical: Spacing.sm, borderRadius: BorderRadius.md, backgroundColor: Colors.primary + '20', alignItems: 'center' },
  editBtnText: { fontSize: FontSizes.sm, color: Colors.primary, fontWeight: FontWeights.semibold },
  deleteBtn: { flex: 1, paddingVertical: Spacing.sm, borderRadius: BorderRadius.md, backgroundColor: Colors.error + '20', alignItems: 'center' },
  deleteBtnText: { fontSize: FontSizes.sm, color: Colors.error, fontWeight: FontWeights.semibold },
  fab: { position: 'absolute', bottom: Spacing.xxl, right: Spacing.xl, width: 56, height: 56, borderRadius: 28, backgroundColor: Colors.warning, alignItems: 'center', justifyContent: 'center', elevation: 8, shadowColor: Colors.warning, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 },
  fabText: { fontSize: 32, color: Colors.textPrimary, marginTop: -2 },
  // Modal
  modalOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.6)' },
  modalSheet: { backgroundColor: Colors.backgroundCard, borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingHorizontal: Spacing.lg, paddingTop: Spacing.lg, maxHeight: '90%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.lg },
  modalTitle: { fontSize: FontSizes.lg, fontWeight: FontWeights.bold, color: Colors.textPrimary },
  modalClose: { fontSize: 20, color: Colors.textMuted, padding: 4 },
  fieldLabel: { fontSize: FontSizes.sm, fontWeight: FontWeights.semibold, color: Colors.textSecondary, marginBottom: Spacing.xs, marginTop: Spacing.md },
  input: { backgroundColor: Colors.background, borderRadius: BorderRadius.md, borderWidth: 1, borderColor: Colors.border, paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm + 2, fontSize: FontSizes.md, color: Colors.textPrimary },
  chip: { paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm, borderRadius: BorderRadius.full, borderWidth: 1, borderColor: Colors.border, backgroundColor: Colors.background, marginRight: Spacing.sm },
  chipActive: { borderColor: Colors.primary, backgroundColor: Colors.primary + '25' },
  chipLabel: { fontSize: FontSizes.sm, color: Colors.textSecondary },
  chipLabelActive: { color: Colors.primary, fontWeight: FontWeights.semibold },
  actionRow: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.md },
  actionTypeChip: { flex: 1, alignItems: 'center', paddingVertical: Spacing.sm, borderRadius: BorderRadius.md, borderWidth: 1, borderColor: Colors.border, backgroundColor: Colors.background },
  actionTypeChipActive: { borderColor: Colors.primary, backgroundColor: Colors.primary + '25' },
  actionTypeEmoji: { fontSize: 20, marginBottom: 2 },
  enableRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: Spacing.lg },
  enableLabel: { fontSize: FontSizes.md, color: Colors.textPrimary },
  saveButton: { backgroundColor: Colors.warning, borderRadius: BorderRadius.lg, paddingVertical: Spacing.md, alignItems: 'center', marginTop: Spacing.xl },
  saveButtonText: { fontSize: FontSizes.md, fontWeight: FontWeights.bold, color: Colors.textPrimary },
});
