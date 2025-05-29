import React, { useCallback, useRef } from "react";
import {
  GestureResponderEvent,
  Image,
  Pressable,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useForm } from "react-hook-form";
import { useSSO } from "@clerk/clerk-expo";
import * as AuthSession from "expo-auth-session";

// Component
import Text from "@/components/Text";
import InputController from "@/components/InputController";
import Button from "@/components/Button";

// Interface
import { IAuthParam } from "@/interfaces";

// Constants
import { AUTH_SCHEMA, ERROR_MESSAGES, ROUTES } from "@/constants";

// Style
import { router } from "expo-router";
import { BackIcon, FacebookIcon, GoogleIcon } from "@/components/icons";

export interface AuthFormProps {
  error: string | null;
  isLoading?: boolean;
  onSubmit: (param: IAuthParam) => void;
  handleLoginFacebook?: () => void;
}

const LoginForm = ({
  error,
  isLoading,
  onSubmit,
  handleLoginFacebook,
}: AuthFormProps) => {
  const { startSSOFlow } = useSSO();

  const {
    control,
    formState: { errors },
    handleSubmit,
    clearErrors,
  } = useForm<IAuthParam>({
    defaultValues: { email: "", password: "" },
  });

  const passwordRef = useRef<TextInput>(null);

  const handleNavigate = () => {
    router.push(ROUTES.SIGNUP);
  };
  const handleNavigateBack = () => {
    router.back();
  };

  const handleSocialLogin = async (
    strategy: "oauth_facebook" | "oauth_google"
  ) => {
    try {
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy,
        redirectUrl: AuthSession.makeRedirectUri(),
      });

      if (createdSessionId) {
        setActive!({ session: createdSessionId });
      }
    } catch (err) {
      console.error("Social login error:", JSON.stringify(err, null, 2));
    }
  };

  const onSocialLoginPress = useCallback(
    (strategy: "oauth_facebook" | "oauth_google") =>
      (event: GestureResponderEvent) => {
        void handleSocialLogin(strategy);
      },
    []
  );
  return (
    <View className="w-full h-full relative">
      <Pressable
        className="w-16 h-16 absolute top-14 left-5 z-10"
        onPress={handleNavigateBack}
      >
        <BackIcon />
      </Pressable>
      <Image
        className="w-full absolute top-0"
        source={require("../../../assets/images/background-authentication.png")}
        resizeMode="cover"
      />
      <View className="flex-1 w-full h-full p-5 items-center justify-center">
        <View className="w-full items-center justify-center mb-10">
          <Text className="mb-8" variant="heading">
            Welcome Back!
          </Text>
          <Button
            className="mb-5"
            buttonVariant="quaternary"
            textVariant="primary"
            leftIcon={<FacebookIcon />}
            onPress={onSocialLoginPress("oauth_facebook")}
          >
            continue with facebook
          </Button>
          <Button
            className="mb-10"
            buttonVariant="tertiary"
            textVariant="secondary"
            leftIcon={<GoogleIcon />}
            onPress={onSocialLoginPress("oauth_google")}
          >
            continue with google
          </Button>
          <Text className="uppercase text-sm" variant="subTitle">
            or log in with email
          </Text>
        </View>
        <View className="w-full gap-4 mb-7">
          <InputController
            placeHolder="Email/Mobile Number"
            control={control}
            name="email"
            clearErrors={clearErrors}
            rules={AUTH_SCHEMA.EMAIL}
            isError={!!errors?.email}
            errorMessages={errors?.email?.message}
            onSubmitEditing={() => passwordRef.current?.focus()}
          />
          <InputController
            placeHolder="Password"
            control={control}
            name="password"
            clearErrors={clearErrors}
            autoCorrect={false}
            rules={AUTH_SCHEMA.PASSWORD}
            isError={!!errors.password}
            errorMessages={errors.password?.message}
            secureTextEntry
            ref={passwordRef}
          />
        </View>
        {error && (
          <Text className="text-sm mb-3 text-red-500">
            {ERROR_MESSAGES.AUTH_INCORRECT}
          </Text>
        )}
        <View className="w-full justify-center items-center mb-24">
          <Button
            className="mb-5"
            buttonVariant="primary"
            textVariant="primary"
            onPress={handleSubmit(onSubmit)}
            isLoading={isLoading}
          >
            log in
          </Button>
          <Text className="!text-primary-color font-medium" variant="subTitle">
            Forgot Password?
          </Text>
        </View>
      </View>
      <View className="flex-row gap-1 items-center justify-center pb-12">
        <Text className="font-medium uppercase" variant="subTitle">
          you don't have an account?
        </Text>
        <TouchableOpacity onPress={handleNavigate}>
          <Text
            className="uppercase text-tertiary-color font-medium"
            variant="subTitle"
          >
            sign up
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default LoginForm;
