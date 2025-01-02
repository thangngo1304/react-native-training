import { AppTheme } from '@/themes';
import { Pressable, StyleSheet, View } from 'react-native';
import { ArrowIcon } from '../icons';
import Text from '../Text';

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

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: AppTheme.backgroundBody,
    paddingHorizontal: 16,
    paddingVertical: 32,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  buttonIcon: {
    position: 'absolute',
    top: 30,
    left: 16,
  },
});
