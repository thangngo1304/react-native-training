import { Pressable } from "react-native";
import { PlayIcon } from "../icons";
import { ButtonPlayVariant } from "@/constants";

type ButtonPlayProps = {
  color?: string;
  buttonVariant: ButtonPlayVariant;
  onPress?: () => void;
};

const ButtonPlayVariable = {
  primary: "bg-quaternary-color",
  secondary: "bg-quaternary-color",
  active: "bg-tertiary-color",
};

const ButtonPlay = ({
  onPress,
  buttonVariant,
  color,
  ...rest
}: ButtonPlayProps) => (
  <Pressable
    className={`${ButtonPlayVariable[buttonVariant]} w-10 h-10 rounded-full items-center justify-center`}
    onPress={onPress}
    {...rest}
  >
    <PlayIcon color={color} />
  </Pressable>
);

export default ButtonPlay;
