import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

// Service
import { APIs } from '@/services';

// Store
import { authStore, userStore } from '@/store';

// Constants
import { API_PATH } from '@/constants';

//
import { ICart, ICartItem } from '@/interfaces';

interface CreateCartPayload {
  cartItems: ICartItem[];
  userId: string;
  token: string;
}

export const useCreateCart = () => {
  return useMutation<ICart, String, CreateCartPayload>({
    mutationFn: async ({ cartItems, userId, token }) => {
      console.log('cartItems2', cartItems);
      console.log('userId2', userId);
      console.log('token2', token);
      if (!userId) {
        throw new Error('User ID is missing');
      }

      if (!token) {
        throw new Error('Authorization token is missing');
      }

      const payload = {
        cartItems,
        userId,
        token,
      };

      const response = await APIs.post<ICart>(API_PATH.CART, {
        headers: { Authorization: `Bearer ${token}` },
        data: payload,
      });

      return response;
    },
    onSuccess: async data => {
      console.log('Cart created successfully:', data);
    },
    onError: err => {
      console.error('Failed to create cart:', err);
    },
  });
};

export const useGetCart = () => {
  const token = authStore(state => state.accessToken);
  const userId = userStore(state => state.id);

  const { data } = useQuery<ICart>({
    queryKey: [API_PATH.CART],
    queryFn: async () =>
      await APIs.get<ICart>(`${API_PATH.CART}/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      }),
  });

  return {
    getCart: data,
  };
};

export const usePatchCart = () => {
  const queryClient = useQueryClient();
  const token = authStore(state => state.accessToken);

  return useMutation<
    ICartItem[],
    string,
    { userId: string; cartItems: ICartItem[] }
  >({
    mutationFn: async ({ userId, cartItems }) => {
      const response = await APIs.patch<ICartItem[]>(
        `${API_PATH.CART}/${userId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
          data: { cartItems },
        },
      );

      return response;
    },
    onSuccess: async data => {
      console.log('Update cart successfully:', data);

      // require re-fetch data
      await queryClient.invalidateQueries({ queryKey: [API_PATH.CART] });
    },
    onError: err => {
      console.error('Failed to update cart:', err);
    },
  });
};
