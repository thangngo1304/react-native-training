import { useEffect } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import {
  Header,
  OverviewCard,
  ProductCategory,
  ProductOverview,
} from '@/components';
import { useProductCtx } from '@/context';

export const HomeScreen = () => {
  const { fetchProducts, products } = useProductCtx();

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <View style={style.container}>
      <Header title="Groceries" onChangeText={() => {}} />
      <ScrollView>
        <OverviewCard />
        <ProductCategory />
        <ProductOverview title="New product" productData={products} />
        <ProductOverview title="Popular Product" productData={products} />
      </ScrollView>
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    paddingBottom: 172,
  },
});
