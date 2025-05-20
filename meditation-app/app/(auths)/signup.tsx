import { Keyboard, TouchableWithoutFeedback, View } from "react-native";
import Toast from "react-native-toast-message";
import React from "react";
import { router } from "expo-router";

// Components
import { SignupForm } from "@/components";

// Constants
import { ROUTES, SUCCESS_MESSAGES } from "@/constants";
import { ISignupParam } from "@/interfaces";

// apis
import { useAuthSignup } from "@/apis";

// Utils
import { checkAndRequestNotificationPermission } from "@/utils";

export default function SignupScreen() {
  const { mutateAsync: createUser, isPending } = useAuthSignup();

  const handleSubmit = async (value: ISignupParam) => {
    try {
      await createUser(value);
      await checkAndRequestNotificationPermission()
      Toast.show({
        type: "success",
        text1: "Register success",
        text2: SUCCESS_MESSAGES.REGISTER,
      });
      router.replace(ROUTES.WELCOME);
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Register failed",
        text2: error as string,
      });
    }
    Keyboard.dismiss();
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View className="justify-center items-center bg-quaternary-color dark:bg-purple-50">
        <SignupForm onSubmit={handleSubmit} isLoading={isPending} />
      </View>
    </TouchableWithoutFeedback>
  );
}
