import type { Product, User } from '../types';

export const SEED_USERS: User[] = [
  {
    id: 'admin-1',
    email: 'admin@store.ru',
    password: 'admin',
    role: 'admin',
    fullName: 'Иванов Иван Иванович',
    balance: 10000,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
  },
  {
    id: 'buyer-1',
    email: 'buyer@store.ru',
    password: 'buyer',
    role: 'buyer',
    fullName: 'Петрова Анна Сергеевна',
    balance: 5000,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=buyer',
  },
];

export const SEED_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Футболка Classic White',
    photo: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    description: 'Классическая белая футболка из 100% хлопка. Универсальный базовый элемент гардероба.',
    price: 1290,
  },
  {
    id: 'prod-2',
    name: 'Футболка Urban Black',
    photo: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=400&fit=crop',
    description: 'Чёрная футболка oversize с минималистичным кроем. Идеальна для городского стиля.',
    price: 1590,
  },
  {
    id: 'prod-3',
    name: 'Футболка Graphic Wave',
    photo: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=400&fit=crop',
    description: 'Футболка с авторским принтом «Wave». Яркий акцент для повседневного образа.',
    price: 1890,
  },
  {
    id: 'prod-4',
    name: 'Футболка Vintage Blue',
    photo: 'https://images.unsplash.com/photo-1622445275463-afa81ab176dd?w=400&h=400&fit=crop',
    description: 'Мягкая футболка в винтажном синем оттенке. Приятная к телу ткань, прямой крой.',
    price: 1490,
  },
];
