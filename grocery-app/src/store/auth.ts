import { createWithEqualityFn } from 'zustand/traditional';
import { createJSONStorage, persist } from 'zustand/middleware';
import { shallow } from 'zustand/shallow';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CryptoJS from 'react-native-crypto-js';

// Types
import { AuthState, AuthStore } from '@/interfaces';
import { SECRET_KEY } from '@/constants';

export const INITIAL_AUTH_STATE: AuthState = {};

const encryptToken = (token: string): string => {
  return CryptoJS.AES.encrypt(token, SECRET_KEY).toString();
};

export const decryptToken = (
  encryptedToken: string | undefined,
): string | undefined => {
  if (!encryptedToken) return undefined;
  try {
    const bytes = CryptoJS.AES.decrypt(encryptedToken, SECRET_KEY);
    return bytes.toString(CryptoJS.enc.Utf8);
  } catch (error) {
    console.error('Error decrypting token:', error);
    return undefined;
  }
};

export const authStore = createWithEqualityFn(
  persist<AuthStore>(
    set => ({
      ...INITIAL_AUTH_STATE,
      setAccessToken: (token: string) => {
        const encryptedToken = encryptToken(token);
        set({ accessToken: encryptedToken });
      },
      clearAccessToken: () => {
        set({ accessToken: undefined });
      },
    }),
    {
      name: 'auth',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => state => {
        if (state?.accessToken) {
          state.accessToken = decryptToken(state.accessToken);
        }
      },
    },
  ),
  shallow,
);
