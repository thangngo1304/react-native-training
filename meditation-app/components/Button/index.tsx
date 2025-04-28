import { ButtonSize, ButtonVariant } from "@/constants";
import { PropsWithChildren } from "react";
import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  Text,
} from "react-native";

type ButtonProps = PropsWithChildren<PressableProps> & {
  variant: ButtonVariant;
  sizes?: ButtonSize;
  isLoading?: boolean;
};

const ButtonStyles = {
  default: "rounded",
  primary: "bg-blue-500 text-white",
  secondary: "bg-white-500 text-black",
}

const buttonSize = {

}

const Button = ({
  variant,
  sizes = "base",
  isLoading,
  children,
  ...rest
}: ButtonProps) => {
  return (
    <Pressable
      className={`${ButtonStyles.default}${ButtonStyles[variant]}`}
      {...rest}
    >
      {!isLoading ? (
        <Text className="">
          {children}
        </Text>
      ) : (
        <ActivityIndicator />
      )}
    </Pressable>
  );
};

export default Button;
