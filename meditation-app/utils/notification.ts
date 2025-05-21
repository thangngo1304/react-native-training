import { isDevice } from "expo-device";
import {
  AndroidImportance,
  cancelAllScheduledNotificationsAsync,
  getPermissionsAsync,
  requestPermissionsAsync,
  SchedulableTriggerInputTypes,
  scheduleNotificationAsync,
  setNotificationChannelAsync,
  setNotificationHandler,
} from "expo-notifications";
import { Alert, Platform } from "react-native";
import { openSettings } from "expo-linking";

export const registerForPushNotificationsAsync = async () => {
  if (Platform.OS === "android") {
    await requestPermissionsAsync();
    await setNotificationChannelAsync("myNotificationChannel", {
      name: "A channel is needed for the permissions prompt to appear",
      importance: AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C",
    });
  }

  if (!isDevice) return;

  const { status: existingStatus } = await getPermissionsAsync();
  if (existingStatus !== "granted") {
    await requestPermissionsAsync();
  }
};

export const setupNotificationHandler = () => {
  setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
};

export async function scheduleNotification(
  title: string,
  body: string,
  actionType: string,
  actionData?: any,
  delaySeconds?: number
) {
  await cancelAllScheduledNotificationsAsync();

  const triggerDate = new Date(Date.now() + (delaySeconds || 2) * 1000);
  console.log("triggerDate", triggerDate);

  await scheduleNotificationAsync({
    content: {
      title,
      body,
      data: {
        actionType,
        actionData,
      },
    },
    trigger: {
      type: SchedulableTriggerInputTypes.DATE,
      date: triggerDate,
    },
  });
}

export const checkAndRequestNotificationPermission =
  async (): Promise<boolean> => {
    let { status } = await getPermissionsAsync();

    if (status !== "granted") {
      const { status: newStatus } = await requestPermissionsAsync();
      status = newStatus;
    }

    if (status !== "granted") {
      return new Promise((resolve) => {
        Alert.alert(
          "Notification Permission Needed",
          "You have not granted permission to receive notifications. Please go to Settings to enable it.",
          [
            { text: "Cancel", style: "cancel", onPress: () => resolve(false) },
            {
              text: "Open Settings",
              onPress: () => {
                openSettings();
                resolve(false);
              },
            },
          ]
        );
      });
    }

    return true;
  };
