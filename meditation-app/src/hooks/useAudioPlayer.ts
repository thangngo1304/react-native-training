import { useEffect, useRef, useState } from 'react';
import { Audio, InterruptionModeAndroid } from 'expo-av';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { GestureResponderEvent } from 'react-native';

export const useAudioPlayer = (musicUrl: string, onFinish?: () => void) => {
  const sound = useRef<Audio.Sound | null>(null);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let isCancelled = false;

    const setup = async () => {
      if (sound.current) {
        await sound.current.unloadAsync();
        sound.current.setOnPlaybackStatusUpdate(null);
        sound.current = null;
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        staysActiveInBackground: true,
        interruptionModeAndroid: InterruptionModeAndroid.DoNotMix,
        shouldDuckAndroid: true,
        playThroughEarpieceAndroid: false,
      });

      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: musicUrl },
        { shouldPlay: true },
      );

      if (isCancelled) {
        await newSound.unloadAsync();
        return;
      }

      sound.current = newSound;

      newSound.setOnPlaybackStatusUpdate((status) => {
        if (!status.isLoaded) return;
        setPosition(status.positionMillis);
        setDuration(status.durationMillis || 1);
        setIsPlaying(status.isPlaying);

        if (status.didJustFinish && !status.isLooping && onFinish) {
          onFinish();
        }
      });
    };

    setup();

    return () => {
      isCancelled = true;
      sound.current?.unloadAsync();
      sound.current?.setOnPlaybackStatusUpdate(null);
      sound.current = null;
    };
  }, [musicUrl]);

  useEffect(() => {
    isPlaying ? activateKeepAwakeAsync() : deactivateKeepAwake();
    return () => {
      deactivateKeepAwake();
    };
  }, [isPlaying]);

  const toggle = async () => {
    if (!sound.current) return;
    const status = await sound.current.getStatusAsync();
    if (!status.isLoaded) return;
    isPlaying
      ? await sound.current.pauseAsync()
      : await sound.current.playAsync();
  };

  const seekBy = (millis: number) => async (event: GestureResponderEvent) => {
    if (!sound.current) return;
    const status = await sound.current.getStatusAsync();
    if (!status.isLoaded) return;
    const newPosition = Math.min(
      Math.max(status.positionMillis + millis, 0),
      status.durationMillis || 0,
    );
    await sound.current.setPositionAsync(newPosition);
  };

  const seekTo = async (millis: number) => {
    await sound.current?.setPositionAsync(millis);
  };

  return { position, duration, isPlaying, toggle, seekBy, seekTo };
};
