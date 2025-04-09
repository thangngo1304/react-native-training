import React, { memo } from "react";
import { Dimensions, TouchableOpacity, View } from "react-native";


// Constants
import { categoryList } from "@/constants";

import CategoryItem from "@/components/CategoryItem";
import { styles } from "./styles";

export type TtProductCategory = {
  onCategory: (id: number) => void;
};

const ProductCategory = ({ onCategory }: TtProductCategory) => {
  const screenWith = Dimensions.get("window").width;
  const calcWidth = screenWith / 4;
  const handleCategoryPress = (id: number) => {
    onCategory(id);
  };

  return (
    <View style={styles.category} >
      {
        categoryList.map(item => (
          <TouchableOpacity
            key={item.id}
            style={[styles.item, { width: calcWidth }]}
            onPress={() => handleCategoryPress(item.id)}
          >
            <CategoryItem image={item.image} title={item.title} />
          </TouchableOpacity>
        ))
      }
    </View>
  );
};

export default memo(ProductCategory);
