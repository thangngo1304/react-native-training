import { API_PATH } from '@/constants';
import { Product } from '@/interfaces';
import { APIs } from '@/services';
import { useQuery } from '@tanstack/react-query';

type GetProductParams = {
  category?: string;
  query?: string;
  searchProducts?: string;
  order?: string;
};

export const useGetProducts = (params?: GetProductParams) => {
  const { category, searchProducts, order } = params || {
    order: '',
    category: '',
    searchProducts: '',
  };

  const queryParams = {
    _sort: 'price',
    ...(order && { _order: order }),
    ...(category && { category }),
    ...(searchProducts && { title_like: searchProducts }),
  };

  const { data, isPending } = useQuery<Product[]>({
    queryKey: [API_PATH.PRODUCT, order, category, searchProducts],
    queryFn: async () => APIs.get(API_PATH.PRODUCT, { params: queryParams }),
  });

  return {
    productData: data || [],
    isPending,
  };
};

export const useGetProductDetails = (id: string) => {
  const { data } = useQuery<Product>({
    queryKey: [API_PATH.PRODUCT, id],
    queryFn: async () => APIs.getById(API_PATH.PRODUCT, id),
  });

  return {
    productDetails: data,
  };
};
