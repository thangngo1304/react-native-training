import React from "react";
import { View } from "react-native";
import Text from "../Text";
import { styles } from "./styles";

type AvatarProps = {
  title: string;
  color: string;
};

const Avatar = ({ title, color }: AvatarProps) => {
  const firstLetter = title.charAt(0).toUpperCase();

  return (
    <View style={styles.wrapper}>
      <View style={styles.avatar}>
        <Text variant="heading" size="xl">
          {firstLetter}
        </Text>
      </View>
      <Text variant="title" color={color}>
        {title}
      </Text>
    </View>
  );
};

export default Avatar;
