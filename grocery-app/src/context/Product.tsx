//  *** All about saving and retrieving existing products from API ***

import { Dispatch } from 'react';

// Hooks
import { useCreateContext } from '@/hooks';

// APIs
import { APIs } from '@/services';

// Interfaces
import { IProduct } from '@/interfaces';

enum ProductActionType {
  FETCH_PRODUCTS,
}

interface IState {
  products: IProduct[];
}

type FetchProductAction = {
  type: ProductActionType.FETCH_PRODUCTS;
  payload: {
    products: IProduct[];
  };
};

type ProductAction = FetchProductAction;

interface IAction {
  fetchProducts: () => void;
}

const initState: IState = {
  products: [],
};

const reducer = (state: IState, action: ProductAction): IState => {
  switch (action.type) {
    case ProductActionType.FETCH_PRODUCTS:
      return { ...state, products: action.payload.products };
    default:
      return state;
  }
};

const fetchProducts = (dispatch: Dispatch<ProductAction>) => async () => {
  const products = await APIs.get<IProduct[]>('products');

  dispatch({ type: ProductActionType.FETCH_PRODUCTS, payload: { products } });
};

export const { useContext: useProductCtx, Provider: ProductProvider } =
  // eslint-disable-next-line react-hooks/rules-of-hooks
  useCreateContext<IState, IAction>(reducer, { fetchProducts }, initState);
