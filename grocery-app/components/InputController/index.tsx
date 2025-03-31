import { TextInput, View } from "react-native";
import {
  Control,
  FieldValues,
  Path,
  RegisterOptions,
  useController,
  UseFormClearErrors,
} from "react-hook-form";
import React, { LegacyRef, ReactNode, useCallback } from "react";
import InputField from "../InputField";
import { InputVariant } from "@/interfaces";

interface InputControllerProps<T extends FieldValues, K extends Path<T>> {
  name: K;
  placeHolder: string;
  control: Control<T>;
  ref?: LegacyRef<TextInput>;
  rules?: RegisterOptions<T, K>;
  variant?: InputVariant;
  errorMessages?: string;
  rightIcon?: ReactNode;
  leftIcon?: ReactNode;
  autoCorrect?: boolean;
  secureTextEntry?: boolean;
  isError?: boolean;
  onInputChange?: (value: string) => void;
  clearErrors: UseFormClearErrors<T>;
  onPress?: () => void;
  onBlur?: () => void;
  onFocus?: () => void;
  onSubmitEditing?: () => void;
}

const InputController = <T extends FieldValues, K extends Path<T>>({
  name,
  control,
  rules,
  ref,
  placeHolder,
  variant = "default",
  autoCorrect,
  rightIcon,
  leftIcon,
  secureTextEntry,
  errorMessages,
  isError = false,
  onPress,
  onBlur,
  onFocus,
  onInputChange,
  clearErrors,
  onSubmitEditing,
}: InputControllerProps<T, K>) => {
  const {
    field: { value, onChange },
  } = useController({ name, control, rules });

  const handleInputChange = useCallback(
    (text: string) => {
      onChange(onInputChange?.(text) ?? text);
      clearErrors(name);
    },
    [onChange, onInputChange, clearErrors, name],
  );

  return (
    <View>
      <InputField
        value={value}
        ref={ref}
        onChangeText={handleInputChange}
        placeHolder={placeHolder}
        variant={variant}
        autoCorrect={autoCorrect}
        rightIcon={rightIcon}
        leftIcon={leftIcon}
        secureTextEntry={secureTextEntry}
        errorMessages={errorMessages}
        isError={isError}
        onPress={onPress}
        onBlur={onBlur}
        onFocus={onFocus}
        onSubmitEditing={onSubmitEditing}
      />
    </View>
  );
};

export default InputController;
