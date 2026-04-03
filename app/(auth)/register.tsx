// app/(auth)/register.tsx — Register Screen

import { Button } from '@/components/ui/Button';
import { PinInput, TextField } from '@/components/ui/Input';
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
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RegisterScreen() {
  const { register } = useApp();
  const { isDark, toggleTheme } = useTheme();
  const Colors = useColors();

  const [fullName, setFullName]     = useState('');
  const [email, setEmail]           = useState('');
  const [pin, setPin]               = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [error, setError]           = useState('');
  const [isLoading, setIsLoading]   = useState(false);

  const handleCreate = async () => {
    if (!fullName.trim())                        { setError('Please enter your full name'); return; }
    if (!email.trim() || !email.includes('@'))   { setError('Please enter a valid email address'); return; }
    if (pin.length !== 6)                        { setError('PIN must be exactly 6 digits'); return; }
    if (pin !== confirmPin)                      { setError('PINs do not match. Please try again.'); setConfirmPin(''); return; }

    setIsLoading(true);
    setError('');
    try {
      const success = await register(fullName.trim(), email.trim().toLowerCase(), pin);
      if (success) router.replace('/(tabs)' as any);
    } catch {
      setError('Could not connect to server. Please check your network.');
    } finally {
      setIsLoading(false);
    }
  };

  const s = styles(Colors);

  return (
    <SafeAreaView style={s.container}>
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
                <Text style={s.cardTitle}>Create Your Account</Text>
                <Text style={s.cardSubtitle}>Set up your secure vault</Text>
              </View>
            </View>

            <TextField label="Full Name"      value={fullName} onChangeText={setFullName} placeholder="Jane Smith"          icon="👤" />
            <TextField label="Email Address"  value={email}    onChangeText={setEmail}    placeholder="jane@example.com"    icon="✉️" keyboardType="email-address" autoCapitalize="none" />

            <Text style={s.pinLabel}>Create 6-Digit PIN</Text>
            <PinInput value={pin} onChange={setPin} />

            <Text style={[s.pinLabel, { marginTop: Spacing.lg }]}>Confirm PIN</Text>
            <PinInput value={confirmPin} onChange={setConfirmPin} />

            {error ? <Text style={s.errorText}>{error}</Text> : null}

            <Button
              title="Create Account"
              onPress={handleCreate}
              loading={isLoading}
              disabled={isLoading || pin.length !== 6 || confirmPin.length !== 6 || !email.trim() || !fullName.trim()}
              fullWidth
              style={{ marginTop: Spacing.xl }}
            />

            <TouchableOpacity onPress={() => router.back()}>
              <Text style={s.signInLink}>
                Already have an account?{' '}
                <Text style={s.signInLinkBold}>Sign In</Text>
              </Text>
            </TouchableOpacity>
          </View>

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
    container:       { flex: 1, backgroundColor: Colors.background },
    content:         { padding: Spacing.xl, paddingBottom: Spacing.xxxl },
    themeToggle:     { alignSelf: 'flex-end', padding: Spacing.sm, marginBottom: Spacing.sm },
    themeIcon:       { fontSize: 22 },
    logoContainer:   { alignItems: 'center', marginTop: Spacing.lg, marginBottom: Spacing.xxl },
    logoCircle:      { width: 72, height: 72, borderRadius: 36, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.md },
    title:           { fontSize: FontSizes.xxxl, fontWeight: FontWeights.bold, color: Colors.textPrimary },
    subtitle:        { fontSize: FontSizes.md, color: Colors.textMuted, marginTop: 4 },
    card:            { backgroundColor: Colors.backgroundCard, borderRadius: BorderRadius.xxl, padding: Spacing.xl, marginBottom: Spacing.xxl },
    cardHeader:      { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, marginBottom: Spacing.xl },
    lockIcon:        { width: 40, height: 40, borderRadius: BorderRadius.lg, backgroundColor: Colors.backgroundElevated, alignItems: 'center', justifyContent: 'center' },
    cardTitle:       { fontSize: FontSizes.lg, fontWeight: FontWeights.semibold, color: Colors.textPrimary },
    cardSubtitle:    { fontSize: FontSizes.sm, color: Colors.textMuted },
    pinLabel:        { fontSize: FontSizes.sm, color: Colors.textSecondary, fontWeight: FontWeights.medium, marginBottom: Spacing.sm },
    errorText:       { fontSize: FontSizes.sm, color: Colors.error, textAlign: 'center', marginTop: Spacing.sm },
    signInLink:      { fontSize: FontSizes.sm, color: Colors.textMuted, textAlign: 'center', marginTop: Spacing.lg },
    signInLinkBold:  { color: Colors.primary, fontWeight: FontWeights.semibold },
    features:        { flexDirection: 'row', justifyContent: 'space-around' },
    feature:         { alignItems: 'center' },
    featureIcon:     { width: 44, height: 44, borderRadius: BorderRadius.lg, borderWidth: 1, backgroundColor: Colors.backgroundCard, alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.sm },
    featureTitle:    { fontSize: FontSizes.sm, fontWeight: FontWeights.semibold, color: Colors.textPrimary },
    featureSubtitle: { fontSize: FontSizes.xs, color: Colors.textMuted },
  });
