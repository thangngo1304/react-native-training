import { useEffect, useState } from "react";
import { Audio } from "expo-av";
import { GestureResponderEvent, Pressable, View } from "react-native";
import Text from "../Text";
import { PlayLightIcon } from "../icons";

type MusicItemProps = {
  id: string;
  title: string;
  music: string;
  onNavigation: (id: string, event: GestureResponderEvent) => void;
};

const MusicItem = ({ id, title, music, onNavigation }: MusicItemProps) => {
  const [duration, setDuration] = useState<number>(0);

  useEffect(() => {
    const loadDuration = async () => {
      try {
        const { sound } = await Audio.Sound.createAsync(
          { uri: music },
          { shouldPlay: false }
        );
        const status = await sound.getStatusAsync();
        if (status.isLoaded) {
          setDuration(status.durationMillis ?? 0);
        }
        await sound.unloadAsync();
      } catch (error) {
        console.error("Failed to load music duration:", error);
      }
    };

    loadDuration();
  }, [music]);

  const handlePress = (event: GestureResponderEvent) => {
    onNavigation(id, event);
  };

  const formatTime = (millis: number) => {
    const totalSeconds = Math.floor(millis / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  return (
    <Pressable
      className="flex-row gap-5 mb-5 border-t-gray-350 border-t pt-5"
      onPress={handlePress}
    >
      <PlayLightIcon />
      <View>
        <Text className="text-md font-medium text-primary-color dark:text-gray-250 mb-1">
          {title}
        </Text>
        <Text className="text-xs font-medium text-secondary-color">
          {duration ? formatTime(duration) : "Loading..."}
        </Text>
      </View>
    </Pressable>
  );
};

export default MusicItem;
