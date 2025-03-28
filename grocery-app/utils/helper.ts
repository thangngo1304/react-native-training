import { ICartItem } from '@/interfaces';

export const formatAmountNumber = (value: string): string => {
  if (!value) {
    return value;
  };

  if (Number.isNaN(parseFloat(value))) {
    return '';
  };

  const dotIndex = value.indexOf('.');
  const newValue =
    dotIndex > -1
      ? value.slice(0, dotIndex).replaceAll(',', '')
      : value.replaceAll(',', '');

  const newValueFormat = newValue.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  return newValueFormat;
};

export const calculateTotalPrice = (cartItems: ICartItem[] = []) =>
  cartItems.reduce((acc, cartItem) => {
    const { product, quantity = 1 } = cartItem || {};
    const { price = 0 } = product || {};

    const itemPrice = price * quantity;

    return acc + itemPrice;
  }, 0);

export const calculateTotalQuantity = (cartItems: ICartItem[] = []) =>
  cartItems.reduce((acc, cartItem) => {
    const { quantity = 1 } = cartItem || {};

    const itemPrice = quantity;

    return acc + itemPrice;
  }, 0);
