import React from 'react';
import { Pressable, View } from 'react-native';

// Components
import { ArrowIcon } from '../icons';
import Text from '../Text';

// Styles
import { styles } from './styles';

export type HeaderNestedProps = {
  title: string;
  onNavigateBack: () => void;
};

const HeaderNested = ({ title, onNavigateBack }: HeaderNestedProps) => (
  <View style={styles.wrapper}>
    <Pressable
      onPress={onNavigateBack}
      testID="back-icon"
      style={styles.buttonIcon}>
      <ArrowIcon />
    </Pressable>
    <Text variant="heading" size="xl">
      {title}
    </Text>
  </View>
);

export default HeaderNested;
