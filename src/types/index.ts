export type UserRole = 'admin' | 'buyer';

export type DeliveryStatus = 'in_transit' | 'delivered' | 'received';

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
}

export interface Purchase {
  id: string;
  userId: string;
  productId: string;
  productName: string;
  productPhoto: string;
  price: number;
  deliveryStatus: DeliveryStatus;
  purchasedAt: string;
}

export const DELIVERY_STATUS_LABELS: Record<DeliveryStatus, string> = {
  in_transit: 'В пути',
  delivered: 'Доставлено',
  received: 'Получено',
};
