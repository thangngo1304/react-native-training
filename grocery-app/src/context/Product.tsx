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
  FETCH_PRODUCTS_CATEGORY,
  FETCH_PRODUCT_BY_ID,
}

interface IState {
  products: IProduct[];
  productsCategory?: IProduct[];
  product?: IProduct;
}

type FetchProductAction = {
  type: ProductActionType.FETCH_PRODUCTS;
  payload: {
    products: IProduct[];
  };
};

type FetchProductCategoryAction = {
  type: ProductActionType.FETCH_PRODUCTS_CATEGORY;
  payload: {
    productsCategory: IProduct[];
  };
};

type FetchProductByIdAction = {
  type: ProductActionType.FETCH_PRODUCT_BY_ID;
  payload: {
    product: IProduct;
  };
};

type ProductAction =
  | FetchProductAction
  | FetchProductCategoryAction
  | FetchProductByIdAction;

interface IAction {
  fetchProducts: () => void;
  fetchProductsCategory: (param?: string) => void;
  fetchProductId: (id: string) => void;
}

const initState: IState = {
  products: [],
};

const reducer = (state: IState, action: ProductAction): IState => {
  switch (action.type) {
    case ProductActionType.FETCH_PRODUCTS:
      return { ...state, products: action.payload.products };
    case ProductActionType.FETCH_PRODUCTS_CATEGORY:
      return { ...state, productsCategory: action.payload.productsCategory };
    case ProductActionType.FETCH_PRODUCT_BY_ID:
      return { ...state, product: action.payload.product };
    default:
      return state;
  }
};

const fetchProducts = (dispatch: Dispatch<ProductAction>) => async () => {
  const products = await APIs.get<IProduct[]>('products');

  dispatch({ type: ProductActionType.FETCH_PRODUCTS, payload: { products } });
};

const fetchProductsCategory =
  (dispatch: Dispatch<ProductAction>) => async (param?: string) => {
    const productsCategory = await APIs.get<IProduct[]>(
      `products?category=${param}`,
    );

    dispatch({
      type: ProductActionType.FETCH_PRODUCTS_CATEGORY,
      payload: { productsCategory },
    });
  };

const fetchProductId =
  (dispatch: Dispatch<ProductAction>) => async (id: string) => {
    const product = await APIs.getById<IProduct>('products', id);
    dispatch({
      type: ProductActionType.FETCH_PRODUCT_BY_ID,
      payload: { product },
    });
  };

export const { useContext: useProductCtx, Provider: ProductProvider } =
  // eslint-disable-next-line react-hooks/rules-of-hooks
  useCreateContext<IState, IAction>(
    reducer,
    { fetchProducts, fetchProductId, fetchProductsCategory },
    initState,
  );
