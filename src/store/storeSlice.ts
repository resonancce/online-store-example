import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartItem, DeliveryStatus, Product, Purchase, User } from '../types';
import { loadPersistedState } from './storage';

export interface StoreState {
  users: User[];
  products: Product[];
  purchases: Purchase[];
  currentUserId: string | null;
  carts: Record<string, CartItem[]>;
}

const initialState: StoreState = loadPersistedState();

function getUserCart(state: StoreState, userId: string): CartItem[] {
  if (!state.carts[userId]) {
    state.carts[userId] = [];
  }
  return state.carts[userId];
}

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
    addToCart(state, action: PayloadAction<{ userId: string; productId: string }>) {
      const cart = getUserCart(state, action.payload.userId);
      const existing = cart.find((item) => item.productId === action.payload.productId);
      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({ productId: action.payload.productId, quantity: 1 });
      }
    },
    incrementCartItem(state, action: PayloadAction<{ userId: string; productId: string }>) {
      const cart = getUserCart(state, action.payload.userId);
      const item = cart.find((i) => i.productId === action.payload.productId);
      if (item) item.quantity += 1;
    },
    decrementCartItem(state, action: PayloadAction<{ userId: string; productId: string }>) {
      const cart = getUserCart(state, action.payload.userId);
      const index = cart.findIndex((i) => i.productId === action.payload.productId);
      if (index === -1) return;
      if (cart[index].quantity <= 1) {
        cart.splice(index, 1);
      } else {
        cart[index].quantity -= 1;
      }
    },
    removeFromCart(state, action: PayloadAction<{ userId: string; productId: string }>) {
      const cart = getUserCart(state, action.payload.userId);
      state.carts[action.payload.userId] = cart.filter(
        (item) => item.productId !== action.payload.productId,
      );
    },
    clearCart(state, action: PayloadAction<string>) {
      state.carts[action.payload] = [];
    },
    buyProductSuccess(state, action: PayloadAction<Purchase>) {
      const purchase = action.payload;
      state.purchases.push(purchase);
      const user = state.users.find((u) => u.id === purchase.userId);
      if (user) {
        user.balance -= purchase.price * purchase.quantity;
      }
    },
    checkoutSuccess(state, action: PayloadAction<{ purchases: Purchase[]; userId: string }>) {
      const { purchases, userId } = action.payload;
      state.purchases.push(...purchases);
      const total = purchases.reduce((sum, p) => sum + p.price * p.quantity, 0);
      const user = state.users.find((u) => u.id === userId);
      if (user) {
        user.balance -= total;
      }
      state.carts[userId] = [];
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
  addToCart,
  incrementCartItem,
  decrementCartItem,
  removeFromCart,
  clearCart,
  buyProductSuccess,
  checkoutSuccess,
  updateProfile,
  updateDeliveryStatus,
} = storeSlice.actions;

export default storeSlice.reducer;
