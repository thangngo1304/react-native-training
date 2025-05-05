import { TextInput, TouchableOpacity, View } from "react-native";
import React, { LegacyRef, memo, ReactNode, useState } from "react";

// Components
import Text from "../Text";

// Interfaces
import { EyeIcon, EyeOffIcon } from "../icons";

export type InputFieldProps = {
  placeHolder: string;
  ref?: LegacyRef<TextInput>;
  value?: string;
  errorMessages?: string;
  rightIcon?: ReactNode;
  autoCorrect?: boolean;
  secureTextEntry?: boolean;
  isError?: boolean;
  onChangeText?: (value: string) => void;
  onPress?: () => void;
  onBlur?: () => void;
  onFocus?: () => void;
  onSubmitEditing?: () => void;
};

const InputField = ({
  placeHolder,
  ref,
  value,
  autoCorrect,
  rightIcon,
  secureTextEntry = false,
  errorMessages,
  isError = false,
  onPress,
  onChangeText,
  onBlur,
  onFocus,
  onSubmitEditing,
}: InputFieldProps) => {
  const [isShowPassword, setIsShowPassword] = useState(!secureTextEntry);

  const handleFocus = () => {
    onFocus && onFocus();
  };

  const handleBlur = () => {
    onBlur && onBlur();
  };

  const handleShowPassword = () => {
    setIsShowPassword(!isShowPassword);
  };

  return (
    <View className="flex flex-col gap-0.5 bg-gray-150 rounded-2xl focus:bg-gray-50">
      <View className="relative">
        <TextInput
          className="p-5"
          ref={ref}
          onChangeText={onChangeText}
          onSubmitEditing={onSubmitEditing}
          value={value}
          placeholder={placeHolder}
          placeholderTextColor="#3F414E"
          autoCorrect={autoCorrect}
          secureTextEntry={!isShowPassword}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
        {secureTextEntry ? (
          <TouchableOpacity
            className="absolute w-6 h-6 top-4 right-4"
            testID="button"
            onPress={handleShowPassword}
          >
            {isShowPassword ? <EyeIcon /> : <EyeOffIcon />}
          </TouchableOpacity>
        ) : (
          rightIcon && (
            <TouchableOpacity className="absolute w-6 h-6 top-4 right-4" onPress={onPress}>
              {rightIcon}
            </TouchableOpacity>
          )
        )}
      </View>
      {isError && (
        <Text className="text-red-600 text-xs" variant="normal">
          {errorMessages}
        </Text>
      )}
    </View>
  );
};

export default memo(InputField);
