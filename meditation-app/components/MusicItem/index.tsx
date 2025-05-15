import { GestureResponderEvent, Pressable, View } from "react-native";
import Text from "../Text";
import { PlayLightIcon } from "../icons";

type MusicItemProps = {
  id: string;
  title: string;
  onNavigation: (id: string, event: GestureResponderEvent) => void;
};

const MusicItem = ({ id, title, onNavigation }: MusicItemProps) => {
  const handlePress = (event: GestureResponderEvent) => {
    onNavigation(id, event);
  };

  return (
    <Pressable className="flex-row gap-5 mb-5" onPress={handlePress}>
      <PlayLightIcon />
      <View>
        <Text className="text-md font-medium text-primary-color dark:text-gray-250 mb-1">
          {title}
        </Text>
        <Text className="text-xs font-medium text-secondary-color">2 MIN</Text>
      </View>
    </Pressable>
  );
};

export default MusicItem;
