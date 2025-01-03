import { StyleSheet, View } from 'react-native';

// Components
import { SignupForm } from '@/components';

// Themes
import { AppTheme } from '@/themes';
import { useAuthCtx, useCartCtx } from '@/context';
import { useCallback } from 'react';
import { ISignupParam } from '@/interfaces';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEY } from '@/constants';

export const SignupScreen = () => {
  const { signup } = useAuthCtx();
  const { postCart } = useCartCtx();

  const handleSubmit = useCallback(async (param: ISignupParam) => {
    signup(param);
    AsyncStorage.getItem(STORAGE_KEY.USER)
      .then(user => {
        const parsedUser = user != null ? JSON.parse(user) : null;

        const userId = parsedUser.id;
        postCart([], userId);
      })
      .catch(error => {
        console.error('Error fetching user data:', error);
      });
  }, []);

  return (
    <View style={styles.container}>
      <SignupForm onSubmit={handleSubmit} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppTheme.backgroundBody,
  },
});
