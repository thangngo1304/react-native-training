import { API_PATH } from "@/constants";
import { Playlist } from "@/interfaces";
import { APIs } from "@/services";
import { useQuery } from "@tanstack/react-query";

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
