import { useCallback, useMemo } from 'react';
import { View } from 'react-native';

// Apis
import { useGetCart, useGetProducts } from '@/apis';

// Components
import {
  Header,
  OverviewCard,
  ProductCategory,
  ProductOverview,
  Text,
} from '@/components';

// Constants
import { SCREENS } from '@/constants';

// Interface
import { BottomTabNavigationProps } from '@/interfaces';

// Utils
import { calculateTotalQuantity } from '@/utils';

// Style
import { styles } from './styles';

type HomeScreenProps = BottomTabNavigationProps<typeof SCREENS.HOME_TAB>;

export const HomeScreen = ({ navigation }: HomeScreenProps) => {
  const { productData } = useGetProducts();
  const { getCart } = useGetCart();

  const { cartItems } = getCart || {};

  const totalQuantity = useMemo(
    () => calculateTotalQuantity(cartItems),
    [cartItems],
  );

  const handleNavigateProductDetail = (id: string) => {
    navigation.navigate(SCREENS.PRODUCT_DETAIL, { id });
  };

  const handleNavigateCartScreen = () => {
    navigation.navigate(SCREENS.CART);
  };
  const handleNavigateNotificationScreen = () => {
    navigation.navigate(SCREENS.NOTIFICATION);
  };

  const handleNavigateCategoryScreen = (selectCategory: string) => {
    navigation.navigate(SCREENS.CATEGORY, { category: selectCategory });
  };

  return (
    <View style={styles.container}>
      <Header
        title="Groceries"
        totalQuantity={totalQuantity}
        onNavigate={handleNavigateCartScreen}
        onNavigateNotification={handleNavigateNotificationScreen}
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
