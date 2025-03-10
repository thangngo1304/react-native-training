import { MOCK_USER } from './user';

export const MOCK_LOGIN_FORM_DATA = {
  email: 'email1@gmail.com',
  password: 'Abcd2123',
};

export const MOCK_SIGN_UP_FORM_DATA = {
  id: '1',
  lastName: 'Test lastName',
  firstName: 'Test firstName',
  email: 'email1@gmail.com',
  password: 'Abcd@123',
  confirmPassword: 'Abcd@123',
};

export const MOCK_SIGN_UP_SUCCESS_RES = {
  user: MOCK_USER,
  accessToken: 'token_123',
};

export const MOCK_SIGN_UP_ERROR_RES = {
  message: 'Email is existing',
};

export const MOCK_LOGIN_SUCCESS_RES = {
  user: MOCK_USER,
  accessToken: 'token_123',
};

export const MOCK_LOGIN_ERROR_RES = {
  message: 'Email is incorrect',
};
