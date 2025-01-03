import { StyleSheet, View } from 'react-native';

// Components
import { SignupForm } from '@/components';

// Themes
import { AppTheme } from '@/themes';
import { useAuthCtx, useCartCtx } from '@/context';
import { useCallback } from 'react';
import { ISignupParam } from '@/interfaces';

export const SignupScreen = () => {
  const { signup, userId } = useAuthCtx();
  const { postCart } = useCartCtx();

  const handleSubmit = useCallback(async (param: ISignupParam) => {
    console.log('userId', userId);
    signup(param);
    postCart([], userId);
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
