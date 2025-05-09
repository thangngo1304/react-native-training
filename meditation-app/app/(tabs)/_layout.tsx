import { Tabs } from "expo-router";
import React from "react";
import { Platform } from "react-native";

import { useColorScheme } from "@/hooks/useColorScheme";
import {
  HomeIcon,
  MeditateIcon,
  MusicIcon,
  ProfileIcon,
  SleepIcon,
  Tabbar,
} from "@/components";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      tabBar={props => <Tabbar {...props} />}
    screenOptions={{
      // tabBarActiveTintColor: "#FFFFFF",
      // tabBarActiveBackgroundColor: "#8E97FD",
      headerShown: false,
      // tabBarStyle: { height: 98, paddingTop: 13, paddingBottom: 33, elevation: 0 },
      // tabBarLabelStyle: { fontWeight: "medium", fontSize: 14 },
      // tabBarItemStyle: {
      //   borderRadius: 18,
      //   marginHorizontal: 8,
      //   paddingVertical: 8,
      // },
    }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <HomeIcon color={color} />,
        }}
      />
      <Tabs.Screen
        name="sleep"
        options={{
          title: "Sleep",
          tabBarIcon: ({ color }) => <SleepIcon color={color} />,
        }}
      />
      <Tabs.Screen
        name="meditate"
        options={{
          title: "Meditate",
          tabBarIcon: ({ color }) => <MeditateIcon color={color} />,
        }}
      />
      <Tabs.Screen
        name="music"
        options={{
          title: "Music",
          tabBarIcon: ({ color }) => <MusicIcon color={color} />,
        }}
      />
      <Tabs.Screen
        name="afsar"
        options={{
          title: "Afsar",
          tabBarIcon: ({ color }) => <ProfileIcon color={color} />,
        }}
      />
    </Tabs>
  );
}
