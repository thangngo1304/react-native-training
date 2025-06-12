import { useClerk } from '@clerk/clerk-expo';
import { useEffect } from 'react';
import { router } from 'expo-router';
import { View } from 'react-native';
import Toast from 'react-native-toast-message';
import { useColorScheme } from 'nativewind';

// Apis
import { signout } from '@/apis';

// Components
import { Button, Text, ThemeSwitch } from '@/components';

// Constants
import { ROUTES, SUCCESS_MESSAGES } from '@/constants';

// Store
import { userStore } from '@/store';

// Themes
import { useTheme } from '@/theme';

const ProfileScreen = () => {
  const UserName = userStore((state) => state.name);
  const { theme } = useTheme();
  const { setColorScheme } = useColorScheme();
  const { signOut: signPutClerk, user } = useClerk();

  const handleSignout = async () => {
    await signPutClerk();
    signout();
    Toast.show({
      type: 'success',
      text1: 'Logout success',
      text2: SUCCESS_MESSAGES.LOGOUT,
    });
    router.replace(ROUTES.LOGIN);
  };

  useEffect(() => {
    setColorScheme(theme);
  }, [theme]);

  return (
    <View className="w-full h-full px-5 pt-32 dark:bg-purple-50">
      <View className="w-full mb-8">
        <Text className="mb-2 text-5xl" variant="heading">
          Hi {UserName || user?.fullName},
        </Text>
        <Text className="text-xl" variant="normal">
          This is your profile
        </Text>
      </View>
      <View className="flex-row justify-between items-center mb-10">
        <Text className="text-black dark:text-white text-xl mb-4">
          Switch mode: {theme}
        </Text>
        <ThemeSwitch />
      </View>

      <Button
        buttonVariant="primary"
        textVariant="primary"
        onPress={handleSignout}
      >
        Logout
      </Button>
    </View>
  );
}

export default ProfileScreen;
