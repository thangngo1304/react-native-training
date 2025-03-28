import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createJSONStorage,
  persist,
  subscribeWithSelector,
} from 'zustand/middleware';
import { shallow } from 'zustand/shallow';
import { createWithEqualityFn } from 'zustand/traditional';
import { User } from '@/interfaces';

export type UserStore = User & {
  setUserInfo: (userInfo: Partial<User>) => void;
  clearUserInfo: () => void;
};

export const INITIAL_USER_STATE: User = {
  id: '',
  firstName: '',
  lastName: '',
  email: '',
  password: '',
};

export const userStore = createWithEqualityFn(
  persist<UserStore>(
    set => ({
      ...INITIAL_USER_STATE,
      setUserInfo: (userInfo: Partial<User>) => {
        set((state: User) => ({
          ...state,
          ...userInfo,
        }));
      },
      clearUserInfo: () => {
        set({ ...INITIAL_USER_STATE });
      },
    }),
    {
      name: 'user',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
  shallow,
);
