import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as ImagePicker from 'expo-image-picker';
import { API_PATH } from '@/constants';
import { Playlist } from '@/interfaces';
import { APIs } from '@/services';
import { Alert } from 'react-native';
import { uploadImageToImgBB } from '@/utils';
import { authStore, decryptToken, playlistStore } from '@/store';
import { useEffect } from 'react';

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
  const setPlaylistInfo = playlistStore((state) => state.setPlaylistInfo);

  const { data } = useQuery<Playlist>({
    queryKey: [API_PATH.PLAYLIST, id],
    queryFn: async () => APIs.getById(API_PATH.PLAYLIST, id),
  });

  useEffect(() => {
    if (data) {
      setPlaylistInfo(data);
    }
  }, [data, setPlaylistInfo]);

  return {
    playlistDetails: data,
  };
};

export const useUpdatePlaylistImage = () => {
  const token = authStore((state) => decryptToken(state.accessToken));
  const queryClient = useQueryClient();

  const { mutateAsync: updateImage, isPending } = useMutation({
    mutationFn: async ({
      id,
      imageUrl,
    }: {
      id: string | string[];
      imageUrl: string;
    }): Promise<Playlist> => {
      const playlist = await APIs.get<Playlist>(`${API_PATH.PLAYLIST}/${id}`);
      const payload = { ...playlist, image: imageUrl };
      const response = await APIs.put<Playlist>(`${API_PATH.PLAYLIST}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
        data: payload,
      });

      return response;
    },
    onSuccess: async (_data) => {
      await queryClient.invalidateQueries({ queryKey: [API_PATH.PLAYLIST] });
    },
  });

  const updatePlaylistImageFromPicker = async (
    playlistId: string | string[],
  ) => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    const mediaPermission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (
      permission.status !== 'granted' ||
      mediaPermission.status !== 'granted'
    ) {
      alert('Permission to access camera and gallery is required');
      return;
    }

    return new Promise<void>((resolve) => {
      Alert.alert(
        'Upload Image',
        'Choose an image source',
        [
          {
            text: 'Camera',
            onPress: async () => {
              const result = await ImagePicker.launchCameraAsync({
                allowsEditing: true,
                quality: 0.8,
              });
              if (!result.canceled) {
                const uri = result.assets[0].uri;
                const imageUrl = await uploadImageToImgBB(uri);
                await updateImage({ id: playlistId, imageUrl });
              }
              resolve();
            },
          },
          {
            text: 'Photo gallery',
            onPress: async () => {
              const result = await ImagePicker.launchImageLibraryAsync({
                allowsEditing: true,
                quality: 0.8,
              });
              if (!result.canceled) {
                const uri = result.assets[0].uri;
                const imageUrl = await uploadImageToImgBB(uri);
                await updateImage({ id: playlistId, imageUrl });
              }
              resolve();
            },
          },
          { text: 'Cancel', style: 'cancel', onPress: () => resolve() },
        ],
        { cancelable: true },
      );
    });
  };

  return {
    updatePlaylistImageFromPicker,
    isPending,
  };
};
