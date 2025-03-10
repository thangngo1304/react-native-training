import {
  Dimensions,
  FlatList,
  Image,
  TouchableOpacity,
  View,
} from 'react-native';
import { memo, useCallback } from 'react';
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

export const ProductCategory = memo(({ onCategory }: TtProductCategory) => {
  const screenWith = Dimensions.get('window').width;
  const calcWidth = screenWith / 4;

  const handleCategoryPress = useCallback(
    (category: string) => {
      return (event: GestureResponderEvent) => {
        onCategory(category);
      };
    },
    [onCategory],
  );

  const renderItem = useCallback(
    ({ item }: { item: ICategoryScreen }) => {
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
    },
    [calcWidth, handleCategoryPress],
  );

  const keyExtractor = useCallback(
    (item: ICategoryScreen, index: number) => item.id.toString(),
    [],
  );

  return (
    <FlatList
      data={categoryList}
      keyExtractor={keyExtractor}
      numColumns={4}
      nestedScrollEnabled={true}
      onEndReachedThreshold={0.8}
      updateCellsBatchingPeriod={100}
      removeClippedSubviews={true}
      renderItem={renderItem}
    />
  );
});
