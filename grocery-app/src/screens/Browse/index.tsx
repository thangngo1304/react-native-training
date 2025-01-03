import { Header, ProductCard, Text } from '@/components';
import { productCategory, SCREENS, sortByPrice } from '@/constants';
import { useProductCtx } from '@/context';
import { NestedScreenNavigationProps } from '@/interfaces';
import { sortProducts } from '@/utils';
import { useCallback, useEffect, useState } from 'react';
import { FlatList, ScrollView, View } from 'react-native';
import { styles } from './style';

type TBrowseScreenProps = NestedScreenNavigationProps<
  typeof SCREENS.BROWSE_TAB
>;

export const BrowseScreen = ({ navigation }: TBrowseScreenProps) => {
  const { fetchProducts, products } = useProductCtx();

  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [filter, setFilter] = useState({
    sort: '',
    category: '',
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

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    let results = products.filter(product =>
      product.title.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    if (filter.category) {
      results = results.filter(
        product =>
          product.category.toLowerCase() === filter.category.toLowerCase(),
      );
    }

    const sortedResults = sortProducts(results, filter.sort);
    setFilteredProducts(sortedResults);
  }, [searchQuery, products, filter]);

  return (
    <View style={styles.wrapper}>
      <Header
        title="Browse"
        isBrowse
        isSearch
        onChangeText={text => setSearchQuery(text)}
        optionSort={sortByPrice}
        optionCategory={productCategory}
        onSelect={option => setFilter(prev => ({ ...prev, sort: option }))}
        onCategorySelect={category =>
          setFilter(prev => ({ ...prev, category }))
        }
        onNavigate={handleNavigateCartScreen}
      />
      <ScrollView>
        {filteredProducts.length > 0 ? (
          <FlatList
            data={filteredProducts}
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
        ) : (
          <Text variant="title" size="lg" style={styles.textWarning}>
            Sorry, there is no product matching the above name.
          </Text>
        )}
      </ScrollView>
    </View>
  );
};
