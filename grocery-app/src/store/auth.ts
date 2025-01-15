import { createWithEqualityFn } from 'zustand/traditional';
import {
  createJSONStorage,
  persist,
  subscribeWithSelector,
} from 'zustand/middleware';
import { shallow } from 'zustand/shallow';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Types
import { AuthState, AuthStore } from '@/interfaces';

export const INITIAL_AUTH_STATE: AuthState = {};

export const authStore = createWithEqualityFn<AuthStore>()(
  persist(
    subscribeWithSelector(set => ({
      ...INITIAL_AUTH_STATE,
      setAccessToken: (token: string) => {
        set({ accessToken: token });
      },
      clearAccessToken: () => {
        set({ accessToken: undefined });
      },
    })),
    {
      name: 'auth',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
  shallow,
);
