import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { selectCurrentUser, selectProducts } from '../store/selectors';
import { buyProduct } from '../store/thunks';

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

  const handleBuy = (e: FormEvent) => {
    e.preventDefault();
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
          <p className="product-detail__price">{product.price.toLocaleString('ru-RU')} ₽</p>
          <p className="product-detail__description">{product.description}</p>

          {message && <div className="alert alert--success">{message}</div>}
          {error && <div className="alert alert--error">{error}</div>}

          {currentUser ? (
            <form onSubmit={handleBuy}>
              <button type="submit" className="btn btn--primary btn--large">
                Купить
              </button>
              <p className="product-detail__balance">
                Ваш баланс: {currentUser.balance.toLocaleString('ru-RU')} ₽
              </p>
            </form>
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
