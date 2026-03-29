// ========================================
// File: components/ui/Input.tsx
// ========================================

import { BorderRadius, Colors, FontSizes, Spacing } from '@/constants/theme';
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

interface PinInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export function PinInput({ value, onChange, error }: PinInputProps) {
  const [showPin, setShowPin] = useState(false);

  return (
    <View>
      <View style={[styles.inputWrapper, error ? styles.inputError : null]}>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={(text) => {
            const digits = text.replace(/[^0-9]/g, '').slice(0, 6);
            onChange(digits);
          }}
          placeholder="Enter 6-digit PIN"
          placeholderTextColor={Colors.textMuted}
          secureTextEntry={!showPin}
          keyboardType="numeric"
          maxLength={6}
        />
        <TouchableOpacity onPress={() => setShowPin(!showPin)} style={styles.eyeButton}>
          <Text style={styles.eyeText}>{showPin ? '🙈' : '👁️'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

interface SearchInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

export function SearchInput({ value, onChangeText, placeholder }: SearchInputProps) {
  return (
    <View style={styles.searchWrapper}>
      <Text style={styles.searchIcon}>🔍</Text>
      <TextInput
        style={styles.searchInput}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder ?? 'Search...'}
        placeholderTextColor={Colors.textMuted}
      />
      {value.length > 0 && (
        <TouchableOpacity onPress={() => onChangeText('')}>
          <Text style={styles.clearIcon}>✕</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

interface TextFieldProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  label?: string;
  icon?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric';
  autoCapitalize?: 'none' | 'sentences';
}

export function TextField({
  value,
  onChangeText,
  placeholder,
  label,
  icon,
  secureTextEntry,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
}: TextFieldProps) {
  return (
    <View style={styles.fieldWrapper}>
      {label && <Text style={styles.fieldLabel}>{label}</Text>}
      <View style={styles.inputWrapper}>
        {icon && <Text style={styles.fieldIcon}>{icon}</Text>}
        <TextInput
          style={[styles.input, icon && styles.inputWithIcon]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={Colors.textMuted}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.backgroundElevated,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
    height: 52,
  },
  inputError: {
    borderColor: Colors.error,
  },
  input: {
    flex: 1,
    color: Colors.textPrimary,
    fontSize: FontSizes.md,
    textAlign: 'center',
  },
  eyeButton: {
    padding: Spacing.sm,
  },
  eyeText: {
    fontSize: 18,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
    height: 48,
    gap: Spacing.sm,
  },
  searchIcon: {
    fontSize: 16,
  },
  searchInput: {
    flex: 1,
    color: Colors.textPrimary,
    fontSize: FontSizes.md,
  },
  clearIcon: {
    fontSize: 14,
    color: Colors.textMuted,
    padding: Spacing.xs,
  },
  fieldWrapper: {
    marginBottom: Spacing.md,
  },
  fieldLabel: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
    fontWeight: '500',
  },
  fieldIcon: {
    fontSize: 18,
    marginRight: Spacing.sm,
  },
  inputWithIcon: {
    textAlign: 'left',
  },
});
