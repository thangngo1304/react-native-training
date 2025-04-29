import { ButtonVariant, TextButtonVariant } from "@/constants";
import { PropsWithChildren } from "react";
import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  Text,
} from "react-native";

type ButtonProps = PropsWithChildren<PressableProps> & {
  buttonVariant: ButtonVariant;
  textVariant: TextButtonVariant;
  className?: string;
  isLoading?: boolean;
};

const ButtonStyles = {
  primary: "bg-tertiary-color ",
  secondary: "bg-gray-100 ",
}

const TextStyle = {
  primary: "text-gray-50 ",
  secondary: "text-primary-color"
}

const Button = ({
  buttonVariant,
  textVariant,
  className,
  isLoading,
  children,
  ...rest
}: ButtonProps) => {
  return (
    <Pressable
      className={`${ButtonStyles[buttonVariant]}${className} w-full rounded-4xl justify-center items-center p-6`}
      {...rest}
    >
      {!isLoading ? (
        <Text className={`${TextStyle[textVariant]} text-sm font-medium uppercase`}>
          {children}
        </Text>
      ) : (
        <ActivityIndicator />
      )}
    </Pressable>
  );
};

export default Button;
