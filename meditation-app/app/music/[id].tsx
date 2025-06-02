import Slider from "@react-native-community/slider";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Image, Pressable, TouchableOpacity, View } from "react-native";
import { useColorScheme } from "react-native";

// Components
import {
  BackLightIcon,
  BackMusicIcon,
  DownloadCircleIcon,
  FastForwardIcon,
  HeartCircleIcon,
  NextSongIcon,
  PauseCircleIcon,
  PlayCircleIcon,
  Text,
} from "@/components";

// Interfaces
import { MusicList } from "@/interfaces";
import { useTheme } from "@/theme";
import { formatTime } from "@/utils";
import { useAudioPlayer } from "../hooks";

export default function MusicScreen() {
  const { theme } = useTheme();
  const { music, musicList } = useLocalSearchParams();
  const colorScheme = useColorScheme();

  const minimumTrackColor = colorScheme === "dark" ? "#d1d5db" : "#1f2937";
  const maximumTrackColor = "#6b7280";

  const initialMusic: MusicList = music ? JSON.parse(music as string) : null;

  const musicListData: MusicList[] = musicList
    ? JSON.parse(musicList as string)
    : [];

  const [currentIndex, setCurrentIndex] = useState(
    musicListData.findIndex((item) => item.id === initialMusic.id)
  );

  const currentMusic = musicListData[currentIndex];


  const playNextSong = () =>
    setCurrentIndex((prev) => (prev + 1) % musicListData.length);
  const playBackSong = () =>
    setCurrentIndex((prev) =>
      prev === 0 ? musicListData.length - 1 : prev - 1
    );

  const {
    position,
    duration,
    isPlaying,
    toggle,
    seekBy,
    seekTo,
  } = useAudioPlayer(currentMusic.music, playNextSong);

  const handleNavigateBack = () => {
    router.back();
  };
  return (
    <View className="bg-gray-300 dark:bg-purple-50 relative">
      {theme === "dark" ? (
        <Image
          className="absolute w-full h-full"
          source={require("../../assets/images/background-music-dark.png")}
          resizeMode="cover"
        />
      ) : (
        <Image
          className="absolute w-full h-full"
          source={require("../../assets/images/background-music.png")}
          resizeMode="cover"
        />
      )}
      <View className="absolute w-full top-20 flex-row justify-between z-10 px-5">
        <Pressable onPress={handleNavigateBack}>
          <BackLightIcon />
        </Pressable>
        <View className="flex-row gap-4">
          <HeartCircleIcon />
          <DownloadCircleIcon />
        </View>
      </View>
      <View className="w-full h-full justify-center items-center px-6 pt-5">
        <Text className="text-5xl mb-2" variant="heading">
          {currentMusic?.name || "Track Title"}
        </Text>
        <Text className="text-sm text-gray-500 mb-8">7 Days of Calm</Text>

        <View className="flex-row items-center justify-center mb-8 gap-5">
          <TouchableOpacity className="rotate-180" onPress={playBackSong}>
            <NextSongIcon />
          </TouchableOpacity>

          <TouchableOpacity onPress={seekBy(-15000)} className="">
            <BackMusicIcon />
          </TouchableOpacity>

          <TouchableOpacity onPress={toggle} className="">
            {isPlaying ? <PauseCircleIcon /> : <PlayCircleIcon />}
          </TouchableOpacity>

          <TouchableOpacity onPress={seekBy(15000)} className="">
            <FastForwardIcon />
          </TouchableOpacity>

          <TouchableOpacity onPress={playNextSong}>
            <NextSongIcon />
          </TouchableOpacity>
        </View>

        <Slider
          style={{ width: "100%", height: 40 }}
          minimumValue={0}
          maximumValue={duration}
          value={position}
          minimumTrackTintColor={minimumTrackColor}
          maximumTrackTintColor={maximumTrackColor}
          onSlidingComplete={(val) => seekTo(val)}
        />
        <View className="flex-row justify-between w-full mt-2">
          <Text className="font-medium text-md text-primary-color">
            {formatTime(position)}
          </Text>
          <Text className="font-medium text-md text-primary-color">
            {formatTime(duration)}
          </Text>
        </View>
      </View>
    </View>
  );
}
