export type UserRole = 'admin' | 'buyer';

export type DeliveryStatus = 'in_transit' | 'delivered' | 'received';

export type ProductCategory = 'tshirt' | 'accessories' | 'shoes' | 'certificate';

export type AccessoryType = 'mug' | 'pen';

export interface User {
  id: string;
  email: string;
  password: string;
  role: UserRole;
  fullName: string;
  balance: number;
  avatar: string;
}

export interface Product {
  id: string;
  name: string;
  photo: string;
  description: string;
  price: number;
  company: string;
  category: ProductCategory;
  accessoryType?: AccessoryType;
}

export interface Purchase {
  id: string;
  userId: string;
  productId: string;
  productName: string;
  productPhoto: string;
  price: number;
  quantity: number;
  deliveryStatus: DeliveryStatus;
  purchasedAt: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export const DELIVERY_STATUS_LABELS: Record<DeliveryStatus, string> = {
  in_transit: 'В пути',
  delivered: 'Доставлено',
  received: 'Получено',
};

export const PRODUCT_CATEGORY_LABELS: Record<ProductCategory, string> = {
  tshirt: 'Майки',
  accessories: 'Аксессуары',
  shoes: 'Обувь',
  certificate: 'Сертификаты',
};

export const ACCESSORY_TYPE_LABELS: Record<AccessoryType, string> = {
  mug: 'Кружки',
  pen: 'Ручки',
};

export const COMPANIES = ['TeeShop', 'Nike', 'Adidas', 'MerchCo', 'GiftBox'] as const;

export type Company = (typeof COMPANIES)[number];

export function getProductTypeLabel(product: Product): string {
  if (product.category === 'accessories' && product.accessoryType) {
    return ACCESSORY_TYPE_LABELS[product.accessoryType];
  }
  return PRODUCT_CATEGORY_LABELS[product.category];
}
