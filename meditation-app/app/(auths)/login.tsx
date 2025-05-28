import React from "react";
import { Keyboard, TouchableWithoutFeedback, View } from "react-native";
import Toast from "react-native-toast-message";
import { router } from "expo-router";
import * as Facebook from "expo-facebook";

// Components
import { LoginForm } from "@/components";

// Apis
import { useAuthLogin } from "@/apis";

// Constants
import { ROUTES, SUCCESS_MESSAGES } from "@/constants";

// Interfaces
import { IAuthParam } from "@/interfaces";

// Utils
import { checkAndRequestNotificationPermission } from "@/utils";

export default function LoginScreen() {
  const { mutate, isPending, error } = useAuthLogin();

  const handleSubmit = (param: IAuthParam) => {
    mutate(param, {
      onSuccess: async () => {
        await checkAndRequestNotificationPermission()
        Toast.show({
          type: "success",
          text1: "Login success",
          text2: SUCCESS_MESSAGES.LOGIN,
        });
        router.replace(ROUTES.WELCOME);
      },
      onError: (err) => {
        Toast.show({
          type: "error",
          text1: "Login failed",
          text2: err,
        });
      },
    });
    Keyboard.dismiss();
  };

  const handleLoginFacebook = async () => {
    try {
      await Facebook.initializeAsync({
        appId: "694893573149023",
        appName: "meditate"
      });

      const result = await Facebook.logInWithReadPermissionsAsync({
        permissions: ["public_profile", "email"],
      });

      if (result.type === "success") {
        const { token } = result;
        console.log("Facebook token:", token);
        const response = await fetch(
          `https://graph.facebook.com/me?fields=id,name,email&access_token=${token}`
        );
        const userData = await response.json();

        console.log("Facebook user data:", userData);

        Toast.show({
          type: "success",
          text1: "Login with Facebook success",
          text2: `Welcome ${userData.name}`,
        });

        router.replace(ROUTES.WELCOME);

      } else {
        Toast.show({
          type: "info",
          text1: "Login cancelled",
        });
      }
    } catch (error) {
      console.error("Facebook login error:", error);
      Toast.show({
        type: "error",
        text1: "Facebook Login Error",
        text2: error?.message || "Something went wrong",
      });
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View className="justify-center items-center bg-quaternary-color dark:bg-purple-50">
        <LoginForm
          onSubmit={handleSubmit}
          error={error}
          isLoading={isPending}
          handleLoginFacebook={handleLoginFacebook}
        />
      </View>
    </TouchableWithoutFeedback>
  );
}
