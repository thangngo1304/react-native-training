import { Header, ProductCard, Text } from '@/components';
import { productCategory, sortByPrice } from '@/constants';
import { useProductCtx } from '@/context';
import { useEffect, useState } from 'react';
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

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    const results = products.filter(product =>
      product.title.toLowerCase().includes(searchQuery.toLowerCase()),
    );
    setFilteredProducts(results);
  }, [searchQuery, products]);

  return (
    <View>
      <Header
        title="Browse"
        isBrowse
        onChangeText={text => setSearchQuery(text)}
        optionSort={sortByPrice}
        optionCategory={productCategory}
      />
      <ScrollView>
        <FlatList
          data={filteredProducts}
          contentContainerStyle={styles.productList}
          renderItem={({ item }) => (
            <TouchableOpacity key={item.title}>
              <ProductCard
                title={item.title}
                price={item.price}
                image={item.image}
              />
            </TouchableOpacity>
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
