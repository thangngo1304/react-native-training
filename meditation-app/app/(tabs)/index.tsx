import { Image, ScrollView, View } from "react-native";

// Components
import { BootCard, ButtonPlay, CardMusic, Text } from "@/components";

// Store
import { userStore } from "@/store";
import { bootCardList, ROUTES } from "@/constants";
import { useGetPlaylist } from "@/apis";
import { router } from "expo-router";
import { useTheme } from "@/theme";

export default function HomeScreen() {
  const { theme } = useTheme();
  const UserName = userStore((state) => state.name);

  const { getPlaylist } = useGetPlaylist();

  const handleNavigate = (id: string) => {
    router.push(ROUTES.PLAYLIST(id));
  };

  return (
    <ScrollView className="w-full h-full pt-14 px-5 bg-quaternary-color dark:bg-purple-50">
      <View className="w-full items-center">
        {theme === "dark" ? (
          <Image
            className="mb-10 z-0"
            source={require("../../assets/images/logo.png")}
          />
        ) : (
          <Image
            className="mb-10 z-0"
            source={require("../../assets/images/logo-light.png")}
          />
        )}
      </View>
      <View className="w-full mb-8">
        <Text className="mb-2" variant="heading">
          Good Morning, {UserName}
        </Text>
        <Text className="text-xl" variant="normal">
          We Wish you have a good day
        </Text>
      </View>
      <View className="w-full flex-row gap-2 justify-center items-center mb-5">
        {bootCardList.map((item) => {
          return (
            <View className="w-1/2 px-2" key={item.id}>
              <BootCard
                title={item.title}
                subTitle={item.subTitle}
                image={item.image}
                textCardVariant={item.textCardVariant}
                textButtonVariant={item.textButtonVariant}
                buttonVariant={item.buttonVariant}
              />
            </View>
          );
        })}
      </View>
      <View className="w-full rounded-xl bg-black-50 relative py-7 mb-10">
        <Image
          className="w-full rounded-xl absolute"
          source={require("../../assets/images/background-card.png")}
          resizeMode="cover"
        />
        <View className="flex-row justify-between items-center pr-8 pl-7">
          <View>
            <Text
              className="text-quaternary-color text-lg mb-2"
              variant="title"
            >
              Daily Thought
            </Text>
            <Text
              className="font-medium text-gray-100 text-xs"
              variant="normal"
            >
              MEDITATION &#8226; 3-10 MIN
            </Text>
          </View>
          <ButtonPlay buttonVariant="primary" onPress={() => { }} />
        </View>
      </View>
      <View className="w-full pb-24">
        <Text className="mb-5" variant="heading">Recomended for you</Text>
        <ScrollView
          className="w-full"
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          <View className="w-full flex-row gap-5">
            {getPlaylist?.map((item) => {
              return (
                <CardMusic
                  id={item.id}
                  title={item.title}
                  image={item.image}
                  onNavigation={handleNavigate}
                />
              );
            })}
          </View>
        </ScrollView>
      </View>
    </ScrollView>
  );
}
