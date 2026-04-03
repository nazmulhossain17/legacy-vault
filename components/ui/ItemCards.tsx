// ========================================
// File: components/ui/ItemCards.tsx
// VaultItemCard, BeneficiaryCard, FilterChip
// ========================================

import { Beneficiary, VaultItem } from '@/context/AppContext';
import { BorderRadius, Colors, FontSizes, FontWeights, Spacing } from '@/constants/theme';
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// ---- Filter Chip ----
interface FilterChipProps {
  label: string;
  isActive: boolean;
  onPress: () => void;
}
export function FilterChip({ label, isActive, onPress }: FilterChipProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[styles.chip, isActive && styles.chipActive]}
    >
      <Text style={[styles.chipText, isActive && styles.chipTextActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

// ---- Vault Item Card ----
interface VaultItemCardProps {
  item: VaultItem;
  onEdit: () => void;
  onDelete: () => void;
}

const TYPE_COLORS: Record<string, string> = {
  password: Colors.password,
  document: Colors.document,
  photo: Colors.photo,
  card: Colors.card,
  note: Colors.textMuted,
};

const TYPE_ICONS: Record<string, string> = {
  password: '🔑',
  document: '📄',
  photo: '🖼️',
  card: '💳',
  note: '📝',
};

function formatAge(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days === 0) return 'Today';
  if (days === 1) return '1 day ago';
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} week${Math.floor(days / 7) > 1 ? 's' : ''} ago`;
  return `${Math.floor(days / 30)} month${Math.floor(days / 30) > 1 ? 's' : ''} ago`;
}

export function VaultItemCard({ item, onEdit, onDelete }: VaultItemCardProps) {
  const [showPass, setShowPass] = useState(false);
  const accentColor = TYPE_COLORS[item.type] || Colors.textMuted;

  return (
    <View style={styles.vaultCard}>
      <View style={styles.vaultHeader}>
        <View style={[styles.vaultIconWrap, { backgroundColor: accentColor + '20' }]}>
          <Text style={styles.vaultIcon}>{TYPE_ICONS[item.type] || '📁'}</Text>
        </View>
        <View style={styles.vaultMeta}>
          <Text style={styles.vaultTitle}>{item.title}</Text>
          <Text style={styles.vaultCategory}>
            {item.category} · {formatAge(item.updatedAt)}
          </Text>
        </View>
        <View style={[styles.typeBadge, { borderColor: accentColor + '50' }]}>
          <Text style={[styles.typeBadgeText, { color: accentColor }]}>{item.type}</Text>
        </View>
      </View>

      {/* Password fields */}
      {item.type === 'password' && (
        <View style={styles.vaultDetails}>
          {item.username && (
            <View style={styles.detailRow}>
              <Text style={styles.detailValue}>{item.username}</Text>
              <Text style={styles.copyIcon}>⎘</Text>
            </View>
          )}
          <View style={styles.detailRow}>
            <Text style={styles.detailValue}>
              {showPass ? item.password ?? '••••••••' : '••••••••'}
            </Text>
            <TouchableOpacity onPress={() => setShowPass(!showPass)}>
              <Text style={styles.eyeIcon}>{showPass ? '🙈' : '👁️'}</Text>
            </TouchableOpacity>
          </View>
          {item.url && (
            <Text style={styles.urlText}>{item.url}</Text>
          )}
        </View>
      )}

      {/* Document fields */}
      {item.type === 'document' && item.notes && (
        <View style={styles.vaultDetails}>
          <Text style={styles.detailValue}>{item.notes}</Text>
          <TouchableOpacity style={styles.downloadBtn}>
            <Text style={styles.downloadText}>⬇ Download</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Footer */}
      <View style={styles.vaultFooter}>
        <TouchableOpacity style={styles.vaultEditBtn} onPress={onEdit}>
          <Text style={styles.vaultEditText}>✏️ Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onDelete}>
          <Text style={styles.deleteIcon}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ---- Beneficiary Card ----
interface BeneficiaryCardProps {
  beneficiary: Beneficiary;
  onEdit: () => void;
  onAssignItems: () => void;
  onDelete: () => void;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function BeneficiaryCard({
  beneficiary,
  onEdit,
  onAssignItems,
  onDelete,
}: BeneficiaryCardProps) {
  return (
    <View style={styles.beneCard}>
      <View style={styles.beneHeader}>
        <View style={[styles.avatar, { backgroundColor: beneficiary.avatarColor }]}>
          <Text style={styles.avatarText}>{getInitials(beneficiary.fullName)}</Text>
        </View>
        <View style={styles.beneMeta}>
          <View style={styles.beneNameRow}>
            <Text style={styles.beneName}>{beneficiary.fullName}</Text>
            {beneficiary.isVerified && <Text style={styles.verifiedIcon}>✅</Text>}
          </View>
          <Text style={styles.beneRelation}>{beneficiary.relationship}</Text>
          <View style={styles.contactRow}>
            <Text style={styles.contactIcon}>✉️</Text>
            <Text style={styles.contactText}>{beneficiary.email}</Text>
          </View>
          <View style={styles.contactRow}>
            <Text style={styles.contactIcon}>📞</Text>
            <Text style={styles.contactText}>{beneficiary.phone}</Text>
          </View>
        </View>
        <View style={styles.itemsBadge}>
          <Text style={styles.itemsBadgeText}>{beneficiary.assignedItems.length} items</Text>
        </View>
      </View>

      <View style={styles.beneFooter}>
        <TouchableOpacity style={styles.editBtn} onPress={onEdit}>
          <Text style={styles.editBtnText}>✏️ Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.assignBtn} onPress={onAssignItems}>
          <Text style={styles.assignBtnText}>Assign Items</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onDelete} style={styles.deleteBtn}>
          <Text style={styles.deleteIcon}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // FilterChip
  chip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.backgroundElevated,
    marginRight: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipActive: {
    backgroundColor: Colors.textPrimary,
    borderColor: Colors.textPrimary,
  },
  chipText: {
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
    fontWeight: FontWeights.medium,
  },
  chipTextActive: {
    color: Colors.background,
    fontWeight: FontWeights.semibold,
  },

  // VaultItemCard
  vaultCard: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  vaultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  vaultIconWrap: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  vaultIcon: {
    fontSize: 20,
  },
  vaultMeta: {
    flex: 1,
  },
  vaultTitle: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.textPrimary,
  },
  vaultCategory: {
    fontSize: FontSizes.xs,
    color: Colors.textMuted,
    marginTop: 2,
  },
  typeBadge: {
    borderWidth: 1,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  typeBadgeText: {
    fontSize: FontSizes.xs,
    fontWeight: FontWeights.medium,
  },
  vaultDetails: {
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: Spacing.sm,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  detailValue: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    flex: 1,
  },
  copyIcon: {
    fontSize: 18,
    color: Colors.textMuted,
  },
  eyeIcon: {
    fontSize: 16,
  },
  urlText: {
    fontSize: FontSizes.sm,
    color: Colors.primary,
  },
  downloadBtn: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    alignSelf: 'flex-start',
    marginTop: Spacing.sm,
  },
  downloadText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  vaultFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  vaultEditBtn: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
    backgroundColor: Colors.primary + '20',
  },
  vaultEditText: {
    fontSize: FontSizes.sm,
    color: Colors.primary,
    fontWeight: '600',
  },
  deleteIcon: {
    fontSize: 18,
  },

  // BeneficiaryCard
  beneCard: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  beneHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  avatarText: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.bold,
    color: Colors.textPrimary,
  },
  beneMeta: {
    flex: 1,
  },
  beneNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: 2,
  },
  beneName: {
    fontSize: FontSizes.md,
    fontWeight: FontWeights.semibold,
    color: Colors.textPrimary,
  },
  verifiedIcon: {
    fontSize: 14,
  },
  beneRelation: {
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
    marginBottom: Spacing.sm,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: 4,
  },
  contactIcon: {
    fontSize: 13,
  },
  contactText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  itemsBadge: {
    backgroundColor: Colors.backgroundElevated,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  itemsBadgeText: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
  },
  beneFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  editBtn: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
  },
  editBtnText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  assignBtn: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
  },
  assignBtnText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  deleteBtn: {
    marginLeft: 'auto',
  },
});
