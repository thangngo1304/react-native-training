import { InputField } from "@/components";
import React from "react";
import { Keyboard, TouchableWithoutFeedback, View } from "react-native";




export default function LoginScreen() {
  // const { mutate, isPending, error } = useAuthLogin();

  // const handleSubmit = (param: IAuthParam) => {
  //   mutate(param, {
  //     onSuccess: async () => {
  //       // await notifee.requestPermission();
  //       Toast.show({
  //         type: 'success',
  //         text1: 'Login success',
  //         text2: SUCCESS_MESSAGES.LOGIN,
  //       });
  //       router.push(ROUTES.HOME)
  //     },
  //     onError: err => {
  //       Toast.show({
  //         type: 'error',
  //         text1: 'Login failed',
  //         text2: err,
  //       });
  //     },
  //   });
  //   Keyboard.dismiss();
  // };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View className="flex-1 px-5 justify-center items-center bg-white">
        <InputField placeHolder="Email address" secureTextEntry />
      </View>
    </TouchableWithoutFeedback>
  );
}
