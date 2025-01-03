import { Header, Text } from '@/components';
import { AppTheme } from '@/themes';
import { View } from 'react-native';

export const OrderHistoryScreen = () => (
  <View>
    <Header title="Order History" />
    <Text variant="heading" size="lg" color={AppTheme.textQuinary}>
      Coming soon...
    </Text>
  </View>
);
