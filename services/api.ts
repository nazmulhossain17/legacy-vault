// ============================================================
// services/api.ts
// Central HTTP client — uses expo-secure-store for JWT storage.
// expo-secure-store works with new architecture (newArchEnabled: true).
// ============================================================

import * as SecureStore from 'expo-secure-store';
import { API_BASE_URL } from '@/config/api';

const TOKEN_KEY = 'legacy_vault_token';

// ── Token helpers ────────────────────────────────────────────
export const saveToken  = (t: string) => SecureStore.setItemAsync(TOKEN_KEY, t);
export const getToken   = ()          => SecureStore.getItemAsync(TOKEN_KEY);
export const clearToken = ()          => SecureStore.deleteItemAsync(TOKEN_KEY);

// ── API error ────────────────────────────────────────────────
export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

// ── Core fetch wrapper ───────────────────────────────────────
async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = await getToken();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });
  const json = await res.json();

  if (!res.ok) {
    const msg = json?.message || json?.errors?.[0]?.msg || `HTTP ${res.status}`;
    throw new ApiError(res.status, msg);
  }

  return json as T;
}

const get  = <T>(path: string)              => request<T>(path, { method: 'GET' });
const post = <T>(path: string, body: unknown) => request<T>(path, { method: 'POST',  body: JSON.stringify(body) });
const put  = <T>(path: string, body: unknown) => request<T>(path, { method: 'PUT',   body: JSON.stringify(body) });
const del  = <T>(path: string)              => request<T>(path, { method: 'DELETE' });

// ── Response shapes ──────────────────────────────────────────
export interface AuthResponse  { success: boolean; token: string; user: ApiUser; }
export interface ApiUser       { _id: string; fullName: string; email: string; createdAt: string; }
export interface ListResponse<T> { success: boolean; data: T[]; }
export interface ItemResponse<T> { success: boolean; data: T; }
export interface MsgResponse   { success: boolean; message: string; }

// ── Auth ─────────────────────────────────────────────────────
export const authApi = {
  register: (fullName: string, email: string, pin: string) =>
    post<AuthResponse>('/api/auth/register', { fullName, email, pin }),
  login:    (email: string, pin: string) =>
    post<AuthResponse>('/api/auth/login', { email, pin }),
  logout:   () => post<MsgResponse>('/api/auth/logout', {}),
  me:       () => get<{ success: boolean; user: ApiUser }>('/api/auth/me'),
};

// ── Vault ────────────────────────────────────────────────────
export const vaultApi = {
  list:   ()                          => get<ListResponse<any>>('/api/vault'),
  create: (data: unknown)             => post<ItemResponse<any>>('/api/vault', data),
  update: (id: string, data: unknown) => put<ItemResponse<any>>(`/api/vault/${id}`, data),
  remove: (id: string)                => del<MsgResponse>(`/api/vault/${id}`),
};

// ── Beneficiaries ─────────────────────────────────────────────
export const beneficiariesApi = {
  list:   ()                          => get<ListResponse<any>>('/api/beneficiaries'),
  create: (data: unknown)             => post<ItemResponse<any>>('/api/beneficiaries', data),
  update: (id: string, data: unknown) => put<ItemResponse<any>>(`/api/beneficiaries/${id}`, data),
  remove: (id: string)                => del<MsgResponse>(`/api/beneficiaries/${id}`),
};

// ── Triggers ──────────────────────────────────────────────────
export const triggersApi = {
  list:   ()                          => get<ListResponse<any>>('/api/triggers'),
  create: (data: unknown)             => post<ItemResponse<any>>('/api/triggers', data),
  update: (id: string, data: unknown) => put<ItemResponse<any>>(`/api/triggers/${id}`, data),
  remove: (id: string)                => del<MsgResponse>(`/api/triggers/${id}`),
};
