import { Image, Text, View } from "react-native"

type BootCardProps = {
  image: string;
  category: string;
}

// const BootStyleVariant = {}

const BootCard = ({ image, category }: BootCardProps) => {
  <View>
    <Image source={require(image)} />
    <View>
      <Text>{category}</Text>
    </View>
    <View>
      <Text></Text>
    </View>
  </View>
}

export default BootCard
