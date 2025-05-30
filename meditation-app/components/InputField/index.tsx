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
  onChangeText,
  onSubmitEditing,
}: InputFieldProps) => {
  const [isShowPassword, setIsShowPassword] = useState(!secureTextEntry);

  const handleShowPassword = () => {
    setIsShowPassword(!isShowPassword);
  };

  return (
    <View className="flex flex-col relative">
      <View className="w-full gap-0.5 bg-gray-150 rounded-2xl relative">
        <TextInput
          className="rounded-2xl px-5 py-6 focus:bg-gray-50 font-light text-md font-helveticaneue-light text-primary-color placeholder:text-secondary-color"
          ref={ref}
          onChangeText={onChangeText}
          onSubmitEditing={onSubmitEditing}
          value={value}
          placeholder={placeHolder}
          autoCorrect={autoCorrect}
          secureTextEntry={!isShowPassword}
          // onFocus={handleFocus}
          // onBlur={handleBlur}
        />
        {secureTextEntry ? (
          <TouchableOpacity
            className="absolute w-6 h-6 top-6 right-6"
            testID="button"
            onPress={handleShowPassword}
          >
            {isShowPassword ? <EyeIcon /> : <EyeOffIcon />}
          </TouchableOpacity>
        ) : (
          rightIcon && (
            <View className="absolute w-6 h-6 top-8 right-6">{rightIcon}</View>
          )
        )}
      </View>
      {isError && (
        <Text
          className="text-xs !text-red-500 absolute left-1 -bottom-4"
          variant="normal"
        >
          {errorMessages}
        </Text>
      )}
    </View>
  );
};

export default memo(InputField);
