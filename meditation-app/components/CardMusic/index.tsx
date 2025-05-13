import { Image, ImageSourcePropType, View } from "react-native";
import Text from "../Text";

type CardMusicProps = {
  title: string;
  image: ImageSourcePropType;
};

const CardMusic = ({ title, image }: CardMusicProps) => {
  return (
    <View className="flex-col">
      <View className="mb-2 rounded-xl">
        <Image className="rounded-xl" source={image} />
      </View>
      <Text className="text-lg mb-2" variant="title">
        {title}
      </Text>
      <Text className="font-medium text-xs" variant="normal">
        MEDITATION &#8226; 3-10 MIN
      </Text>
    </View>
  );
};

export default CardMusic;
