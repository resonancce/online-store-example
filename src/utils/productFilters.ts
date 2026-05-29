import type { AccessoryType, Product, ProductCategory } from '../types';
import {
  ACCESSORY_TYPE_LABELS,
  PRODUCT_CATEGORY_LABELS,
} from '../types';

export interface ProductFiltersState {
  company: string;
  category: ProductCategory | 'all';
  accessoryType: AccessoryType | 'all';
}

export const DEFAULT_FILTERS: ProductFiltersState = {
  company: 'all',
  category: 'all',
  accessoryType: 'all',
};

export function filterProducts(
  products: Product[],
  filters: ProductFiltersState,
): Product[] {
  return products.filter((product) => {
    if (filters.company !== 'all' && product.company !== filters.company) {
      return false;
    }
    if (filters.category !== 'all' && product.category !== filters.category) {
      return false;
    }
    if (
      filters.category === 'accessories' &&
      filters.accessoryType !== 'all' &&
      product.accessoryType !== filters.accessoryType
    ) {
      return false;
    }
    return true;
  });
}

export function getUniqueCompanies(products: Product[]): string[] {
  return [...new Set(products.map((p) => p.company))].sort();
}

export { ACCESSORY_TYPE_LABELS, PRODUCT_CATEGORY_LABELS };
