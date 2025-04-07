import { ICategoryScreen } from '@/interfaces';

export const categoryList: ICategoryScreen[] = [
  {
    id: 1,
    title: 'Beverages',
    image: require('../assets/images/category-item-1.webp'),
  },
  {
    id: 2,
    title: 'Bread & Bakery',
    image: require('../assets/images/category-item-2.webp'),
  },
  {
    id: 3,
    title: 'Vegetables',
    image: require('../assets/images/category-item-3.webp'),
  },
  {
    id: 4,
    title: 'Fruit',
    image: require('../assets/images/category-item-4.webp'),
  },
  {
    id: 5,
    title: 'Egg',
    image: require('../assets/images/category-item-5.webp'),
  },
  {
    id: 6,
    title: 'Frozen veg',
    image: require('../assets/images/category-item-6.webp'),
  },
  {
    id: 7,
    title: 'Homecare',
    image: require('../assets/images/category-item-7.webp'),
  },
  {
    id: 8,
    title: 'Pet Care',
    image: require('../assets/images/category-item-8.webp'),
  },
];

export const CATEGORIES: Record<number, string> = {
  1: 'Beverages',
  2: 'Bread & Bakery',
  3: 'Vegetables',
  4: 'Fruit',
  5: 'Egg',
  6: 'Frozen veg',
  7: 'Home Care',
  8: 'Pet Care',
};
