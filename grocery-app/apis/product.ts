import { API_PATH } from '@/constants';
import { Product } from '@/interfaces';
import { APIs } from '@/services';
import {
  useInfiniteQuery,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';

type GetProductParams = {
  category?: string;
  query?: string;
  searchProducts?: string;
  order?: string;
  limit: number;
};

export const useGetProducts = (params?: GetProductParams) => {
  const { category, searchProducts, order, limit } = params || {
    order: '',
    category: '',
    searchProducts: '',
    limit: 6,
  };
  const queryClient = useQueryClient();

  const fetchProducts = async ({ pageParam = 1 }: { pageParam: number }) => {
    const queryParams = {
      _sort: 'price',
      ...(order && { _order: order }),
      ...(category && { category }),
      ...(searchProducts && { title_like: searchProducts }),
      ...(limit && { _limit: limit }),
      _page: pageParam,
    };

    const response = await APIs.get<Product[]>(API_PATH.PRODUCT, {
      params: queryParams,
    });

    return {
      data: response,
      nextPage: pageParam + 1,
      isLastPage: response.length < limit,
    };
  };

  const {
    data,
    isFetching,
    isFetchingNextPage,
    hasNextPage,
    isRefetching,
    isPending,
    isLoading,
    fetchNextPage,
  } = useInfiniteQuery({
    queryKey: [API_PATH.PRODUCT, order, category, searchProducts, limit],
    queryFn: fetchProducts,
    initialPageParam: 1,
    getNextPageParam: lastPage =>
      lastPage.isLastPage ? undefined : lastPage.nextPage,
  });

  const productData = data?.pages.flatMap(page => page.data) || [];

  const refresh = () => {
    queryClient.resetQueries({
      queryKey: [API_PATH.PRODUCT, order, category, searchProducts, limit],
    });
  };

  return {
    productData,
    isPending,
    isFetching,
    isFetchingNextPage,
    hasNextPage,
    isRefetching,
    isLoading,
    fetchNextPage,
    refresh,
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
