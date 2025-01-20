import { Pressable, View } from 'react-native';

// Components
import { ArrowIcon } from '../icons';
import Text from '../Text';

// Styles
import { styles } from './styles';

type THeaderNested = {
  title: string;
  onNavigateBack: () => void;
};

export const HeaderNested = ({ title, onNavigateBack }: THeaderNested) => (
  <View style={styles.wrapper}>
    <Pressable
      onPress={() => onNavigateBack()}
      testID="back-icon"
      style={styles.buttonIcon}>
      <ArrowIcon />
    </Pressable>
    <Text variant="heading" size="xl">
      {title}
    </Text>
  </View>
);
