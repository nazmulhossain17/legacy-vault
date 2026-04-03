// ============================================================
// context/AppContext.tsx
// Global state — all mutations go through the Express API.
// JWT is persisted to AsyncStorage via services/api.ts.
// ============================================================

import {
  ApiError,
  ApiUser,
  authApi,
  beneficiariesApi,
  clearToken,
  saveToken,
  triggersApi,
  vaultApi,
} from '@/services/api';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { Alert } from 'react-native';

// ── Types (mirror backend shapes) ────────────────────────────
export type VaultItemType = 'password' | 'document' | 'photo' | 'card' | 'note';

export interface VaultItem {
  _id: string;           // MongoDB ObjectId string
  id?: string;           // alias for screens still using .id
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
  _id: string;
  id?: string;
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
  _id: string;
  id?: string;
  name: string;
  inactivityPeriod: number;
  status: 'active' | 'pending' | 'triggered';
  isEnabled: boolean;
  timeRemaining?: number;
  actions: TriggerAction[];
}

export interface User {
  _id: string;
  fullName: string;
  email: string;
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
  isLoading: boolean;

  // Auth
  login: (email: string, pin: string) => Promise<boolean>;
  logout: () => Promise<void>;
  register: (fullName: string, email: string, pin: string) => Promise<boolean>;

  // Vault CRUD
  addVaultItem: (item: Omit<VaultItem, '_id' | 'updatedAt'>) => Promise<void>;
  updateVaultItem: (id: string, updates: Partial<VaultItem>) => Promise<void>;
  deleteItem: (id: string) => Promise<void>;

  // Beneficiary CRUD
  addBeneficiary: (b: Omit<Beneficiary, '_id' | 'isVerified' | 'assignedItems' | 'avatarColor'>) => Promise<void>;
  updateBeneficiary: (id: string, updates: Partial<Beneficiary>) => Promise<void>;
  deleteBeneficiaryAction: (id: string) => Promise<void>;

  // Trigger CRUD
  addTrigger: (t: Omit<Trigger, '_id'>) => Promise<void>;
  updateTriggerAction: (id: string, updates: Partial<Trigger>) => Promise<void>;
  deleteTriggerAction: (id: string) => Promise<void>;
}

// ── Normalise: add .id alias so existing screens work ────────
const norm = <T extends { _id: string }>(d: T): T & { id: string } =>
  ({ ...d, id: d._id });

// ── Context ───────────────────────────────────────────────────
const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser]               = useState<User | null>(null);
  const [vaultItems, setVaultItems]   = useState<VaultItem[]>([]);
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);
  const [triggers, setTriggers]       = useState<Trigger[]>([]);
  const [isLoading, setIsLoading]     = useState(true);

  // ── On mount: try to restore session from stored token ──────
  useEffect(() => {
    (async () => {
      try {
        const res = await authApi.me();
        if (res.success) {
          setUser(res.user);
          await loadAll();
        }
      } catch {
        // no valid token — stay on login screen
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const loadAll = async () => {
    const [v, b, t] = await Promise.all([
      vaultApi.list(),
      beneficiariesApi.list(),
      triggersApi.list(),
    ]);
    setVaultItems(v.data.map(norm));
    setBeneficiaries(b.data.map(norm));
    setTriggers(t.data.map(norm));
  };

  const stats: AppStats = {
    storedItems: vaultItems.length,
    beneficiaries: beneficiaries.length,
    activeTriggers: triggers.filter((t) => t.status === 'active').length,
  };

  // ── Auth ─────────────────────────────────────────────────────
  const login = useCallback(async (email: string, pin: string): Promise<boolean> => {
    try {
      const res = await authApi.login(email, pin);
      await saveToken(res.token);
      setUser(res.user);
      await loadAll();
      return true;
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) return false;
      throw err;
    }
  }, []);

  const logout = useCallback(async () => {
    try { await authApi.logout(); } catch { /* ignore */ }
    await clearToken();
    setUser(null);
    setVaultItems([]);
    setBeneficiaries([]);
    setTriggers([]);
  }, []);

  const register = useCallback(async (
    fullName: string, email: string, pin: string
  ): Promise<boolean> => {
    try {
      const res = await authApi.register(fullName, email, pin);
      await saveToken(res.token);
      setUser(res.user);
      return true;
    } catch (err) {
      if (err instanceof ApiError) {
        Alert.alert('Registration failed', err.message);
        return false;
      }
      throw err;
    }
  }, []);

  // ── Vault CRUD ────────────────────────────────────────────────
  const addVaultItem = useCallback(async (item: Omit<VaultItem, '_id' | 'updatedAt'>) => {
    const res = await vaultApi.create(item);
    setVaultItems((prev) => [norm(res.data), ...prev]);
  }, []);

  const updateVaultItem = useCallback(async (id: string, updates: Partial<VaultItem>) => {
    const res = await vaultApi.update(id, updates);
    setVaultItems((prev) => prev.map((i) => (i._id === id ? norm(res.data) : i)));
  }, []);

  const deleteItem = useCallback(async (id: string) => {
    await vaultApi.remove(id);
    setVaultItems((prev) => prev.filter((i) => i._id !== id));
  }, []);

  // ── Beneficiary CRUD ──────────────────────────────────────────
  const addBeneficiary = useCallback(async (
    b: Omit<Beneficiary, '_id' | 'isVerified' | 'assignedItems' | 'avatarColor'>
  ) => {
    const res = await beneficiariesApi.create(b);
    setBeneficiaries((prev) => [...prev, norm(res.data)]);
  }, []);

  const updateBeneficiary = useCallback(async (id: string, updates: Partial<Beneficiary>) => {
    const res = await beneficiariesApi.update(id, updates);
    setBeneficiaries((prev) => prev.map((b) => (b._id === id ? norm(res.data) : b)));
  }, []);

  const deleteBeneficiaryAction = useCallback(async (id: string) => {
    await beneficiariesApi.remove(id);
    setBeneficiaries((prev) => prev.filter((b) => b._id !== id));
  }, []);

  // ── Trigger CRUD ──────────────────────────────────────────────
  const addTrigger = useCallback(async (t: Omit<Trigger, '_id'>) => {
    const res = await triggersApi.create(t);
    setTriggers((prev) => [...prev, norm(res.data)]);
  }, []);

  const updateTriggerAction = useCallback(async (id: string, updates: Partial<Trigger>) => {
    const res = await triggersApi.update(id, updates);
    setTriggers((prev) => prev.map((t) => (t._id === id ? norm(res.data) : t)));
  }, []);

  const deleteTriggerAction = useCallback(async (id: string) => {
    await triggersApi.remove(id);
    setTriggers((prev) => prev.filter((t) => t._id !== id));
  }, []);

  return (
    <AppContext.Provider
      value={{
        user, stats, vaultItems, beneficiaries, triggers, isLoading,
        login, logout, register,
        addVaultItem, updateVaultItem, deleteItem,
        addBeneficiary, updateBeneficiary, deleteBeneficiaryAction,
        addTrigger, updateTriggerAction, deleteTriggerAction,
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
