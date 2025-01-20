import {
  Dimensions,
  FlatList,
  ImageBackground,
  TouchableOpacity,
  View,
} from 'react-native';
import { memo } from 'react';

// Components
import Text from '@/components/Text';

// Constants
import { categoryList } from '@/constants';

// Style
import { styles } from './styles';

type TtProductCategory = {
  onCategory: (category: string) => void;
};

export const ProductCategory = memo(({ onCategory }: TtProductCategory) => {
  const screenWith = Dimensions.get('window').width;
  const calcWidth = screenWith / 4;

  const handleCategoryPress = (category: string) => {
    onCategory(category);
  };

  return (
    <FlatList
      data={categoryList}
      numColumns={4}
      nestedScrollEnabled={true}
      renderItem={({ item }) => (
        <TouchableOpacity
          key={item.id}
          style={[styles.item, { width: calcWidth }]}
          onPress={() => handleCategoryPress(item.title)}>
          <ImageBackground
            source={item.image}
            resizeMode="cover"
            style={styles.image}>
            <Text variant="title" size="xs">
              {item.title}
            </Text>
          </ImageBackground>
        </TouchableOpacity>
      )}
    />
  );
});
