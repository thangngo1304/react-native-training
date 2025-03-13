import { useCallback } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';

// Components
import { HeaderNested, ProductCard, Text } from '@/components';

// Apis
import { useGetProducts } from '@/apis';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { Product, RootScreenNavigationProps } from '@/interfaces';

// Styles
import { styles } from './styles';

type ProductCategoryScreenProps = RootScreenNavigationProps<
  typeof SCREENS.CATEGORY
>;

export const CategoryScreen = ({
  route,
  navigation,
}: ProductCategoryScreenProps) => {
  const { category } = route.params;

  const { productData, isPending } = useGetProducts({
    category: category.toLowerCase(),
    limit: 6,
  });

  const handleNavigateProductDetail = useCallback(
    (id: string) => {
      navigation.navigate(SCREENS.PRODUCT_DETAIL, { id });
    },
    [navigation],
  );

  const handleNavigateBack = () => {
    navigation.goBack();
  };

  const renderItem = useCallback(
    ({ item }: { item: Product }) => {
      return (
        <ProductCard
          id={item.id}
          title={item.title}
          price={item.price}
          image={item.image}
          onNavigation={handleNavigateProductDetail}
        />
      );
    },
    [handleNavigateProductDetail],
  );

  const keyExtractor = (item: Product, index: number) => item.id;

  return (
    <View style={styles.container}>
      <HeaderNested title={category} onNavigateBack={handleNavigateBack} />
      <FlatList
        data={productData}
        contentContainerStyle={styles.productList}
        columnWrapperStyle={styles.columnWrapper}
        numColumns={2}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ListEmptyComponent={
          !isPending ? (
            <Text variant="title" size="lg" style={styles.textWarning}>
              Sorry, there is no product matching the above name.
            </Text>
          ) : (
            <ActivityIndicator />
          )
        }
      />
    </View>
  );
};
