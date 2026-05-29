import type { AccessoryType, ProductCategory } from '../types';
import {
  ACCESSORY_TYPE_LABELS,
  DEFAULT_FILTERS,
  type ProductFiltersState,
  PRODUCT_CATEGORY_LABELS,
} from '../utils/productFilters';

interface ProductFiltersProps {
  filters: ProductFiltersState;
  companies: string[];
  onChange: (filters: ProductFiltersState) => void;
  onReset: () => void;
}

const CATEGORIES: (ProductCategory | 'all')[] = [
  'all',
  'tshirt',
  'accessories',
  'shoes',
  'certificate',
];

const ACCESSORY_TYPES: (AccessoryType | 'all')[] = ['all', 'mug', 'pen'];

export function ProductFilters({ filters, companies, onChange, onReset }: ProductFiltersProps) {
  const update = (patch: Partial<ProductFiltersState>) => {
    const next = { ...filters, ...patch };
    if (patch.category && patch.category !== 'accessories') {
      next.accessoryType = 'all';
    }
    onChange(next);
  };

  const hasActiveFilters =
    filters.company !== 'all' ||
    filters.category !== 'all' ||
    filters.accessoryType !== 'all';

  return (
    <aside className="filters">
      <div className="filters__header">
        <h2 className="filters__title">Фильтры</h2>
        {hasActiveFilters && (
          <button type="button" className="filters__reset" onClick={onReset}>
            Сбросить
          </button>
        )}
      </div>

      <div className="filters__group">
        <label className="filters__label" htmlFor="filter-company">
          Компания
        </label>
        <select
          id="filter-company"
          className="form__input"
          value={filters.company}
          onChange={(e) => update({ company: e.target.value })}
        >
          <option value="all">Все компании</option>
          {companies.map((company) => (
            <option key={company} value={company}>
              {company}
            </option>
          ))}
        </select>
      </div>

      <div className="filters__group">
        <span className="filters__label">Тип товара</span>
        <div className="filters__chips">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={
                filters.category === category ? 'filter-chip filter-chip--active' : 'filter-chip'
              }
              onClick={() => update({ category })}
            >
              {category === 'all' ? 'Все' : PRODUCT_CATEGORY_LABELS[category]}
            </button>
          ))}
        </div>
      </div>

      {filters.category === 'accessories' && (
        <div className="filters__group">
          <span className="filters__label">Аксессуары</span>
          <div className="filters__chips">
            {ACCESSORY_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                className={
                  filters.accessoryType === type ? 'filter-chip filter-chip--active' : 'filter-chip'
                }
                onClick={() => update({ accessoryType: type })}
              >
                {type === 'all' ? 'Все' : ACCESSORY_TYPE_LABELS[type]}
              </button>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}

export { DEFAULT_FILTERS, type ProductFiltersState };
