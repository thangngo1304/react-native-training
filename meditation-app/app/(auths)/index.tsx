import { Image, Text, View } from "react-native";



const BoardingScreen = () => {

  return (
    <View className="flex-1 bg-white">
      <Image
        className="w-full h-3/5 absolute"
        source={require('../../assets/images/background-boarding.png')}
        resizeMode="cover"
      />
      <View className="flex-1 items-center justify-end pb-10">
        <Text className="text- size- font-bold leading-">We are what we do</Text>
      </View>
    </View>
  );
};

export default BoardingScreen;
