// app/(auth)/index.tsx — Login Screen

import { Button } from '@/components/ui/Button';
import { PinInput } from '@/components/ui/Input';
import { BorderRadius, Colors, FontSizes, FontWeights, Spacing } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
  const { login } = useApp();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleUnlock = async () => {
    if (pin.length !== 6) { setError('Please enter a 6-digit PIN'); return; }
    setIsLoading(true);
    setError('');
    try {
      const success = await login(pin);
      if (success) {
        router.replace('/(tabs)' as any);
      } else {
        setError('Incorrect PIN. Please try again.');
        setPin('');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {/* Theme toggle */}
          <TouchableOpacity style={styles.themeToggle}>
            <Text style={{ fontSize: 22 }}>☀️</Text>
          </TouchableOpacity>

          {/* Logo */}
          <View style={styles.logoContainer}>
            <View style={styles.logoCircle}>
              <Text style={{ fontSize: 36 }}>🛡️</Text>
            </View>
            <Text style={styles.title}>Legacy Vault</Text>
            <Text style={styles.subtitle}>Secure Your Digital Legacy</Text>
          </View>

          {/* Card */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.lockIcon}><Text style={{ fontSize: 20 }}>🔒</Text></View>
              <View>
                <Text style={styles.cardTitle}>Welcome Back</Text>
                <Text style={styles.cardSubtitle}>Enter your PIN to continue</Text>
              </View>
            </View>

            <Text style={styles.pinLabel}>Master PIN</Text>
            <PinInput value={pin} onChange={setPin} error={error} />
            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <Button
              title="Unlock Vault"
              onPress={handleUnlock}
              loading={isLoading}
              disabled={pin.length !== 6}
              fullWidth
              style={{ marginTop: Spacing.lg }}
            />

            <TouchableOpacity onPress={() => router.push({ pathname: '/(auth)/register' } as any)}>
              <Text style={styles.registerLink}>
                Don't have an account? <Text style={styles.registerLinkBold}>Register</Text>
              </Text>
            </TouchableOpacity>
          </View>

          {/* Features */}
          <View style={styles.features}>
            {[
              { emoji: '🛡️', title: '256-bit', sub: 'Encryption', color: Colors.accent },
              { emoji: '🔑', title: 'Zero', sub: 'Knowledge', color: Colors.warning },
              { emoji: '🔐', title: 'Secure', sub: 'Legacy', color: Colors.primary },
            ].map(f => (
              <View key={f.title} style={styles.feature}>
                <View style={[styles.featureIcon, { borderColor: f.color }]}>
                  <Text style={{ fontSize: 20 }}>{f.emoji}</Text>
                </View>
                <Text style={styles.featureTitle}>{f.title}</Text>
                <Text style={styles.featureSubtitle}>{f.sub}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.xl, paddingBottom: Spacing.xxxl },
  themeToggle: { position: 'absolute', top: Spacing.lg, right: Spacing.xl, padding: Spacing.sm, zIndex: 10 },
  logoContainer: { alignItems: 'center', marginTop: Spacing.xxxl, marginBottom: Spacing.xxl },
  logoCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.lg },
  title: { fontSize: FontSizes.xxxl, fontWeight: FontWeights.bold, color: Colors.textPrimary, marginBottom: Spacing.xs },
  subtitle: { fontSize: FontSizes.md, color: Colors.textMuted },
  card: { backgroundColor: Colors.backgroundCard, borderRadius: BorderRadius.xxl, padding: Spacing.xl, marginBottom: Spacing.xxl },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.xl, gap: Spacing.md },
  lockIcon: { width: 40, height: 40, borderRadius: BorderRadius.lg, backgroundColor: Colors.backgroundElevated, alignItems: 'center', justifyContent: 'center' },
  cardTitle: { fontSize: FontSizes.lg, fontWeight: FontWeights.semibold, color: Colors.textPrimary },
  cardSubtitle: { fontSize: FontSizes.sm, color: Colors.textMuted, marginTop: Spacing.xs },
  pinLabel: { fontSize: FontSizes.sm, fontWeight: FontWeights.medium, color: Colors.textSecondary, marginBottom: Spacing.sm },
  errorText: { fontSize: FontSizes.sm, color: Colors.error, textAlign: 'center', marginTop: Spacing.sm },
  registerLink: { fontSize: FontSizes.sm, color: Colors.textMuted, textAlign: 'center', marginTop: Spacing.lg },
  registerLinkBold: { color: Colors.primary, fontWeight: FontWeights.semibold },
  features: { flexDirection: 'row', justifyContent: 'space-around', paddingBottom: Spacing.xxl },
  feature: { alignItems: 'center' },
  featureIcon: { width: 44, height: 44, borderRadius: BorderRadius.lg, borderWidth: 1, backgroundColor: Colors.backgroundCard, alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.sm },
  featureTitle: { fontSize: FontSizes.sm, fontWeight: FontWeights.semibold, color: Colors.textPrimary },
  featureSubtitle: { fontSize: FontSizes.xs, color: Colors.textMuted },
});
