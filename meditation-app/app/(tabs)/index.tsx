import { Image, View } from "react-native";

// Components
import { Text } from "@/components";

// Store
import { userStore } from "@/store";

export default function HomeScreen() {
  const UserName = userStore((state) => state.name);



  return (
    <View className="w-full h-full items-center pt-14 px-5 bg-quaternary-color">
      <Image className="mb-10" source={require("../../assets/images/logo-light.png")} />
      <View className="w-full h-full">
        <Text className="mb-2" variant="heading">Good Morning, {UserName}</Text>
        <Text className="text-xl" variant="normal">We Wish you have a good day</Text>
      </View>
    </View>
  );
}
