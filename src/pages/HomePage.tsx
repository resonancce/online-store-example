import { useMemo, useState } from 'react';
import { useAppSelector } from '../store/hooks';
import { selectProducts } from '../store/selectors';
import { ProductCard } from '../components/ProductCard';
import {
  DEFAULT_FILTERS,
  ProductFilters,
  type ProductFiltersState,
} from '../components/ProductFilters';
import { filterProducts, getUniqueCompanies } from '../utils/productFilters';

export function HomePage() {
  const products = useAppSelector(selectProducts);
  const [filters, setFilters] = useState<ProductFiltersState>(DEFAULT_FILTERS);

  const companies = useMemo(() => getUniqueCompanies(products), [products]);

  const filteredProducts = useMemo(
    () => filterProducts(products, filters),
    [products, filters],
  );

  return (
    <section className="page">
      <div className="page-header">
        <h1>Каталог</h1>
        <p className="page-header__subtitle">
          Майки, аксессуары, обувь и сертификаты от разных компаний
        </p>
      </div>

      <div className="catalog">
        <ProductFilters
          filters={filters}
          companies={companies}
          onChange={setFilters}
          onReset={() => setFilters(DEFAULT_FILTERS)}
        />

        <div className="catalog__content">
          <p className="catalog__count">
            Найдено: <strong>{filteredProducts.length}</strong> из {products.length}
          </p>

          {filteredProducts.length === 0 ? (
            <p className="empty-state">
              По выбранным фильтрам ничего не найдено. Попробуйте изменить параметры.
            </p>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
