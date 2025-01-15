import { User } from './auth';

export type ResponseData<T> = {
  user: Partial<User>;
  accessToken: string;
  data: T;
};
