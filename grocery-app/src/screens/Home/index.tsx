import { Fragment, useMemo, useState } from 'react';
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
// import { PerformanceMeasureView } from '@shopify/react-native-performance';

type HomeScreenProps = BottomTabNavigationProps<typeof SCREENS.HOME_TAB>;

const { PerformanceMeasureView, useResetFlow } = __DEV__
  ? require('@shopify/react-native-performance')
  : {
      PerformanceMeasureView: Fragment,
      useResetFlow: () => ({ componentInstanceId: null }),
    };

export const HomeScreen = ({ navigation }: HomeScreenProps) => {
  const { productData, isLoading } = useGetProducts();
  const { getCart } = useGetCart();
  const { cartItems } = getCart || {};

  const { componentInstanceId } = useResetFlow();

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

  return (
    <PerformanceMeasureView
      interactive={!isLoading}
      screenName={SCREENS.HOME_TAB}
      componentInstanceId={componentInstanceId}>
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
    </PerformanceMeasureView>
  );
};
