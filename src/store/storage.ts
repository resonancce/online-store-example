import { SEED_PRODUCTS, SEED_USERS } from '../data/seed';
import type { Product, Purchase, User } from '../types';

export const STORAGE_KEYS = {
  users: 'store_users',
  products: 'store_products',
  purchases: 'store_purchases',
  currentUserId: 'store_current_user_id',
} as const;

export interface PersistedState {
  users: User[];
  products: Product[];
  purchases: Purchase[];
  currentUserId: string | null;
}

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function loadPersistedState(): PersistedState {
  return {
    users: loadFromStorage(STORAGE_KEYS.users, SEED_USERS),
    products: loadFromStorage(STORAGE_KEYS.products, SEED_PRODUCTS),
    purchases: loadFromStorage(STORAGE_KEYS.purchases, []),
    currentUserId: loadFromStorage(STORAGE_KEYS.currentUserId, null),
  };
}

export function savePersistedState(state: PersistedState): void {
  localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(state.users));
  localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(state.products));
  localStorage.setItem(STORAGE_KEYS.purchases, JSON.stringify(state.purchases));

  if (state.currentUserId) {
    localStorage.setItem(STORAGE_KEYS.currentUserId, JSON.stringify(state.currentUserId));
  } else {
    localStorage.removeItem(STORAGE_KEYS.currentUserId);
  }
}
