import { Audio, InterruptionModeAndroid } from "expo-av";
import Slider from "@react-native-community/slider";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Image, Pressable, TouchableOpacity, View } from "react-native";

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
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';


export default function MusicScreen() {
  const { theme } = useTheme();
  const { music, musicList } = useLocalSearchParams();

  const initialMusic: MusicList = music ? JSON.parse(music as string) : null;
  const [currentMusic, setCurrentMusic] = useState<MusicList>(initialMusic);

  const musicListData: MusicList[] = musicList ? JSON.parse(musicList as string) : [];

  const sound = useRef<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(1);



  const playNextSong = async () => {
    const currentIndex = musicListData.findIndex((item) => item.id === currentMusic.id);
    const nextIndex = currentIndex + 1;

    const targetMusic =
      nextIndex >= musicListData.length ? musicListData[0] : musicListData[nextIndex];

    if (!targetMusic) return;

    setCurrentMusic(targetMusic);

    await sound.current?.unloadAsync();
  };

  const playBackSong = async () => {
    const currentIndex = musicListData.findIndex((item) => item.id === currentMusic.id);
    const prevIndex = currentIndex - 1;

    const targetMusic =
      prevIndex < 0 ? musicListData[musicListData.length - 1] : musicListData[prevIndex];

    if (!targetMusic) return;

    setCurrentMusic(targetMusic);

    await sound.current?.unloadAsync();
  };

  const loadSound = async (musicUrl: string) => {
    await Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      staysActiveInBackground: true,
      interruptionModeAndroid: InterruptionModeAndroid.DoNotMix,
      shouldDuckAndroid: true,
      playThroughEarpieceAndroid: false,
    });

    const { sound: loadedSound } = await Audio.Sound.createAsync(
      { uri: musicUrl },
      { shouldPlay: true }
    );

    sound.current = loadedSound;

    loadedSound.setOnPlaybackStatusUpdate(async (status) => {
      if (status.isLoaded) {
        setPosition(status.positionMillis);
        setDuration(status.durationMillis ?? 1);
        setIsPlaying(status.isPlaying);

        if (status.didJustFinish && !status.isLooping) {
          await playNextSong();
        }
      }
    });
  };

  const togglePlayPause = async () => {
    if (!sound.current) return;
    const status = await sound.current.getStatusAsync();

    if (status.isLoaded) {
      if (status.isPlaying) {
        await sound.current.pauseAsync();
        setIsPlaying(false);
        await deactivateKeepAwake();
      } else {
        await sound.current.playAsync();
        setIsPlaying(true);
        await activateKeepAwakeAsync();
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

  const handleNavigateBack = () => {
    router.back();
  };

  useEffect(() => {
    loadSound(currentMusic.music);

    return () => {
      sound.current?.unloadAsync();
    };
  }, [currentMusic]);

  useEffect(() => {
    const handleKeepAwake = async () => {
      if (isPlaying) {
        await activateKeepAwakeAsync();
      } else {
        await deactivateKeepAwake();
      }
    };

    handleKeepAwake();

    return () => {
      deactivateKeepAwake();
    };
  }, [isPlaying]);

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

          <TouchableOpacity onPress={() => seekBy(-15000)} className="">
            <BackMusicIcon />
          </TouchableOpacity>

          <TouchableOpacity onPress={togglePlayPause} className="">
            {isPlaying ? <PauseCircleIcon /> : <PlayCircleIcon />}
          </TouchableOpacity>

          <TouchableOpacity onPress={() => seekBy(15000)} className="">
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
          minimumTrackTintColor="#333"
          maximumTrackTintColor="#aaa"
          onSlidingComplete={async (val) => {
            if (sound.current) {
              await sound.current.setPositionAsync(val);
            }
          }}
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
