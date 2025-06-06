import { Image, ImageSourcePropType, Text, View } from 'react-native';
import Button from '../Button';
import { ButtonVariant, TextButtonVariant, TextCardVariant } from '@/constants';

type BootCardProps = {
  image: ImageSourcePropType;
  title: string;
  subTitle: string;
  textButtonVariant: TextButtonVariant;
  buttonVariant: ButtonVariant;
  textCardVariant: TextCardVariant;
};

const textStyleVariant = {
  primary: 'text-gray-100',
  secondary: 'text-primary-color',
};

const BootCard = ({
  image,
  title,
  subTitle,
  textButtonVariant,
  buttonVariant,
  textCardVariant,
}: BootCardProps) => (
  <View className="w-full h-60 rounded-xl">
    <Image
      className="absolute w-full h-full rounded-xl"
      source={image}
      resizeMode="cover"
    />
    <View className="flex-col pt-20 mb-9 px-4">
      <Text
        className={`${textStyleVariant[textCardVariant]} font-bold text-lg mb-3`}
      >
        {title}
      </Text>
      <Text
        className={`${textStyleVariant[textCardVariant]} font-medium text-xs uppercase`}
      >
        {subTitle}
      </Text>
    </View>
    <View className="flex-row justify-between items-center pb-4 px-4">
      <Text
        className={`${textStyleVariant[textCardVariant]} font-medium uppercase`}
      >
        3-10 min
      </Text>
      <Button textVariant={textButtonVariant} buttonVariant={buttonVariant}>
        start
      </Button>
    </View>
  </View>
);

export default BootCard;
