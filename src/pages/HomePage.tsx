import { useAppSelector } from '../store/hooks';
import { selectProducts } from '../store/selectors';
import { ProductCard } from '../components/ProductCard';

export function HomePage() {
  const products = useAppSelector(selectProducts);

  return (
    <section className="page">
      <div className="page-header">
        <h1>Каталог футболок</h1>
        <p className="page-header__subtitle">Выберите стиль, который вам подходит</p>
      </div>
      {products.length === 0 ? (
        <p className="empty-state">Товаров пока нет. Администратор может добавить их через панель.</p>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
