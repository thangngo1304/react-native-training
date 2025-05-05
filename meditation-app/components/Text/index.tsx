import { TextVariant } from '@/constants';
import { memo, PropsWithChildren } from 'react';
import {
  Text,
  TextProps as TextBaseProps,
  ColorValue,
} from 'react-native';

// Constants


type TextProps = PropsWithChildren<TextBaseProps> & {
  variant: TextVariant;
  className?: string;
  color?: ColorValue;
};

const textStyle = {
  heading: "font-bold text-3xl text-primary-color ",
  title: "font-bold text-2xl text-primary-color  ",
  subTitle: "font-light text-md text-secondary-color ",
  normal: "font-light text-md text-secondary-color ",
}

const StyledText = ({
  children,
  className,
  variant,
  color,
  ...props
}: TextProps) => {
  return (
    <Text className={`${textStyle[variant]}${className}`} {...props}>
      {children}
    </Text>
  );
};

export default memo(StyledText);
