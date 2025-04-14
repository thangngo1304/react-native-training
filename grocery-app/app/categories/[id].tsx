import React from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, FlatList, Platform, StyleSheet, View } from 'react-native';

// Components
import { HeaderNested, ProductCard, Text } from '@/components';

// Apis
import { useGetProducts } from '@/apis';

// Constants
import { CATEGORIES, ROUTES } from '@/constants';

// Interfaces
import { Product } from '@/interfaces';
import { AppTheme } from '@/themes';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams();

  const { productData, isPending } = useGetProducts({
    category: CATEGORIES[Number(id)].toLowerCase(),
    limit: 6,
  });

  const handleNavigateProductDetail = (id: string) => {
    router.push(ROUTES.PRODUCT_DETAILS(id));
  };

  const handleNavigateBack = () => {
    router.back();
  };

  const renderItem = ({ item }: { item: Product }) => {
    return (
      <ProductCard
        id={item.id}
        title={CATEGORIES[Number(id)]}
        price={item.price}
        image={item.image}
        onNavigation={handleNavigateProductDetail}
      />
    );
  };

  const keyExtractor = (item: Product) => item.id;

  return (
    <View style={styles.container}>
      <HeaderNested
        title={CATEGORIES[Number(id)]}
        onNavigateBack={handleNavigateBack}
      />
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
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: AppTheme.backgroundTertiary,
    height: '100%',
  },
  productList: {
    ...Platform.select({
      ios: {
        paddingHorizontal: 10,
      },
      android: {
        paddingHorizontal: 20,
      }
    }),
    gap: 10,
    paddingTop: 30,
    paddingBottom: 256,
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
