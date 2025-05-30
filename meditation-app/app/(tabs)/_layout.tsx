import { Redirect, router, Tabs } from "expo-router";
import React, { useEffect } from "react";
import * as Notifications from "expo-notifications";

import {
  HomeIcon,
  MeditateIcon,
  MusicIcon,
  ProfileIcon,
  SleepIcon,
  Tabbar,
} from "@/components";
import {
  registerForPushNotificationsAsync,
  setupNotificationHandler,
} from "@/utils";
import { NOTIFICATION_ACTION_KEYS } from "@/constants";

export default function TabLayout() {
  useEffect(() => {
    registerForPushNotificationsAsync();
    setupNotificationHandler();

    const subscription = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        const { actionType, actionData } =
          response.notification.request.content.data;
        if (actionType === NOTIFICATION_ACTION_KEYS.HANDLE_DEEPLINKING) {
          const url = actionData.url;
          router.push(url);
        }
      }
    );

    return () => subscription.remove();
  }, []);

  return (
    <Tabs
      tabBar={(props) => <Tabbar {...props} />}
      screenOptions={{
        headerShown: false,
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
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => <ProfileIcon color={color} />,
        }}
      />
    </Tabs>
  );
}
