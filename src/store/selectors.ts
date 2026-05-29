import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from './index';

export const selectUsers = (state: RootState) => state.store.users;
export const selectProducts = (state: RootState) => state.store.products;
export const selectPurchases = (state: RootState) => state.store.purchases;
export const selectCurrentUserId = (state: RootState) => state.store.currentUserId;
export const selectCarts = (state: RootState) => state.store.carts;

export const selectCurrentUser = createSelector(
  [selectUsers, selectCurrentUserId],
  (users, currentUserId) => users.find((u) => u.id === currentUserId) ?? null,
);

export const selectCurrentUserCart = createSelector(
  [selectCarts, selectCurrentUserId],
  (carts, currentUserId) => (currentUserId ? (carts[currentUserId] ?? []) : []),
);

export const selectCartItemsCount = createSelector([selectCurrentUserCart], (cart) =>
  cart.reduce((sum, item) => sum + item.quantity, 0),
);

export const selectCartItemsWithProducts = createSelector(
  [selectCurrentUserCart, selectProducts],
  (cart, products) =>
    cart
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        return { ...item, product };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null),
);

export const selectCartTotal = createSelector([selectCartItemsWithProducts], (items) =>
  items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
);

export const selectCurrentUserPurchases = createSelector(
  [selectPurchases, selectCurrentUserId],
  (purchases, currentUserId) => {
    if (!currentUserId) return [];
    return purchases
      .filter((p) => p.userId === currentUserId)
      .sort((a, b) => new Date(b.purchasedAt).getTime() - new Date(a.purchasedAt).getTime());
  },
);
