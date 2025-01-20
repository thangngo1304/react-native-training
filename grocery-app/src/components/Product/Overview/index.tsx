import { Button } from '@/components/Button';
import Text from '@/components/Text';
import { ScrollView, View } from 'react-native';
import { ProductCard } from '../ProductCard';
import { styles } from './styles';
import { Product } from '@/interfaces';

type TProductOverviewProps = {
  title: string;
  productData: Product[];
  onNavigation: (id: string) => void;
};

export const ProductOverview = ({
  title,
  productData,
  onNavigation,
}: TProductOverviewProps) => (
  <View style={styles.wrapper}>
    <View style={styles.subHeading}>
      <Text variant="heading" size="xl" style={styles.title}>
        {title}
      </Text>
      <Button variant="secondary" sizes="xs">
        See all
      </Button>
    </View>
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.productCard}>
      {productData.map(item => (
        <ProductCard
          key={item.title}
          title={item.title}
          price={item.price}
          image={item.image}
          id={item.id}
          onNavigation={() => onNavigation(item.id)}
        />
      ))}
    </ScrollView>
  </View>
);
