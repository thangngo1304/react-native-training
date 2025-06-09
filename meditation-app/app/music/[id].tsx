import Slider from '@react-native-community/slider';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  TouchableOpacity,
  View,
} from 'react-native';
import { useColorScheme } from 'react-native';

// Components
import {
  BackLightIcon,
  BackMusicIcon,
  DownloadCircleIcon,
  FastForwardIcon,
  HeartCircleIcon,
  MusicItem,
  NextSongIcon,
  PauseCircleIcon,
  PlayCircleIcon,
  Text,
} from '@/components';

// Hooks
import { useAudioPlayer } from '@/hooks';

// Interfaces
import { MusicList } from '@/interfaces';

// Themes
import { useTheme } from '@/theme';

// Utils
import { formatTime } from '@/utils';

// Constants
import { IMAGES } from '@/constants';

export default function MusicScreen() {
  const { theme } = useTheme();
  const { music, musicList } = useLocalSearchParams();
  const colorScheme = useColorScheme();

  const minimumTrackColor = colorScheme === 'dark' ? '#d1d5db' : '#3F414E';
  const maximumTrackColor = '#A0A3B1';

  const initialMusic: MusicList = music ? JSON.parse(music as string) : null;

  const musicListData: MusicList[] = musicList
    ? JSON.parse(musicList as string)
    : [];

  const [currentIndex, setCurrentIndex] = useState(
    musicListData.findIndex((item) => item.id === initialMusic.id),
  );

  const currentMusic = musicListData[currentIndex];

  const playNextSong = () =>
    setCurrentIndex((prev) => (prev + 1) % musicListData.length);
  const playBackSong = () =>
    setCurrentIndex((prev) =>
      prev === 0 ? musicListData.length - 1 : prev - 1,
    );

  const { position, duration, isPlaying, toggle, seekBy, seekTo } =
    useAudioPlayer(currentMusic.music, playNextSong);

  const handleNavigateBack = () => {
    router.back();
  };

  const renderItem = ({ item, index }: { item: MusicList; index: number }) => {
    return (
      <MusicItem
        id={item.id}
        title={item.name}
        duration={item.duration}
        isActive={currentIndex === index}
        onNavigation={() => setCurrentIndex(index)}
      />
    );
  };

  const keyExtractor = (item: MusicList) => item.id;

  return (
    <View className="h-full bg-gray-300 dark:bg-purple-50 relative">
      {theme === 'dark' ? (
        <Image
          className="absolute w-full h-full"
          source={IMAGES.backgroundMusicDark}
          resizeMode="cover"
        />
      ) : (
        <Image
          className="absolute w-full h-full"
          source={IMAGES.backgroundMusic}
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
      <View className="justify-end items-center px-6 pt-60 mb-6">
        <Text className="text-5xl mb-2 text-center" variant="heading">
          {currentMusic?.name || 'Track Title'}
        </Text>
        <Text className="text-sm text-gray-500 mb-8">7 Days of Calm</Text>

        <View className="flex-row items-center justify-center mb-8 gap-5">
          <TouchableOpacity className={`rotate-180 ${currentIndex === 0 ? 'opacity-50' : ''}`} onPress={playBackSong}>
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

          <TouchableOpacity className={` ${currentIndex === musicListData.length - 1 ? 'opacity-50' : ''}`} onPress={playNextSong}>
            <NextSongIcon />
          </TouchableOpacity>
        </View>

        <Slider
          style={{ width: '100%', height: 40 }}
          minimumValue={0}
          maximumValue={duration}
          value={position}
          minimumTrackTintColor={minimumTrackColor}
          maximumTrackTintColor={maximumTrackColor}
          onSlidingComplete={(val) => seekTo(val)}
        />
        <View className="flex-row justify-between w-full mt-2 mb-6">
          <Text className="font-medium text-md text-primary-color dark:text-quaternary-color">
            {formatTime(position)}
          </Text>
          <Text className="font-medium text-md text-primary-color dark:text-quaternary-color">
            {formatTime(duration)}
          </Text>
        </View>
      </View>
      <FlatList
        data={musicListData}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        scrollEnabled={true}
        className="h-40 overflow-hidden px-6"
        initialNumToRender={5}
        maxToRenderPerBatch={7}
        windowSize={10}
        removeClippedSubviews={true}
      />
    </View>
  );
}
