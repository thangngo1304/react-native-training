import { Image, TouchableOpacity, View } from 'react-native';

// Components
import Text from '../../Text';
import { textSizes } from '../../Text/styles';

// Themes
import { AppTheme } from '@/themes';

// Styles
import { styles } from './styles';
import { Avatar } from '@/components/Avatar';

type ProductCardProps = {
  id: string;
  title: string;
  price: number;
  image: string;
  onNavigation: (id: string) => void;
};

export const ProductCard = ({
  id,
  image,
  title,
  price,
  onNavigation,
}: ProductCardProps) => {
  const handlePress = () => {
    onNavigation(id);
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
            {/* <Text variant="title" color={AppTheme.textQuinary}>
              Tradly
            </Text> */}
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
