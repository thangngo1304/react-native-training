import { useCallback, useEffect } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import {
  Header,
  OverviewCard,
  ProductCategory,
  ProductOverview,
} from '@/components';
import { useProductCtx } from '@/context';
import { AppTheme } from '@/themes';
import { SCREENS } from '@/constants';
import { NestedScreenNavigationProps } from '@/interfaces';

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

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <View style={style.container}>
      <Header title="Groceries" onNavigate={handleNavigateCartScreen} />
      <ScrollView>
        <OverviewCard />
        <ProductCategory />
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

const style = StyleSheet.create({
  container: {
    paddingBottom: 172,
    backgroundColor: AppTheme.backgroundTertiary,
  },
});
