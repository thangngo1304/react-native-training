import { User } from '@/interfaces';

export const MOCK_USER: Omit<User, 'password'> = {
  id: '1',
  firstName: 'first user',
  lastName: 'last user',
  email: 'email1@gmail.com',
};
