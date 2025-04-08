import {
  Alert,
  Linking,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useMemo } from 'react';

// Components
import { Header, ProfileItem, Text } from '@/components';

// Apis
import { signout, useGetCart } from '@/apis';

// Constants
import { profileItem, ROUTES, SUCCESS_MESSAGES } from '@/constants';

// themes
import { AppTheme } from '@/themes';

// Utils
import { calculateTotalQuantity } from '@/utils';
import Toast from 'react-native-toast-message';
import { router } from 'expo-router';

export default function ProfileScreen() {
  const { getCart } = useGetCart();

  const { cartItems } = getCart || {};

  const totalQuantity = useMemo(
    () => calculateTotalQuantity(cartItems),
    [cartItems],
  );

  const handleSignout = () => {
    signout();
    Toast.show({
      type: 'success',
      text1: 'Logout success',
      text2: SUCCESS_MESSAGES.LOGOUT,
    });
    router.push(ROUTES.LOGIN);
  };

  const handleEmailPress = () => {
    Linking.openURL('mailto:info@tradly.co').catch(() => {
      Alert.alert('Error', 'Could not open email app. Please try again.');
    });
  };

  const handleNavigateCartScreen = () => {
    router.push(ROUTES.CART);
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
            <TouchableOpacity onPress={handleEmailPress}>
              <Text variant="title" size="xs">
                info@tradly.co
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.card}>
          {profileItem.map((item) => (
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
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: AppTheme.backgroundTertiary,
    height: '100%',
  },
  wrapper: {
    marginTop: -50,
    backgroundColor: AppTheme.backgroundBody,
    height: 250,
  },
  subHeader: {
    padding: 26,
    flexDirection: 'row',
    gap: 15,
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 64,
    height: 64,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 150,
    borderWidth: 1,
    borderColor: AppTheme.borderPrimary,
  },
  infoUser: {
    flexDirection: 'column',
    gap: 6,
  },
  card: {
    backgroundColor: AppTheme.backgroundPrimary,
    padding: 18,
    marginHorizontal: 20,
    borderRadius: 8,
  },
});
