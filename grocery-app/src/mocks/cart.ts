import { MOCK_PRODUCT_DATA } from './product';

export const MOCK_CART_ITEM = [
  {
    product: MOCK_PRODUCT_DATA,
    quantity: 1,
  },
];

export const MOCK_CART_DATA = {
  cartItems: MOCK_CART_ITEM,
  userId: '1',
  token: 'valid-token',
};

export const MOCK_CART_RESPONSE = [
  {
    id: '1',
    userId: '1',
    cartItems: MOCK_CART_ITEM,
  },
];
