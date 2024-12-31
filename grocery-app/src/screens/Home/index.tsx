import { useEffect } from 'react';
import { ScrollView, View } from 'react-native';
import {
  Button,
  Header,
  OverviewCard,
  ProductCategory,
  ProductOverview,
  Text,
} from '@/components';
import { useProductCtx } from '@/context';

export const HomeScreen = () => {
  const { fetchProducts, products } = useProductCtx();

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <View>
      <Header title="Groceries" />
      <ScrollView>
        <OverviewCard />
        <ProductCategory />
        <View>
          <View>
            <Text>New product</Text>
            <Button>See all</Button>
          </View>
          {products.map(item => {
            return (
              <ProductOverview
                key={item.title}
                productTitle={item.title}
                productPrice={item.price}
                productImage={item.image}
              />
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};
