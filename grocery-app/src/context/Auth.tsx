import { IAuthResponse, ISignupParam } from "@/interfaces";
import { APIs } from "@/services";
import { Dispatch } from "react";

enum AuthActionType {
  ADD_ERROR,
  CLEAR_ERROR,
  SIGN_UP,
  SIGN_IN,
  SIGN_OUT,
}

type SignUpAction = {
  type: AuthActionType.SIGN_UP;
  payload: {
    token: string;
  };
};

type SignInAction = {
  type: AuthActionType.SIGN_IN;
  payload: {
    token: string;
  };
};

type AuthAction = SignUpAction | SignInAction;

const signup = (dispatch: Dispatch<AuthAction>) => async ({ email, password, firstName, lastName, confirmPassword }: ISignupParam) => {
  try {
    const res = await APIs.post<IAuthResponse>
  }
};
