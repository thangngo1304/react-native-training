import { useClerk } from '@clerk/clerk-expo';
import { router } from 'expo-router';
import { Text, View } from 'react-native';

// Components
import { Button, ImageItem } from '@/components';

// Constants
import { IMAGES, ROUTES } from '@/constants';

// Store
import { userStore } from '@/store';

const WelcomeScreen = () => {
  const UserName = userStore((state) => state.name);
  const { user } = useClerk();

  const handleNavigate = () => {
    router.replace(ROUTES.REMINDER);
  };

  return (
    <View className="flex-1 w-full h-full items-center justify-between relative bg-tertiary-color">
      <ImageItem className="w-full bottom-20 absolute"
        source={IMAGES.backgroundWelcome}
        resizeMode="cover" />
      <View className="w-full items-center justify-center px-12 pt-16 ">
        <ImageItem className="mb-20" source={IMAGES.logo} />
        <Text className="font-bold text-quaternary-color text-4xl">
          Hi {UserName || user?.fullName}, Welcome
        </Text>
        <Text className="font-light text-quaternary-color text-4xl mb-4">
          to Silent Moon
        </Text>
        <Text className="font-light text-quaternary-color text-md text-center">
          Explore the app, find some peace of mind to prepare for meditation
        </Text>
      </View>
      <View className="w-full px-5 pb-24">
        <Button
          buttonVariant="secondary"
          textVariant="secondary"
          onPress={handleNavigate}
        >
          get started
        </Button>
      </View>
    </View>
  );
}

export default WelcomeScreen;
