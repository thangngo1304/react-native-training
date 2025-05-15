import React from "react";
import { Pressable, Animated, useWindowDimensions, View } from "react-native";
import { useColorScheme } from "nativewind";
import { useTheme } from "@/theme";

const ThemeSwitch = () => {
  const { theme, toggleTheme } = useTheme();
  const { setColorScheme } = useColorScheme();

  const isDark = theme === "dark";

  const handleToggle = () => {
    toggleTheme();
    setColorScheme(isDark ? "light" : "dark");
  };

  return (
    <Pressable
      onPress={handleToggle}
      className={`w-16 h-8 rounded-full ${
        isDark ? "bg-neutral-700" : "bg-neutral-300"
      } p-1`}
    >
      <View
        className={`w-6 h-6 rounded-full bg-white dark:bg-black ${
          isDark ? "ml-8 -ml-2" : ""
        }`}
      />
    </Pressable>
  );
};

export default ThemeSwitch;
