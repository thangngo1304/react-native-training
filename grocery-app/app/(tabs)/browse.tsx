import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
} from 'react-native';

// Components
import { Header, ProductCard, Text } from '@/components';

// Constants
import { productCategory, ROUTES, SCREENS, sortByPrice } from '@/constants';

// Interface
import { Product } from '@/interfaces';

// Apis
import { useGetCart, useGetProducts } from '@/apis';

// Utils
import { calculateTotalQuantity } from '@/utils';
import { AppTheme } from '@/themes';
import { router } from 'expo-router';

const PerformanceMeasureView = __DEV__
  ? require('@shopify/react-native-performance').PerformanceMeasureView
  : View;

const useStartProfiler = __DEV__
  ? require('@shopify/react-native-performance').useStartProfiler
  : () => () => {};

export default function BrowseScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const { getCart } = useGetCart();
  const [filter, setFilter] = useState({
    order: '',
    category: '',
  });
  const {
    productData,
    isFetching,
    isRefetching,
    hasNextPage,
    refresh,
    fetchNextPage,
  } = useGetProducts({
    searchProducts: searchQuery,
    category: filter.category,
    order: filter.order,
    limit: 6,
  });

  const startProfiler = useStartProfiler();

  useEffect(() => {
    startProfiler({ source: SCREENS.BROWSE_TAB });
  }, [startProfiler]);

  const { cartItems } = getCart || {};

  const totalQuantity = useMemo(
    () => calculateTotalQuantity(cartItems),
    [cartItems],
  );

  const handleNavigateProductDetail = (id: string) => {
    router.push(ROUTES.PRODUCT_DETAILS(id));
  };

  const handleNavigateCartScreen = () => {
    router.push(ROUTES.CART);
  };

  const handleLoadMore = () => {
    if (hasNextPage) {
      fetchNextPage();
    }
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

  const keyExtractor = (item: Product) => item.id.toString();

  return (
    <PerformanceMeasureView
      interactive={!isFetching}
      screenName={SCREENS.BROWSE_TAB}
    >
      <View style={styles.container}>
        <Header
          title="Browse"
          isBrowse
          isSearch
          onChangeText={(text) => setSearchQuery(text)}
          optionSort={sortByPrice}
          optionCategory={productCategory}
          totalQuantity={totalQuantity}
          onSelect={(option) =>
            setFilter((prev) => ({ ...prev, order: option }))
          }
          onCategorySelect={(category) =>
            setFilter((prev) => ({ ...prev, category }))
          }
          onNavigate={handleNavigateCartScreen}
        />
        <FlatList
          data={productData}
          keyExtractor={keyExtractor}
          keyboardShouldPersistTaps={true}
          contentContainerStyle={styles.productList}
          columnWrapperStyle={styles.columnWrapper}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          onEndReachedThreshold={0.3}
          maxToRenderPerBatch={4}
          updateCellsBatchingPeriod={100}
          initialNumToRender={6}
          onEndReached={handleLoadMore}
          refreshControl={
            <RefreshControl refreshing={isRefetching} onRefresh={refresh} />
          }
          refreshing={isFetching}
          renderItem={renderItem}
          ListEmptyComponent={
            !isFetching ? (
              <Text variant="title" size="lg" style={styles.textWarning}>
                Sorry, there is no product matching the above name.
              </Text>
            ) : (
              <ActivityIndicator />
            )
          }
        />
      </View>
    </PerformanceMeasureView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: AppTheme.backgroundTertiary,
    height: '100%',
  },

  productList: {
    gap: 10,
    paddingTop: 30,
    paddingBottom: 56,
    paddingHorizontal: 15,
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
