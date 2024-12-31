import Text from '@/components/Text';
import { categoryList } from '@/constants';
import { memo } from 'react';
import {
  Dimensions,
  FlatList,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

export const ProductCategory = memo(() => {
  const screenWith = Dimensions.get('window').width;
  const calcWidth = screenWith / 4;

  return (
    <FlatList
      data={categoryList}
      numColumns={4}
      renderItem={({ item }) => (
        <TouchableOpacity
          key={item.id}
          style={[style.item, { width: calcWidth }]}>
          <ImageBackground
            source={item.image}
            resizeMode="cover"
            style={style.image}>
            <Text>{item.title}</Text>
          </ImageBackground>
        </TouchableOpacity>
      )}
    />
  );
});

const style = StyleSheet.create({
  item: {
    height: 94,
    padding: 1,
  },
  image: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
