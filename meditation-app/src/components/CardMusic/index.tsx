import {
  GestureResponderEvent,
  Image,
  TouchableOpacity,
  View,
} from 'react-native';
import Text from '../Text';

type CardMusicProps = {
  id: string;
  title: string;
  image: string;
  onNavigation: (id: string, event: GestureResponderEvent) => void;
};

const CardMusic = ({ id, title, image, onNavigation }: CardMusicProps) => {
  const handlePress = (event: GestureResponderEvent) => {
    onNavigation(id, event);
  };

  return (
    <TouchableOpacity onPress={handlePress}>
      <View className="w-40 h-28 mb-2 rounded-xl">
        <Image
          className="w-full h-full rounded-xl"
          source={{ uri: image }}
          resizeMode="cover"
        />
      </View>
      <Text className="text-lg mb-2" variant="title">
        {title}
      </Text>
      <Text className="font-medium text-xs" variant="normal">
        MEDITATION &#8226; 3-10 MIN
      </Text>
    </TouchableOpacity>
  );
};

export default CardMusic;
