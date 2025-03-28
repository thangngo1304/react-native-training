import {
  Dimensions,
  FlatList,
  Image,
  TouchableOpacity,
  View,
} from 'react-native';
import { memo } from 'react';
import { GestureResponderEvent } from '@shopify/react-native-performance';

// Components
import Text from '@/components/Text';

// Constants
import { categoryList } from '@/constants';

// Style
import { styles } from './styles';
import { ICategoryScreen } from '@/interfaces';

export type TtProductCategory = {
  onCategory: (category: string) => void;
};

const ProductCategory = ({ onCategory }: TtProductCategory) => {
  const screenWith = Dimensions.get('window').width;
  const calcWidth = screenWith / 4;

  const handleCategoryPress = (category: string) => {
    return (_event: GestureResponderEvent) => {
      onCategory(category);
    };
  };

  const renderItem = ({ item }: { item: ICategoryScreen }) => {
    return (
      <TouchableOpacity
        key={item.id}
        style={[styles.item, { width: calcWidth }]}
        onPress={handleCategoryPress(item.title)}>
        <Image source={item.image} resizeMode="cover" style={styles.image} />
        <View style={styles.overlay}>
          <Text variant="title" size="xs">
            {item.title}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  const keyExtractor = (item: ICategoryScreen, index: number) =>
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
