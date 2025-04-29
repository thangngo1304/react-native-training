import { Button, Text } from "@/components";
import { Image, View } from "react-native";



const BoardingScreen = () => {


  return (
    <View className="flex-1 bg-white px-5">
      <Image className="w-full h-3/5" source={require("../../assets/images/background-boarding.png")} resizeMode="stretch" />
      <View className="items-center">
        <Text className="text-4xl mb-4" variant="heading">We are what we do</Text>
        <Text className="text-center px-14 mb-14" variant="subTitle">Thousand of people are usign silent moon for smalls meditation</Text>
        <Button className="mb-5" buttonVariant="primary" textVariant="primary" onPress={() => { }}>sign up</Button>
        <Text variant="subTitle">ALREADY HAVE AN ACCOUT?</Text>
      </View>
    </View>
  );
};

export default BoardingScreen;
