import { router, useLocalSearchParams } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  View,
} from "react-native";
import {
  BackLightIcon,
  EditCircleIcon,
  HeadPhoneIcon,
  HeartIcon,
  MusicItem,
  Text,
} from "@/components";
import { ROUTES } from "@/constants";
import { MusicList } from "@/interfaces";
import { useGetPlaylistDetails, useUpdatePlaylistImage } from "@/apis";
import { Audio } from "expo-av";
import { useEffect, useState } from "react";

export default function PlaylistScreen() {
  const { id } = useLocalSearchParams();

  const { playlistDetails } = useGetPlaylistDetails(id);

  const { updatePlaylistImageFromPicker, isPending } = useUpdatePlaylistImage();

  const [musicListWithDuration, setMusicListWithDuration] = useState<MusicList[]>([]);

  const { title, description, image, musicList } = playlistDetails || {};

  const handleUpdateImage = (id: string | string[]) => {
    updatePlaylistImageFromPicker(id);
  };

  const handleNavigateBack = () => {
    router.back();
  };

  const handleNavigateMusic = (id: string) => {
    const selectedMusic = musicList?.find((music) => music.id === id);
    if (selectedMusic) {
      router.push({
        pathname: ROUTES.MUSIC(id),
        params: {
          music: JSON.stringify(selectedMusic),
          musicList: JSON.stringify(musicList),
        },
      });
    }
  };

  const getMusicDuration = async (musicUrl: string): Promise<number> => {
    try {
      const { sound } = await Audio.Sound.createAsync(
        { uri: musicUrl },
        { shouldPlay: false }
      );

      const status = await sound.getStatusAsync();
      const duration = status.isLoaded ? status.durationMillis ?? 0 : 0;

      await sound.unloadAsync();

      return duration;
    } catch (error) {
      console.error("Failed to load sound", error);
      return 0;
    }
  };

  useEffect(() => {
    const fetchDurations = async () => {
      if (musicList?.length) {
        const updatedList = await Promise.all(
          musicList.map(async (item) => {
            const duration = await getMusicDuration(item.music);
            return {
              ...item,
              duration: duration,
            };
          })
        );
        setMusicListWithDuration(updatedList);
      }
    };

    fetchDurations();
  }, [musicList]);

  const renderItem = ({ item }: { item: MusicList }) => {
    return (
      <MusicItem
        id={item.id}
        title={item.name}
        music={item.music}
        onNavigation={handleNavigateMusic}
      />
    );
  };

  const keyExtractor = (item: MusicList) => item.id;

  return (
    <View className="w-full h-full bg-quaternary-color dark:bg-purple-50">
      <View className="w-full h-2/6 items-center justify-center relative rounded-b-xl rounded-l-xl">
        {isPending ? (
          <ActivityIndicator />
        ) : (
          <Image
            className="w-full h-full rounded-b-xl rounded-l-xl"
            source={{ uri: image }}
            resizeMode="cover"
          />
        )}
        <View className="w-full top-12 flex-row justify-between absolute px-5">
          <Pressable onPress={handleNavigateBack}>
            <BackLightIcon />
          </Pressable>
          <Pressable onPress={() => handleUpdateImage(id)}>
            <EditCircleIcon />
          </Pressable>
        </View>
      </View>
      <View className="px-5 pt-8 mb-10">
        <Text className="mb-4" variant="heading">
          {title}
        </Text>
        <Text className="mb-4 font-medium" variant="subTitle">
          COURSE
        </Text>
        <Text className="mb-8" variant="normal">
          {description}
        </Text>
        <View className="flex-row gap-12">
          <View className="flex-row items-center gap-5">
            <HeartIcon />
            <Text className="font-medium text-sm text-secondary-color">
              24.234 Favorits
            </Text>
          </View>
          <View className="flex-row items-center gap-5">
            <HeadPhoneIcon />
            <Text className="font-medium text-sm text-secondary-color">
              34.234 Lestening
            </Text>
          </View>
        </View>
      </View>
      <View className="px-5">
        <Text className="mb-5" variant="title">
          Pick a Music
        </Text>
        <FlatList
          data={musicList}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          scrollEnabled={true}
          className="h-96 overflow-hidden"
        />
      </View>
    </View>
  );
}
