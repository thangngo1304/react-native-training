import { ImageSourcePropType } from "react-native";

export interface Playlist {
  id: string;
  title: string;
  description: string;
  image: string[];
  musicList: MusicList[];
}

export interface MusicList {
  id: string;
  name: string;
  music: string;
}
