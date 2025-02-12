import { useMemo } from 'react';
import { View } from 'react-native';

// API
import { useGetCart } from '@/apis';

// Components
import { Header, Text } from '@/components';

// Constants
import { SCREENS } from '@/constants';

// Interfaces
import { BottomTabNavigationProps } from '@/interfaces';

// Themes
import { AppTheme } from '@/themes';

// Utils
import { calculateTotalQuantity } from '@/utils';

// Styles
import { styles } from './styles';

type OrderHistoryScreenProps = BottomTabNavigationProps<
  typeof SCREENS.ORDER_TAB
>;

export const OrderHistoryScreen = ({ navigation }: OrderHistoryScreenProps) => {
  const { getCart } = useGetCart();

  const { cartItems } = getCart || {};

  const totalQuantity = useMemo(
    () => calculateTotalQuantity(cartItems),
    [cartItems],
  );

  return (
    <View style={styles.container}>
      <Header title="Order History" totalQuantity={totalQuantity} />
      <Text variant="heading" size="lg" color={AppTheme.textQuinary}>
        Coming soon...
      </Text>
    </View>
  );
};
