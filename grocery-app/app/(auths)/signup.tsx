import Toast from 'react-native-toast-message';
import React from 'react';
import { router } from 'expo-router';
import { Keyboard, StyleSheet, TouchableWithoutFeedback, View } from 'react-native';

// Apis
import { useAuthSignup, useCreateCart } from '@/apis';

// Constants
import { ROUTES, SUCCESS_MESSAGES } from '@/constants';

// Components
import { SignupForm } from '@/components';

// Interface
import { ISignupParam } from '@/interfaces';

// Themes
import { AppTheme } from '@/themes';


const SignupScreen = () => {
  const { mutateAsync: createUser, isPending } = useAuthSignup();
  const { mutateAsync: createCart } = useCreateCart();

  const handleSubmit = async (value: ISignupParam) => {
    try {
      const response = await createUser(value);

      await createCart({
        cartItems: [],
        userId: response.user.id!,
        token: response.accessToken,
      });

      // await notifee.requestPermission();
      Toast.show({
        type: 'success',
        text1: 'Register success',
        text2: SUCCESS_MESSAGES.REGISTER,
      });
      router.push(ROUTES.HOME)
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Register failed',
        text2: error as string,
      });
    }
    Keyboard.dismiss();
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.container}>
        <SignupForm onSubmit={handleSubmit} isLoading={isPending} />
      </View>
    </TouchableWithoutFeedback>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppTheme.backgroundBody,
  },
});
