// ========================================
// File: app/(tabs)/beneficiaries.tsx
// Beneficiaries Screen — full CRUD with AsyncStorage
// ========================================

import { Card, StatCard } from '@/components/ui/Card';
import { BeneficiaryCard } from '@/components/ui/ItemCards';
import { BorderRadius, FontSizes, FontWeights, Spacing } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { Beneficiary, useApp } from '@/context/AppContext';
import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const RELATIONSHIPS = ['Spouse', 'Child', 'Parent', 'Sibling', 'Friend', 'Lawyer', 'Other'];

const EMPTY_FORM = {
  fullName: '',
  email: '',
  phone: '',
  relationship: 'Child',
};

export default function BeneficiariesScreen() {
  const { beneficiaries, addBeneficiary, updateBeneficiary, deleteBeneficiaryAction } = useApp();
  const Colors = useColors();
  const styles = useMemo(() => makeStyles(Colors), [Colors]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<Beneficiary | null>(null);
  const [form, setForm] = useState({ ...EMPTY_FORM });

  const verifiedCount = beneficiaries.filter((b) => b.isVerified).length;

  const openAdd = () => {
    setEditingItem(null);
    setForm({ ...EMPTY_FORM });
    setModalVisible(true);
  };

  const openEdit = (b: Beneficiary) => {
    setEditingItem(b);
    setForm({ fullName: b.fullName, email: b.email, phone: b.phone, relationship: b.relationship });
    setModalVisible(true);
  };

  const handleSave = async () => {
    if (!form.fullName.trim()) { Alert.alert('Validation', 'Full name is required.'); return; }
    if (!form.email.trim()) { Alert.alert('Validation', 'Email is required.'); return; }

    const payload = {
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      relationship: form.relationship,
    };

    try {
      if (editingItem) {
        await updateBeneficiary(editingItem._id ?? editingItem.id!, payload);
      } else {
        await addBeneficiary(payload);
      }
      setModalVisible(false);
    } catch {
      Alert.alert('Error', 'Could not save beneficiary. Check your connection and try again.');
    }
  };

  const handleDelete = (id: string, name: string) => {
    Alert.alert(
      'Remove Beneficiary',
      `Are you sure you want to remove "${name}"? They will lose access to any assigned items.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Remove', style: 'destructive', onPress: async () => { try { await deleteBeneficiaryAction(id); } catch { Alert.alert('Error', 'Could not remove beneficiary.'); } } },
      ]
    );
  };

  const handleAssignItems = (id: string) => {
    Alert.alert('Assign Items', 'Go to the Vault screen to assign items to beneficiaries.');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backEmoji}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Beneficiaries</Text>
        <TouchableOpacity style={styles.addButton} onPress={openAdd}>
          <Text style={styles.addEmoji}>+</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Card style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <View style={styles.infoIcon}><Text style={styles.shieldEmoji}>🛡️</Text></View>
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Trusted Legacy Recipients</Text>
              <Text style={styles.infoDescription}>
                These are the people who will receive your digital assets when your configured triggers activate.
              </Text>
            </View>
          </View>
        </Card>

        <View style={styles.statsRow}>
          <StatCard value={beneficiaries.length} label="Total Beneficiaries" />
          <StatCard value={verifiedCount} label="Verified Contacts" />
        </View>

        {beneficiaries.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>👥</Text>
            <Text style={styles.emptyTitle}>No beneficiaries yet</Text>
            <Text style={styles.emptySubtitle}>Add trusted contacts who will receive your digital legacy</Text>
            <TouchableOpacity style={styles.emptyButton} onPress={openAdd}>
              <Text style={styles.emptyButtonText}>+ Add Beneficiary</Text>
            </TouchableOpacity>
          </View>
        ) : (
          beneficiaries.map((b) => (
            <BeneficiaryCard
              key={b.id}
              beneficiary={b}
              onEdit={() => openEdit(b)}
              onAssignItems={() => handleAssignItems(b.id)}
              onDelete={() => handleDelete(b.id, b.fullName)}
            />
          ))
        )}

        <View style={styles.helpSection}>
          <Text style={styles.helpTitle}>How it works</Text>
          {[
            ['1', 'Add trusted contacts', 'Add family members or trusted friends as beneficiaries'],
            ['2', 'Assign items', 'Choose which vault items each beneficiary should receive'],
            ['3', 'Set up triggers', 'Configure when and how items are distributed'],
          ].map(([num, title, text]) => (
            <View key={num} style={styles.helpItem}>
              <Text style={styles.helpNumber}>{num}</Text>
              <View style={styles.helpContent}>
                <Text style={styles.helpItemTitle}>{title}</Text>
                <Text style={styles.helpItemText}>{text}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.fab} onPress={openAdd}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      {/* Add / Edit Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent onRequestClose={() => setModalVisible(false)}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{editingItem ? 'Edit Beneficiary' : 'Add Beneficiary'}</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.modalClose}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 32 }}>
              <Text style={styles.fieldLabel}>Full Name *</Text>
              <TextInput
                style={styles.input}
                value={form.fullName}
                onChangeText={(v) => setForm((f) => ({ ...f, fullName: v }))}
                placeholder="e.g. Sarah Johnson"
                placeholderTextColor={Colors.textMuted}
              />

              <Text style={styles.fieldLabel}>Email *</Text>
              <TextInput
                style={styles.input}
                value={form.email}
                onChangeText={(v) => setForm((f) => ({ ...f, email: v }))}
                placeholder="email@example.com"
                placeholderTextColor={Colors.textMuted}
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <Text style={styles.fieldLabel}>Phone</Text>
              <TextInput
                style={styles.input}
                value={form.phone}
                onChangeText={(v) => setForm((f) => ({ ...f, phone: v }))}
                placeholder="+1 (555) 000-0000"
                placeholderTextColor={Colors.textMuted}
                keyboardType="phone-pad"
              />

              <Text style={styles.fieldLabel}>Relationship</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: Spacing.md }}>
                {RELATIONSHIPS.map((rel) => (
                  <TouchableOpacity
                    key={rel}
                    style={[styles.relChip, form.relationship === rel && styles.relChipActive]}
                    onPress={() => setForm((f) => ({ ...f, relationship: rel }))}
                  >
                    <Text style={[styles.relChipLabel, form.relationship === rel && styles.relChipLabelActive]}>
                      {rel}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>{editingItem ? '✓ Save Changes' : '+ Add Beneficiary'}</Text>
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
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md,
  },
  backEmoji: { fontSize: 24, color: Colors.textPrimary },
  headerTitle: { fontSize: FontSizes.xl, fontWeight: FontWeights.bold, color: Colors.textPrimary },
  addButton: { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.success, alignItems: 'center', justifyContent: 'center' },
  addEmoji: { fontSize: 24, color: Colors.textPrimary, marginTop: -2 },
  scrollContent: { padding: Spacing.lg, paddingBottom: 100 },
  infoCard: { marginBottom: Spacing.lg },
  infoHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md },
  infoIcon: { width: 44, height: 44, borderRadius: BorderRadius.lg, backgroundColor: Colors.success + '20', alignItems: 'center', justifyContent: 'center' },
  shieldEmoji: { fontSize: 22 },
  infoContent: { flex: 1 },
  infoTitle: { fontSize: FontSizes.md, fontWeight: FontWeights.semibold, color: Colors.textPrimary, marginBottom: Spacing.xs },
  infoDescription: { fontSize: FontSizes.sm, color: Colors.textMuted, lineHeight: 20 },
  statsRow: { flexDirection: 'row', gap: Spacing.md, marginBottom: Spacing.xl },
  emptyState: { alignItems: 'center', paddingVertical: Spacing.xxxl },
  emptyEmoji: { fontSize: 48, marginBottom: Spacing.lg },
  emptyTitle: { fontSize: FontSizes.lg, fontWeight: FontWeights.semibold, color: Colors.textPrimary, marginBottom: Spacing.sm },
  emptySubtitle: { fontSize: FontSizes.sm, color: Colors.textMuted, textAlign: 'center', marginBottom: Spacing.xl, paddingHorizontal: Spacing.xl },
  emptyButton: { backgroundColor: Colors.success, borderRadius: BorderRadius.lg, paddingHorizontal: Spacing.xl, paddingVertical: Spacing.md },
  emptyButtonText: { fontSize: FontSizes.md, fontWeight: FontWeights.semibold, color: Colors.textPrimary },
  helpSection: { marginTop: Spacing.xl, backgroundColor: Colors.backgroundCard, borderRadius: BorderRadius.xl, padding: Spacing.lg },
  helpTitle: { fontSize: FontSizes.md, fontWeight: FontWeights.semibold, color: Colors.textPrimary, marginBottom: Spacing.lg },
  helpItem: { flexDirection: 'row', gap: Spacing.md, marginBottom: Spacing.lg },
  helpNumber: { width: 28, height: 28, borderRadius: 14, backgroundColor: Colors.primary + '20', color: Colors.primary, fontSize: FontSizes.sm, fontWeight: FontWeights.bold, textAlign: 'center', lineHeight: 28 },
  helpContent: { flex: 1 },
  helpItemTitle: { fontSize: FontSizes.sm, fontWeight: FontWeights.semibold, color: Colors.textPrimary, marginBottom: Spacing.xs },
  helpItemText: { fontSize: FontSizes.sm, color: Colors.textMuted },
  fab: { position: 'absolute', bottom: Spacing.xxl, right: Spacing.xl, width: 56, height: 56, borderRadius: 28, backgroundColor: Colors.success, alignItems: 'center', justifyContent: 'center', elevation: 8, shadowColor: Colors.success, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 },
  fabText: { fontSize: 32, color: Colors.textPrimary, marginTop: -2 },
  // Modal
  modalOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.6)' },
  modalSheet: { backgroundColor: Colors.backgroundCard, borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingHorizontal: Spacing.lg, paddingTop: Spacing.lg, maxHeight: '85%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.lg },
  modalTitle: { fontSize: FontSizes.lg, fontWeight: FontWeights.bold, color: Colors.textPrimary },
  modalClose: { fontSize: 20, color: Colors.textMuted, padding: 4 },
  fieldLabel: { fontSize: FontSizes.sm, fontWeight: FontWeights.semibold, color: Colors.textSecondary, marginBottom: Spacing.xs, marginTop: Spacing.md },
  input: { backgroundColor: Colors.background, borderRadius: BorderRadius.md, borderWidth: 1, borderColor: Colors.border, paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm + 2, fontSize: FontSizes.md, color: Colors.textPrimary },
  relChip: { paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm, borderRadius: BorderRadius.full, borderWidth: 1, borderColor: Colors.border, backgroundColor: Colors.background, marginRight: Spacing.sm },
  relChipActive: { borderColor: Colors.success, backgroundColor: Colors.success + '25' },
  relChipLabel: { fontSize: FontSizes.sm, color: Colors.textSecondary },
  relChipLabelActive: { color: Colors.success, fontWeight: FontWeights.semibold },
  saveButton: { backgroundColor: Colors.success, borderRadius: BorderRadius.lg, paddingVertical: Spacing.md, alignItems: 'center', marginTop: Spacing.xl },
  saveButtonText: { fontSize: FontSizes.md, fontWeight: FontWeights.bold, color: Colors.textPrimary },
});
