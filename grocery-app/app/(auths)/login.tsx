import React from "react";
import { Keyboard, StyleSheet, TouchableWithoutFeedback, View } from "react-native";
import Toast from 'react-native-toast-message';

// API
import { useAuthLogin } from "@/apis";

// Components
import { LoginForm } from "@/components";

// Interface
import { IAuthParam } from "@/interfaces";

// Constants
import { ROUTES, SUCCESS_MESSAGES } from "@/constants";

// Themes
import { AppTheme } from "@/themes";
import { router } from "expo-router";

export default function LoginScreen() {
  const { mutate, isPending, error } = useAuthLogin();

  const handleSubmit = (param: IAuthParam) => {
    mutate(param, {
      onSuccess: async () => {
        // await notifee.requestPermission();
        Toast.show({
          type: 'success',
          text1: 'Login success',
          text2: SUCCESS_MESSAGES.LOGIN,
        });
        router.push(ROUTES.HOME)
      },
      onError: err => {
        Toast.show({
          type: 'error',
          text1: 'Login failed',
          text2: err,
        });
      },
    });
    Keyboard.dismiss();
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.container}>
        <LoginForm
          onSubmit={handleSubmit}
          error={error}
          isLoading={isPending}
        />
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppTheme.backgroundBody,
  },
});
