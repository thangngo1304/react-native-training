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
