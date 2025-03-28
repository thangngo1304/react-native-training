import { ScrollView, View } from 'react-native';

// Components
import Text from '@/components/Text';

// Interfaces
import { Product } from '@/interfaces';

// Styles
import { styles } from './styles';
import Button from '@/components/Button';
import ProductCard from '../ProductCard';

export type TProductOverviewProps = {
  title: string;
  productData: Product[];
  onPress: () => void;
  onNavigation: (id: string) => void;
};

const ProductOverview = ({
  title,
  productData,
  onPress,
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
        <Button variant="secondary" sizes="xs" onPress={onPress}>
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

export default ProductOverview;
