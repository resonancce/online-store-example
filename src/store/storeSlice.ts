import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { DeliveryStatus, Product, Purchase, User } from '../types';
import { loadPersistedState } from './storage';

export interface StoreState {
  users: User[];
  products: Product[];
  purchases: Purchase[];
  currentUserId: string | null;
}

const initialState: StoreState = loadPersistedState();

const storeSlice = createSlice({
  name: 'store',
  initialState,
  reducers: {
    loginSuccess(state, action: PayloadAction<string>) {
      state.currentUserId = action.payload;
    },
    logout(state) {
      state.currentUserId = null;
    },
    addProduct(state, action: PayloadAction<Omit<Product, 'id'>>) {
      state.products.push({
        ...action.payload,
        id: `prod-${Date.now()}`,
      });
    },
    buyProductSuccess(state, action: PayloadAction<Purchase>) {
      const purchase = action.payload;
      state.purchases.push(purchase);
      const user = state.users.find((u) => u.id === purchase.userId);
      if (user) {
        user.balance -= purchase.price;
      }
    },
    updateProfile(state, action: PayloadAction<Pick<User, 'fullName' | 'avatar'>>) {
      if (!state.currentUserId) return;
      const user = state.users.find((u) => u.id === state.currentUserId);
      if (user) {
        user.fullName = action.payload.fullName;
        user.avatar = action.payload.avatar;
      }
    },
    updateDeliveryStatus(
      state,
      action: PayloadAction<{ purchaseId: string; status: DeliveryStatus }>,
    ) {
      const purchase = state.purchases.find((p) => p.id === action.payload.purchaseId);
      if (purchase) {
        purchase.deliveryStatus = action.payload.status;
      }
    },
  },
});

export const {
  loginSuccess,
  logout,
  addProduct,
  buyProductSuccess,
  updateProfile,
  updateDeliveryStatus,
} = storeSlice.actions;

export default storeSlice.reducer;
