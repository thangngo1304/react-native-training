import { Image, Text, View } from "react-native"
import Button from "../Button";
import { ButtonVariant, TextButtonVariant, TextCardVariant } from "@/constants";

type BootCardProps = {
  image: string;
  title: string;
  subTitle: string;
  textButtonVariant: TextButtonVariant;
  buttonVariant: ButtonVariant;
  textCartVariant: TextCardVariant;
}

const BootStyleVariant = {}

const textStyleVariant = {
  primary: "text-gray-100",
  secondary: "text-primary-color"
}

const BootCard = ({ image, title, subTitle, textButtonVariant, buttonVariant, textCartVariant }: BootCardProps) => {
  <View className="rounded-xl px-4">
    <Image className="absolute w-full top-0" source={require(image)} />
    <View className="flex-col pt-20 mb-9">
      <Text className={`${textStyleVariant[textCartVariant]} font-bold text-lg mb-3`}>{title}</Text>
      <Text className={`${textStyleVariant[textCartVariant]} font-medium text-xs`}>{subTitle}</Text>
    </View>
    <View className="flex-row justify-between items-center pb-4">
      <Text>3-10 MIN</Text>
      <Button textVariant={textButtonVariant} buttonVariant={buttonVariant}>start</Button>
    </View>
  </View>
}

export default BootCard
