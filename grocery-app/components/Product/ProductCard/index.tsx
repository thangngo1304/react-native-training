import { Image, TouchableOpacity, View } from 'react-native';
import { GestureResponderEvent } from '@shopify/react-native-performance';

// Components
import Text from '../../Text';
import { textSizes } from '../../Text/styles';
import Avatar from '@/components/Avatar';

// Themes
import { AppTheme } from '@/themes';

// Styles
import { styles } from './styles';

export type ProductCardProps = {
  id: string;
  title: string;
  price: number;
  image: string;
  onNavigation: (id: string, event: GestureResponderEvent) => void;
};

const ProductCard = ({
  id,
  image,
  title,
  price,
  onNavigation,
}: ProductCardProps) => {
  const handlePress = (event: GestureResponderEvent) => {
    onNavigation(id, event);
  };

  return (
    <View style={[styles.wrapper]}>
      <TouchableOpacity key={title} onPress={handlePress}>
        <Image
          source={
            image
              ? { uri: image }
              : require('../../../assets/images/default-thumbnail.jpg')
          }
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
            <Avatar title="Tradly" color={AppTheme.textQuinary} />
            <Text variant="title" color={AppTheme.textQuaternary}>
              ${price}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default ProductCard;
