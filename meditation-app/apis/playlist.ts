import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as ImagePicker from "expo-image-picker";
import { API_PATH } from "@/constants";
import { Playlist } from "@/interfaces";
import { APIs } from "@/services";
import { Alert } from "react-native";
import { uploadImageToImgBB } from "@/utils";

export const useGetPlaylist = () => {
  const { data } = useQuery<Playlist[]>({
    queryKey: [API_PATH.PLAYLIST],
    queryFn: async () => await APIs.get<Playlist[]>(API_PATH.PLAYLIST),
  });

  return {
    getPlaylist: data,
  };
};

export const useGetPlaylistDetails = (id: string | string[]) => {
  const { data } = useQuery<Playlist>({
    queryKey: [API_PATH.PLAYLIST, id],
    queryFn: async () => APIs.getById(API_PATH.PLAYLIST, id),
  });

  return {
    playlistDetails: data,
  };
};

export const useUpdatePlaylistImage = () => {
  const queryClient = useQueryClient();

  const { mutateAsync: updateImage, isPending } = useMutation({
    mutationFn: async ({
      id,
      imageUrl,
    }: {
      id: string | string[];
      imageUrl: string;
    }): Promise<Playlist> => {
      const payload = { image: [imageUrl] };
      return await APIs.put(`${API_PATH.PLAYLIST}/${id}`, { data: payload });
    },
    onSuccess: (_data, { id }) => {
      queryClient.invalidateQueries({ queryKey: [API_PATH.PLAYLIST, id] });
    },
  });

  const updatePlaylistImageFromPicker = async (
    playlistId: string | string[]
  ) => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    const mediaPermission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (
      permission.status !== "granted" ||
      mediaPermission.status !== "granted"
    ) {
      alert("Permission to access camera and gallery is required");
      return;
    }

    return new Promise<void>((resolve) => {
      Alert.alert(
        "Upload Image",
        "Choose an image source",
        [
          {
            text: "Camera",
            onPress: async () => {
              const result = await ImagePicker.launchCameraAsync({
                allowsEditing: true,
                quality: 0.8,
              });
              console.log("ImagePicker result:", result);
              console.log("!result.canceled", !result.canceled);
              if (!result.canceled) {
                const uri = result.assets[0].uri;
                const imageUrl = await uploadImageToImgBB(uri);
                console.log("uri", uri);
                console.log("imageUrl", imageUrl);
                await updateImage({ id: playlistId, imageUrl });
              }
              resolve();
            },
          },
          {
            text: "Photo gallery",
            onPress: async () => {
              const result = await ImagePicker.launchImageLibraryAsync({
                allowsEditing: true,
                quality: 0.8,
              });
              if (!result.canceled) {
                const uri = result.assets[0].uri;
                const imageUrl = await uploadImageToImgBB(uri);
                console.log("uri", uri);
                console.log("imageUrl", imageUrl);
                await updateImage({ id: playlistId, imageUrl });
              }
              resolve();
            },
          },
          { text: "Cancel", style: "cancel", onPress: () => resolve() },
        ],
        { cancelable: true }
      );
    });
  };

  return {
    updatePlaylistImageFromPicker,
    isPending,
  };
};
