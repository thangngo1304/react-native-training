import { Product } from './product';

export type ICartItem = {
  product?: Product;
  quantity: number;
};

export type ICart = {
  id: string;
  userId?: string;
  cartItems: ICartItem[];
};
