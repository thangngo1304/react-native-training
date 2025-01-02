import { IProduct } from '@/interfaces';

export const sortProducts = (
  products: IProduct[],
  value: string,
): IProduct[] => {
  switch (value) {
    case 'asc':
      return [...products].sort((a, b) => a.price - b.price); // Ascending price
    case 'desc':
      return [...products].sort((a, b) => b.price - a.price); // Descending price
    default:
      return products;
  }
};
