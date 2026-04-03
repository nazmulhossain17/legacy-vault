// ========================================
// File: app/(tabs)/vault.tsx
// Digital Vault Screen — full CRUD with AsyncStorage
// ========================================

import { SearchInput } from '@/components/ui/Input';
import { FilterChip, VaultItemCard } from '@/components/ui/ItemCards';
import { BorderRadius, FontSizes, FontWeights, Spacing } from '@/constants/theme';
import { useColors } from '@/hooks/use-colors';
import { VaultItem, VaultItemType, useApp } from '@/context/AppContext';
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

const CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'password', label: 'Passwords' },
  { key: 'document', label: 'Docs' },
  { key: 'photo', label: 'Photos' },
  { key: 'card', label: 'Cards' },
  { key: 'note', label: 'Notes' },
];

const TYPE_OPTIONS: { key: VaultItemType; label: string; emoji: string }[] = [
  { key: 'password', label: 'Password', emoji: '🔑' },
  { key: 'document', label: 'Document', emoji: '📄' },
  { key: 'photo', label: 'Photo', emoji: '🖼️' },
  { key: 'card', label: 'Card', emoji: '💳' },
  { key: 'note', label: 'Note', emoji: '📝' },
];

const EMPTY_FORM = {
  type: 'password' as VaultItemType,
  title: '',
  category: '',
  username: '',
  password: '',
  url: '',
  notes: '',
};

export default function VaultScreen() {
  const { vaultItems, addVaultItem, updateVaultItem, deleteItem } = useApp();
  const Colors = useColors();
  const styles = useMemo(() => makeStyles(Colors), [Colors]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<VaultItem | null>(null);
  const [form, setForm] = useState({ ...EMPTY_FORM });

  const filteredItems = useMemo(() => {
    let items = [...vaultItems];
    if (activeFilter !== 'all') items = items.filter((i) => i.type === activeFilter);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (i) => i.title.toLowerCase().includes(q) || i.category.toLowerCase().includes(q)
      );
    }
    items.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    return items;
  }, [vaultItems, activeFilter, searchQuery]);

  const openAdd = () => {
    setEditingItem(null);
    setForm({ ...EMPTY_FORM });
    setModalVisible(true);
  };

  const openEdit = (item: VaultItem) => {
    setEditingItem(item);
    setForm({
      type: item.type,
      title: item.title,
      category: item.category,
      username: item.username || '',
      password: item.password || '',
      url: item.url || '',
      notes: item.notes || '',
    });
    setModalVisible(true);
  };

  const handleSave = async () => {
    if (!form.title.trim()) {
      Alert.alert('Validation', 'Title is required.');
      return;
    }
    if (!form.category.trim()) {
      Alert.alert('Validation', 'Category is required.');
      return;
    }

    const payload = {
      type: form.type,
      title: form.title.trim(),
      category: form.category.trim(),
      username: form.username.trim() || undefined,
      password: form.password.trim() || undefined,
      url: form.url.trim() || undefined,
      notes: form.notes.trim() || undefined,
    };

    try {
      if (editingItem) {
        await updateVaultItem(editingItem._id ?? editingItem.id!, payload);
      } else {
        await addVaultItem(payload);
      }
      setModalVisible(false);
    } catch {
      Alert.alert('Error', 'Could not save item. Check your connection and try again.');
    }
  };

  const handleDeleteItem = (id: string, title: string) => {
    Alert.alert(
      'Delete Item',
      `Are you sure you want to delete "${title}"? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteItem(id) },
      ]
    );
  };

  const showsExtra = form.type === 'password';

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backEmoji}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Digital Vault</Text>
        <TouchableOpacity style={styles.addButton} onPress={openAdd}>
          <Text style={styles.addEmoji}>+</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <SearchInput value={searchQuery} onChangeText={setSearchQuery} placeholder="Search vault..." />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterContent}
        >
          {CATEGORIES.map((c) => (
            <FilterChip
              key={c.key}
              label={c.label}
              isActive={activeFilter === c.key}
              onPress={() => setActiveFilter(c.key)}
            />
          ))}
        </ScrollView>

        <Text style={styles.itemCount}>
          {filteredItems.length} item{filteredItems.length !== 1 ? 's' : ''}
          {activeFilter !== 'all' && ` in ${CATEGORIES.find((c) => c.key === activeFilter)?.label}`}
        </Text>

        {filteredItems.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>📭</Text>
            <Text style={styles.emptyTitle}>No items found</Text>
            <Text style={styles.emptySubtitle}>
              {searchQuery ? 'Try a different search term' : 'Add your first item to get started'}
            </Text>
            {!searchQuery && (
              <TouchableOpacity style={styles.emptyButton} onPress={openAdd}>
                <Text style={styles.emptyButtonText}>+ Add Item</Text>
              </TouchableOpacity>
            )}
          </View>
        ) : (
          filteredItems.map((item) => (
            <VaultItemCard
              key={item.id}
              item={item}
              onDelete={() => handleDeleteItem(item.id, item.title)}
              onEdit={() => openEdit(item)}
            />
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
              <Text style={styles.modalTitle}>{editingItem ? 'Edit Item' : 'New Vault Item'}</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.modalClose}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 32 }}>
              {/* Type selector */}
              <Text style={styles.fieldLabel}>Type</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: Spacing.md }}>
                {TYPE_OPTIONS.map((opt) => (
                  <TouchableOpacity
                    key={opt.key}
                    style={[styles.typeChip, form.type === opt.key && styles.typeChipActive]}
                    onPress={() => setForm((f) => ({ ...f, type: opt.key }))}
                  >
                    <Text style={styles.typeChipEmoji}>{opt.emoji}</Text>
                    <Text style={[styles.typeChipLabel, form.type === opt.key && styles.typeChipLabelActive]}>
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <Text style={styles.fieldLabel}>Title *</Text>
              <TextInput
                style={styles.input}
                value={form.title}
                onChangeText={(v) => setForm((f) => ({ ...f, title: v }))}
                placeholder="e.g. Gmail Account"
                placeholderTextColor={Colors.textMuted}
              />

              <Text style={styles.fieldLabel}>Category *</Text>
              <TextInput
                style={styles.input}
                value={form.category}
                onChangeText={(v) => setForm((f) => ({ ...f, category: v }))}
                placeholder="e.g. Email, Banking, Legal"
                placeholderTextColor={Colors.textMuted}
              />

              {showsExtra && (
                <>
                  <Text style={styles.fieldLabel}>Username / Email</Text>
                  <TextInput
                    style={styles.input}
                    value={form.username}
                    onChangeText={(v) => setForm((f) => ({ ...f, username: v }))}
                    placeholder="username or email"
                    placeholderTextColor={Colors.textMuted}
                    autoCapitalize="none"
                  />

                  <Text style={styles.fieldLabel}>Password</Text>
                  <TextInput
                    style={styles.input}
                    value={form.password}
                    onChangeText={(v) => setForm((f) => ({ ...f, password: v }))}
                    placeholder="password"
                    placeholderTextColor={Colors.textMuted}
                    secureTextEntry
                  />

                  <Text style={styles.fieldLabel}>URL</Text>
                  <TextInput
                    style={styles.input}
                    value={form.url}
                    onChangeText={(v) => setForm((f) => ({ ...f, url: v }))}
                    placeholder="e.g. gmail.com"
                    placeholderTextColor={Colors.textMuted}
                    autoCapitalize="none"
                    keyboardType="url"
                  />
                </>
              )}

              <Text style={styles.fieldLabel}>Notes</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={form.notes}
                onChangeText={(v) => setForm((f) => ({ ...f, notes: v }))}
                placeholder="Optional notes..."
                placeholderTextColor={Colors.textMuted}
                multiline
                numberOfLines={3}
              />

              <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>{editingItem ? '✓ Save Changes' : '+ Add to Vault'}</Text>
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
  addButton: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  addEmoji: { fontSize: 24, color: Colors.textPrimary, marginTop: -2 },
  scrollContent: { padding: Spacing.lg, paddingBottom: 100 },
  filterScroll: { marginTop: Spacing.lg, marginHorizontal: -Spacing.lg },
  filterContent: { paddingHorizontal: Spacing.lg },
  itemCount: { fontSize: FontSizes.sm, color: Colors.textMuted, marginTop: Spacing.lg, marginBottom: Spacing.md },
  emptyState: { alignItems: 'center', paddingVertical: Spacing.xxxl },
  emptyEmoji: { fontSize: 48, marginBottom: Spacing.lg },
  emptyTitle: { fontSize: FontSizes.lg, fontWeight: FontWeights.semibold, color: Colors.textPrimary, marginBottom: Spacing.sm },
  emptySubtitle: { fontSize: FontSizes.sm, color: Colors.textMuted, textAlign: 'center', marginBottom: Spacing.xl },
  emptyButton: { backgroundColor: Colors.primary, borderRadius: BorderRadius.lg, paddingHorizontal: Spacing.xl, paddingVertical: Spacing.md },
  emptyButtonText: { fontSize: FontSizes.md, fontWeight: FontWeights.semibold, color: Colors.textPrimary },
  fab: {
    position: 'absolute', bottom: Spacing.xxl, right: Spacing.xl,
    width: 56, height: 56, borderRadius: 28, backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center',
    elevation: 8, shadowColor: Colors.primary, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 8,
  },
  fabText: { fontSize: 32, color: Colors.textPrimary, marginTop: -2 },
  // Modal
  modalOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.6)' },
  modalSheet: {
    backgroundColor: Colors.backgroundCard, borderTopLeftRadius: 24, borderTopRightRadius: 24,
    paddingHorizontal: Spacing.lg, paddingTop: Spacing.lg, maxHeight: '90%',
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.lg },
  modalTitle: { fontSize: FontSizes.lg, fontWeight: FontWeights.bold, color: Colors.textPrimary },
  modalClose: { fontSize: 20, color: Colors.textMuted, padding: 4 },
  fieldLabel: { fontSize: FontSizes.sm, fontWeight: FontWeights.semibold, color: Colors.textSecondary, marginBottom: Spacing.xs, marginTop: Spacing.md },
  input: {
    backgroundColor: Colors.background, borderRadius: BorderRadius.md,
    borderWidth: 1, borderColor: Colors.border,
    paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm + 2,
    fontSize: FontSizes.md, color: Colors.textPrimary,
  },
  textArea: { minHeight: 72, textAlignVertical: 'top' },
  typeChip: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full, borderWidth: 1, borderColor: Colors.border,
    backgroundColor: Colors.background, marginRight: Spacing.sm,
  },
  typeChipActive: { borderColor: Colors.primary, backgroundColor: Colors.primary + '25' },
  typeChipEmoji: { fontSize: 16 },
  typeChipLabel: { fontSize: FontSizes.sm, color: Colors.textSecondary },
  typeChipLabelActive: { color: Colors.primary, fontWeight: FontWeights.semibold },
  saveButton: {
    backgroundColor: Colors.primary, borderRadius: BorderRadius.lg,
    paddingVertical: Spacing.md, alignItems: 'center', marginTop: Spacing.xl,
  },
  saveButtonText: { fontSize: FontSizes.md, fontWeight: FontWeights.bold, color: Colors.textPrimary },
});
