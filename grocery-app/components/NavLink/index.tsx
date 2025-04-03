import { TouchableOpacity, View } from "react-native";
import React from "react";
import Text from "../Text";
import { styles } from "./styles";

interface NavLinkProps {
  text: string;
  link: string;
  onPress: () => void;
}

const NavLink = ({ onPress, text, link }: NavLinkProps) => (
  <View style={styles.text}>
    <Text size="md">{text}</Text>
    <TouchableOpacity onPress={onPress}>
      <Text variant="heading" size="md">
        {link}
      </Text>
    </TouchableOpacity>
  </View>
);

export default NavLink;
