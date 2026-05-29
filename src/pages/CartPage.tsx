import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  selectCartItemsWithProducts,
  selectCartTotal,
  selectCurrentUser,
} from '../store/selectors';
import {
  decrementCartItem,
  incrementCartItem,
  removeFromCart,
} from '../store/storeSlice';
import { checkoutCart } from '../store/thunks';

export function CartPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const currentUser = useAppSelector(selectCurrentUser);
  const cartItems = useAppSelector(selectCartItemsWithProducts);
  const cartTotal = useAppSelector(selectCartTotal);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  if (!currentUser) {
    return (
      <section className="page">
        <h1>Корзина</h1>
        <p className="empty-state">Войдите в аккаунт, чтобы добавлять товары в корзину.</p>
        <Link to="/login" className="btn btn--primary">
          Войти
        </Link>
      </section>
    );
  }

  const handleCheckout = () => {
    setMessage('');
    setError('');
    const err = dispatch(checkoutCart());
    if (err) {
      setError(err);
      return;
    }
    setMessage('Заказ оформлен! Смотрите историю в личном кабинете.');
    setTimeout(() => navigate('/profile'), 1500);
  };

  return (
    <section className="page">
      <h1>Корзина</h1>

      {cartItems.length === 0 ? (
        <>
          <p className="empty-state">Корзина пуста. Добавьте товары из каталога.</p>
          <Link to="/" className="btn btn--primary">
            Перейти в каталог
          </Link>
        </>
      ) : (
        <>
          {message && <div className="alert alert--success">{message}</div>}
          {error && <div className="alert alert--error">{error}</div>}

          <div className="cart-list">
            {cartItems.map(({ product, productId, quantity }) => (
              <article key={productId} className="cart-item">
                <img src={product.photo} alt={product.name} className="cart-item__image" />
                <div className="cart-item__body">
                  <Link to={`/product/${product.id}`} className="cart-item__title">
                    {product.name}
                  </Link>
                  <p className="cart-item__price">
                    {product.price.toLocaleString('ru-RU')} ₽ / шт.
                  </p>
                </div>
                <div className="cart-item__counter">
                  <button
                    type="button"
                    className="counter-btn"
                    onClick={() =>
                      dispatch(decrementCartItem({ userId: currentUser.id, productId }))
                    }
                    aria-label="Уменьшить количество"
                  >
                    −
                  </button>
                  <span className="counter-value">{quantity}</span>
                  <button
                    type="button"
                    className="counter-btn"
                    onClick={() =>
                      dispatch(incrementCartItem({ userId: currentUser.id, productId }))
                    }
                    aria-label="Увеличить количество"
                  >
                    +
                  </button>
                </div>
                <div className="cart-item__sum">
                  {(product.price * quantity).toLocaleString('ru-RU')} ₽
                </div>
                <button
                  type="button"
                  className="cart-item__remove"
                  onClick={() =>
                    dispatch(removeFromCart({ userId: currentUser.id, productId }))
                  }
                  aria-label="Удалить из корзины"
                >
                  ✕
                </button>
              </article>
            ))}
          </div>

          <div className="cart-summary">
            <div className="cart-summary__row">
              <span>Итого:</span>
              <strong>{cartTotal.toLocaleString('ru-RU')} ₽</strong>
            </div>
            <div className="cart-summary__row cart-summary__balance">
              <span>Ваш баланс:</span>
              <span>{currentUser.balance.toLocaleString('ru-RU')} ₽</span>
            </div>
            <button
              type="button"
              className="btn btn--primary btn--full btn--large"
              onClick={handleCheckout}
              disabled={currentUser.balance < cartTotal}
            >
              Оформить заказ
            </button>
            {currentUser.balance < cartTotal && (
              <p className="cart-summary__warning">Недостаточно средств на балансе</p>
            )}
          </div>
        </>
      )}
    </section>
  );
}
