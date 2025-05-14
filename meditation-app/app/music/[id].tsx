import { Audio } from "expo-av";
import Slider from "@react-native-community/slider";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Pressable, View } from "react-native";
import { Text } from "@/components";
import { MusicList } from "@/interfaces";

export default function MusicScreen() {
  const { music } = useLocalSearchParams();
  const musicData: MusicList = music ? JSON.parse(music as string) : null;

  const sound = useRef<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(1);

  useEffect(() => {
    let isMounted = true;

    const loadSound = async () => {
      const { sound: loadedSound } = await Audio.Sound.createAsync(
        { uri: musicData.music },
        { shouldPlay: true }
      );

      sound.current = loadedSound;

      loadedSound.setOnPlaybackStatusUpdate((status) => {
        if (!isMounted) return;

        if (status.isLoaded) {
          setPosition(status.positionMillis);
          setDuration(status.durationMillis ?? 1);
          setIsPlaying(status.isPlaying);
        }
      });
    };

    loadSound();

    return () => {
      isMounted = false;
      sound.current?.unloadAsync();
    };
  }, []);

  const togglePlayPause = async () => {
    if (!sound.current) return;
    const status = await sound.current.getStatusAsync();
    if (status.isLoaded) {
      if (status.isPlaying) {
        await sound.current.pauseAsync();
        setIsPlaying(false);
      } else {
        await sound.current.playAsync();
        setIsPlaying(true);
      }
    }
  };

  const seekBy = async (millis: number) => {
    if (!sound.current) return;
    const status = await sound.current.getStatusAsync();
    if (status.isLoaded) {
      let newPosition = status.positionMillis + millis;
      newPosition = Math.max(
        0,
        Math.min(newPosition, status.durationMillis || 0)
      );
      await sound.current.setPositionAsync(newPosition);
    }
  };

  const formatTime = (millis: number) => {
    const totalSeconds = Math.floor(millis / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  return (
    <View className="flex-1 justify-center items-center bg-[#FAF9F6] px-6">
      <Text className="text-xl font-semibold mb-2">
        {musicData?.name || "Track Title"}
      </Text>
      <Text className="text-sm text-gray-500 mb-8">7 Days of Calm</Text>

      <View className="flex-row items-center justify-center mb-8">
        <Pressable onPress={() => seekBy(-15000)} className="mx-6">
          <Text variant="title">Back</Text>
        </Pressable>

        <Pressable onPress={togglePlayPause} className="mx-6">
          <Text variant="title">{isPlaying ? "Pause" : "Play"}</Text>
        </Pressable>

        <Pressable onPress={() => seekBy(15000)} className="mx-6">
          <Text variant="title">Next</Text>
        </Pressable>
      </View>

      <Slider
        style={{ width: "100%", height: 40 }}
        minimumValue={0}
        maximumValue={duration}
        value={position}
        minimumTrackTintColor="#333"
        maximumTrackTintColor="#aaa"
        onSlidingComplete={async (val) => {
          if (sound.current) {
            await sound.current.setPositionAsync(val);
          }
        }}
      />
      <View className="flex-row justify-between w-full mt-2">
        <Text className="text-xs text-gray-500">{formatTime(position)}</Text>
        <Text className="text-xs text-gray-500">{formatTime(duration)}</Text>
      </View>
    </View>
  );
}
