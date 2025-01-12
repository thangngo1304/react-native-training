import { FlatList, ScrollView, StyleSheet, View } from 'react-native';

// Components
import { HeaderNested, ProductCard } from '@/components';

// Constants
import { SCREENS } from '@/constants';

// Context
import { useProductCtx } from '@/context';

// Interfaces
import { NestedScreenNavigationProps } from '@/interfaces';
import { useCallback, useEffect } from 'react';

type ProductCategoryScreenProps = NestedScreenNavigationProps<
  typeof SCREENS.CATEGORY
>;

export const CategoryScreen = ({
  route,
  navigation,
}: ProductCategoryScreenProps) => {
  const { fetchProductsCategory, productsCategory } = useProductCtx();
  const { category } = route.params;

  const handleNavigateProductDetail = useCallback(
    (id: string) => {
      navigation.navigate(SCREENS.PRODUCT_DETAIL, { id });
    },
    [navigation],
  );

  const handleNavigateBack = () => {
    navigation.goBack();
  };

  useEffect(() => {
    fetchProductsCategory(category.toLowerCase());
  }, []);

  return (
    <View>
      <HeaderNested title={category} onNavigateBack={handleNavigateBack} />
      <ScrollView>
        <FlatList
          data={productsCategory}
          contentContainerStyle={styles.productList}
          renderItem={({ item }) => (
            <ProductCard
              id={item._id}
              title={item.title}
              price={item.price}
              image={item.image}
              onNavigation={handleNavigateProductDetail}
            />
          )}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  productList: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 10,
    rowGap: 10,
    paddingTop: 30,
    paddingBottom: 256,
  },
});
