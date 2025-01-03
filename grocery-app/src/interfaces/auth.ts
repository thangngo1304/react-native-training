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

export interface IAuthResponse {
  accessToken: string;
  userId: string;
}
