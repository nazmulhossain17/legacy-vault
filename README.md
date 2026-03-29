# Legacy Vault

> Secure Your Digital Legacy

A highly secure, encrypted vault specifically for "End of Life" digital management. Unlike traditional password managers, Legacy Vault allows you to set triggers that automatically distribute your digital assets to designated beneficiaries based on your activity.

## Features

- **🔐 Secure Digital Vault** - Store passwords, documents, photos, and sensitive information with military-grade 256-bit encryption
- **👥 Trusted Beneficiaries** - Designate family members or trusted contacts to receive your digital assets
- **⏰ Smart Triggers** - Set automated rules like "If I don't log in for 6 months, send my photo library to my daughter"
- **🛡️ Zero Knowledge Architecture** - Only you and your designated beneficiaries can access your data
- **🔔 Proactive Notifications** - Get alerts before any trigger activates

## Why Legacy Vault?

We have wills for our money and houses, but our digital lives are often a mess of forgotten passwords. Thousands of people pass away leaving their families locked out of precious memories or important documents.

Legacy Vault solves this by providing:
- Secure storage for your digital assets
- Automated distribution based on your activity
- Peace of mind knowing your digital legacy is protected

## Screenshots

| Login | Dashboard | Vault | Beneficiaries | Triggers |
|-------|-----------|-------|---------------|----------|
| PIN authentication | Overview & stats | Stored items | Trusted contacts | Automation rules |

## Tech Stack

- **Framework**: Expo / React Native
- **Navigation**: Expo Router
- **State Management**: React Context
- **Storage**: AsyncStorage (local-only for demo)
- **Styling**: React Native StyleSheet
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator or Android Emulator (or Expo Go app on physical device)

### Installation

1. Clone or copy the project files

2. Install dependencies:
```bash
cd legacy-vault
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on your device:
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app

### Demo Credentials

The app initializes with demo data. To test:
1. Open the app (it will show the login screen)
2. Tap "Don't have an account? Register"
3. Create a new account with any name, email, and 6-digit PIN
4. Explore the pre-populated demo data

## Project Structure

```
legacy-vault/
├── app/
│   ├── (auth)/           # Authentication screens
│   │   ├── _layout.tsx
│   │   ├── index.tsx     # Login screen
│   │   └── register.tsx  # Registration screen
│   ├── (tabs)/           # Main app tabs
│   │   ├── _layout.tsx
│   │   ├── index.tsx     # Dashboard
│   │   ├── vault.tsx     # Digital vault
│   │   ├── beneficiaries.tsx
│   │   ├── triggers.tsx
│   │   └── settings.tsx
│   ├── _layout.tsx       # Root layout
│   └── index.tsx         # Entry redirect
├── components/
│   └── ui/               # Reusable UI components
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Icons.tsx
│       ├── Input.tsx
│       └── ItemCards.tsx
├── constants/
│   └── theme.ts          # Design tokens
├── context/
│   └── AppContext.tsx    # Global state
├── hooks/
│   └── useStorage.ts     # AsyncStorage operations
├── types/
│   └── index.ts          # TypeScript definitions
├── app.json              # Expo config
├── package.json
└── tsconfig.json
```

## Current Limitations

This is a **UI demo** with local storage only. For production use, you would need:

- [ ] Backend API with proper encryption
- [ ] Secure authentication (biometrics, 2FA)
- [ ] Cloud storage with end-to-end encryption
- [ ] Email/SMS verification for beneficiaries
- [ ] Push notifications for trigger alerts
- [ ] Document upload functionality
- [ ] Real-time activity monitoring
- [ ] Legal compliance (GDPR, etc.)

## Future Roadmap

1. **Backend Integration** - Secure API with proper encryption
2. **Biometric Auth** - Face ID / Fingerprint unlock
3. **Cloud Sync** - Encrypted backup across devices
4. **Beneficiary Verification** - Email/phone verification
5. **Advanced Triggers** - Date-based, location-based, multi-condition
6. **Document Scanner** - Scan and store physical documents
7. **Shared Vaults** - Family vault sharing

## License

MIT License - feel free to use this as a starting point for your own projects.

## Contributing

This is a demo project, but contributions are welcome! Please feel free to submit issues and pull requests.

---

Built with ❤️ for securing digital legacies