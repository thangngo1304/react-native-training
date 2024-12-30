import { ScrollView, View } from 'react-native';
import { Header, OverviewCard, ProductCategory } from '@/components';

export const HomeScreen = () => (
  <View>
    <Header title="Groceries" />
    <OverviewCard />
    <ProductCategory />
  </View>
);
