import notifee, {
  AndroidImportance,
  AuthorizationStatus,
} from '@notifee/react-native';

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
    },
  });
};

export const checkNotificationPermission = async () => {
  const settings = await notifee.getNotificationSettings();

  if (settings.authorizationStatus == AuthorizationStatus.AUTHORIZED) {
    console.log('Notification permissions has been authorized');
  } else if (settings.authorizationStatus == AuthorizationStatus.DENIED) {
    console.log('Notification permissions has been denied');
  }
};
