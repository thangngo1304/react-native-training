import { useCreateCart, useGetCart } from '@/apis';
import { Header, Text } from '@/components';
import { SCREENS } from '@/constants';
import { NestedScreenNavigationProps } from '@/interfaces';
import { userStore } from '@/store';
import { AppTheme } from '@/themes';
import { calculateTotalQuantity } from '@/utils';
import { useMemo } from 'react';
import { View } from 'react-native';

type OrderHistoryScreenProps = NestedScreenNavigationProps<typeof SCREENS.BROWSE_TAB>;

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
    <View>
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
