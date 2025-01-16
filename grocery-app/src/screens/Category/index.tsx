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
    (_id: string) => {
      navigation.navigate(SCREENS.PRODUCT_DETAIL, { _id });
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
      <FlatList
        data={productsCategory}
        contentContainerStyle={styles.productList}
        columnWrapperStyle={styles.columnWrapper}
        numColumns={2}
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
    </View>
  );
};

const styles = StyleSheet.create({
  productList: {
    alignItems: 'center',
    gap: 10,
    paddingTop: 30,
    paddingBottom: 256,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    gap: 10,
  },
});
