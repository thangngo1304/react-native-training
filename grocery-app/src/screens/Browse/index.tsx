import { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  View,
} from 'react-native';

// Components
import { Header, ProductCard, Text } from '@/components';

// Constants
import { productCategory, SCREENS, sortByPrice } from '@/constants';

// Interface
import { BottomTabNavigationProps } from '@/interfaces';

// Apis
import { useGetCart, useGetProducts } from '@/apis';

// Utils
import { calculateTotalQuantity } from '@/utils';

// style
import { styles } from './styles';

type TBrowseScreenProps = BottomTabNavigationProps<typeof SCREENS.BROWSE_TAB>;

export const BrowseScreen = ({ navigation }: TBrowseScreenProps) => {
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

  return (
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
        contentContainerStyle={styles.productList}
        columnWrapperStyle={styles.columnWrapper}
        keyExtractor={item => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        onEndReached={handleLoadMore}
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={refresh} />
        }
        ListFooterComponent={
          isFetching ? (
            <ActivityIndicator />
          ) : (
            <View>
              <Text>end</Text>
            </View>
          )
        }
        refreshing={isFetching}
        renderItem={({ item }) => (
          <ProductCard
            id={item.id}
            title={item.title}
            price={item.price}
            image={item.image}
            onNavigation={handleNavigateProductDetail}
          />
        )}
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
  );
};
