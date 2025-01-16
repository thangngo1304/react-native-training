import { useCallback, useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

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
import { useGetProducts } from '@/apis';

type THomeScreenProps = NestedScreenNavigationProps<typeof SCREENS.BROWSE_TAB>;

export const HomeScreen = ({ navigation }: THomeScreenProps) => {
  const { productData } = useGetProducts();

  const handleNavigateProductDetail = useCallback(
    (id: string) => {
      navigation.navigate(SCREENS.PRODUCT_DETAIL, { id });
    },
    [navigation],
  );
  const handleNavigateCartScreen = useCallback(() => {
    navigation.navigate(SCREENS.CART);
  }, [navigation]);

  const handleNavigateCategoryScreen = useCallback(
    (selectCategory: string) => {
      navigation.navigate(SCREENS.CATEGORY, { category: selectCategory });
    },
    [navigation],
  );

  return (
    <View style={style.container}>
      <Header
        title="Groceries"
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
