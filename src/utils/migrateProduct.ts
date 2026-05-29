import type { Product, ProductCategory } from '../types';

export function migrateProduct(product: Product & Partial<Pick<Product, 'company' | 'category'>>): Product {
  return {
    ...product,
    company: product.company ?? 'TeeShop',
    category: (product.category ?? 'tshirt') as ProductCategory,
    accessoryType: product.category === 'accessories' ? product.accessoryType : undefined,
  };
}

export function migrateProducts(products: Product[]): Product[] {
  return products.map(migrateProduct);
}
