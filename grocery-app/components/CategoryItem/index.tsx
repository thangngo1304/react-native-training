import React from "react";
import { Image, ImageSourcePropType, View } from "react-native";
import Text from "../Text";
import { styles } from "./styles";

export type CategoryItemProps = {
  image: ImageSourcePropType,
  title: string,
}

const CategoryItem = ({ image, title, }: CategoryItemProps) => {


  return (
    <View>
      <Image source={image} resizeMode="cover" style={styles.image} />
      <View style={styles.overlay}>
        <Text variant="title" size="xs">
          {title}
        </Text>
      </View>
    </View>
  )
};

export default CategoryItem;
