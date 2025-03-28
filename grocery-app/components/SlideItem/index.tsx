import { Image, ImageSourcePropType, View } from 'react-native';
import Text from '../Text';
import { AppTheme } from '@/themes';
import { styles } from './styles';

export interface SlideItemProps {
  image: ImageSourcePropType;
  title: string;
}

const SlideItem = ({ image, title }: SlideItemProps) => {
  return (
    <View>
      <View style={styles.wrapperImage}>
        <View style={styles.image}>
          <Image source={image} />
        </View>
      </View>
      <View>
        <Text
          color={AppTheme.textQuaternary}
          variant="title"
          size="lg"
          style={styles.title}>
          {title}
        </Text>
      </View>
    </View>
  );
};

export default SlideItem;
