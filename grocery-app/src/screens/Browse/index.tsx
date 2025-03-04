import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Keyboard,
  RefreshControl,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import {
  PerformanceMeasureView,
  useStartProfiler,
} from '@shopify/react-native-performance';

// Components
import { Header, ProductCard, Text } from '@/components';

// Constants
import { productCategory, SCREENS, sortByPrice } from '@/constants';

// Interface
import { BottomTabNavigationProps, Product } from '@/interfaces';

// Apis
import { useGetCart, useGetProducts } from '@/apis';

// Utils
import { calculateTotalQuantity } from '@/utils';

// style
import { styles } from './styles';

type BrowseScreenProps = BottomTabNavigationProps<typeof SCREENS.BROWSE_TAB>;

export const BrowseScreen = ({ navigation }: BrowseScreenProps) => {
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

  const handleNavigateProductDetail = useCallback(
    (id: string) => {
      navigation.navigate(SCREENS.PRODUCT_DETAIL, { id });
    },
    [navigation],
  );

  const handleNavigateCartScreen = useCallback(() => {
    navigation.navigate(SCREENS.CART);
  }, [navigation]);

  const handleLoadMore = () => {
    if (hasNextPage) {
      fetchNextPage();
    }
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

  const keyExtractor = useCallback(
    (item: Product, index: number) => item.id.toString(),
    [],
  );

  return (
    <PerformanceMeasureView
      interactive={!isFetching}
      screenName={SCREENS.BROWSE_TAB}>
      <View style={styles.container}>
        <Header
          title="Browse"
          isBrowse
          isSearch
          onChangeText={text => setSearchQuery(text)}
          optionSort={sortByPrice}
          optionCategory={productCategory}
          totalQuantity={totalQuantity}
          onSelect={option => setFilter(prev => ({ ...prev, order: option }))}
          onCategorySelect={category =>
            setFilter(prev => ({ ...prev, category }))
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
          onEndReachedThreshold={0.8}
          updateCellsBatchingPeriod={100}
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
};
