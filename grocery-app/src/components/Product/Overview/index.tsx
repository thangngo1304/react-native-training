import { ScrollView, View } from 'react-native';

// Components
import { Button } from '@/components/Button';
import Text from '@/components/Text';
import { ProductCard } from '../ProductCard';

// Interfaces
import { Product } from '@/interfaces';

// Styles
import { styles } from './styles';
import { GestureResponderEvent } from '@shopify/react-native-performance';

export type TProductOverviewProps = {
  title: string;
  productData: Product[];
  onNavigation: (id: string) => void;
};

export const ProductOverview = ({
  title,
  productData,
  onNavigation,
}: TProductOverviewProps) => {
  const handleNavigation = (id: string) => {
    onNavigation(id);
  };

  return (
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
            onNavigation={handleNavigation}
          />
        ))}
      </ScrollView>
    </View>
  );
};
