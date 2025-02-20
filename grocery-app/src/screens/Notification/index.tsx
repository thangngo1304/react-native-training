import notifee from '@notifee/react-native';
import { Button, HeaderNested } from '@/components';
import { View } from 'react-native';
import { SCREENS } from '@/constants';
import { RootScreenNavigationProps } from '@/interfaces';

type NotificationScreenProps = RootScreenNavigationProps<typeof SCREENS.CART>;

export const Notification = ({ navigation }: NotificationScreenProps) => {
  const onDisplayNotification = async () => {
    await notifee.requestPermission();

    const channelId = await notifee.createChannel({
      id: 'default',
      name: 'Default Channel',
    });

    await notifee.displayNotification({
      id: '123',
      title: 'Notification Title',
      body: 'Main body content of the notification',
      android: {
        channelId,
      },
    });

    // Sometime later...
    // await notifee.displayNotification({
    //   id: '123',
    //   title: 'Updated Notification Title',
    //   body: 'Updated main body content of the notification',
    //   android: {
    //     channelId,
    //   },
    // });
  };

  const handleNavigateBack = () => {
    navigation.goBack();
  };

  return (
    <View>
      <HeaderNested title="My Cart" onNavigateBack={handleNavigateBack} />
      <Button onPress={onDisplayNotification}>Display Notification</Button>
    </View>
  );
};
