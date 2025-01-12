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

type THomeScreenProps = NestedScreenNavigationProps<typeof SCREENS.BROWSE_TAB>;

export const HomeScreen = ({ navigation }: THomeScreenProps) => {
  const { fetchProducts, products } = useProductCtx();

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

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <View style={style.container}>
      <Header
        title="Groceries"
        onNavigate={handleNavigateCartScreen}
        isSearch
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <OverviewCard />
        <ProductCategory onCategory={handleNavigateCategoryScreen} />
        <ProductOverview
          title="New product"
          productData={products}
          onNavigation={handleNavigateProductDetail}
        />
        <ProductOverview
          title="Popular Product"
          productData={products}
          onNavigation={handleNavigateProductDetail}
        />
      </ScrollView>
    </View>
  );
};
