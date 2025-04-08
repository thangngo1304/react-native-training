import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { router } from 'expo-router';

// API
import { useGetCart } from '@/apis';

// Components
import { Header, Text } from '@/components';

// Constants
import { ROUTES } from '@/constants';

// Themes
import { AppTheme } from '@/themes';

// Utils
import { calculateTotalQuantity } from '@/utils';

export default function OrderHistoryScreen() {
  const { getCart } = useGetCart();

  const { cartItems } = getCart || {};

  const totalQuantity = useMemo(
    () => calculateTotalQuantity(cartItems),
    [cartItems],
  );

  const handleNavigateCartScreen = () => {
    router.push(ROUTES.CART);
  };

  return (
    <View style={styles.container}>
      <Header title="Order History" totalQuantity={totalQuantity} onNavigate={handleNavigateCartScreen} />
      <Text variant="heading" size="lg" color={AppTheme.textQuinary}>
        Coming soon...
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: AppTheme.backgroundTertiary,
    height: '100%',
  },
});
