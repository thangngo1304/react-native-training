import React from "react";
import {
  Text,
  TouchableOpacity,
  View,
  GestureResponderEvent,
} from "react-native";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import {
  HomeIcon,
  MeditateIcon,
  MusicIcon,
  ProfileIcon,
  SleepIcon,
} from "../icons";

const TabBar: React.FC<BottomTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  const icons = {
    index: (color: string) => <HomeIcon color={color} />,
    sleep: (color: string) => <SleepIcon color={color} />,
    meditate: (color: string) => <MeditateIcon color={color} />,
    music: (color: string) => <MusicIcon color={color} />,
    profile: (color: string) => <ProfileIcon color={color} />,
  };

  return (
    <View className="flex-row h-28 pt-3 pb-8 bg-quaternary-color dark:bg-purple-100">
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = (event: GestureResponderEvent) => {
          const pressEvent = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !pressEvent.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: "tabLongPress",
            target: route.key,
          });
        };

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            onPress={onPress}
            onLongPress={onLongPress}
            className="flex-1 items-center justify-center"
          >
            <View
              className={`w-12 h-12 rounded-2xl items-center justify-center mb-1 ${
                isFocused
                  ? "bg-tertiary-color"
                  : "bg-quaternary-color dark:bg-purple-50"
              }`}
            >
              {icons[route.name](isFocused ? "#FFFFFF" : "#A0A3B1")}
            </View>
            <Text
              className={`font-medium ${
                isFocused
                  ? "text-tertiary-color dark:text-gray-250"
                  : "text-secondary-color"
              }`}
            >
              {label as string}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default TabBar;
