import { router } from "expo-router";
import { View } from "react-native";
import Toast from "react-native-toast-message";

// Apis
import { signout } from "@/apis";

// Components
import { Button, Text } from "@/components";

// Constants
import { ROUTES, SUCCESS_MESSAGES } from "@/constants";

// Store
import { userStore } from "@/store";

export default function ProfileScreen() {
  const UserName = userStore((state) => state.name);
  const handleSignout = () => {
    signout();
    Toast.show({
      type: "success",
      text1: "Logout success",
      text2: SUCCESS_MESSAGES.LOGOUT,
    });
    router.push(ROUTES.LOGIN);
  };
  return (
    <View className="w-full h-full px-5 pt-32">
      <View className="w-full mb-8">
        <Text className="mb-2" variant="heading">
          Hi {UserName}
        </Text>
        <Text className="text-xl" variant="normal">
          This is your profile
        </Text>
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
