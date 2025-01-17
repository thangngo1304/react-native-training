import { useCallback, useMemo } from 'react';
import { View } from 'react-native';

// Components
import {
  Header,
  OverviewCard,
  ProductCategory,
  ProductOverview,
} from '@/components';

// Context
import { useProductCtx } from '@/context';

// Constants
import { SCREENS } from '@/constants';

// Interface
import { NestedScreenNavigationProps } from '@/interfaces';

// Style
import { style } from './style';
import { useCreateCart, useGetCart, useGetProducts } from '@/apis';
import { userStore } from '@/store';
import { calculateTotalQuantity } from '@/utils';

type THomeScreenProps = NestedScreenNavigationProps<typeof SCREENS.BROWSE_TAB>;

export const HomeScreen = ({ navigation }: THomeScreenProps) => {
  const { productData } = useGetProducts();
  const { mutate: createCart } = useCreateCart();
  const { getCart } = useGetCart();
  const userId = userStore.getState().id;

  const { cartItems } = getCart || {};

  const totalQuantity = useMemo(
    () => calculateTotalQuantity(cartItems),
    [cartItems],
  );

  const handleNavigateProductDetail = useCallback(
    (id: string) => {
      navigation.navigate(SCREENS.PRODUCT_DETAIL, { id });
    },
    [navigation],
  );

  const handleNavigateCartScreen = () => {
    const cart = getCart;

    if (!cart) {
      createCart({ cartItems: [], userId });
    }

    navigation.navigate(SCREENS.CART);
  };

  const handleNavigateCategoryScreen = (selectCategory: string) => {
    navigation.navigate(SCREENS.CATEGORY, { category: selectCategory });
  };

  return (
    <View style={style.container}>
      <Header
        title="Groceries"
        totalQuantity={totalQuantity}
        onNavigate={handleNavigateCartScreen}
        isSearch
      />
      <OverviewCard />
      <ProductCategory onCategory={handleNavigateCategoryScreen} />
      <ProductOverview
        title="New product"
        productData={productData}
        onNavigation={handleNavigateProductDetail}
      />
    </View>
  );
};
