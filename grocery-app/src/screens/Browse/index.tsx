import { Header, ProductCard, Text } from '@/components';
import { productCategory, SCREENS, sortByPrice } from '@/constants';
import { NestedScreenNavigationProps } from '@/interfaces';
// import { sortProducts } from '@/utils';
import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import { styles } from './style';
import { useGetProducts } from '@/apis';

type TBrowseScreenProps = NestedScreenNavigationProps<
  typeof SCREENS.BROWSE_TAB
>;

export const BrowseScreen = ({ navigation }: TBrowseScreenProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState({
    order: '',
    category: '',
  });
  const { productData, isPending } = useGetProducts({
    searchProducts: searchQuery,
    category: filter.category,
    order: filter.order,
  });

  const handleNavigateProductDetail = useCallback(
    (id: string) => {
      navigation.navigate(SCREENS.PRODUCT_DETAIL, { id });
    },
    [navigation],
  );

  const handleNavigateCartScreen = useCallback(() => {
    navigation.navigate(SCREENS.CART);
  }, [navigation]);

  return (
    <View style={styles.wrapper}>
      <Header
        title="Browse"
        isBrowse
        isSearch
        onChangeText={text => setSearchQuery(text)}
        optionSort={sortByPrice}
        optionCategory={productCategory}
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
