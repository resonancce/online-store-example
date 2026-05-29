import type { AppDispatch, RootState } from './index';
import { buyProductSuccess, checkoutSuccess, loginSuccess } from './storeSlice';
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
      quantity: 1,
      deliveryStatus: 'in_transit',
      purchasedAt: new Date().toISOString(),
    };

    dispatch(buyProductSuccess(purchase));
    return null;
  };
}

export function checkoutCart() {
  return (dispatch: AppDispatch, getState: () => RootState): string | null => {
    const { store } = getState();
    const currentUser = store.users.find((u) => u.id === store.currentUserId);

    if (!currentUser) return 'Необходимо войти в аккаунт';

    const cart = store.carts[currentUser.id] ?? [];
    if (cart.length === 0) return 'Корзина пуста';

    const purchases: Purchase[] = [];
    let total = 0;

    for (const item of cart) {
      const product = store.products.find((p) => p.id === item.productId);
      if (!product) return 'Один из товаров больше недоступен';

      total += product.price * item.quantity;
      purchases.push({
        id: `order-${Date.now()}-${item.productId}`,
        userId: currentUser.id,
        productId: product.id,
        productName: product.name,
        productPhoto: product.photo,
        price: product.price,
        quantity: item.quantity,
        deliveryStatus: 'in_transit',
        purchasedAt: new Date().toISOString(),
      });
    }

    if (currentUser.balance < total) return 'Недостаточно средств на балансе';

    dispatch(checkoutSuccess({ purchases, userId: currentUser.id }));
    return null;
  };
}
