import { API_PATH } from '@/constants';
import {
  AuthLoginPayload,
  AuthLoginResponse,
  AuthRegisterPayload,
  AuthRegisterResponse,
  ResponseData,
} from '@/interfaces';
import { APIs } from '@/services';
import { authStore } from '@/store';
import { useMutation } from '@tanstack/react-query';

export const useAuthSignup = () => {
  const setAccessToken = authStore(state => state.setAccessToken);

  return useMutation<
    ResponseData<AuthRegisterResponse>,
    string,
    AuthRegisterPayload
  >({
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
    },
    onError: err => console.error('Signup failed', err),
  });
};

export const useAuthLogin = () => {
  const setAccessToken = authStore(state => state.setAccessToken);

  return useMutation<ResponseData<AuthLoginResponse>, string, AuthLoginPayload>(
    {
      mutationFn: async payload => {
        return APIs.post(API_PATH.LOGIN, { data: payload });
      },
      onSuccess: async data => {
        setAccessToken(data.accessToken);
      },
    },
  );
};
