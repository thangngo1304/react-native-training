import {
  Dimensions,
  FlatList,
  Image,
  TouchableOpacity,
  View,
} from "react-native";
import React, { memo } from "react";
import { GestureResponderEvent } from "@shopify/react-native-performance";

// Components
import Text from "@/components/Text";

// Constants
import { categoryList } from "@/constants";

// Style
import { styles } from "./styles";
import { ICategoryScreen } from "@/interfaces";

export type TtProductCategory = {
  onCategory: (id: number) => void;
};

const ProductCategory = ({ onCategory }: TtProductCategory) => {
  const screenWith = Dimensions.get("window").width;
  const calcWidth = screenWith / 4;

  const handleCategoryPress = (id: number) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    return (_event: GestureResponderEvent) => {
      onCategory(id);
    };
  };

  const renderItem = ({ item }: { item: ICategoryScreen }) => {
    return (
      <TouchableOpacity
        key={item.id}
        style={[styles.item, { width: calcWidth }]}
        onPress={handleCategoryPress(item.id)}
      >
        <Image source={item.image} resizeMode="cover" style={styles.image} />
        <View style={styles.overlay}>
          <Text variant="title" size="xs">
            {item.title}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  const keyExtractor = (item: ICategoryScreen) =>
    item.id.toString();

  return (
    <FlatList
      data={categoryList}
      keyExtractor={keyExtractor}
      numColumns={4}
      removeClippedSubviews={true}
      renderItem={renderItem}
    />
  );
};

export default memo(ProductCategory);
