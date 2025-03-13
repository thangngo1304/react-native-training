import { useEffect, useMemo } from 'react';
import { View } from 'react-native';

// Apis
import { useGetCart, useGetProducts } from '@/apis';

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

// Utils
import { calculateTotalQuantity } from '@/utils';

// Style
import { styles } from './styles';

type HomeScreenProps = BottomTabNavigationProps<typeof SCREENS.HOME_TAB>;

const PerformanceMeasureView = __DEV__
  ? require('@shopify/react-native-performance').PerformanceMeasureView
  : View;

const useStartProfiler = __DEV__
  ? require('@shopify/react-native-performance').useStartProfiler
  : () => () => {};

export const HomeScreen = ({ navigation }: HomeScreenProps) => {
  const { productData, isLoading } = useGetProducts();
  const { getCart } = useGetCart();
  const { cartItems } = getCart || {};

  const startProfiler = useStartProfiler();

  useEffect(() => {
    startProfiler({ source: SCREENS.HOME_TAB });
  }, [startProfiler]);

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

  const handleNavigateCategoryScreen = (selectCategory: string) => {
    navigation.navigate(SCREENS.CATEGORY, { category: selectCategory });
  };

  const handlePressSeeAll = () => {
    navigation.navigate(SCREENS.BROWSE_TAB);
  };

  return (
    <PerformanceMeasureView
      interactive={!isLoading}
      screenName={SCREENS.HOME_TAB}>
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
          onPress={handlePressSeeAll}
          onNavigation={handleNavigateProductDetail}
        />
      </View>
    </PerformanceMeasureView>
  );
};
