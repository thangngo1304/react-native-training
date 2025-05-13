import { signout } from "@/apis";
import { Button } from "@/components";
import { ROUTES, SUCCESS_MESSAGES } from "@/constants";
import { router } from "expo-router";
import { Text, View } from "react-native";
import Toast from "react-native-toast-message";

export default function MeditateScreen() {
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
    <View className="w-full h-full items-center justify-center">
      <Text>Meditate Screen</Text>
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
