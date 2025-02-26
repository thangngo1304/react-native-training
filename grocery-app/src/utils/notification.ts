import notifee, { AndroidImportance } from '@notifee/react-native';

interface Notification {
  title: string;
  body: string;
}

export const showNotification = async ({ title, body }: Notification) => {
  const channelId = await notifee.createChannel({
    id: 'default',
    name: 'Default Channel',
    importance: AndroidImportance.HIGH,
  });

  await notifee.displayNotification({
    title,
    body,
    android: {
      channelId,
      smallIcon: 'ic_launcher_foreground',
    },
  });
};
