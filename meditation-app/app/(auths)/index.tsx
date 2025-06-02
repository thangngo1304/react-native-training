import { router } from "expo-router";
import { Image, TouchableOpacity, View } from "react-native";
import { Button, Text } from "@/components";
import { ROUTES } from "@/constants";

const BoardingScreen = () => {
  const handleNavigateSignup = () => {
    router.push(ROUTES.SIGNUP);
  };

  const handleNavigateLogin = () => {
    router.push(ROUTES.LOGIN);
  };

  return (
    <View className="flex-1 bg-white">
      <Image
        className="w-full h-3/5"
        source={require("../../assets/images/background-boarding.png")}
        resizeMode="stretch"
      />
      <View className="items-center px-5">
        <Text className="text-4xl mb-4" variant="heading">
          We are what we do
        </Text>
        <Text className="font-helveticaneue-light leading-6 text-secondary-color text-center px-20 mb-14">
          Thousand of people are usign silent moon for smalls meditation
        </Text>
        <Button
          className="mb-5"
          buttonVariant="primary"
          textVariant="primary"
          onPress={handleNavigateSignup}
        >
          sign up
        </Button>
        <View className="flex-row gap-1">
          <Text className="font-medium" variant="subTitle">
            ALREADY HAVE AN ACCOUT?
          </Text>
          <TouchableOpacity onPress={handleNavigateLogin}>
            <Text
              className="uppercase text-tertiary-color font-medium"
              variant="subTitle"
            >
              log in
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default BoardingScreen;
