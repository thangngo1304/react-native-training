import { API_PATH } from '@/constants';
import {
  AuthLoginPayload,
  AuthLoginResponse,
  User,
  AuthRegisterResponse,
  ResponseData,
} from '@/interfaces';
import { APIs } from '@/services';
import { authStore, userStore } from '@/store';
import { useMutation } from '@tanstack/react-query';

export const useAuthSignup = () => {
  const setAccessToken = authStore(state => state.setAccessToken);
  const setUserInfo = userStore(state => state.setUserInfo);

  return useMutation<ResponseData<AuthRegisterResponse>, string, User>({
    mutationFn: async payload => {
      const { email, firstName, lastName, password } = payload;

      const newUser = {
        email,
        firstName,
        lastName,
        password,
      };

      return APIs.post(API_PATH.USER, { data: newUser });
    },
    onSuccess: async data => {
      setAccessToken(data.accessToken);
      setUserInfo(data.user);
    },
  });
};

export const useAuthLogin = () => {
  const setAccessToken = authStore(state => state.setAccessToken);
  const setUserInfo = userStore(state => state.setUserInfo);

  return useMutation<ResponseData<AuthLoginResponse>, string, AuthLoginPayload>(
    {
      mutationFn: async payload => {
        return APIs.post(API_PATH.LOGIN, { data: payload });
      },
      onSuccess: async data => {
        setAccessToken(data.accessToken);
        setUserInfo(data.user);
      },
    },
  );
};

export const signout = () => {
  const resetAccessToken = authStore.getState().clearAccessToken;
  const resetUserInfo = userStore.getState().clearUserInfo;

  resetAccessToken();
  resetUserInfo();
};
