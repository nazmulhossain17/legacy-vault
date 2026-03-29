// ========================================
// File: app/modal.tsx
// Add Item / Generic Modal
// ========================================

import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/Input';
import { BorderRadius, Colors, FontSizes, FontWeights, Spacing } from '@/constants/theme';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const ITEM_TYPES = [
  { key: 'password', label: 'Password', emoji: '🔑', color: Colors.password },
  { key: 'document', label: 'Document', emoji: '📄', color: Colors.document },
  { key: 'photo', label: 'Photo', emoji: '🖼️', color: Colors.photo },
  { key: 'card', label: 'Card', emoji: '💳', color: Colors.card },
  { key: 'note', label: 'Note', emoji: '📝', color: Colors.textMuted },
];

export default function ModalScreen() {
  const [selectedType, setSelectedType] = useState('password');
  const [title, setTitle] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [url, setUrl] = useState('');
  const [notes, setNotes] = useState('');

  const handleSave = () => {
    // In a real app this would dispatch to AppContext
    router.dismiss();
  };

  const selected = ITEM_TYPES.find(t => t.key === selectedType)!;

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.dismiss()}>
            <Text style={styles.cancel}>Cancel</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Add Item</Text>
          <TouchableOpacity onPress={handleSave}>
            <Text style={styles.save}>Save</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {/* Type selector */}
          <Text style={styles.sectionLabel}>Item Type</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.typeScroll}>
            {ITEM_TYPES.map((type) => (
              <TouchableOpacity
                key={type.key}
                onPress={() => setSelectedType(type.key)}
                style={[
                  styles.typeChip,
                  selectedType === type.key && { backgroundColor: type.color + '30', borderColor: type.color },
                ]}
              >
                <Text style={styles.typeEmoji}>{type.emoji}</Text>
                <Text style={[styles.typeLabel, selectedType === type.key && { color: type.color }]}>
                  {type.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Fields */}
          <View style={styles.form}>
            <TextField
              label="Title"
              value={title}
              onChangeText={setTitle}
              placeholder={`e.g. My ${selected.label}`}
            />

            {selectedType === 'password' && (
              <>
                <TextField
                  label="Username / Email"
                  value={username}
                  onChangeText={setUsername}
                  placeholder="john@example.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
                <TextField
                  label="Password"
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Enter password"
                  secureTextEntry
                />
                <TextField
                  label="Website URL"
                  value={url}
                  onChangeText={setUrl}
                  placeholder="example.com"
                  autoCapitalize="none"
                />
              </>
            )}

            <TextField
              label="Notes"
              value={notes}
              onChangeText={setNotes}
              placeholder="Additional notes..."
            />
          </View>

          <Button title="Save Item" onPress={handleSave} fullWidth style={styles.saveBtn} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md,
    borderBottomWidth: 1, borderBottomColor: Colors.border,
  },
  headerTitle: { fontSize: FontSizes.lg, fontWeight: FontWeights.semibold, color: Colors.textPrimary },
  cancel: { fontSize: FontSizes.md, color: Colors.textMuted },
  save: { fontSize: FontSizes.md, color: Colors.primary, fontWeight: FontWeights.semibold },
  content: { padding: Spacing.lg, paddingBottom: Spacing.xxxl },
  sectionLabel: {
    fontSize: FontSizes.sm, fontWeight: FontWeights.semibold, color: Colors.textMuted,
    textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: Spacing.md,
  },
  typeScroll: { marginBottom: Spacing.xl, marginHorizontal: -Spacing.lg },
  typeChip: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.sm,
    paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full, borderWidth: 1, borderColor: Colors.border,
    backgroundColor: Colors.backgroundCard, marginRight: Spacing.sm, marginLeft: Spacing.lg,
  },
  typeEmoji: { fontSize: 18 },
  typeLabel: { fontSize: FontSizes.sm, color: Colors.textSecondary, fontWeight: FontWeights.medium },
  form: { gap: Spacing.sm },
  saveBtn: { marginTop: Spacing.xl },
});
