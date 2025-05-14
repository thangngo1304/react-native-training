import { router, useLocalSearchParams } from "expo-router";
import { FlatList, Image, Pressable, View } from "react-native";
import {
  BackLightIcon,
  HeadPhoneIcon,
  HeartIcon,
  MusicItem,
  Text,
} from "@/components";
import { ROUTES } from "@/constants";
import { MusicList } from "@/interfaces";
import { useGetPlaylistDetails } from "@/apis";

export default function PlaylistScreen() {
  const { id } = useLocalSearchParams();

  const { playlistDetails } = useGetPlaylistDetails(id);

  const { title, description, image, musicList } = playlistDetails || {};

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
        },
      });
    }
  };

  const renderItem = ({ item }: { item: MusicList }) => {
    return (
      <MusicItem
        id={item.id}
        title={item.name}
        onNavigation={handleNavigateMusic}
      />
    );
  };

  const keyExtractor = (item: MusicList) => item.id;

  return (
    <View className="w-full h-full bg-quaternary-color">
      <View className="w-full h-2/6 relative rounded-b-xl rounded-l-xl">
        <Image
          className="w-full h-full rounded-b-xl rounded-l-xl"
          source={{ uri: image?.[0] }}
          resizeMode="cover"
        />
        <View className="w-full absolute">
          <Pressable
            className="w-16 h-16 top-14 left-5 z-10"
            onPress={handleNavigateBack}
          >
            <BackLightIcon />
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
        <Text className="mb-10" variant="title">
          Pick a Music
        </Text>
        <FlatList
          data={musicList}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          scrollEnabled={true}
        />
      </View>
    </View>
  );
}
