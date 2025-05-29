import { ButtonVariant, TextButtonVariant } from "@/constants";
import { PropsWithChildren, ReactNode } from "react";
import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  Text,
  View,
} from "react-native";

type ButtonProps = PropsWithChildren<PressableProps> & {
  buttonVariant: ButtonVariant;
  textVariant: TextButtonVariant;
  leftIcon?: ReactNode;
  className?: string;
  isLoading?: boolean;
};

const ButtonStyles = {
  primary: "w-full bg-tertiary-color p-6 ",
  secondary: "w-full bg-gray-100 p-6 ",
  tertiary: "w-full bg-quaternary-color border border-gray-100 p-6 ",
  quaternary: "w-full bg-blue-50 p-6 ",
  quinary: "bg-gray-100 p-3 ",
  senary: "bg-primary-color p-3 ",
};

const TextStyle = {
  primary: "text-gray-50 ",
  secondary: "text-primary-color",
};

const Button = ({
  buttonVariant,
  textVariant,
  className,
  isLoading,
  leftIcon,
  children,
  ...rest
}: ButtonProps) => {
  return (
    <Pressable
      className={`${
        ButtonStyles[buttonVariant]
      }${className} rounded-4xl justify-center items-center relative ${
        isLoading ? "opacity-50" : ""
      }`}
      {...rest}
    >
      {leftIcon && (
        <View className="absolute w-8 h-8 top-5 left-8">{leftIcon}</View>
      )}
      {!isLoading ? (
        <Text
          className={`${TextStyle[textVariant]} text-sm font-medium uppercase`}
        >
          {children}
        </Text>
      ) : (
        <ActivityIndicator className="text-primary-color" />
      )}
    </Pressable>
  );
};

export default Button;
