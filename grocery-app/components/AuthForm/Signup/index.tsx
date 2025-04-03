import React, { useMemo } from "react";
import { Pressable, View } from "react-native";
import { useForm } from "react-hook-form";

// Component
import Text from "@/components/Text";

import { ArrowIcon } from "@/components/icons";

// Interface
import { ISignupParam } from "@/interfaces";

// Constants
import { AUTH_SCHEMA, REQUIRED_FIELDS_REGISTER } from "@/constants";

// Utils
import { isEnableSubmitButton } from "@/utils";

// Style
import { styles } from "./styles";
import InputController from '../../InputController/index';
import Button from "@/components/Button";
import NavLink from "@/components/NavLink";
import { router } from "expo-router";

interface SignupFormProps {
  isLoading?: boolean;
  onSubmit: (param: ISignupParam) => void;
}

const SignupForm = ({ isLoading, onSubmit }: SignupFormProps) => {

  const {
    control,
    formState: { dirtyFields, errors },
    handleSubmit,
    clearErrors,
  } = useForm<ISignupParam>({
    mode: "onBlur",
    reValidateMode: "onBlur",
    defaultValues: {
      email: "",
      password: "",
      firstName: "",
      lastName: "",
      confirmPassword: "",
    },
  });

  const handleSignUp = (data: ISignupParam) => onSubmit(data);

  // const handleNavigateBack = () => {
  //   navigate(SCREENS.LOGIN);
  // };

  const dirtyItems = Object.keys(dirtyFields);

  const enableSubmit: boolean = useMemo(
    () => isEnableSubmitButton(REQUIRED_FIELDS_REGISTER, dirtyItems, errors),
    [dirtyItems, errors],
  );
  const isDisableSubmit = !enableSubmit;

  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => router.back()}
        testID="back-icon"
        style={styles.buttonIcon}
      >
        <ArrowIcon />
      </Pressable>
      <View style={styles.headerText}>
        <Text variant="title" size="xl">
          Welcome to tradly
        </Text>
        <Text size="sm">Signup to your account</Text>
      </View>
      <View style={styles.formInput}>
        <InputController
          placeHolder="Last name"
          control={control}
          clearErrors={clearErrors}
          name="firstName"
          rules={AUTH_SCHEMA.NAME}
          isError={!!errors.firstName}
          errorMessages={errors?.firstName?.message}
        />
        <InputController
          placeHolder="Last name"
          control={control}
          name="lastName"
          clearErrors={clearErrors}
          rules={AUTH_SCHEMA.NAME}
          isError={!!errors.lastName}
          errorMessages={errors?.lastName?.message}
        />
        <InputController
          placeHolder="Email/Mobile Number"
          control={control}
          name="email"
          clearErrors={clearErrors}
          rules={AUTH_SCHEMA.EMAIL}
          isError={!!errors?.email}
          errorMessages={errors?.email?.message}
        />
        <InputController
          placeHolder="Password"
          control={control}
          name="password"
          clearErrors={clearErrors}
          rules={AUTH_SCHEMA.PASSWORD}
          isError={!!errors.password}
          errorMessages={errors.password?.message}
          secureTextEntry
          autoCorrect={false}
        />
        <InputController
          placeHolder="Confirm password"
          control={control}
          name="confirmPassword"
          clearErrors={clearErrors}
          rules={AUTH_SCHEMA.CONFIRM_PASSWORD}
          isError={!!errors.confirmPassword}
          errorMessages={errors.confirmPassword?.message}
          secureTextEntry
          autoCorrect={false}
        />
      </View>
      <View style={styles.button}>
        <Button
          onPress={handleSubmit(handleSignUp)}
          variant="primary"
          disabled={isDisableSubmit}
          isLoading={isLoading}
        >
          Create
        </Button>
      </View>

      <NavLink
        text="Have an account?"
        link="Sign in"
        onPress={() => router.back()}
      />
    </View>
  );
};

export default SignupForm;
