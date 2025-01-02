import { Button } from '@/components/Button';
import Text from '@/components/Text';
import { ScrollView, StyleSheet, View } from 'react-native';
import { ProductCard } from '../ProductCard';
import { IProduct } from '@/interfaces';
import { AppTheme } from '@/themes';

type TProductOverviewProps = {
  title: string;
  productData: IProduct[];
  onNavigation: (id: string) => void;
};

export const ProductOverview = ({
  title,
  productData,
  onNavigation,
}: TProductOverviewProps) => (
  <View style={style.wrapper}>
    <View style={style.subHeading}>
      <Text variant="heading" size="xl" style={style.title}>
        {title}
      </Text>
      <Button variant="secondary" sizes="xs">
        See all
      </Button>
    </View>
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={style.productCard}>
      {productData.map(item => (
        <ProductCard
          key={item.title}
          title={item.title}
          price={item.price}
          image={item.image}
          id={item._id}
          onNavigation={() => onNavigation(item._id)}
        />
      ))}
    </ScrollView>
  </View>
);

const style = StyleSheet.create({
  wrapper: {
    paddingTop: 28,
    paddingLeft: 20,
    marginBottom: 36,
  },
  subHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 20,
    marginBottom: 16,
  },
  productCard: {
    flexDirection: 'row',
    gap: 10,
  },
  title: {
    color: AppTheme.textQuinary,
  },
});
