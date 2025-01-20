import { memo } from 'react';
import { View } from 'react-native';

// Components
import Text from '../Text';
import { Button } from '../Button';

// Styles
import { styles } from './styles';

export const OverviewCard = memo(() => (
  <View style={styles.wrapper}>
    <View style={styles.content}>
      <Text variant="heading" size="base" style={styles.text}>
        Ready to deliver to your home
      </Text>
      <Button variant="quaternary" sizes="xs">
        Start Shopping
      </Button>
    </View>
  </View>
));
