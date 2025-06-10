import { Image, ImageResizeMode, ImageSourcePropType } from "react-native";

type ImageItemProps = {
  className: string,
  source: ImageSourcePropType,
  resizeMode?: ImageResizeMode
}

const ImageItem = ({ className, source, resizeMode, ...props }: ImageItemProps) => {
  return <Image className={className} source={source} resizeMode={resizeMode} {...props} />
}

export default ImageItem;
