import { IProduct } from './product';

export type ICartItem = {
  product?: IProduct;
  quantity: number;
};

export type ICart = {
  id: string;
  userId: string;
  cartItems: ICartItem[];
};
