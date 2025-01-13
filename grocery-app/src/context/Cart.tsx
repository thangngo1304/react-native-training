//  *** All about saving and retrieving existing products from API ***

import { Dispatch } from 'react';

// Hooks
import { useCreateContext } from '@/hooks';

// APIs
import { APIs } from '@/services';

// Interfaces
import { ICart, ICartItem } from '@/interfaces';
import { STORAGE_KEY } from '@/constants';
import AsyncStorage from '@react-native-async-storage/async-storage';

enum CartActionType {
  POST_CART,
  FETCH_CART,
  FETCH_CART_ITEM,
  PATCH_CART,
}

interface IState {
  carts: ICart;
  cartsItem: ICartItem[];
}

type PostCartAction = {
  type: CartActionType.POST_CART;
  payload: {
    cart: ICart;
  };
};

type FetchCartAction = {
  type: CartActionType.FETCH_CART;
  payload: {
    cartData: ICart;
  };
};

type FetchCartItemAction = {
  type: CartActionType.FETCH_CART_ITEM;
  payload: {
    cartsItem: ICartItem[];
  };
};

type PatchCartAction = {
  type: CartActionType.PATCH_CART;
  payload: {
    cartsItem: ICartItem[];
  };
};

type CartAction =
  | PostCartAction
  | FetchCartAction
  | FetchCartItemAction
  | PatchCartAction;

interface IAction {
  postCart: (cartItems: ICartItem[], userId: string | null) => void;
  fetchCart: () => void;
  fetchCartItem: () => void;
  patchCarts: (cartId: string, cartItems: ICartItem[]) => void;
}

const initState: IState = {
  cartsItem: [],
  carts: {
    _id: '',
    userId: '',
    cartItems: [],
  },
};

const reducer = (state: IState, action: CartAction): IState => {
  switch (action.type) {
    case CartActionType.POST_CART:
      return { ...state, carts: action.payload.cart };
    case CartActionType.FETCH_CART:
      return { ...state, carts: action.payload.cartData };
    case CartActionType.FETCH_CART_ITEM:
      return { ...state, cartsItem: action.payload.cartsItem };
    case CartActionType.PATCH_CART:
      return { ...state, cartsItem: action.payload.cartsItem };
    default:
      return state;
  }
};

const fetchCart = (dispatch: Dispatch<CartAction>) => async () => {
  const token = await AsyncStorage.getItem(STORAGE_KEY.TOKEN);
  const cart = await APIs.get<ICart[]>('carts', {
    headers: { Authorization: token },
  });

  const cartData = cart[0];

  dispatch({ type: CartActionType.FETCH_CART, payload: { cartData } });
};

const fetchCartItem = (dispatch: Dispatch<CartAction>) => async () => {
  const token = await AsyncStorage.getItem(STORAGE_KEY.TOKEN);
  const cartsItem = await APIs.get<ICartItem[]>('carts', {
    headers: { Authorization: token },
  });

  dispatch({ type: CartActionType.FETCH_CART_ITEM, payload: { cartsItem } });
};

const postCart =
  (dispatch: Dispatch<CartAction>) =>
  async (cartItems: ICartItem[], userId: string) => {
    const token = await AsyncStorage.getItem(STORAGE_KEY.TOKEN);
    const cart = await APIs.post<ICart>('carts', {
      headers: { Authorization: token },
      data: { userId, cartItems },
    });

    dispatch({ type: CartActionType.POST_CART, payload: { cart } });
  };

const patchCarts =
  (dispatch: Dispatch<CartAction>) =>
  async (cartId: string, cartItems: ICartItem[]) => {
    const token = await AsyncStorage.getItem(STORAGE_KEY.TOKEN);
    const cartsItem = await APIs.patch<ICartItem[]>(`carts/${cartId}`, {
      headers: { Authorization: token },
      data: {
        cartItems: cartItems,
      },
    });

    dispatch({ type: CartActionType.PATCH_CART, payload: { cartsItem } });
  };

export const { useContext: useCartCtx, Provider: CartProvider } =
  // eslint-disable-next-line react-hooks/rules-of-hooks
  useCreateContext<IState, IAction>(
    reducer,
    { fetchCart, postCart, fetchCartItem, patchCarts },
    initState,
  );
