import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { selectCurrentUser, selectProducts } from '../store/selectors';
import { addToCart } from '../store/storeSlice';
import { buyProduct } from '../store/thunks';
import { getProductTypeLabel } from '../types';

export function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const products = useAppSelector(selectProducts);
  const currentUser = useAppSelector(selectCurrentUser);
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <section className="page">
        <p className="empty-state">Товар не найден.</p>
        <Link to="/" className="btn btn--primary">
          В каталог
        </Link>
      </section>
    );
  }

  const handleBuy = () => {
    setMessage('');
    setError('');

    if (!currentUser) {
      navigate('/login');
      return;
    }

    const err = dispatch(buyProduct(product.id));
    if (err) {
      setError(err);
      return;
    }
    setMessage('Заказ оформлен! Статус доставки: «В пути». Смотрите в личном кабинете.');
  };

  const handleAddToCart = () => {
    setMessage('');
    setError('');

    if (!currentUser) {
      navigate('/login');
      return;
    }

    dispatch(addToCart({ userId: currentUser.id, productId: product.id }));
    setMessage('Товар добавлен в корзину!');
  };

  return (
    <section className="page">
      <Link to="/" className="back-link">
        ← Назад в каталог
      </Link>
      <div className="product-detail">
        <div className="product-detail__image-wrap">
          <img src={product.photo} alt={product.name} className="product-detail__image" />
        </div>
        <div className="product-detail__info">
          <h1>{product.name}</h1>
          <div className="product-detail__meta">
            <span className="product-card__company">{product.company}</span>
            <span className="product-card__category">{getProductTypeLabel(product)}</span>
          </div>
          <p className="product-detail__price">{product.price.toLocaleString('ru-RU')} ₽</p>
          <p className="product-detail__description">{product.description}</p>

          {message && <div className="alert alert--success">{message}</div>}
          {error && <div className="alert alert--error">{error}</div>}

          {currentUser ? (
            <div className="product-detail__actions">
              <button type="button" className="btn btn--primary btn--large" onClick={handleAddToCart}>
                В корзину
              </button>
              <button type="button" className="btn btn--ghost btn--large" onClick={handleBuy}>
                Купить сразу
              </button>
              <p className="product-detail__balance">
                Ваш баланс: {currentUser.balance.toLocaleString('ru-RU')} ₽
              </p>
            </div>
          ) : (
            <div>
              <Link to="/login" className="btn btn--primary btn--large">
                Войти для покупки
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
