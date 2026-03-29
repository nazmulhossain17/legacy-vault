// ========================================
// File: app/(tabs)/vault.tsx
// Digital Vault Screen
// ========================================

import { SearchInput } from '@/components/ui/Input';
import { FilterChip, VaultItemCard } from '@/components/ui/ItemCards';
import { BorderRadius, Colors, FontSizes, FontWeights, Spacing } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'password', label: 'Passwords' },
  { key: 'document', label: 'Docs' },
  { key: 'photo', label: 'Photos' },
  { key: 'card', label: 'Cards' },
];

export default function VaultScreen() {
  const { vaultItems, deleteItem } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredItems = useMemo(() => {
    let items = [...vaultItems];

    // Filter by category
    if (activeFilter !== 'all') {
      items = items.filter((item) => item.type === activeFilter);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      items = items.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query)
      );
    }

    // Sort by updated date
    items.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

    return items;
  }, [vaultItems, activeFilter, searchQuery]);

  const handleDeleteItem = (id: string, title: string) => {
    Alert.alert(
      'Delete Item',
      `Are you sure you want to delete "${title}"? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteItem(id),
        },
      ]
    );
  };

  const handleAddItem = () => {
    // TODO: Navigate to add item modal
    Alert.alert('Add Item', 'Add item functionality coming soon!');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backEmoji}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Digital Vault</Text>
        <TouchableOpacity style={styles.addButton} onPress={handleAddItem}>
          <Text style={styles.addEmoji}>+</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Search */}
        <SearchInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search vault..."
        />

        {/* Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterContent}
        >
          {CATEGORIES.map((category) => (
            <FilterChip
              key={category.key}
              label={category.label}
              isActive={activeFilter === category.key}
              onPress={() => setActiveFilter(category.key)}
            />
          ))}
        </ScrollView>

        {/* Items Count */}
        <Text style={styles.itemCount}>
          {filteredItems.length} item{filteredItems.length !== 1 ? 's' : ''}
          {activeFilter !== 'all' && ` in ${CATEGORIES.find((c) => c.key === activeFilter)?.label}`}
        </Text>

        {/* Items List */}
        {filteredItems.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>📭</Text>
            <Text style={styles.emptyTitle}>No items found</Text>
            <Text style={styles.emptySubtitle}>
              {searchQuery
                ? 'Try a different search term'
                : 'Add your first item to get started'}
            </Text>
            {!searchQuery && (
              <TouchableOpacity style={styles.emptyButton} onPress={handleAddItem}>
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
            />
          ))
        )}
      </ScrollView>

      {/* Floating Add Button */}
      <TouchableOpacity style={styles.fab} onPress={handleAddItem}>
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
    backgroundColor: Colors.primary,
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
  filterScroll: {
    marginTop: Spacing.lg,
    marginHorizontal: -Spacing.lg,
  },
  filterContent: {
    paddingHorizontal: Spacing.lg,
  },
  itemCount: {
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
    marginTop: Spacing.lg,
    marginBottom: Spacing.md,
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
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  emptyButtonText: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.textPrimary,
  },
  fab: {
    position: 'absolute',
    bottom: Spacing.xxl,
    right: Spacing.xl,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: Colors.primary,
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