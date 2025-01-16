import { useMutation, useQuery } from '@tanstack/react-query';

// Service
import { APIs } from '@/services';

// Store
import { authStore } from '@/store';

// Constants
import { API_PATH } from '@/constants';

//
import { ICart, ICartItem } from '@/interfaces';

export const useCreateCart = () => {
  return useMutation<ICart, String, { cartItems: ICartItem[]; userId: string }>(
    {
      mutationFn: async payload => {
        const token = authStore(state => state.accessToken);

        const { cartItems, userId } = payload;

        const newCart = {
          cartItems,
          userId,
        };

        console.log('token', token);
        console.log('newCart', newCart);

        return await APIs.post<ICart>(API_PATH.CART, {
          headers: { Authorization: token },
          data: { newCart },
        });
      },
      onSuccess: async data => {
        console.log('Cart created successfully:', data);
      },
      onError: err => {
        console.error('Failed to create cart:', err);
      },
    },
  );
};

export const useGetCart = () => {
  const token = authStore.getState().accessToken;

  const { data } = useQuery<ICart[]>({
    queryKey: [API_PATH.CART],
    queryFn: async () =>
      await APIs.get(API_PATH.CART, { headers: { Authorization: token } }),
  });

  return {
    getProduct: data || [],
  };
};
