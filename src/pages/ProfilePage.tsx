import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { selectCurrentUser, selectCurrentUserPurchases } from '../store/selectors';
import { updateProfile } from '../store/storeSlice';
import { DELIVERY_STATUS_LABELS } from '../types';

export function ProfilePage() {
  const dispatch = useAppDispatch();
  const currentUser = useAppSelector(selectCurrentUser);
  const purchases = useAppSelector(selectCurrentUserPurchases);
  const [fullName, setFullName] = useState(currentUser?.fullName ?? '');
  const [avatar, setAvatar] = useState(currentUser?.avatar ?? '');
  const [saved, setSaved] = useState(false);

  if (!currentUser) return null;

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    dispatch(updateProfile({ fullName, avatar }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <section className="page">
      <h1>Личный кабинет</h1>

      <div className="profile">
        <div className="profile__card profile__card--main">
          <img src={currentUser.avatar} alt={currentUser.fullName} className="profile__avatar" />
          <div className="profile__info">
            <h2>{currentUser.fullName}</h2>
            <p className="profile__role">
              {currentUser.role === 'admin' ? 'Администратор' : 'Покупатель'}
            </p>
            <p className="profile__balance">
              Баланс: <strong>{currentUser.balance.toLocaleString('ru-RU')} ₽</strong>
            </p>
          </div>
        </div>

        <div className="profile__card">
          <h3>Редактировать профиль</h3>
          <form onSubmit={handleSave} className="form">
            {saved && <div className="alert alert--success">Профиль сохранён</div>}
            <label className="form__label">
              ФИО
              <input
                type="text"
                className="form__input"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </label>
            <label className="form__label">
              URL фото
              <input
                type="url"
                className="form__input"
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
                required
              />
            </label>
            <button type="submit" className="btn btn--primary">
              Сохранить
            </button>
          </form>
        </div>
      </div>

      <div className="purchase-history">
        <h2>История покупок</h2>
        {purchases.length === 0 ? (
          <p className="empty-state">Вы ещё ничего не покупали. Загляните в каталог!</p>
        ) : (
          <div className="purchase-list">
            {purchases.map((purchase) => (
              <article key={purchase.id} className="purchase-item">
                <img
                  src={purchase.productPhoto}
                  alt={purchase.productName}
                  className="purchase-item__image"
                />
                <div className="purchase-item__body">
                  <h3>{purchase.productName}</h3>
                  <p className="purchase-item__price">
                    {purchase.price.toLocaleString('ru-RU')} ₽
                    {(purchase.quantity ?? 1) > 1 && ` × ${purchase.quantity}`}
                  </p>
                  <p className="purchase-item__date">
                    {new Date(purchase.purchasedAt).toLocaleString('ru-RU')}
                  </p>
                </div>
                <div className="purchase-item__status">
                  <span className={`status-badge status-badge--${purchase.deliveryStatus}`}>
                    {DELIVERY_STATUS_LABELS[purchase.deliveryStatus]}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
        <Link to="/" className="btn btn--ghost">
          Перейти в каталог
        </Link>
      </div>
    </section>
  );
}
