// ========================================
// File: app/(auth)/register.tsx
// Register Screen
// ========================================

import { router } from 'expo-router'
import React, { useState } from 'react'
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { Button } from '@/components/ui/Button'
import { PinInput, TextField } from '@/components/ui/Input'
import {
    BorderRadius,
    Colors,
    FontSizes,
    FontWeights,
    Spacing,
} from '@/constants/theme'
import { useApp } from '@/context/AppContext'

export default function RegisterScreen() {
  const { register } = useApp()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [pin, setPin] = useState('')
  const [confirmPin, setConfirmPin] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleCreate = async () => {
    if (!fullName.trim()) {
      setError('Please enter your full name')
      return
    }

    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email')
      return
    }

    if (pin.length !== 6) {
      setError('PIN must be 6 digits')
      return
    }

    if (pin !== confirmPin) {
      setError('PINs do not match')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const success = await register(fullName, email, pin)

      if (success) {
        router.replace('/(tabs)' as any)
      }
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Logo */}
          <View style={styles.logoContainer}>
            <View style={styles.logoCircle}>
              <Text style={styles.shieldEmoji}>🛡️</Text>
            </View>

            <Text style={styles.title}>Legacy Vault</Text>
            <Text style={styles.subtitle}>
              Secure Your Digital Legacy
            </Text>
          </View>

          {/* Card */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.lockIcon}>
                <Text>🔒</Text>
              </View>

              <View>
                <Text style={styles.cardTitle}>
                  Create Your Account
                </Text>
                <Text style={styles.cardSubtitle}>
                  Set up your secure vault
                </Text>
              </View>
            </View>

            <TextField
              label="Full Name"
              value={fullName}
              onChangeText={setFullName}
              placeholder="John Doe"
              icon="👤"
            />

            <TextField
              label="Email Address"
              value={email}
              onChangeText={setEmail}
              placeholder="john@example.com"
              icon="✉️"
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={styles.pinLabel}>
              Create 6-Digit PIN
            </Text>
            <PinInput value={pin} onChange={setPin} />

            <Text
              style={[
                styles.pinLabel,
                { marginTop: Spacing.md },
              ]}
            >
              Confirm PIN
            </Text>
            <PinInput
              value={confirmPin}
              onChange={setConfirmPin}
            />

            {error ? (
              <Text style={styles.errorText}>{error}</Text>
            ) : null}

            <Button
              title="Create Account"
              onPress={handleCreate}
              loading={isLoading}
              fullWidth
              style={{ marginTop: Spacing.xl }}
            />

            <TouchableOpacity onPress={() => router.back()}>
              <Text style={styles.signInLink}>
                Already have an account?{' '}
                <Text style={styles.signInLinkBold}>
                  Sign In
                </Text>
              </Text>
            </TouchableOpacity>
          </View>

          {/* Features */}
          <View style={styles.features}>
            {[
              {
                emoji: '🛡️',
                title: '256-bit',
                sub: 'Encryption',
                color: Colors.accent,
              },
              {
                emoji: '🔑',
                title: 'Zero',
                sub: 'Knowledge',
                color: Colors.warning,
              },
              {
                emoji: '🔐',
                title: 'Secure',
                sub: 'Legacy',
                color: Colors.primary,
              },
            ].map((f) => (
              <View key={f.title} style={styles.feature}>
                <View
                  style={[
                    styles.featureIcon,
                    { borderColor: f.color },
                  ]}
                >
                  <Text style={{ fontSize: 20 }}>
                    {f.emoji}
                  </Text>
                </View>

                <Text style={styles.featureTitle}>
                  {f.title}
                </Text>
                <Text style={styles.featureSubtitle}>
                  {f.sub}
                </Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    padding: Spacing.xl,
    paddingBottom: Spacing.xxxl,
  },

  logoContainer: {
    alignItems: 'center',
    marginTop: Spacing.xxl,
    marginBottom: Spacing.xxl,
  },

  logoCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },

  shieldEmoji: { fontSize: 36 },

  title: {
    fontSize: FontSizes.xxxl,
    fontWeight: FontWeights.bold,
    color: Colors.textPrimary,
  },

  subtitle: {
    fontSize: FontSizes.md,
    color: Colors.textMuted,
    marginTop: 4,
  },

  card: {
    backgroundColor: Colors.backgroundCard,
    borderRadius: BorderRadius.xxl,
    padding: Spacing.xl,
    marginBottom: Spacing.xxl,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },

  lockIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.backgroundElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },

  cardTitle: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.semibold,
    color: Colors.textPrimary,
  },

  cardSubtitle: {
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
  },

  pinLabel: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    fontWeight: FontWeights.medium,
    marginBottom: Spacing.sm,
  },

  errorText: {
    fontSize: FontSizes.sm,
    color: Colors.error,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },

  signInLink: {
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: Spacing.lg,
  },

  signInLinkBold: {
    color: Colors.primary,
    fontWeight: FontWeights.semibold,
  },

  features: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },

  feature: { alignItems: 'center' },

  featureIcon: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    backgroundColor: Colors.backgroundCard,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },

  featureTitle: {
    fontSize: FontSizes.sm,
    fontWeight: FontWeights.semibold,
    color: Colors.textPrimary,
  },

  featureSubtitle: {
    fontSize: FontSizes.xs,
    color: Colors.textMuted,
  },
})