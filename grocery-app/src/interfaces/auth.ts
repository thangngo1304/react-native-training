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
