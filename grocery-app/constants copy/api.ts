import Config from 'react-native-config';

export const BASE_API = '';
export const STATISTICAL_API = Config.ENVIRONMENT || BASE_API;
export const SECRET_KEY = 'MySecretKey123!';

export const API_PATH = {
  LOGIN: 'login',
  SIGNUP: 'signup',
  USER: 'users',
  PRODUCT: 'products',
  CART: 'carts',
};
