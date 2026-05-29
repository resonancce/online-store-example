import { SEED_PRODUCTS, SEED_USERS } from '../data/seed';
import type { CartItem, Product, Purchase, User } from '../types';
import { migrateProducts } from '../utils/migrateProduct';

export const STORAGE_KEYS = {
  users: 'store_users',
  products: 'store_products',
  purchases: 'store_purchases',
  currentUserId: 'store_current_user_id',
  carts: 'store_carts',
} as const;

export interface PersistedState {
  users: User[];
  products: Product[];
  purchases: Purchase[];
  currentUserId: string | null;
  carts: Record<string, CartItem[]>;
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
    products: migrateProducts(loadFromStorage(STORAGE_KEYS.products, SEED_PRODUCTS)),
    purchases: loadFromStorage(STORAGE_KEYS.purchases, []),
    currentUserId: loadFromStorage(STORAGE_KEYS.currentUserId, null),
    carts: loadFromStorage(STORAGE_KEYS.carts, {}),
  };
}

export function savePersistedState(state: PersistedState): void {
  localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(state.users));
  localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(state.products));
  localStorage.setItem(STORAGE_KEYS.purchases, JSON.stringify(state.purchases));
  localStorage.setItem(STORAGE_KEYS.carts, JSON.stringify(state.carts));

  if (state.currentUserId) {
    localStorage.setItem(STORAGE_KEYS.currentUserId, JSON.stringify(state.currentUserId));
  } else {
    localStorage.removeItem(STORAGE_KEYS.currentUserId);
  }
}
