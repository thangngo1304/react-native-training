import { GestureResponderEvent, TouchableOpacity, View } from "react-native";
import Text from "../Text";
import { PlayActiveIcon, PlayLightIcon } from "../icons";
import { formatTime } from "@/utils";

type MusicItemProps = {
  id: string;
  title: string;
  duration: number;
  isActive?: boolean;
  onNavigation: (id: string, event: GestureResponderEvent) => void;
};

const MusicItem = ({ id, title, duration, isActive, onNavigation }: MusicItemProps) => {

  const handlePress = (event: GestureResponderEvent) => {
    onNavigation(id, event);
  };

  return (
    <TouchableOpacity
      className="flex-row gap-5 mb-5 border-t-gray-350 border-t pt-5"
      onPress={handlePress}
    >
      {isActive ? <PlayActiveIcon /> : <PlayLightIcon />}
      <View>
        <Text className="text-md font-medium text-primary-color dark:text-gray-250 mb-1">
          {title}
        </Text>
        <Text className="text-xs font-medium text-secondary-color">
          {duration ? formatTime(duration) : "Loading..."}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default MusicItem;
