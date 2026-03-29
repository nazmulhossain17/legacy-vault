// ========================================
// File: context/AppContext.tsx
// Global App State & Data
// ========================================

import React, { createContext, useContext, useState } from 'react';

export type VaultItemType = 'password' | 'document' | 'photo' | 'card' | 'note';

export interface VaultItem {
  id: string;
  type: VaultItemType;
  title: string;
  category: string;
  username?: string;
  password?: string;
  url?: string;
  notes?: string;
  content?: string;
  updatedAt: string;
  assignedTo?: string[];
}

export interface Beneficiary {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  relationship: string;
  isVerified: boolean;
  assignedItems: string[];
  avatarColor: string;
}

export interface TriggerAction {
  type: 'send' | 'delete' | 'notify';
  description: string;
  targetBeneficiaryId?: string;
  itemIds: string[];
}

export interface Trigger {
  id: string;
  name: string;
  inactivityPeriod: number; // days
  status: 'active' | 'pending' | 'triggered';
  isEnabled: boolean;
  timeRemaining?: number; // days
  actions: TriggerAction[];
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  pin: string;
}

interface AppStats {
  storedItems: number;
  beneficiaries: number;
  activeTriggers: number;
}

interface AppContextType {
  user: User | null;
  stats: AppStats;
  vaultItems: VaultItem[];
  beneficiaries: Beneficiary[];
  triggers: Trigger[];
  login: (pin: string) => Promise<boolean>;
  logout: () => Promise<void>;
  register: (fullName: string, email: string, pin: string) => Promise<boolean>;
  deleteItem: (id: string) => void;
  deleteBeneficiaryAction: (id: string) => void;
  updateTriggerAction: (id: string, updates: Partial<Trigger>) => Promise<void>;
  deleteTriggerAction: (id: string) => void;
}

const MOCK_USER: User = {
  id: '1',
  fullName: 'John Doe',
  email: 'john@example.com',
  pin: '123456',
};

const MOCK_VAULT_ITEMS: VaultItem[] = [
  {
    id: '1',
    type: 'password',
    title: 'Gmail Account',
    category: 'Email',
    username: 'john@gmail.com',
    password: '••••••••',
    url: 'gmail.com',
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    type: 'password',
    title: 'Bank of America',
    category: 'Banking',
    username: 'john.doe',
    password: '••••••••',
    url: 'bankofamerica.com',
    updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    type: 'document',
    title: 'Last Will & Testament',
    category: 'Legal',
    notes: 'Updated will document 2026',
    updatedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '4',
    type: 'photo',
    title: 'Family Photos (2024)',
    category: 'Memories',
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '5',
    type: 'photo',
    title: 'Vacation Photos',
    category: 'Memories',
    updatedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '6',
    type: 'card',
    title: 'Chase Visa',
    category: 'Banking',
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

const MOCK_BENEFICIARIES: Beneficiary[] = [
  {
    id: '1',
    fullName: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    phone: '+1 (555) 123-4567',
    relationship: 'Daughter',
    isVerified: true,
    assignedItems: ['1', '2', '3', '4', '5', '6', '7', '8'],
    avatarColor: '#6C5CE7',
  },
  {
    id: '2',
    fullName: 'Michael Johnson',
    email: 'michael.j@email.com',
    phone: '+1 (555) 234-5678',
    relationship: 'Son',
    isVerified: true,
    assignedItems: ['1', '2', '3', '4', '5', '6'],
    avatarColor: '#4A90D9',
  },
  {
    id: '3',
    fullName: 'Emma Wilson',
    email: 'emma.w@email.com',
    phone: '+1 (555) 345-6789',
    relationship: 'Sister',
    isVerified: false,
    assignedItems: ['1', '2', '3', '4'],
    avatarColor: '#00B894',
  },
];

const MOCK_TRIGGERS: Trigger[] = [
  {
    id: '1',
    name: 'Inactivity - 6 Months',
    inactivityPeriod: 180,
    status: 'active',
    isEnabled: true,
    timeRemaining: 138,
    actions: [
      {
        type: 'send',
        description: 'Send photo library',
        targetBeneficiaryId: '1',
        itemIds: ['4', '5'],
      },
    ],
  },
  {
    id: '2',
    name: 'Inactivity - 6 Months',
    inactivityPeriod: 180,
    status: 'active',
    isEnabled: true,
    timeRemaining: 138,
    actions: [
      {
        type: 'send',
        description: 'Send financial docs',
        targetBeneficiaryId: '2',
        itemIds: ['2', '6'],
      },
    ],
  },
  {
    id: '3',
    name: 'Inactivity - 1 Year',
    inactivityPeriod: 365,
    status: 'active',
    isEnabled: true,
    timeRemaining: 320,
    actions: [
      {
        type: 'send',
        description: 'Send all items',
        targetBeneficiaryId: '1',
        itemIds: ['1', '2', '3'],
      },
    ],
  },
  {
    id: '4',
    name: 'Date Trigger - 2027',
    inactivityPeriod: 0,
    status: 'pending',
    isEnabled: false,
    actions: [
      {
        type: 'notify',
        description: 'Notify all beneficiaries',
        itemIds: [],
      },
    ],
  },
  {
    id: '5',
    name: 'Inactivity - 3 Months',
    inactivityPeriod: 90,
    status: 'active',
    isEnabled: true,
    timeRemaining: 48,
    actions: [
      {
        type: 'send',
        description: 'Send documents',
        targetBeneficiaryId: '3',
        itemIds: ['3'],
      },
    ],
  },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [vaultItems, setVaultItems] = useState<VaultItem[]>(MOCK_VAULT_ITEMS);
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>(MOCK_BENEFICIARIES);
  const [triggers, setTriggers] = useState<Trigger[]>(MOCK_TRIGGERS);

  const stats: AppStats = {
    storedItems: vaultItems.length,
    beneficiaries: beneficiaries.length,
    activeTriggers: triggers.filter((t) => t.status === 'active').length,
  };

  const login = async (pin: string): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 600));
    if (pin === MOCK_USER.pin) {
      setUser(MOCK_USER);
      return true;
    }
    return false;
  };

  const logout = async () => {
    setUser(null);
  };

  const register = async (fullName: string, email: string, pin: string): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 800));
    setUser({ id: '2', fullName, email, pin });
    return true;
  };

  const deleteItem = (id: string) => {
    setVaultItems((prev) => prev.filter((item) => item.id !== id));
  };

  const deleteBeneficiaryAction = (id: string) => {
    setBeneficiaries((prev) => prev.filter((b) => b.id !== id));
  };

  const updateTriggerAction = async (id: string, updates: Partial<Trigger>) => {
    setTriggers((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
  };

  const deleteTriggerAction = (id: string) => {
    setTriggers((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        user,
        stats,
        vaultItems,
        beneficiaries,
        triggers,
        login,
        logout,
        register,
        deleteItem,
        deleteBeneficiaryAction,
        updateTriggerAction,
        deleteTriggerAction,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextType {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
