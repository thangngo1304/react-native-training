import React, { useMemo, useRef, useState } from "react";
import {
  Image,
  Pressable,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useForm } from "react-hook-form";

// Component
import Text from "@/components/Text";
import InputController from "@/components/InputController";
import Button from "@/components/Button";
import {
  BackIcon,
  ErrorIcon,
  FacebookIcon,
  GoogleIcon,
  SuccessIcon,
} from "@/components/icons";

// Interface
import { ISignupParam } from "@/interfaces";

// Constants
import { AUTH_SCHEMA, REQUIRED_FIELDS_REGISTER, ROUTES } from "@/constants";

// Style
import { router } from "expo-router";
import { isEnableSubmitButton } from "@/utils";

export interface AuthFormProps {
  isLoading?: boolean;
  onSubmit: (param: ISignupParam) => void;
}

const SignupForm = ({ isLoading, onSubmit }: AuthFormProps) => {
  const [checked, setChecked] = useState(false);

  const {
    control,
    formState: { dirtyFields, errors },
    handleSubmit,
    clearErrors,
  } = useForm<ISignupParam>({
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      email: "",
      password: "",
      name: "",
    },
  });

  const passwordRef = useRef<TextInput>(null);

  const handleSignUp = (data: ISignupParam) => onSubmit(data);

  const dirtyItems = Object.keys(dirtyFields);

  const isDirtyName = !!dirtyFields.name;
  const isDirtyEmail = !!dirtyFields.email;

  const enableSubmit: boolean = useMemo(
    () => isEnableSubmitButton(REQUIRED_FIELDS_REGISTER, dirtyItems, errors),
    [dirtyItems, errors]
  );
  const isDisableSubmit = !(enableSubmit && checked);

  const handleNavigateBack = () => {
    router.back();
  };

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
            Create your account
          </Text>
          <Button
            className="mb-5"
            buttonVariant="quaternary"
            textVariant="primary"
            leftIcon={<FacebookIcon />}
            disabled
          >
            continue with facebook
          </Button>
          <Button
            className="mb-10"
            buttonVariant="tertiary"
            textVariant="secondary"
            leftIcon={<GoogleIcon />}
            disabled
          >
            continue with google
          </Button>
          <Text className="uppercase text-sm" variant="subTitle">
            or log in with email
          </Text>
        </View>
        <View className="w-full gap-4 mb-7">
          <InputController
            placeHolder="Name"
            control={control}
            name="name"
            clearErrors={clearErrors}
            rules={AUTH_SCHEMA.NAME}
            isError={!!errors?.name}
            errorMessages={errors?.name?.message}
            rightIcon={
              isDirtyName ? (
                errors?.name ? (
                  <ErrorIcon />
                ) : (
                  <SuccessIcon />
                )
              ) : null
            }
            onSubmitEditing={() => passwordRef.current?.focus()}
          />
          <InputController
            placeHolder="Email/Mobile Number"
            control={control}
            name="email"
            clearErrors={clearErrors}
            rules={AUTH_SCHEMA.EMAIL}
            isError={!!errors?.email}
            errorMessages={errors?.email?.message}
            rightIcon={
              isDirtyEmail ? (
                errors?.email ? (
                  <ErrorIcon />
                ) : (
                  <SuccessIcon />
                )
              ) : null
            }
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
        <View className="w-full pr-4 flex-row items-center justify-between mb-8">
          <View className="flex-row">
            <Text className="text-sm font-medium" variant="normal">
              i have read the{" "}
            </Text>
            <Text
              className="text-sm !text-blue-50 font-medium"
              variant="normal"
            >
              Privace Policy
            </Text>
          </View>
          <Pressable
            onPress={() => setChecked(!checked)}
            className="w-6 h-6 border-2 border-gray-400 rounded justify-center items-center"
          >
            {checked && <SuccessIcon />}
          </Pressable>
        </View>
        <View className="w-full">
          <Button
            className={`mb-5 ${isDisableSubmit ? "opacity-50" : "opacity-100"}`}
            buttonVariant="primary"
            textVariant="primary"
            onPress={handleSubmit(handleSignUp)}
            disabled={isDisableSubmit}
            isLoading={isLoading}
          >
            get started
          </Button>
        </View>
      </View>
    </View>
  );
};

export default SignupForm;
