import { Keyboard, TouchableWithoutFeedback, View } from "react-native";
import Toast from "react-native-toast-message";
import { router } from "expo-router";
import * as WebBrowser from 'expo-web-browser';
import { useEffect } from "react";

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


export const useWarmUpBrowser = () => {
  useEffect(() => {
    // Preloads the browser for Android devices to reduce authentication load time
    // See: https://docs.expo.dev/guides/authentication/#improving-user-experience
    void WebBrowser.warmUpAsync()
    return () => {
      // Cleanup: closes browser when component unmounts
      void WebBrowser.coolDownAsync()
    }
  }, [])
}

WebBrowser.maybeCompleteAuthSession()

export default function LoginScreen() {
  useWarmUpBrowser()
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

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View className="justify-center items-center bg-quaternary-color dark:bg-purple-50">
        <LoginForm
          onSubmit={handleSubmit}
          error={error}
          isLoading={isPending}
          handleLoginFacebook={() => { }}
        />
      </View>
    </TouchableWithoutFeedback>
  );
};
