import { View } from 'react-native';
import Text from '../Text';
import { styles } from './styles';

type AvatarProps = {
  title: string;
  color: string;
};

export const Avatar = ({ title, color }: AvatarProps) => (
  <View style={styles.wrapper}>
    <View style={styles.avatar}>
      <Text variant="heading" size="xl">
        T
      </Text>
    </View>
    <Text variant="title" color={color}>
      {title}
    </Text>
  </View>
);
