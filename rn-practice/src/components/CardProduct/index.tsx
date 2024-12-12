import { Image, View } from 'react-native';
import { styles } from './styles';
import Text from '../Text';
import { AppTheme } from '@/themes';
import { textSizes } from '../Text/styles';

type TProductCardProps = {
  image?: string;
  title: string;
};

export const ProductCard = ({ image, title }: TProductCardProps) => (
  <View style={[styles.wrapper]}>
    <Image source={{ uri: image }} style={[styles.productImage]} />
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
          $25
        </Text>
      </View>
    </View>
  </View>
);
