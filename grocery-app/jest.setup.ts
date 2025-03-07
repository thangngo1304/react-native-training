import '@testing-library/jest-dom';
import '@testing-library/react-native/extend-expect';
import { PropsWithChildren } from 'react';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => {
  return {
    setItem: jest.fn(),
    getItem: jest.fn(() => Promise.resolve(null)),
    removeItem: jest.fn(),
  };
});

jest.mock('react-native-toast-message', () => {
  const originalModule = jest.requireActual('react-native-toast-message');

  return {
    ...originalModule,
    show: jest.fn(),
  };
});

jest.mock('react-native-keyboard-aware-scroll-view', () => ({
  ...jest.requireActual('react-native-keyboard-aware-scroll-view'),
  KeyboardAwareScrollView: ({ children }: PropsWithChildren) => children,
}));
