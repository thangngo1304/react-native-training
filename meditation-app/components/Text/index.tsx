import { TextVariant } from '@/constants';
import { memo, PropsWithChildren } from 'react';
import {
  Text,
  TextProps as TextBaseProps,
  ColorValue,
} from 'react-native';

// Constants


type TextProps = PropsWithChildren<TextBaseProps> & {
  variant?: TextVariant;
  className?: string;
  color?: ColorValue;
};

const textStyle = {
  heading: "font-bold text-3xl text-primary-color dark:text-gray-250 ",
  title: "font-bold text-2xl text-primary-color dark:text-gray-250 ",
  subTitle: "font-bold text-md text-secondary-color dark:text-gray-100 ",
  normal: "font-light text-md text-secondary-color dark:text-gray-100 ",
}

const StyledText = ({
  children,
  className,
  variant,
  color,
  ...props
}: TextProps) => {
  return (
    <Text className={`${textStyle[variant!]}${className}`} {...props}>
      {children}
    </Text>
  );
};

export default memo(StyledText);
