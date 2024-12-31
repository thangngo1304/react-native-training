import { Image, View } from 'react-native';
import { styles } from './styles';
import Text from '../../Text';
import { AppTheme } from '@/themes';
import { textSizes } from '../../Text/styles';

type TProductCardProps = {
  title: string;
  price: number;
  image: string;
};

export const ProductCard = ({ image, title, price }: TProductCardProps) => (
  <View style={[styles.wrapper]}>
    <Image
      source={{ uri: image }}
      style={[styles.productImage]}
      resizeMode="cover"
      defaultSource={require('../../../assets/images/category-item-1.png')}
    />
    <View style={[styles.productWrapper]}>
      <Text
        variant="title"
        color={AppTheme.textTertiary}
        style={[styles.productTitle, textSizes.base]}>
        {title}
      </Text>
      <View style={[styles.productInfo]}>
        <Text variant="title" color={AppTheme.textQuinary}>
          Tradly
        </Text>
        <Text variant="title" color={AppTheme.textQuaternary}>
          ${price}
        </Text>
      </View>
    </View>
  </View>
);
