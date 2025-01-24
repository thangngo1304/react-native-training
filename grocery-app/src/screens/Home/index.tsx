import { useCallback, useEffect, useMemo } from 'react';
import { View } from 'react-native';

// Apis
import { useCreateCart, useGetCart, useGetProducts } from '@/apis';

// Components
import {
  Header,
  OverviewCard,
  ProductCategory,
  ProductOverview,
} from '@/components';

// Constants
import { SCREENS } from '@/constants';

// Interface
import { BottomTabNavigationProps } from '@/interfaces';

// Store
import { userStore } from '@/store';

// Utils
import { calculateTotalQuantity } from '@/utils';

// Style
import { styles } from './styles';

type THomeScreenProps = BottomTabNavigationProps<typeof SCREENS.HOME_TAB>;

export const HomeScreen = ({ navigation }: THomeScreenProps) => {
  const { productData } = useGetProducts();
  const { mutate: createCart } = useCreateCart();
  const { getCart } = useGetCart();
  const userId = userStore(state => state.id);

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
    navigation.navigate(SCREENS.CART);
  };

  const handleNavigateCategoryScreen = (selectCategory: string) => {
    navigation.navigate(SCREENS.CATEGORY, { category: selectCategory });
  };

  useEffect(() => {
    const cart = getCart;

    if (!cart) {
      createCart({ cartItems: [], userId });
    }
  }, [createCart, getCart, userId]);

  return (
    <View style={styles.container}>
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
