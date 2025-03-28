import { act, renderHook, waitFor } from 'test-utils';
import { useCreateCart, useGetCart, usePatchCart } from '../cart';
import { MOCK_CART_DATA, MOCK_CART_RESPONSE } from '@/mocks';
import { APIs } from '@/services';
import { ICart } from '@/interfaces';
import { API_PATH } from '@/constants';

jest.mock('@/services', () => ({
  APIs: {
    post: jest.fn(),
    get: jest.fn(),
    patch: jest.fn(),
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

describe('useCreateCart', () => {
  it('should call API to create cart', async () => {
    const mockCartResponse: ICart = { id: 'cart123', cartItems: [] };
    jest.spyOn(APIs, 'post').mockResolvedValue(mockCartResponse);

    const { result } = renderHook(() => useCreateCart(), {
      withQueryClient: true,
    });

    act(() => {
      result.current.mutate(MOCK_CART_DATA);
    });

    await waitFor(() =>
      expect(APIs.post).toHaveBeenCalledWith(API_PATH.CART, expect.any(Object)),
    );
  });
});

describe('useGetCart', () => {
  it('should call API to fetch cart', async () => {
    const mockCartResponse = { getCart: MOCK_CART_RESPONSE };
    jest.spyOn(APIs, 'get').mockResolvedValue(mockCartResponse);

    const { result } = renderHook(() => useGetCart(), {
      withQueryClient: true,
    });

    await waitFor(() =>
      expect(result.current.getCart).toEqual(mockCartResponse),
    );
    expect(APIs.get).toHaveBeenCalledWith(
      `${API_PATH.CART}/[object Object]`,
      expect.any(Object),
    );
  });
});

describe('usePatchCart', () => {
  it('Should call API to update cart items', async () => {
    const mockCartResponse = { getCart: MOCK_CART_RESPONSE };
    jest.spyOn(APIs, 'patch').mockResolvedValue(mockCartResponse);

    const { result } = renderHook(() => usePatchCart(), {
      withQueryClient: true,
    });

    act(() => {
      result.current.mutate(MOCK_CART_DATA);
    });

    await waitFor(() =>
      expect(APIs.patch).toHaveBeenCalledWith(
        `${API_PATH.CART}/1`,
        expect.any(Object),
      ),
    );
  });
});
