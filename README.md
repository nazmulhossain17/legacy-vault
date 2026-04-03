# Legacy Vault

**Secure Your Digital Legacy**

Legacy Vault is a mobile application that helps you store your most important digital information — passwords, documents, cards, and notes — and automatically pass them on to your trusted loved ones when the time comes.

---

## Table of Contents

- [What is Legacy Vault?](#what-is-legacy-vault)
- [How It Works](#how-it-works)
- [Features](#features)
- [User Guide](#user-guide)
  - [Getting Started](#getting-started)
  - [The Digital Vault](#the-digital-vault)
  - [Beneficiaries](#beneficiaries)
  - [Triggers & Rules](#triggers--rules)
  - [Dashboard](#dashboard)
  - [Theme Toggle](#theme-toggle)
  - [Logout](#logout)
- [Technology Stack](#technology-stack)
- [Running Locally](#running-locally)
- [Building for Production](#building-for-production)

---

## What is Legacy Vault?

Most people have dozens of important digital accounts — banking apps, email addresses, insurance portals, photo libraries — but no plan for what happens to them when they're gone or incapacitated. Legacy Vault solves this by letting you:

1. **Store** all your sensitive digital information securely in one place
2. **Assign** specific items to specific trusted contacts
3. **Automate** delivery through triggers — rules that fire after a period of inactivity or on a specific date

Your data is protected by a 6-digit PIN and a JWT-authenticated session. Only you can access the vault.

---

## How It Works

```
You store items → You assign them to beneficiaries → You set triggers
                                                            ↓
                                          When trigger fires (e.g. 6 months inactive)
                                                            ↓
                                          Beneficiaries receive their assigned items
```

Think of it as a digital will — but automated and always up to date.

---

## Features

- 🔐 **Secure login** with email and 6-digit PIN
- 🗄️ **Digital Vault** — store passwords, documents, photos, cards, and notes
- 👥 **Beneficiaries** — add trusted contacts who will receive your assets
- ⏰ **Triggers** — set automated rules based on inactivity periods
- 🌙 **Dark / Light theme** — toggle and persists across sessions
- 🔒 **Session persistence** — stay logged in across app restarts
- ☁️ **Cloud-backed** — all data synced to a secure MongoDB database via REST API
- 📱 **Cross-platform** — Android and iOS

---

## User Guide

### Getting Started

#### Creating an Account

1. Open the app — you will land on the **Login** screen
2. Tap **"Create one"** at the bottom to go to the Register screen
3. Enter your:
   - **Full Name** — your real name
   - **Email Address** — used to identify your account
   - **6-Digit PIN** — your vault password (numbers only, must be 6 digits)
   - **Confirm PIN** — re-enter the same PIN
4. Tap **"Create Account"**
5. You will be taken directly to the Dashboard

#### Logging In

1. Open the app — enter your **email** and **6-digit PIN**
2. Tap **"Unlock Vault"**
3. Your session is remembered — you won't need to log in again unless you manually lock the vault

---

### The Digital Vault

The Vault is where all your sensitive items live.

#### Viewing Items

- Tap **Vault** in the bottom tab bar
- All your stored items appear in a list, sorted by most recently updated
- Use the **search bar** to find items by title or category
- Use the **filter chips** (All / Passwords / Docs / Photos / Cards / Notes) to browse by type

#### Adding an Item

1. Tap the **＋ button** (top right or floating button at bottom)
2. Select the **type** — Password, Document, Photo, Card, or Note
3. Fill in the details:
   - **Title** — e.g. "Gmail Account" *(required)*
   - **Category** — e.g. "Email", "Banking", "Legal" *(required)*
   - **Username / Password / URL** — shown for Password type
   - **Notes** — optional extra information
4. Tap **"Add to Vault"**

#### Editing an Item

1. Find the item in the list
2. Tap **✏️ Edit** on the item card
3. Make your changes
4. Tap **"Save Changes"**

#### Deleting an Item

1. Tap **🗑️** on the item card
2. Confirm the deletion in the prompt
3. The item is permanently removed

---

### Beneficiaries

Beneficiaries are the trusted contacts who will receive your vault items when a trigger fires.

#### Adding a Beneficiary

1. Tap **People** in the bottom tab bar
2. Tap the **＋ button**
3. Fill in:
   - **Full Name** *(required)*
   - **Email Address** *(required)*
   - **Phone Number** *(optional)*
   - **Relationship** — choose from Spouse, Child, Parent, Sibling, Friend, Lawyer, or Other
4. Tap **"Add Beneficiary"**
5. The contact is added with a randomly assigned avatar color

#### Editing a Beneficiary

1. Find the contact in the list
2. Tap **✏️ Edit**
3. Update their details and tap **"Save Changes"**

#### Removing a Beneficiary

1. Tap the **🗑️ delete button** on their card
2. Confirm — they will lose access to any items assigned to them through triggers

---

### Triggers & Rules

Triggers are automated rules that determine **when** and **how** your vault items are distributed to your beneficiaries.

#### How Triggers Work

A trigger monitors your activity in the app. If you don't open the app for the specified number of days (the inactivity period), the trigger fires and carries out its action — such as sending items to a beneficiary or sending a notification.

#### Adding a Trigger

1. Tap **Triggers** in the bottom tab bar
2. Tap the **＋ button**
3. Fill in:
   - **Trigger Name** — e.g. "Inactivity - 6 Months"
   - **Inactivity Period** — choose 30 days, 3 months, 6 months, 1 year, or 2 years
   - **Action Type**:
     - 📤 **Send** — deliver vault items to a beneficiary
     - 🔔 **Notify** — send a notification to a beneficiary
     - 🗑️ **Delete** — permanently delete specified items
   - **Action Description** — e.g. "Send all financial documents"
   - **Target Beneficiary** — which contact receives the action
   - **Enable immediately** — toggle on to activate right away
4. Tap **"Create Trigger"**

#### Editing a Trigger

1. Find the trigger in the list
2. Tap **✏️ Edit**
3. Update and tap **"Save Changes"**

#### Enabling / Disabling a Trigger

Each trigger card has a toggle switch. Flip it to pause or resume the trigger without deleting it.

#### Deleting a Trigger

Tap **🗑️ Delete** on the trigger card and confirm.

---

### Dashboard

The home screen gives you a live overview of your vault:

- **Greeting** — personalised by your name and time of day
- **Status card** — shows whether your protection is active and when the next trigger check is
- **Stats** — total stored items, beneficiaries, and active triggers
- **Quick actions** — shortcuts to add a vault item, add a contact, or create a new trigger

---

### Theme Toggle

Tap the **☀️ / 🌙 button** on any screen (login, register, or home dashboard) to switch between dark and light mode. Your preference is saved and remembered across app restarts.

---

### Logout

To lock your vault and sign out:

1. From the **Dashboard**, tap the **🔒 lock button** in the top-right corner
2. Or scroll to the bottom and tap **"🔒 Lock Vault & Sign Out"**
3. Confirm in the dialog
4. You will be returned to the login screen

Your data remains safely stored in the cloud. Log back in at any time with your email and PIN.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Mobile App | React Native + Expo 54 |
| Language | TypeScript |
| Navigation | Expo Router (file-based) |
| Secure Storage | expo-secure-store |
| API Client | fetch (native) |
| Backend | Express.js + TypeScript |
| Database | MongoDB Atlas (Mongoose) |
| Authentication | JWT (JSON Web Tokens) |
| Password Hashing | bcryptjs |
| Build & Deploy | EAS Build (Expo Application Services) |
| Backend Hosting | Vercel |

---

## Running Locally

### Backend

```bash
cd legacy-vault-api
npm install
cp .env.example .env
# Edit .env — set MONGODB_URI and JWT_SECRET
npm run dev
# Server starts on http://localhost:5000
```

### Expo App

```bash
cd legacy-vault2
npm install
# Edit config/api.ts — set LOCAL_IP to your PC's WiFi IP
npx expo start --clear
# Scan QR code with Expo Go on your phone
```

---

## Building for Production

### Android APK

```bash
eas build -p android --profile preview
```

### iOS (requires Apple Developer account)

```bash
eas build -p ios --profile preview
```

### Both platforms

```bash
eas build --platform all --profile preview
```

### Deploy backend to Vercel

```bash
cd legacy-vault-api
vercel
# Add MONGODB_URI, JWT_SECRET, NODE_ENV=production in Vercel dashboard
```

After deploying, update `config/api.ts` in the Expo app:
```ts
const PRODUCTION_URL = 'https://your-project.vercel.app';
```

---

*Built by ❤️ Syed Nazmul Hossain*