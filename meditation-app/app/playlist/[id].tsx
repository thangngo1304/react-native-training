import { useGetPlaylistDetails } from "@/apis";
import { router, useLocalSearchParams } from "expo-router";
import { Image, Text, View } from "react-native";



export default function PlaylistScreen() {
  const { id } = useLocalSearchParams();

  const { playlistDetails } = useGetPlaylistDetails(id);

  const { title, description, image, musicList } = playlistDetails || {}

  const handleNavigateBack = () => {
    router.back();
  };

  return (
    <View className="bg-quaternary-color">
      <View>
        <Image source={{ uri: image[0] }} />
      </View>
      <View>
        <Text>
          {title}
        </Text>
        <Text>
          {description}
        </Text>
      </View>
    </View >
  )
};
