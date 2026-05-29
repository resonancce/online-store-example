import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from './index';

export const selectUsers = (state: RootState) => state.store.users;
export const selectProducts = (state: RootState) => state.store.products;
export const selectPurchases = (state: RootState) => state.store.purchases;
export const selectCurrentUserId = (state: RootState) => state.store.currentUserId;

export const selectCurrentUser = createSelector(
  [selectUsers, selectCurrentUserId],
  (users, currentUserId) => users.find((u) => u.id === currentUserId) ?? null,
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
