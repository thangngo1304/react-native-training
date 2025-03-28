import { User } from './auth';
import { ICartItem } from './cart';

export type ResponseData<T> = {
  user: Partial<User>;
  accessToken: string;
  data: T;
};
