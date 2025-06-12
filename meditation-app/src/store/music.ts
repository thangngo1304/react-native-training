import AsyncStorage from '@react-native-async-storage/async-storage';
import { createJSONStorage, persist } from 'zustand/middleware';
import { shallow } from 'zustand/shallow';
import { createWithEqualityFn } from 'zustand/traditional';
import { Playlist } from '@/interfaces';

export type PlaylistStore = Playlist & {
  setPlaylistInfo: (playlistInfo: Partial<Playlist>) => void;
  clearPlaylistInfo: () => void;
};

export const INITIAL_PLAYLIST_STATE: Playlist = {
  id: '',
  title: '',
  description: '',
  image: '',
  musicList: [],
};

export const playlistStore = createWithEqualityFn(
  persist<PlaylistStore>(
    (set) => ({
      ...INITIAL_PLAYLIST_STATE,
      setPlaylistInfo: (playlistInfo: Partial<Playlist>) => {
        set((state: Playlist) => ({
          ...state,
          ...playlistInfo,
        }));
      },
      clearPlaylistInfo: () => {
        set({ ...INITIAL_PLAYLIST_STATE });
      },
    }),
    {
      name: 'playlist',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
  shallow,
);
