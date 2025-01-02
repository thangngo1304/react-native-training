import { Image, TouchableOpacity, View } from 'react-native';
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
    <TouchableOpacity key={title}>
      <Image
        source={{ uri: image }}
        style={[styles.productImage]}
        resizeMode="cover"
      />
      <View style={[styles.productWrapper]}>
        <Text
          variant="title"
          color={AppTheme.textTertiary}
          style={[styles.productTitle, textSizes.base]}
          numberOfLines={1}
          ellipsizeMode="tail">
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
    </TouchableOpacity>
  </View>
);
