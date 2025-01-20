export interface IAuthParam {
  email: string;
  password: string;
}
export interface ISignupParam {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface IUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface IAuthResponse {
  accessToken: string;
  user: IUser;
}
// New interface

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export type AuthLoginPayload = {
  email: string;
  password: string;
};

export type AuthLoginResponse = {
  accessToken: string;
};

export type AuthRegisterPayload = Omit<User, 'id'>;

export type AuthRegisterResponse = Omit<AuthRegisterPayload, 'password'>;


export type AuthState = {
  accessToken?: string;
};

export type AuthStore = AuthState & {
  setAccessToken: (token: string) => void;
  clearAccessToken: () => void;
};
