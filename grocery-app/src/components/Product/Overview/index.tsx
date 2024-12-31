import { Button } from '@/components/Button';
import Text from '@/components/Text';
import { StyleSheet, View } from 'react-native';
import { ProductCard } from '../ProductCard';

type TProductOverviewProps = {
  productTitle: string;
  productPrice: number;
  productImage: string;
};

export const ProductOverview = ({
  productTitle,
  productPrice,
  productImage,
}: TProductOverviewProps) => (
  <View>
    <View style={style.productCard}>
      <ProductCard
        title={productTitle}
        price={productPrice}
        image={productImage}
      />
    </View>
  </View>
);

const style = StyleSheet.create({
  subHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productCard: {
    flexDirection: 'row',
    overflow: 'scroll',
    gap: 10,
  },
});
