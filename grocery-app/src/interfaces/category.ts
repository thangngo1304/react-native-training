export interface ICategory {
  id: number;
  title: string;
  value: string;
}

export enum FilterProduct {
  BEVERAGES = 'beverages',
  BREAD_BAKERY = 'read & bakery',
  VEGETABLES = 'vegetables',
  FRUIT = 'fruit',
  EGG = 'egg',
  FROZEN_VEG = 'frozen veg',
  HOMECARE = 'homecare',
  PET_CARE = 'pet care',
}
