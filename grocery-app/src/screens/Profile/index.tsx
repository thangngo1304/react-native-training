import { TouchableOpacity, View } from 'react-native';
import { useCallback, useMemo } from 'react';

// Components
import { Header, Text } from '@/components';

// Apis
import { signout, useCreateCart, useGetCart } from '@/apis';

// Store
import { userStore } from '@/store';

// Constants
import { SCREENS } from '@/constants';

// Interface
import { NestedScreenNavigationProps } from '@/interfaces';

// themes
import { AppTheme } from '@/themes';

// Styles
import { styles } from './styles';
import { calculateTotalQuantity } from '@/utils';

type ProfileScreenProps = NestedScreenNavigationProps<typeof SCREENS.BROWSE_TAB>;

export const ProfileScreen = ({ navigation }: ProfileScreenProps) => {
  const { mutate: createCart } = useCreateCart();
  const { getCart } = useGetCart();
  const userId = userStore.getState().id;

  const { cartItems } = getCart || {};

  const totalQuantity = useMemo(
    () => calculateTotalQuantity(cartItems),
    [cartItems],
  );

  const handleSignout = useCallback(() => {
    signout();
  }, []);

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
        title="Profile"
        totalQuantity={totalQuantity}
        onNavigate={handleNavigateCartScreen}
      />
      <View style={styles.wrapper}>
        <View style={styles.subHeader}>
          <View style={styles.avatar}>
            <Text variant="heading" size="xl">
              T
            </Text>
          </View>
          <View style={styles.infoUser}>
            <Text variant="heading">Tradly Team</Text>
            <Text variant="title" size="xs">
              +1 9998887776
            </Text>
            <Text variant="title" size="xs">
              info@tradly.co
            </Text>
          </View>
        </View>
        <View style={styles.card}>
          <TouchableOpacity onPress={handleSignout}>
            <Text variant="title" color={AppTheme.textQuaternary}>
              Logout
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
