import { router } from 'expo-router';
import { View } from 'react-native';

// Components
import { Button, Text } from '@/components';

// Constants
import { ROUTES } from '@/constants';

const MeditateScreen = () => {
  const handleNavigate = () => {
    router.push(ROUTES.HOME);
  };
  return (
    <View className="w-full h-full items-center justify-center px-5 bg-quaternary-color dark:bg-purple-50">
      <Text className="mb-10" variant="heading">
        Meditate Screen coming soon
      </Text>
      <Button
        buttonVariant="primary"
        textVariant="primary"
        onPress={handleNavigate}
      >
        Back home
      </Button>
    </View>
  );
}

export default MeditateScreen;
