import { Header, ProductCard, Text } from '@/components';
import { productCategory, sortByPrice } from '@/constants';
import { useProductCtx } from '@/context';
import { sortProducts } from '@/utils';
import { useCallback, useEffect, useState } from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

export const BrowseScreen = () => {
  const { fetchProducts, products } = useProductCtx();

  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [filter, setFilter] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    let results = products.filter(product =>
      product.title.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    if (selectedCategory) {
      results = results.filter(
        product =>
          product.category.toLowerCase() === selectedCategory.toLowerCase(),
      );
    }

    const sortedResults = sortProducts(results, filter);
    setFilteredProducts(sortedResults);
  }, [searchQuery, products, filter, selectedCategory]);

  return (
    <View>
      <Header
        title="Browse"
        isBrowse
        onChangeText={text => setSearchQuery(text)}
        optionSort={sortByPrice}
        optionCategory={productCategory}
        onSelect={option => setFilter(option)}
        onCategorySelect={category => setSelectedCategory(category)}
      />
      <ScrollView>
        <FlatList
          data={filteredProducts}
          contentContainerStyle={styles.productList}
          renderItem={({ item }) => (
            <ProductCard
              title={item.title}
              price={item.price}
              image={item.image}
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
