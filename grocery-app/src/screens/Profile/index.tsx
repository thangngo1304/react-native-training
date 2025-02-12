import { TouchableOpacity, View } from 'react-native';
import { useCallback, useMemo } from 'react';

// Components
import { Header, ProfileItem, Text } from '@/components';

// Apis
import { signout, useGetCart } from '@/apis';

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

export const ProfileScreen = () => {
  const { getCart } = useGetCart();

  const { cartItems } = getCart || {};

  const totalQuantity = useMemo(
    () => calculateTotalQuantity(cartItems),
    [cartItems],
  );

  const handleSignout = useCallback(() => {
    signout();
  }, []);

  return (
    <View style={styles.container}>
      <Header title="Profile" totalQuantity={totalQuantity} />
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
