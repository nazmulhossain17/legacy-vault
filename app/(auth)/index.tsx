// app/(auth)/index.tsx — Login Screen

import { Button } from '@/components/ui/Button';
import { PinInput } from '@/components/ui/Input';
import { BorderRadius, FontSizes, FontWeights, Spacing } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { useTheme } from '@/context/ThemeContext';
import { useColors } from '@/hooks/use-colors';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
  const { login } = useApp();
  const { isDark, toggleTheme } = useTheme();
  const Colors = useColors();

  const [email, setEmail]     = useState('');
  const [pin, setPin]         = useState('');
  const [error, setError]     = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleUnlock = async () => {
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }
    if (pin.length !== 6) {
      setError('Please enter your 6-digit PIN');
      return;
    }
    setIsLoading(true);
    setError('');
    try {
      const success = await login(email.trim().toLowerCase(), pin);
      if (success) {
        router.replace('/(tabs)' as any);
      } else {
        setError('Invalid email or PIN. Please try again.');
        setPin('');
      }
    } catch {
      setError('Could not connect to server. Check your network.');
    } finally {
      setIsLoading(false);
    }
  };

  const s = styles(Colors);

  return (
    <SafeAreaView style={s.container} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={s.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Theme Toggle */}
          <TouchableOpacity style={s.themeToggle} onPress={toggleTheme}>
            <Text style={s.themeIcon}>{isDark ? '☀️' : '🌙'}</Text>
          </TouchableOpacity>

          {/* Logo */}
          <View style={s.logoContainer}>
            <View style={s.logoCircle}>
              <Text style={{ fontSize: 36 }}>🛡️</Text>
            </View>
            <Text style={s.title}>Legacy Vault</Text>
            <Text style={s.subtitle}>Secure Your Digital Legacy</Text>
          </View>

          {/* Card */}
          <View style={s.card}>
            <View style={s.cardHeader}>
              <View style={s.lockIcon}>
                <Text style={{ fontSize: 20 }}>🔒</Text>
              </View>
              <View>
                <Text style={s.cardTitle}>Welcome Back</Text>
                <Text style={s.cardSubtitle}>Sign in to your vault</Text>
              </View>
            </View>

            <Text style={s.fieldLabel}>Email Address</Text>
            <TextInput
              style={s.emailInput}
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              placeholderTextColor={Colors.textMuted}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="next"
            />

            <Text style={[s.fieldLabel, { marginTop: Spacing.lg }]}>Master PIN</Text>
            <PinInput value={pin} onChange={setPin} error={error} />

            {error ? <Text style={s.errorText}>{error}</Text> : null}

            <Button
              title="Unlock Vault"
              onPress={handleUnlock}
              loading={isLoading}
              disabled={pin.length !== 6 || !email.trim()}
              fullWidth
              style={{ marginTop: Spacing.lg }}
            />

            <TouchableOpacity
              onPress={() => router.push({ pathname: '/(auth)/register' } as any)}
            >
              <Text style={s.registerLink}>
                Don't have an account?{' '}
                <Text style={s.registerLinkBold}>Create one</Text>
              </Text>
            </TouchableOpacity>
          </View>

          {/* Feature badges */}
          <View style={s.features}>
            {[
              { emoji: '🛡️', title: '256-bit', sub: 'Encryption', color: Colors.accent },
              { emoji: '🔑', title: 'Zero',    sub: 'Knowledge',  color: Colors.warning },
              { emoji: '🔐', title: 'Secure',  sub: 'Legacy',     color: Colors.primary },
            ].map((f) => (
              <View key={f.title} style={s.feature}>
                <View style={[s.featureIcon, { borderColor: f.color }]}>
                  <Text style={{ fontSize: 20 }}>{f.emoji}</Text>
                </View>
                <Text style={s.featureTitle}>{f.title}</Text>
                <Text style={s.featureSubtitle}>{f.sub}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = (Colors: ReturnType<typeof import('@/hooks/use-colors').useColors>) =>
  StyleSheet.create({
    container:      { flex: 1, backgroundColor: Colors.background },
    content:        { padding: Spacing.xl, paddingBottom: Spacing.xxxl },
    themeToggle:    { alignSelf: 'flex-end', padding: Spacing.sm, marginBottom: Spacing.sm },
    themeIcon:      { fontSize: 22 },
    logoContainer:  { alignItems: 'center', marginTop: Spacing.lg, marginBottom: Spacing.xxl },
    logoCircle:     { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.lg },
    title:          { fontSize: FontSizes.xxxl, fontWeight: FontWeights.bold, color: Colors.textPrimary, marginBottom: Spacing.xs },
    subtitle:       { fontSize: FontSizes.md, color: Colors.textMuted },
    card:           { backgroundColor: Colors.backgroundCard, borderRadius: BorderRadius.xxl, padding: Spacing.xl, marginBottom: Spacing.xxl },
    cardHeader:     { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.xl, gap: Spacing.md },
    lockIcon:       { width: 40, height: 40, borderRadius: BorderRadius.lg, backgroundColor: Colors.backgroundElevated, alignItems: 'center', justifyContent: 'center' },
    cardTitle:      { fontSize: FontSizes.lg, fontWeight: FontWeights.semibold, color: Colors.textPrimary },
    cardSubtitle:   { fontSize: FontSizes.sm, color: Colors.textMuted, marginTop: 2 },
    fieldLabel:     { fontSize: FontSizes.sm, fontWeight: FontWeights.medium, color: Colors.textSecondary, marginBottom: Spacing.sm },
    emailInput:     { backgroundColor: Colors.background, borderRadius: BorderRadius.md, borderWidth: 1, borderColor: Colors.border, paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm + 2, fontSize: FontSizes.md, color: Colors.textPrimary },
    errorText:      { fontSize: FontSizes.sm, color: Colors.error, textAlign: 'center', marginTop: Spacing.sm },
    registerLink:   { fontSize: FontSizes.sm, color: Colors.textMuted, textAlign: 'center', marginTop: Spacing.lg },
    registerLinkBold: { color: Colors.primary, fontWeight: FontWeights.semibold },
    features:       { flexDirection: 'row', justifyContent: 'space-around', paddingBottom: Spacing.xxl },
    feature:        { alignItems: 'center' },
    featureIcon:    { width: 44, height: 44, borderRadius: BorderRadius.lg, borderWidth: 1, backgroundColor: Colors.backgroundCard, alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.sm },
    featureTitle:   { fontSize: FontSizes.sm, fontWeight: FontWeights.semibold, color: Colors.textPrimary },
    featureSubtitle: { fontSize: FontSizes.xs, color: Colors.textMuted },
  });
