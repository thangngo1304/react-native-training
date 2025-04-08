import { router, Tabs } from "expo-router";
import React, { useEffect } from "react";
import * as Notifications from 'expo-notifications';

import { HomeIcon, OrderIcon, ProfileIcon, SearchIcon } from "@/components";
import { AppTheme } from "@/themes";
import { registerForPushNotificationsAsync, setupNotificationHandler } from "@/utils";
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
      },
    );

    return () => subscription.remove();
  }, []);

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: AppTheme.textQuaternary,
        headerShown: false,
        tabBarStyle: { height: 86, paddingTop: 13, paddingBottom: 33 },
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
        name="browse"
        options={{
          title: "Browse",
          tabBarIcon: ({ color }) => <SearchIcon color={color} />,
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: "Order History",
          tabBarIcon: ({ color }) => <OrderIcon color={color} />,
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
