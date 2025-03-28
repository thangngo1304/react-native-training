import { MOCK_PRODUCT_DATA } from '@/mocks';
import { APIs } from '@/services';
import { useGetProductDetails, useGetProducts } from '../product';
import { renderHook, waitFor } from 'test-utils';
import { API_PATH } from '@/constants';

jest.mock('@/services', () => ({
  APIs: {
    get: jest.fn(),
    getById: jest.fn(),
  },
}));

jest.mock('@/store', () => ({
  authStore: jest.fn(() => ({
    setAccessToken: jest.fn(),
    getState: jest.fn(() => ({ clearAccessToken: jest.fn() })),
  })),
}));

describe('useGetProducts', () => {
  it('should call API to fetch product', async () => {
    const mockProductResponse = { productData: MOCK_PRODUCT_DATA };
    jest.spyOn(APIs, 'get').mockResolvedValue(mockProductResponse);

    const { result } = renderHook(() => useGetProducts(), {
      withQueryClient: true,
    });

    await waitFor(() =>
      expect(result.current.productData).toEqual([mockProductResponse]),
    );
    expect(APIs.get).toHaveBeenCalledWith(API_PATH.PRODUCT, expect.any(Object));
  });
});

describe('useGetProductsDetail', () => {
  it('should call API to fetch product detail', async () => {
    const mockProductResponse = { productData: MOCK_PRODUCT_DATA };
    jest.spyOn(APIs, 'getById').mockResolvedValue(mockProductResponse);

    const { result } = renderHook(
      () => useGetProductDetails(MOCK_PRODUCT_DATA.id),
      {
        withQueryClient: true,
      },
    );

    await waitFor(() => expect(result.current.productDetails).toBeDefined());
    expect(APIs.getById).toHaveBeenCalledWith(
      API_PATH.PRODUCT,
      MOCK_PRODUCT_DATA.id,
    );
  });
});
