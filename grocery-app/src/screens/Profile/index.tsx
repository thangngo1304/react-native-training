import { FlatList, TouchableOpacity, View } from 'react-native';
import { useCallback, useMemo } from 'react';

// Components
import { Header, ProfileItem, Text } from '@/components';

// Apis
import { signout, useCreateCart, useGetCart } from '@/apis';

// Store
import { userStore } from '@/store';

// Constants
import { profileItem, SCREENS } from '@/constants';

// Interface
import { BottomTabNavigationProps } from '@/interfaces';

// themes
import { AppTheme } from '@/themes';

// Utils
import { calculateTotalQuantity } from '@/utils';

// Styles
import { styles } from './styles';

type ProfileScreenProps = BottomTabNavigationProps<typeof SCREENS.PROFILE_TAB>;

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
    <View style={styles.container}>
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
          {profileItem.map(item => (
            <View key={item.id}>
              <ProfileItem text={item.title} />
            </View>
          ))}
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
