import { API_PATH } from '@/constants';
import {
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

      console.log('newUser', newUser);
      return APIs.post(API_PATH.USER, { data: newUser });
    },
    onSuccess: async data => {
      setAccessToken(data.accessToken);
    },
  });
};
