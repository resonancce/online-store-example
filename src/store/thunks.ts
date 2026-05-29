import type { AppDispatch, RootState } from './index';
import { buyProductSuccess, loginSuccess } from './storeSlice';
import type { Purchase } from '../types';

export function login(email: string, password: string) {
  return (dispatch: AppDispatch, getState: () => RootState): string | null => {
    const { users } = getState().store;
    const user = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
    );

    if (!user) return 'Неверный email или пароль';

    dispatch(loginSuccess(user.id));
    return null;
  };
}

export function buyProduct(productId: string) {
  return (dispatch: AppDispatch, getState: () => RootState): string | null => {
    const { store } = getState();
    const currentUser = store.users.find((u) => u.id === store.currentUserId);

    if (!currentUser) return 'Необходимо войти в аккаунт';

    const product = store.products.find((p) => p.id === productId);
    if (!product) return 'Товар не найден';
    if (currentUser.balance < product.price) return 'Недостаточно средств на балансе';

    const purchase: Purchase = {
      id: `order-${Date.now()}`,
      userId: currentUser.id,
      productId: product.id,
      productName: product.name,
      productPhoto: product.photo,
      price: product.price,
      deliveryStatus: 'in_transit',
      purchasedAt: new Date().toISOString(),
    };

    dispatch(buyProductSuccess(purchase));
    return null;
  };
}
