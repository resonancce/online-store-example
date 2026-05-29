import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { selectCurrentUser } from '../store/selectors';
import { addToCart } from '../store/storeSlice';
import { getProductTypeLabel } from '../types';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const currentUser = useAppSelector(selectCurrentUser);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!currentUser) return;
    dispatch(addToCart({ userId: currentUser.id, productId: product.id }));
  };

  return (
    <div className="product-card-wrap">
      <Link to={`/product/${product.id}`} className="product-card">
        <div className="product-card__image-wrap">
          <img src={product.photo} alt={product.name} className="product-card__image" />
        </div>
        <div className="product-card__body">
          <div className="product-card__meta">
            <span className="product-card__company">{product.company}</span>
            <span className="product-card__category">{getProductTypeLabel(product)}</span>
          </div>
          <h3 className="product-card__title">{product.name}</h3>
          <p className="product-card__price">{product.price.toLocaleString('ru-RU')} ₽</p>
        </div>
      </Link>
      {currentUser && (
        <button
          type="button"
          className="product-card__add-btn"
          onClick={handleAddToCart}
          title="Добавить в корзину"
        >
          + В корзину
        </button>
      )}
    </div>
  );
}
