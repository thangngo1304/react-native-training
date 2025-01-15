import { STORAGE_KEY } from '@/constants';
import { useCreateContext } from '@/hooks';
import { IAuthParam, IAuthResponse, ISignupParam, IUser } from '@/interfaces';
import { APIs } from '@/services';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Dispatch } from 'react';

enum AuthActionType {
  ADD_ERROR,
  CLEAR_ERROR,
  SIGN_UP,
  SIGN_IN,
  SIGN_OUT,
}

interface IState {
  token: string | null;
  errorMessage: string | null;
  user?: IUser;
}

type AddErrorAction = {
  type: AuthActionType.ADD_ERROR;
  payload: {
    message: string;
  };
};

type ClearErrorAction = {
  type: AuthActionType.CLEAR_ERROR;
};

type SignUpAction = {
  type: AuthActionType.SIGN_UP;
  payload: {
    token: string;
    user: IUser;
  };
};

type LoginAction = {
  type: AuthActionType.SIGN_IN;
  payload: {
    token: string;
  };
};

type SignOutAction = {
  type: AuthActionType.SIGN_OUT;
};

type AuthAction =
  | AddErrorAction
  | SignUpAction
  | LoginAction
  | ClearErrorAction
  | SignOutAction;

const initState: IState = {
  token: null,
  errorMessage: null,
  user: undefined,
};

interface IAction {
  signup: (param: ISignupParam) => void;
  login: (param: IAuthParam) => void;
  signout: () => void;
  clearError: () => void;
  tryLocalSignIn: () => void;
}

const authReducer = (state: IState, action: AuthAction): IState => {
  switch (action.type) {
    case AuthActionType.ADD_ERROR:
      return { ...state, errorMessage: action.payload.message };

    case AuthActionType.CLEAR_ERROR:
      return { ...state, errorMessage: null };

    case AuthActionType.SIGN_UP:
      return {
        ...state,
        token: action.payload.token,
        user: action.payload.user,
        errorMessage: null,
      };

    case AuthActionType.SIGN_IN:
      return {
        ...state,
        token: action.payload.token,
        errorMessage: null,
      };

    case AuthActionType.SIGN_OUT:
      return { ...state, token: null, user: undefined, errorMessage: null };

    default:
      return state;
  }
};

const clearError = (dispatch: Dispatch<AuthAction>) => () => {
  dispatch({ type: AuthActionType.CLEAR_ERROR });
};

const tryLocalSignIn = (dispatch: Dispatch<AuthAction>) => async () => {
  const token = await AsyncStorage.getItem(STORAGE_KEY.TOKEN);
  if (token) {
    dispatch({ type: AuthActionType.SIGN_IN, payload: { token } });
  }
};

// const signup =
//   (dispatch: Dispatch<AuthAction>) =>
//   async ({ email, password, firstName, lastName }: ISignupParam) => {
//     try {
//       const res = await APIs.post<IAuthResponse>('user', {
//         data: {
//           firstName,
//           lastName,
//           email,
//           password,
//         },
//       });

//       await AsyncStorage.setItem(STORAGE_KEY.TOKEN, res.accessToken);

//       await AsyncStorage.setItem(
//         STORAGE_KEY.USER,
//         JSON.stringify({
//           id: res.user.id,
//           firstName: res.user.firstName,
//           lastName: res.user.lastName,
//           email: res.user.email,
//         }),
//       );

//       dispatch({
//         type: AuthActionType.SIGN_UP,
//         payload: {
//           token: res.accessToken,
//           user: {
//             id: res.user.id,
//             firstName: res.user.firstName,
//             lastName: res.user.lastName,
//             email: res.user.email,
//           },
//         },
//       });
//     } catch (error) {
//       dispatch({
//         type: AuthActionType.ADD_ERROR,
//         payload: { message: error as string },
//       });
//     }
//   };

const login =
  (dispatch: Dispatch<AuthAction>) =>
  async ({ email, password }: IAuthParam) => {
    try {
      const res = await APIs.post<IAuthResponse>('user', {
        data: {
          email,
          password,
        },
      });
      await AsyncStorage.setItem(STORAGE_KEY.TOKEN, res.accessToken);

      dispatch({
        type: AuthActionType.SIGN_IN,
        payload: { token: res.accessToken },
      });
    } catch (error) {
      dispatch({
        type: AuthActionType.ADD_ERROR,
        payload: { message: error as string },
      });
    }
  };

const signout = (dispatch: Dispatch<AuthAction>) => async () => {
  await AsyncStorage.removeItem(STORAGE_KEY.TOKEN);
  dispatch({ type: AuthActionType.SIGN_OUT });
};

export const { useContext: useAuthCtx, Provider: AuthProvider } =
  // eslint-disable-next-line react-hooks/rules-of-hooks
  useCreateContext<IState, IAction>(
    authReducer,
    { login, signout, clearError, tryLocalSignIn },
    initState,
  );
