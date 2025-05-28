import React, { useEffect } from "react";
import { Keyboard, TouchableWithoutFeedback, View } from "react-native";
import Toast from "react-native-toast-message";
import { router } from "expo-router";
import { useAuthRequest, makeRedirectUri, ResponseType } from 'expo-auth-session';

// Components
import { LoginForm } from "@/components";

// Apis
import { useAuthLogin } from "@/apis";

// Constants
import { FB_APP_ID, ROUTES, SUCCESS_MESSAGES } from "@/constants";

// Interfaces
import { IAuthParam } from "@/interfaces";

// Utils
import { checkAndRequestNotificationPermission } from "@/utils";


export default function LoginScreen() {
  const { mutate, isPending, error } = useAuthLogin();

  const redirectUri = makeRedirectUri({
    native: "myapp://redirect",
  });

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
  const [request, response, promptAsync] = useAuthRequest(
    {
      clientId: FB_APP_ID,
      redirectUri: redirectUri,
      scopes: ['public_profile', 'email'],
      responseType: ResponseType.Token,
    },
    {
      authorizationEndpoint: 'https://www.facebook.com/v18.0/dialog/oauth',
    }
  );

  useEffect(() => {
    const handleResponse = async () => {
      if (response?.type === 'success' && response.params.access_token) {
        const token = response.params.access_token;

        const res = await fetch(
          `https://graph.facebook.com/me?fields=id,name,email&access_token=${token}`
        );
        const userData = await res.json();

        console.log("Facebook user data:", userData);

        Toast.show({
          type: "success",
          text1: "Login with Facebook success",
          text2: `Welcome ${userData.name}`,
        });

        router.replace(ROUTES.WELCOME);
      } else if (response?.type === 'dismiss' || response?.type === 'cancel') {
        Toast.show({
          type: "info",
          text1: "Login cancelled",
        });
      }
    };

    handleResponse();
  }, [response]);

  const handleLoginFacebook = () => {
    promptAsync();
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
};
