import React from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';

// Components
import { HeaderNested, ProductCard, Text } from '@/components';

// Apis
import { useGetProducts } from '@/apis';

// Constants
import { ROUTES } from '@/constants';

// Interfaces
import { Product } from '@/interfaces';
import { AppTheme } from '@/themes';


export default function CategoryScreen() {
  const { category } = useLocalSearchParams<{ category: string }>();

  const { productData, isPending } = useGetProducts({
    category: category.toLowerCase(),
    limit: 6,
  });

  const handleNavigateProductDetail = (id: string) => {
    router.push(ROUTES.PRODUCT_DETAILS(id))
  };

  const handleNavigateBack = () => {
    router.back()
  };

  const renderItem = ({ item }: { item: Product }) => {
    return (
      <ProductCard
        id={item.id}
        title={item.title}
        price={item.price}
        image={item.image}
        onNavigation={handleNavigateProductDetail}
      />
    );
  };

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

const styles = StyleSheet.create({
  container: {
    backgroundColor: AppTheme.backgroundTertiary,
    height: '100%',
  },
  productList: {
    gap: 10,
    paddingTop: 30,
    paddingBottom: 256,
    paddingHorizontal: 20,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    gap: 10,
  },
  textWarning: {
    color: AppTheme.textQuinary,
    textAlign: 'center',
  },
});
