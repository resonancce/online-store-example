import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { selectPurchases } from '../store/selectors';
import { addProduct, updateDeliveryStatus } from '../store/storeSlice';
import {
  ACCESSORY_TYPE_LABELS,
  COMPANIES,
  DELIVERY_STATUS_LABELS,
  PRODUCT_CATEGORY_LABELS,
  type AccessoryType,
  type DeliveryStatus,
  type ProductCategory,
} from '../types';

export function AddProductPage() {
  const dispatch = useAppDispatch();
  const purchases = useAppSelector(selectPurchases);
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [photo, setPhoto] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [company, setCompany] = useState<string>(COMPANIES[0]);
  const [category, setCategory] = useState<ProductCategory>('tshirt');
  const [accessoryType, setAccessoryType] = useState<AccessoryType>('mug');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsedPrice = Number(price);
    if (!name || !photo || !description || !parsedPrice || parsedPrice <= 0) return;

    dispatch(
      addProduct({
        name,
        photo,
        description,
        price: parsedPrice,
        company,
        category,
        accessoryType: category === 'accessories' ? accessoryType : undefined,
      }),
    );

    setSuccess(true);
    setName('');
    setPhoto('');
    setDescription('');
    setPrice('');

    setTimeout(() => {
      setSuccess(false);
      navigate('/');
    }, 1500);
  };

  return (
    <section className="page page--narrow">
      <h1>Добавить товар</h1>
      <p className="page-header__subtitle">Страница доступна только администратору</p>

      <div className="profile__card">
        <form onSubmit={handleSubmit} className="form">
          {success && <div className="alert alert--success">Товар добавлен!</div>}
          <label className="form__label">
            Название
            <input
              type="text"
              className="form__input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Футболка Summer Vibes"
            />
          </label>
          <label className="form__label">
            Компания
            <select
              className="form__input"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              required
            >
              {COMPANIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="form__label">
            Тип товара
            <select
              className="form__input"
              value={category}
              onChange={(e) => setCategory(e.target.value as ProductCategory)}
              required
            >
              {(Object.keys(PRODUCT_CATEGORY_LABELS) as ProductCategory[]).map((cat) => (
                <option key={cat} value={cat}>
                  {PRODUCT_CATEGORY_LABELS[cat]}
                </option>
              ))}
            </select>
          </label>
          {category === 'accessories' && (
            <label className="form__label">
              Вид аксессуара
              <select
                className="form__input"
                value={accessoryType}
                onChange={(e) => setAccessoryType(e.target.value as AccessoryType)}
                required
              >
                {(Object.keys(ACCESSORY_TYPE_LABELS) as AccessoryType[]).map((type) => (
                  <option key={type} value={type}>
                    {ACCESSORY_TYPE_LABELS[type]}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label className="form__label">
            URL фото
            <input
              type="url"
              className="form__input"
              value={photo}
              onChange={(e) => setPhoto(e.target.value)}
              required
              placeholder="https://..."
            />
          </label>
          <label className="form__label">
            Описание
            <textarea
              className="form__input form__textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={4}
              placeholder="Описание товара..."
            />
          </label>
          <label className="form__label">
            Цена (₽)
            <input
              type="number"
              className="form__input"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
              min={1}
              placeholder="1990"
            />
          </label>
          <button type="submit" className="btn btn--primary btn--full">
            Добавить товар
          </button>
        </form>
      </div>

      {purchases.length > 0 && (
        <div className="profile__card admin-orders">
          <h2>Управление доставкой</h2>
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
                  <p className="purchase-item__date">
                    {new Date(purchase.purchasedAt).toLocaleString('ru-RU')}
                  </p>
                </div>
                <select
                  className="form__input form__select"
                  value={purchase.deliveryStatus}
                  onChange={(e) =>
                    dispatch(
                      updateDeliveryStatus({
                        purchaseId: purchase.id,
                        status: e.target.value as DeliveryStatus,
                      }),
                    )
                  }
                >
                  {(Object.keys(DELIVERY_STATUS_LABELS) as DeliveryStatus[]).map((status) => (
                    <option key={status} value={status}>
                      {DELIVERY_STATUS_LABELS[status]}
                    </option>
                  ))}
                </select>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
