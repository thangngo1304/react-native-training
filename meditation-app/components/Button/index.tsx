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
  primary: "bg-tertiary-color ",
  secondary: "bg-gray-100 ",
  tertiary: "bg-quaternary-color border border-gray-100 ",
  quaternary: "bg-blue-50 "
}

const TextStyle = {
  primary: "text-gray-50 ",
  secondary: "text-primary-color",
}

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
      className={`${ButtonStyles[buttonVariant]}${className} w-full rounded-4xl justify-center items-center p-6 relative`}
      {...rest}
    >
      {leftIcon && <View className="absolute w-8 h-8 top-5 left-8">{leftIcon}</View>}
      {!isLoading ? (
        <Text className={`${TextStyle[textVariant]} text-sm font-medium uppercase`}>
          {children}
        </Text>
      ) : (
        <ActivityIndicator className="text-quaternary-color" />
      )}
    </Pressable>
  );
};

export default Button;
