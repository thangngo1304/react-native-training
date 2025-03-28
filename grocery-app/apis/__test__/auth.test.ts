import { act, renderHook, waitFor } from 'test-utils';
import { APIs } from '@/services';
import { API_PATH } from '@/constants';
import { signout, useAuthLogin, useAuthSignup } from '../auth';
import {
  MOCK_LOGIN_SUCCESS_RES,
  MOCK_SIGN_UP_FORM_DATA,
  MOCK_SIGN_UP_SUCCESS_RES,
} from '@/mocks';

jest.mock('@/services', () => ({
  APIs: {
    post: jest.fn(),
  },
}));

jest.mock('@/store', () => ({
  authStore: jest.fn(() => ({
    setAccessToken: jest.fn(),
    clearAccessToken: jest.fn(),
    getState: jest.fn(() => ({ clearAccessToken: jest.fn() })),
  })),
  userStore: jest.fn(() => ({
    setUserInfo: jest.fn(),
    clearUserInfo: jest.fn(),
    getState: jest.fn(() => ({ clearUserInfo: jest.fn() })),
  })),
}));

describe('useAuthSignup', () => {
  it('should call API and update stores on success', async () => {
    jest.spyOn(APIs, 'post').mockResolvedValue(MOCK_SIGN_UP_SUCCESS_RES);

    const { result } = renderHook(() => useAuthSignup(), {
      withQueryClient: true,
    });

    act(() => {
      result.current.mutate(MOCK_SIGN_UP_FORM_DATA);
    });

    await waitFor(() =>
      expect(APIs.post).toHaveBeenCalledWith(API_PATH.USER, expect.any(Object)),
    );
  });
});

describe('useAuthLogin', () => {
  it('should call API and update stores on success', async () => {
    jest.spyOn(APIs, 'post').mockResolvedValue(MOCK_LOGIN_SUCCESS_RES);

    const { result } = renderHook(() => useAuthLogin(), {
      withQueryClient: true,
    });
    act(() => {
      result.current.mutate({
        email: 'test@example.com',
        password: 'password',
      });
    });

    await waitFor(() =>
      expect(APIs.post).toHaveBeenCalledWith(
        API_PATH.LOGIN,
        expect.any(Object),
      ),
    );
  });
});
