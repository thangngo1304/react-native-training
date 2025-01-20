import { useMemo } from 'react';
import { View } from 'react-native';

// API
import { useCreateCart, useGetCart } from '@/apis';

// Components
import { Header, Text } from '@/components';

// Store
import { userStore } from '@/store';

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
  const { mutate: createCart } = useCreateCart();
  const { getCart } = useGetCart();
  const userId = userStore.getState().id;

  const { cartItems } = getCart || {};

  const totalQuantity = useMemo(
    () => calculateTotalQuantity(cartItems),
    [cartItems],
  );

  const handleNavigateCartScreen = () => {
    const cart = getCart;
    console.log('cart', cart);

    if (!cart) {
      createCart({ cartItems: [], userId });
    }

    navigation.navigate(SCREENS.CART);
  };

  return (
    <View style={styles.container}>
      <Header
        title="Order History"
        totalQuantity={totalQuantity}
        onNavigate={handleNavigateCartScreen}
      />
      <Text variant="heading" size="lg" color={AppTheme.textQuinary}>
        Coming soon...
      </Text>
    </View>
  );
};
